BP.module(
  "dimui/stories/messaging/call-list",
  ["dimui/components/messaging/organisms/call-list"],
  function (listMod) {
    const { html } = Dim;
    const { CallList } = listMod;
    void CallList;

    const items = [
      {
        id: "c1",
        peerId: "alex",
        name: "Alex Morgan",
        kind: "voice",
        direction: "incoming",
        time: "Today 10:02",
        duration: "4:12",
      },
      {
        id: "c2",
        peerId: "bo",
        name: "Bo Chen",
        kind: "video",
        direction: "outgoing",
        time: "Yesterday",
        duration: "12:01",
      },
      {
        id: "c3",
        peerId: "cara",
        name: "Cara Diaz",
        kind: "voice",
        direction: "missed",
        time: "Mon 9:41",
        duration: "",
      },
    ];

    const __default = { title: "Messaging/Call list" };

    const Default = {
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-call-list
            .props="${{
              items,
              selectedId: "c1",
              onSelect: () => {},
            }}"
          ></dimui-call-list>
        </div>`,
    };

    const Empty = {
      render: () =>
        html`<div style="height:100%;min-height:320px">
          <dimui-call-list
            .props="${{
              items: [],
              selectedId: null,
              onSelect: () => {},
            }}"
          ></dimui-call-list>
        </div>`,
    };

    return { Default, Empty, default: __default };
  },
);
