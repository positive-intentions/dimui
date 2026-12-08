BP.module(
  "dimui/components/messaging/organisms/contact-list",
  [
    "dimui/lib/messaging/tokens",
    "dimui/components/molecules/search-field",
    "dimui/components/atoms/empty-state",
    "dimui/components/atoms/fab",
    "dimui/components/messaging/molecules/contact-list-item",
  ],
  function (tokens, searchField, empty, fab, listItem) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;
    const { SearchField } = searchField;
    const { EmptyState } = empty;
    const { Fab } = fab;
    const { ContactListItem } = listItem;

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
        position: relative;
      }

      .header {
        padding: 1rem 1rem 0.5rem;
        flex-shrink: 0;
      }

      .title {
        margin: 0 0 0.75rem;
        font-size: 1.25rem;
        font-weight: 600;
      }

      .search {
        margin-bottom: 0.5rem;
      }

      .rows {
        flex: 1;
        min-height: 0;
        overflow: auto;
      }

      .fab-wrap {
        position: absolute;
        right: 1.25rem;
        bottom: 1.25rem;
      }
    `;

    const ContactList = define({
      tag: "dimui-contact-list",
      component: (
        props,
        {
          html: tpl,
          useState: state,
          useStyle: style,
          useScope: scope,
        },
      ) => {
        style(styles);
        scope({ SearchField, EmptyState, Fab, ContactListItem });

        const title = props.title || "Contacts";
        const items = Array.isArray(props.items) ? props.items : [];
        const selectedId = props.selectedId;
        const queryProp = props.query;
        const onSelect =
          typeof props.onSelect === "function" ? props.onSelect : () => {};
        const onAdd =
          typeof props.onAdd === "function" ? props.onAdd : () => {};
        const onQueryChange =
          typeof props.onQueryChange === "function"
            ? props.onQueryChange
            : null;

        const [localQuery, setLocalQuery] = state("");
        const query =
          queryProp != null ? String(queryProp) : localQuery;
        const setQuery = (value) => {
          if (onQueryChange) onQueryChange(value);
          else setLocalQuery(value);
        };

        const filtered = items.filter((item) => {
          if (!query) return true;
          const q = query.toLowerCase();
          return (
            String(item.name || "")
              .toLowerCase()
              .indexOf(q) >= 0 ||
            String(item.handle || "")
              .toLowerCase()
              .indexOf(q) >= 0
          );
        });

        return tpl`
          <div class="pane">
            <div class="header">
              <h2 class="title">${title}</h2>
              <div class="search">
                <dimui-search-field
                  .props="${{
                    value: query,
                    placeholder: "Search contacts",
                    onInput: setQuery,
                  }}"
                />
              </div>
            </div>
            <div class="rows">
              ${
                filtered.length === 0
                  ? tpl`
                      <dimui-empty-state
                        .props="${{
                          title: items.length
                            ? "No matches"
                            : "No contacts yet",
                          hint: items.length
                            ? "Try a different search."
                            : "Add a contact to pair with someone.",
                        }}"
                      />
                    `
                  : filtered.map(
                      (item) => tpl`
                        <dimui-contact-list-item
                          .props="${{
                            id: item.id,
                            name: item.name,
                            handle: item.handle,
                            online: item.online,
                            selected: item.id === selectedId,
                            onClick: onSelect,
                          }}"
                        />
                      `,
                    )
              }
            </div>
            <div class="fab-wrap">
              <dimui-fab
                .props="${{
                  name: "plus",
                  label: "Add contact",
                  onClick: onAdd,
                }}"
              />
            </div>
          </div>
        `;
      },
    });

    return { ContactList };
  },
);
