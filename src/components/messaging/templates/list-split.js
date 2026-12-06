BP.module(
  "dimui/components/messaging/templates/list-split",
  ["dimui/lib/messaging/tokens"],
  function (tokens) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;

    const styles = css`
      ${messagingTokens}

      :host {
        display: block;
        height: 100%;
        min-height: 0;
      }

      .split {
        display: flex;
        height: 100%;
        min-height: 0;
        background: var(--dimui-color-bg);
        color: var(--dimui-color-text);
      }

      .list {
        width: 100%;
        min-width: 0;
        min-height: 0;
        display: flex;
        flex-direction: column;
        border-right: 1px solid var(--dimui-color-border);
      }

      .detail {
        display: none;
        flex: 1;
        min-width: 0;
        min-height: 0;
        flex-direction: column;
      }

      .split.on-detail .list {
        display: none;
      }

      .split.on-detail .detail {
        display: flex;
      }

      @media (min-width: 769px) {
        .list {
          width: 38%;
          max-width: 420px;
          flex-shrink: 0;
        }

        .split.on-detail .list {
          display: flex;
        }

        .split.on-detail .detail {
          display: flex;
        }

        .detail {
          display: flex;
        }

        .split:not(.on-detail) .detail {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }
    `;

    const ListSplit = define({
      tag: "dimui-list-split",
      component: (props, { html: tpl, useStyle: style }) => {
        style(styles);

        const onDetail = Boolean(props.onDetail);
        // Prefer light-DOM slots so nested custom elements stay in the
        // parent's template scope (TemplateResults inside .props objects
        // do not reliably upgrade under DimTest.mount).
        const list = props.list;
        const detail = props.detail;
        const empty = props.empty;
        const hasPropPanes = list != null || detail != null || empty != null;

        return tpl`
          <div class="split${onDetail ? " on-detail" : ""}">
            <div class="list">
              ${hasPropPanes ? list : tpl`<slot name="list"></slot>`}
            </div>
            <div class="detail">
              ${
                hasPropPanes
                  ? onDetail
                    ? detail
                    : empty
                  : tpl`<slot name="detail"></slot>`
              }
            </div>
          </div>
        `;
      },
    });

    return { ListSplit };
  },
);
