BP.module(
  "dimui/stories/messaging/call-list-item",
  [
    "dimui/components/messaging/molecules/call-list-item",
    "dimui/stories/pad",
  ],
  function (itemMod, pad) {
    const { html } = Dim;
    const { CallListItem } = itemMod;
    const { StoryPad } = pad;
    void CallListItem;
    void StoryPad;

    const __default = { title: "Messaging/Call list item" };

    const IncomingVoice = {
      name: "Incoming voice",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-call-list-item
              .props="${{
                id: "c1",
                name: "Alex Morgan",
                kind: "voice",
                direction: "incoming",
                time: "Today 10:02",
                duration: "4:12",
                selected: false,
                onClick: () => {},
              }}"
            ></dimui-call-list-item>`,
          }}"
        />`,
    };

    const OutgoingVideo = {
      name: "Outgoing video",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-call-list-item
              .props="${{
                id: "c2",
                name: "Bo Chen",
                kind: "video",
                direction: "outgoing",
                time: "Yesterday",
                duration: "12:01",
                selected: true,
                onClick: () => {},
              }}"
            ></dimui-call-list-item>`,
          }}"
        />`,
    };

    const Missed = {
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-call-list-item
              .props="${{
                id: "c3",
                name: "Cara Diaz",
                kind: "voice",
                direction: "missed",
                time: "Mon 9:41",
                duration: "",
                onClick: () => {},
              }}"
            ></dimui-call-list-item>`,
          }}"
        />`,
    };

    return { IncomingVoice, OutgoingVideo, Missed, default: __default };
  },
);
