BP.module(
  "dimui/components/messaging/molecules/chat-list-item",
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
        padding: 0.75rem 1rem;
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

      .body {
        flex: 1;
        min-width: 0;
      }

      .top {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.5rem;
      }

      .name {
        font-weight: 600;
        font-size: 0.9375rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .time {
        font-size: 0.75rem;
        color: var(--dimui-color-text-muted);
        flex-shrink: 0;
      }

      .preview {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-top: 0.125rem;
      }

      .preview-text {
        flex: 1;
        min-width: 0;
        font-size: 0.8125rem;
        color: var(--dimui-color-text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .unread {
        background: var(--dimui-color-primary);
        color: var(--dimui-color-on-primary, #fff);
        font-size: 0.6875rem;
        font-weight: 700;
        min-width: 18px;
        height: 18px;
        border-radius: 9px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0 5px;
        flex-shrink: 0;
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

    const ChatListItem = define({
      tag: "dimui-chat-list-item",
      component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
        style(styles);
        scope({ Avatar });

        const id = props.id;
        const name = props.name || "Chat";
        const preview = props.preview || "";
        const time = props.time || "";
        const unread = Number(props.unread) || 0;
        const selected = Boolean(props.selected);
        const online = Boolean(props.online);
        const onClick =
          typeof props.onClick === "function" ? props.onClick : () => {};

        return tpl`
          <button
            type="button"
            class="row${selected ? " selected" : ""}"
            @click="${() => onClick(id)}"
          >
            <dimui-avatar
              .props="${{
                label: initialsFrom(name),
                size: "md",
                online,
              }}"
            />
            <div class="body">
              <div class="top">
                <span class="name">${name}</span>
                <span class="time">${time}</span>
              </div>
              <div class="preview">
                <span class="preview-text">${preview}</span>
                ${
                  unread > 0
                    ? tpl`<span class="unread">${String(unread)}</span>`
                    : null
                }
              </div>
            </div>
          </button>
        `;
      },
    });

    return { ChatListItem };
  },
);
