BP.module(
  "dimui/components/atoms/file-transfer-progress",
  [
    "dimui/theme",
    "dimui/components/atoms/button",
    "dimui/components/atoms/icon-button",
  ],
  function (theme, button, iconButton) {
    const { define, html, css, useStyle, useScope } = Dim;
    const { themeTokens } = theme;
    const { Button } = button;
    const { IconButton } = iconButton;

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

    function isImageMime(mime) {
      const m = String(mime || "").toLowerCase();
      return m.indexOf("image/") === 0;
    }

    // Camera rolls often omit File.type; fall back to common image extensions.
    function isImageName(name) {
      const n = String(name || "").toLowerCase();
      const dot = n.lastIndexOf(".");
      if (dot < 0) return false;
      const ext = n.slice(dot + 1);
      return (
        ext === "png" ||
        ext === "jpg" ||
        ext === "jpeg" ||
        ext === "gif" ||
        ext === "webp" ||
        ext === "svg" ||
        ext === "avif" ||
        ext === "bmp" ||
        ext === "ico" ||
        ext === "heic" ||
        ext === "heif"
      );
    }

    function isImageAttachment(mime, name) {
      return isImageMime(mime) || isImageName(name);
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
      button.trigger {
        appearance: none;
        border: none;
        background: transparent;
        padding: 0;
        margin: 0;
        cursor: pointer;
        display: block;
        line-height: 0;
        border-radius: var(--dimui-radius-md, 8px);
        overflow: hidden;
        align-self: flex-start;
        max-width: 220px;
      }
      button.trigger:focus-visible {
        outline: 2px solid var(--dimui-color-focus, #029cfd);
        outline-offset: 2px;
      }
      .thumb {
        display: block;
        width: 100%;
        max-width: 220px;
        max-height: 180px;
        object-fit: cover;
        border-radius: var(--dimui-radius-md, 8px);
      }
      .fs {
        position: fixed;
        inset: 0;
        z-index: 1300;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(0, 0, 0, 0.85);
        padding: 1rem;
        box-sizing: border-box;
      }
      .fs-close {
        position: absolute;
        top: 0.75rem;
        right: 0.75rem;
        z-index: 1;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.4);
        color: #fff;
      }
      .fs-card {
        appearance: none;
        border: none;
        cursor: pointer;
        max-width: min(92vw, 920px);
        max-height: min(90vh, 920px);
        overflow: hidden;
        border-radius: var(--dimui-radius-lg, 12px);
        background: transparent;
        padding: 0;
        box-sizing: border-box;
        line-height: 0;
      }
      .fs-img {
        display: block;
        max-width: min(92vw, 920px);
        max-height: min(90vh, 920px);
        width: auto;
        height: auto;
        object-fit: contain;
        border-radius: var(--dimui-radius-lg, 12px);
      }
    `;

    const FileTransferProgress = define({
      tag: "dimui-file-transfer-progress",
      component: (
        props,
        {
          html: tpl,
          useStyle: style,
          useScope: scope,
          useState: state,
          useEffect: effect,
          useRef: ref,
        },
      ) => {
        style(styles);
        scope({ Button, IconButton });

        const name = String(props.name || props.fileName || "file.bin");
        const mime = String(props.mime || "");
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

        const [fullscreen, setFullscreen] = state(false);
        const [imgBroken, setImgBroken] = state(false);
        const dialogRef = ref();
        const canPreview =
          Boolean(url) && isImageAttachment(mime, name) && !imgBroken;

        effect(() => {
          if (!fullscreen) return undefined;
          var node = dialogRef.current;
          if (node && typeof node.focus === "function") {
            try {
              node.focus();
            } catch (e) {}
          }
          var onKey = function (ev) {
            if (ev.key === "Escape") {
              ev.preventDefault();
              setFullscreen(false);
            }
          };
          document.addEventListener("keydown", onKey);
          return function () {
            document.removeEventListener("keydown", onKey);
          };
        }, [fullscreen]);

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

        const closeFs = (ev) => {
          if (ev && typeof ev.stopPropagation === "function") {
            ev.stopPropagation();
          }
          setFullscreen(false);
        };

        const onImgError = () => {
          setImgBroken(true);
          setFullscreen(false);
        };

        return tpl`
          <div class="wrap">
            ${
              canPreview
                ? tpl`
                    <button
                      type="button"
                      class="trigger"
                      title="Tap to enlarge"
                      aria-label="Tap to enlarge image"
                      @click=${() => setFullscreen(true)}
                    >
                      <img
                        class="thumb"
                        src="${url}"
                        alt="${name}"
                        @error=${onImgError}
                      />
                    </button>
                  `
                : null
            }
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
            ${
              canPreview && fullscreen
                ? tpl`
                    <div
                      class="fs"
                      role="dialog"
                      aria-modal="true"
                      aria-label="Image fullscreen"
                      tabindex="0"
                      ref=${dialogRef}
                      @click=${() => setFullscreen(false)}
                    >
                      <div class="fs-close" @click=${closeFs}>
                        <dimui-icon-button
                          .props="${{
                            name: "close",
                            label: "Close",
                            title: "Close",
                            onClick: closeFs,
                          }}"
                        />
                      </div>
                      <button
                        type="button"
                        class="fs-card"
                        title="Tap to close"
                        aria-label="Tap to close image"
                        @click=${closeFs}
                      >
                        <img
                          class="fs-img"
                          src="${url}"
                          alt="${name}"
                          @error=${onImgError}
                        />
                      </button>
                    </div>
                  `
                : null
            }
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
      isImageMime,
      isImageName,
      isImageAttachment,
    };
  },
);
