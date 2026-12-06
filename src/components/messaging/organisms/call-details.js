BP.module(
  "dimui/components/messaging/organisms/call-details",
  [
    "dimui/lib/messaging/tokens",
    "dimui/components/atoms/avatar",
    "dimui/components/atoms/button",
    "dimui/components/atoms/empty-state",
    "dimui/components/atoms/icon-button",
  ],
  function (tokens, avatar, button, empty, iconButton) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;
    const { Avatar } = avatar;
    const { Button } = button;
    const { EmptyState } = empty;
    const { IconButton } = iconButton;

    const styles = css`
      ${messagingTokens}

      :host {
        display: block;
        height: 100%;
        min-height: 0;
      }

      .page {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        background: var(--dimui-color-bg);
        color: var(--dimui-color-text);
      }

      .toolbar {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.65rem 0.75rem;
        border-bottom: 1px solid var(--dimui-color-border);
        background: var(--dimui-color-surface-2);
        flex-shrink: 0;
      }

      .toolbar-title {
        flex: 1;
        font-weight: 650;
        font-size: 1rem;
      }

      .body {
        flex: 1;
        min-height: 0;
        overflow: auto;
        padding: 1.5rem 1.25rem;
      }

      .hero {
        text-align: center;
        padding: 1rem 0 1.5rem;
      }

      .avatar-wrap {
        display: flex;
        justify-content: center;
        margin-bottom: 1rem;
      }

      .name {
        margin: 0 0 0.25rem;
        font-size: 1.375rem;
        font-weight: 600;
      }

      .meta {
        margin: 0;
        color: var(--dimui-color-text-muted);
        font-size: 0.875rem;
      }

      .info {
        padding: 0.5rem 0 1.25rem;
      }

      .info-row {
        padding: 0.875rem 0;
        border-bottom: 1px solid var(--dimui-color-border);
      }

      .info-label {
        font-size: 0.75rem;
        color: var(--dimui-color-text-muted);
        margin-bottom: 0.25rem;
      }

      .info-value {
        font-size: 0.9375rem;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        justify-content: center;
      }
    `;

    function initialsFrom(name) {
      return (
        String(name || "")
          .split(/\s+/)
          .map((p) => p[0] || "")
          .join("")
          .slice(0, 2)
          .toUpperCase() || "?"
      );
    }

    function directionLabel(direction) {
      if (direction === "missed") return "Missed";
      if (direction === "incoming") return "Incoming";
      return "Outgoing";
    }

    const CallDetails = define({
      tag: "dimui-call-details",
      component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
        style(styles);
        scope({ Avatar, Button, EmptyState, IconButton });

        const call = props.call;
        const onBack =
          typeof props.onBack === "function" ? props.onBack : () => {};
        const onMessage =
          typeof props.onMessage === "function" ? props.onMessage : () => {};
        const onCallBack =
          typeof props.onCallBack === "function" ? props.onCallBack : () => {};

        if (!call || typeof call !== "object") {
          return tpl`
            <div class="page">
              <div class="toolbar">
                <dimui-icon-button
                  .props="${{
                    name: "arrowLeft",
                    label: "Back",
                    onClick: onBack,
                  }}"
                />
                <div class="toolbar-title">Call</div>
              </div>
              <dimui-empty-state
                .props="${{
                  title: "No call",
                  hint: "Select a call from the list.",
                }}"
              />
            </div>
          `;
        }

        const name = call.name || "Call";
        const kind = call.kind === "video" ? "video" : "voice";
        const direction = call.direction || "outgoing";

        return tpl`
          <div class="page">
            <div class="toolbar">
              <dimui-icon-button
                .props="${{
                  name: "arrowLeft",
                  label: "Back",
                  onClick: onBack,
                }}"
              />
              <div class="toolbar-title">Call details</div>
            </div>
            <div class="body">
              <div class="hero">
                <div class="avatar-wrap">
                  <dimui-avatar
                    .props="${{
                      label: initialsFrom(name),
                      size: "xl",
                    }}"
                  />
                </div>
                <h2 class="name">${name}</h2>
                <p class="meta">
                  ${directionLabel(direction)} · ${kind === "video" ? "Video" : "Voice"}
                </p>
              </div>
              <div class="info">
                ${
                  call.time
                    ? tpl`
                        <div class="info-row">
                          <div class="info-label">When</div>
                          <div class="info-value">${call.time}</div>
                        </div>
                      `
                    : null
                }
                ${
                  call.duration
                    ? tpl`
                        <div class="info-row">
                          <div class="info-label">Duration</div>
                          <div class="info-value">${call.duration}</div>
                        </div>
                      `
                    : null
                }
              </div>
              <div class="actions">
                <dimui-button
                  .props="${{
                    label: "Message",
                    variant: "outlined",
                    onClick: () => onMessage(call),
                  }}"
                />
                <dimui-button
                  .props="${{
                    label: kind === "video" ? "Video call" : "Voice call",
                    onClick: () => onCallBack(call),
                  }}"
                />
              </div>
            </div>
          </div>
        `;
      },
    });

    return { CallDetails };
  },
);
