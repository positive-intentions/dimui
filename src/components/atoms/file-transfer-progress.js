BP.module(
  "dimui/components/atoms/file-transfer-progress",
  ["dimui/theme", "dimui/components/atoms/button"],
  function (theme, button) {
    const { define, html, css, useStyle, useScope } = Dim;
    const { themeTokens } = theme;
    const { Button } = button;

    function formatBytes(n) {
      const num = Number(n) || 0;
      const KB = 1024;
      const MB = KB * 1024;
      const GB = MB * 1024;
      if (num >= GB) return (num / GB).toFixed(2) + " GB";
      if (num >= MB) return (num / MB).toFixed(1) + " MB";
      if (num >= KB) return (num / KB).toFixed(1) + " KB";
      return String(Math.round(num)) + " B";
    }

    function formatSpeed(bps) {
      const rate = Number(bps) || 0;
      if (rate < 1) return "";
      return formatBytes(rate) + "/s";
    }

    function formatEta(secs) {
      if (secs == null || secs === "") return "";
      const n = Number(secs);
      if (!Number.isFinite(n) || n < 0) return "";
      if (n === 0) return "0s";
      if (n >= 3600) {
        const h = Math.floor(n / 3600);
        const m = Math.floor((n % 3600) / 60);
        return h + "h " + m + "m";
      }
      if (n >= 60) {
        const m = Math.floor(n / 60);
        const s = Math.floor(n % 60);
        return m + "m " + s + "s";
      }
      return Math.ceil(n) + "s";
    }

    function transferPercent(done, total) {
      const d = Number(done) || 0;
      const t = Number(total) || 0;
      if (!t) return 0;
      return Math.max(0, Math.min(100, Math.round((d / t) * 100)));
    }

    function estimateEtaSecs(bytesDone, bytesTotal, speedBps) {
      const remaining = Math.max(
        0,
        (Number(bytesTotal) || 0) - (Number(bytesDone) || 0),
      );
      const speed = Number(speedBps) || 0;
      if (!remaining) return 0;
      if (speed < 1) return null;
      return Math.max(1, Math.ceil(remaining / speed));
    }

    const styles = css`
      ${themeTokens}
      :host {
        display: block;
      }
      .wrap {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        min-width: 12rem;
      }
      .name {
        font-weight: 600;
        word-break: break-word;
      }
      .meta {
        font-size: 0.75rem;
        opacity: 0.9;
      }
      .bar {
        height: 8px;
        border-radius: 999px;
        background: color-mix(in srgb, currentColor 22%, transparent);
        overflow: hidden;
      }
      .bar-fill {
        position: relative;
        height: 100%;
        min-width: 0;
        border-radius: inherit;
        background: currentColor;
        opacity: 0.85;
        overflow: hidden;
      }
      .bar-pulse {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 48%;
        background: linear-gradient(
          90deg,
          transparent 0%,
          rgba(255, 255, 255, 0) 25%,
          rgba(255, 255, 255, 0.95) 50%,
          rgba(255, 255, 255, 0) 75%,
          transparent 100%
        );
        animation: dimui-bar-pulse 1.15s linear infinite;
        pointer-events: none;
        will-change: transform;
      }
      @keyframes dimui-bar-pulse {
        0% {
          transform: translateX(-100%);
        }
        100% {
          transform: translateX(220%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .bar-pulse {
          animation: none;
          opacity: 0;
        }
      }
      .actions {
        display: flex;
        gap: 0.35rem;
        flex-wrap: wrap;
        margin-top: 0.15rem;
      }
    `;

    const FileTransferProgress = define({
      tag: "dimui-file-transfer-progress",
      component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
        style(styles);
        scope({ Button });

        const name = String(props.name || props.fileName || "file.bin");
        const phase = String(props.phase || "file");
        const bytesDone = Number(props.bytesDone) || 0;
        const bytesTotal =
          Number(props.bytesTotal != null ? props.bytesTotal : props.size) || 0;
        const percent =
          props.progress != null
            ? Math.max(0, Math.min(100, Number(props.progress) || 0))
            : transferPercent(bytesDone, bytesTotal);
        const speedBps = Number(props.speedBps) || 0;
        const etaSecs =
          props.etaSecs != null
            ? props.etaSecs
            : estimateEtaSecs(bytesDone, bytesTotal, speedBps);
        const url = props.url || null;
        const direction = props.direction || "in";
        const inProgress =
          phase === "encrypting" ||
          phase === "sending" ||
          phase === "receiving";
        const onCancel =
          typeof props.onCancel === "function" ? props.onCancel : null;
        const onDownload =
          typeof props.onDownload === "function" ? props.onDownload : null;
        // Prefer a real blob URL; also show when the parent wired onDownload
        // (it can resolve the blob from shell state even if props.url is empty).
        const canDownload =
          phase === "complete" &&
          direction === "in" &&
          (Boolean(url) || Boolean(onDownload));

        const parts = [
          phase,
          formatBytes(bytesDone) + " / " + formatBytes(bytesTotal),
          percent + "%",
        ];
        if (inProgress && speedBps >= 1) {
          parts.push(formatSpeed(speedBps));
        }
        if (inProgress && etaSecs != null && etaSecs !== "") {
          const eta = formatEta(etaSecs);
          if (eta) parts.push("~" + eta + " left");
        }
        const statusLine = parts.join(" · ");

        return tpl`
          <div class="wrap">
            <div class="name">${name}</div>
            <div class="meta">${statusLine}</div>
            ${
              inProgress
                ? tpl`
                    <div
                      class="bar"
                      role="progressbar"
                      aria-valuenow="${percent}"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    >
                      <div class="bar-fill" style="width: ${percent}%">
                        <span class="bar-pulse" aria-hidden="true"></span>
                      </div>
                    </div>
                  `
                : null
            }
            <div class="actions">
              ${
                inProgress && onCancel
                  ? tpl`
                      <dimui-button
                        .props="${{
                          label: "Cancel",
                          variant: "outlined",
                          size: "sm",
                          onClick: onCancel,
                        }}"
                      />
                    `
                  : null
              }
              ${
                canDownload
                  ? tpl`
                      <dimui-button
                        .props="${{
                          label: "Download",
                          variant: "contained",
                          size: "sm",
                          onClick: () => {
                            if (onDownload) onDownload();
                            else if (url) {
                              const a = document.createElement("a");
                              a.href = url;
                              a.download = name;
                              a.rel = "noopener";
                              document.body.appendChild(a);
                              a.click();
                              document.body.removeChild(a);
                            }
                          },
                        }}"
                      />
                    `
                  : null
              }
            </div>
          </div>
        `;
      },
    });

    return {
      FileTransferProgress,
      formatBytes,
      formatSpeed,
      formatEta,
      transferPercent,
      estimateEtaSecs,
    };
  },
);
