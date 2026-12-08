BP.module(
  "dimui/components/messaging/organisms/call-list",
  [
    "dimui/lib/messaging/tokens",
    "dimui/components/atoms/empty-state",
    "dimui/components/messaging/molecules/call-list-item",
  ],
  function (tokens, empty, listItem) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;
    const { EmptyState } = empty;
    const { CallListItem } = listItem;

    const styles = css`
      ${messagingTokens}

      :host {
        display: flex;
        flex-direction: column;
        flex: 1;
        height: 100%;
        min-height: 0;
      }

      .pane {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        background: var(--dimui-color-surface);
        color: var(--dimui-color-text);
      }

      .header {
        padding: 1rem 1rem 0.75rem;
        border-bottom: 1px solid var(--dimui-color-border);
        flex-shrink: 0;
      }

      .title {
        margin: 0;
        font-size: 1.25rem;
        font-weight: 600;
      }

      .subtitle {
        margin: 0.25rem 0 0;
        font-size: 0.8125rem;
        color: var(--dimui-color-text-muted);
      }

      .rows {
        flex: 1;
        min-height: 0;
        overflow: auto;
      }
    `;

    const CallList = define({
      tag: "dimui-call-list",
      component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
        style(styles);
        scope({ EmptyState, CallListItem });

        const title = props.title || "Calls";
        const items = Array.isArray(props.items) ? props.items : [];
        const selectedId = props.selectedId;
        const onSelect =
          typeof props.onSelect === "function" ? props.onSelect : () => {};

        return tpl`
          <div class="pane">
            <div class="header">
              <h2 class="title">${title}</h2>
              <p class="subtitle">Recent call history</p>
            </div>
            <div class="rows">
              ${
                items.length === 0
                  ? tpl`
                      <dimui-empty-state
                        .props="${{
                          title: "No calls yet",
                          hint: "Voice and video calls will show up here.",
                        }}"
                      />
                    `
                  : items.map(
                      (item) => tpl`
                        <dimui-call-list-item
                          .props="${{
                            id: item.id,
                            name: item.name,
                            kind: item.kind,
                            direction: item.direction,
                            time: item.time,
                            duration: item.duration,
                            selected: item.id === selectedId,
                            onClick: onSelect,
                          }}"
                        />
                      `,
                    )
              }
            </div>
          </div>
        `;
      },
    });

    return { CallList };
  },
);
