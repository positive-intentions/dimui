BP.module(
  "dimui/components/messaging/organisms/chat-list",
  [
    "dimui/lib/messaging/tokens",
    "dimui/components/molecules/search-field",
    "dimui/components/atoms/chip",
    "dimui/components/atoms/empty-state",
    "dimui/components/atoms/fab",
    "dimui/components/messaging/molecules/chat-list-item",
  ],
  function (tokens, searchField, chip, empty, fab, listItem) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;
    const { SearchField } = searchField;
    const { Chip } = chip;
    const { EmptyState } = empty;
    const { Fab } = fab;
    const { ChatListItem } = listItem;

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
        margin-bottom: 0.75rem;
      }

      .filters {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin-bottom: 0.35rem;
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

    const ChatList = define({
      tag: "dimui-chat-list",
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
        scope({ SearchField, Chip, EmptyState, Fab, ChatListItem });

        const title = props.title || "Chats";
        const items = Array.isArray(props.items) ? props.items : [];
        const selectedId = props.selectedId;
        const queryProp = props.query;
        const filterProp = props.filter;
        const onSelect =
          typeof props.onSelect === "function" ? props.onSelect : () => {};
        const onNewChat =
          typeof props.onNewChat === "function" ? props.onNewChat : () => {};
        const onQueryChange =
          typeof props.onQueryChange === "function"
            ? props.onQueryChange
            : null;
        const onFilterChange =
          typeof props.onFilterChange === "function"
            ? props.onFilterChange
            : null;

        const [localQuery, setLocalQuery] = state("");
        const [localFilter, setLocalFilter] = state("all");
        const query =
          queryProp != null ? String(queryProp) : localQuery;
        const filter =
          filterProp != null ? String(filterProp) : localFilter;

        const setQuery = (value) => {
          if (onQueryChange) onQueryChange(value);
          else setLocalQuery(value);
        };
        const setFilter = (value) => {
          if (onFilterChange) onFilterChange(value);
          else setLocalFilter(value);
        };

        const filtered = items.filter((item) => {
          if (filter === "unread" && !(Number(item.unread) > 0)) return false;
          if (!query) return true;
          const q = query.toLowerCase();
          return (
            String(item.name || "")
              .toLowerCase()
              .indexOf(q) >= 0 ||
            String(item.preview || "")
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
                    placeholder: "Search chats",
                    onInput: setQuery,
                  }}"
                />
              </div>
              <div class="filters">
                <dimui-chip
                  .props="${{
                    label: "All",
                    selected: filter === "all",
                    onClick: () => setFilter("all"),
                  }}"
                />
                <dimui-chip
                  .props="${{
                    label: "Unread",
                    selected: filter === "unread",
                    onClick: () => setFilter("unread"),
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
                          title: items.length ? "No matches" : "No chats yet",
                          hint: items.length
                            ? "Try a different search."
                            : "Start a chat to pair with someone.",
                        }}"
                      />
                    `
                  : filtered.map(
                      (item) => tpl`
                        <dimui-chat-list-item
                          .props="${{
                            id: item.id,
                            name: item.name,
                            preview: item.preview,
                            time: item.time,
                            unread: item.unread,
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
                  name: "pencil",
                  label: "New chat",
                  onClick: onNewChat,
                }}"
              />
            </div>
          </div>
        `;
      },
    });

    return { ChatList };
  },
);
