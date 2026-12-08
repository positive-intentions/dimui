BP.module(
  "dimui/components/messaging/templates/list-split",
  ["dimui/lib/messaging/tokens"],
  function (tokens) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;

    const styles = css`
      ${messagingTokens}

      :host {
        display: flex;
        flex-direction: column;
        flex: 1;
        height: 100%;
        min-height: 0;
        width: 100%;
      }

      .split {
        display: flex;
        flex: 1;
        height: 100%;
        min-height: 0;
        width: 100%;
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

      @media (min-width: 901px) {
        .split {
          align-items: stretch;
        }

        .list {
          width: 38%;
          max-width: 420px;
          flex-shrink: 0;
          align-self: stretch;
          min-height: 100%;
          height: 100%;
        }

        .split.on-detail .list {
          display: flex;
        }

        .split.on-detail .detail {
          display: flex;
        }

        .detail {
          display: flex;
          align-self: stretch;
          min-height: 100%;
          height: 100%;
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
