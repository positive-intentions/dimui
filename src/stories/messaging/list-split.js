BP.module(
  "dimui/stories/messaging/list-split",
  [
    "dimui/components/messaging/templates/list-split",
    "dimui/components/messaging/organisms/chat-list",
  ],
  function (splitMod, chatListMod) {
    const { html } = Dim;
    const { ListSplit } = splitMod;
    const { ChatList } = chatListMod;
    void ListSplit;
    void ChatList;

    const items = [
      {
        id: "alex",
        name: "Alex Morgan",
        preview: "Hi",
        time: "2:14 PM",
        unread: 1,
      },
      { id: "bo", name: "Bo Chen", preview: "Ok", time: "Mon", unread: 0 },
    ];

    const __default = { title: "Messaging/List split" };

    const Index = {
      name: "List only",
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-list-split .props="${{ onDetail: false }}">
            <div slot="list" style="height:100%">
              <dimui-chat-list
                .props="${{
                  items,
                  selectedId: null,
                  onSelect: () => {},
                  onNewChat: () => {},
                }}"
              ></dimui-chat-list>
            </div>
            <div slot="detail">
              <div style="padding:2rem;color:#94a3b8">Select a chat</div>
            </div>
          </dimui-list-split>
        </div>`,
    };

    const WithDetail = {
      name: "With detail",
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-list-split .props="${{ onDetail: true }}">
            <div slot="list" style="height:100%">
              <dimui-chat-list
                .props="${{
                  items,
                  selectedId: "alex",
                  onSelect: () => {},
                  onNewChat: () => {},
                }}"
              ></dimui-chat-list>
            </div>
            <div slot="detail">
              <div style="padding:2rem">Thread pane</div>
            </div>
          </dimui-list-split>
        </div>`,
    };

    return { Index, WithDetail, default: __default };
  },
);
