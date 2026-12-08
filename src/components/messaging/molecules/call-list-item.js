BP.module(
  "dimui/components/messaging/molecules/call-list-item",
  [
    "dimui/lib/messaging/tokens",
    "dimui/components/atoms/avatar",
  ],
  function (tokens, avatar) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;
    const { Avatar } = avatar;

    const styles = css`
      ${messagingTokens}

      :host {
        display: block;
        height: auto;
        min-height: 0;
        width: 100%;
      }

      button.row {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        width: 100%;
        padding: 0.875rem 1rem;
        border: none;
        border-bottom: 1px solid var(--dimui-color-border);
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }

      button.row:hover {
        background: var(--dimui-color-surface-hover);
      }

      button.row.selected {
        background: color-mix(
          in srgb,
          var(--dimui-color-primary) 12%,
          transparent
        );
      }

      button.row.missed .name {
        color: var(--dimui-color-danger);
      }

      .body {
        flex: 1;
        min-width: 0;
      }

      .name {
        font-weight: 600;
        font-size: 0.9375rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .meta {
        margin-top: 0.125rem;
        font-size: 0.8125rem;
        color: var(--dimui-color-text-muted);
      }

      .side {
        text-align: right;
        flex-shrink: 0;
      }

      .time {
        font-size: 0.75rem;
        color: var(--dimui-color-text-muted);
      }

      .duration {
        margin-top: 0.125rem;
        font-size: 0.75rem;
        color: var(--dimui-color-text-muted);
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

    const CallListItem = define({
      tag: "dimui-call-list-item",
      component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
        style(styles);
        scope({ Avatar });

        const id = props.id;
        const name = props.name || "Call";
        const kind = props.kind === "video" ? "video" : "voice";
        const direction = props.direction || "outgoing";
        const time = props.time || "";
        const duration = props.duration || "";
        const selected = Boolean(props.selected);
        const onClick =
          typeof props.onClick === "function" ? props.onClick : () => {};

        const rowClass =
          "row" +
          (selected ? " selected" : "") +
          (direction === "missed" ? " missed" : "");

        return tpl`
          <button
            type="button"
            class="${rowClass}"
            @click="${() => onClick(id)}"
          >
            <dimui-avatar
              .props="${{
                label: initialsFrom(name),
                size: "md",
              }}"
            />
            <div class="body">
              <div class="name">${name}</div>
              <div class="meta">
                ${directionLabel(direction)} · ${kind === "video" ? "Video" : "Voice"}
              </div>
            </div>
            <div class="side">
              <div class="time">${time}</div>
              ${duration ? tpl`<div class="duration">${duration}</div>` : null}
            </div>
          </button>
        `;
      },
    });

    return { CallListItem };
  },
);
