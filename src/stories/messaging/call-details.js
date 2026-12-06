BP.module(
  "dimui/stories/messaging/call-details",
  [
    "dimui/components/messaging/organisms/call-details",
    "dimui/stories/pad",
  ],
  function (detailsMod, pad) {
    const { html } = Dim;
    const { CallDetails } = detailsMod;
    const { StoryPad } = pad;
    void CallDetails;
    void StoryPad;

    const voiceCall = {
      id: "c1",
      peerId: "alex",
      name: "Alex Morgan",
      kind: "voice",
      direction: "incoming",
      time: "Today 10:02",
      duration: "4:12",
    };

    const videoCall = {
      id: "c2",
      peerId: "bo",
      name: "Bo Chen",
      kind: "video",
      direction: "outgoing",
      time: "Yesterday",
      duration: "12:01",
    };

    const missedCall = {
      id: "c3",
      peerId: "cara",
      name: "Cara Diaz",
      kind: "voice",
      direction: "missed",
      time: "Mon 9:41",
      duration: "",
    };

    const __default = { title: "Messaging/Call details" };

    const Default = {
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-call-details
            .props="${{
              call: voiceCall,
              onBack: () => {},
              onMessage: () => {},
              onCallBack: () => {},
            }}"
          ></dimui-call-details>
        </div>`,
    };

    const Video = {
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-call-details
            .props="${{
              call: videoCall,
              onBack: () => {},
              onMessage: () => {},
              onCallBack: () => {},
            }}"
          ></dimui-call-details>
        </div>`,
    };

    const Missed = {
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-call-details
            .props="${{
              call: missedCall,
              onBack: () => {},
              onMessage: () => {},
              onCallBack: () => {},
            }}"
          ></dimui-call-details>
        </div>`,
    };

    const Empty = {
      render: () =>
        html`<div style="height:100%;min-height:320px">
          <dimui-call-details
            .props="${{
              call: null,
              onBack: () => {},
              onMessage: () => {},
              onCallBack: () => {},
            }}"
          ></dimui-call-details>
        </div>`,
    };

    return { Default, Video, Missed, Empty, default: __default };
  },
);
