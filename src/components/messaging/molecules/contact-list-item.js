BP.module(
  "dimui/components/messaging/molecules/contact-list-item",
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

      .name {
        font-weight: 600;
        font-size: 0.9375rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .handle {
        margin-top: 0.125rem;
        font-size: 0.8125rem;
        color: var(--dimui-color-text-muted);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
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

    const ContactListItem = define({
      tag: "dimui-contact-list-item",
      component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
        style(styles);
        scope({ Avatar });

        const id = props.id;
        const name = props.name || "Contact";
        const handle = props.handle || "";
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
              <div class="name">${name}</div>
              ${
                handle
                  ? tpl`<div class="handle">@${handle.replace(/^@/, "")}</div>`
                  : null
              }
            </div>
          </button>
        `;
      },
    });

    return { ContactListItem };
  },
);
