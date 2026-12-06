BP.module(
  "dimui/stories/messaging/chat-list",
  ["dimui/components/messaging/organisms/chat-list"],
  function (listMod) {
    const { html } = Dim;
    const { ChatList } = listMod;
    void ChatList;

    const items = [
      {
        id: "alex",
        name: "Alex Morgan",
        preview: "See you at 3?",
        time: "2:14 PM",
        unread: 2,
        online: true,
      },
      {
        id: "bo",
        name: "Bo Chen",
        preview: "Thanks!",
        time: "Yesterday",
        unread: 0,
      },
      {
        id: "cara",
        name: "Cara Diaz",
        preview: "File received",
        time: "Mon",
        unread: 1,
      },
    ];

    const __default = { title: "Messaging/Chat list" };

    const Default = {
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-chat-list
            .props="${{
              items,
              selectedId: "alex",
              onSelect: () => {},
              onNewChat: () => {},
            }}"
          ></dimui-chat-list>
        </div>`,
    };

    const Empty = {
      render: () =>
        html`<div style="height:100%;min-height:320px">
          <dimui-chat-list
            .props="${{
              items: [],
              onSelect: () => {},
              onNewChat: () => {},
            }}"
          ></dimui-chat-list>
        </div>`,
    };

    return { Default, Empty, default: __default };
  },
);
