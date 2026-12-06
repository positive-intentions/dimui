BP.module(
  "dimui/stories/messaging/contact-list-item",
  [
    "dimui/components/messaging/molecules/contact-list-item",
    "dimui/stories/pad",
  ],
  function (itemMod, pad) {
    const { html } = Dim;
    const { ContactListItem } = itemMod;
    const { StoryPad } = pad;
    void ContactListItem;
    void StoryPad;

    const __default = { title: "Messaging/Contact list item" };

    const Default = {
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-contact-list-item
              .props="${{
                id: "alex",
                name: "Alex Morgan",
                handle: "alex",
                online: true,
                selected: false,
                onClick: () => {},
              }}"
            ></dimui-contact-list-item>`,
          }}"
        />`,
    };

    const Selected = {
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-contact-list-item
              .props="${{
                id: "bo",
                name: "Bo Chen",
                handle: "bo",
                online: false,
                selected: true,
                onClick: () => {},
              }}"
            ></dimui-contact-list-item>`,
          }}"
        />`,
    };

    return { Default, Selected, default: __default };
  },
);
