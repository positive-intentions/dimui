BP.module(
  "dimui/stories/messaging/chat-list-item",
  [
    "dimui/components/messaging/molecules/chat-list-item",
    "dimui/stories/pad",
  ],
  function (itemMod, pad) {
    const { html } = Dim;
    const { ChatListItem } = itemMod;
    const { StoryPad } = pad;
    void ChatListItem;
    void StoryPad;

    const __default = { title: "Messaging/Chat list item" };

    const Default = {
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-chat-list-item
              .props="${{
                id: "alex",
                name: "Alex Morgan",
                preview: "See you at 3?",
                time: "2:14 PM",
                unread: 2,
                online: true,
                selected: false,
                onClick: () => {},
              }}"
            ></dimui-chat-list-item>`,
          }}"
        />`,
    };

    const Selected = {
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-chat-list-item
              .props="${{
                id: "bo",
                name: "Bo Chen",
                preview: "Thanks!",
                time: "Yesterday",
                unread: 0,
                selected: true,
                onClick: () => {},
              }}"
            ></dimui-chat-list-item>`,
          }}"
        />`,
    };

    return { Default, Selected, default: __default };
  },
);
