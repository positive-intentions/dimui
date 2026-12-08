BP.module(
  "dimui/stories/messaging/file-transfer",
  [
    "dimui/components/messaging/molecules/message-bubble",
    "dimui/components/atoms/file-transfer-progress",
    "dimui/stories/pad",
  ],
  function (bubbleMod, progressMod, pad) {
    const { html } = Dim;
    const { MessageBubble } = bubbleMod;
    const { FileTransferProgress } = progressMod;
    const { StoryPad } = pad;
    void MessageBubble;
    void FileTransferProgress;
    void StoryPad;

    const now = new Date().toISOString();

    const __default = {
      title: "Messaging/File transfer",
    };

    const InBubbles = {
      name: "In bubbles",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`
              <dimui-message-bubble
                .props="${{
                  message: {
                    id: "f-out",
                    direction: "out",
                    kind: "file",
                    body: "deck.pdf",
                    status: "sent",
                    createdAt: now,
                    attachment: {
                      name: "deck.pdf",
                      mime: "application/pdf",
                      size: 12 * 1024 * 1024,
                      phase: "sending",
                      progress: 37,
                      bytesDone: Math.round(0.37 * 12 * 1024 * 1024),
                      speedBps: 850 * 1024,
                      etaSecs: 9,
                    },
                  },
                  onCancelFile: () => {},
                }}"
              />
              <dimui-message-bubble
                .props="${{
                  message: {
                    id: "f-in",
                    direction: "in",
                    kind: "file",
                    body: "photo.jpg",
                    status: "delivered",
                    createdAt: now,
                    attachment: {
                      name: "photo.jpg",
                      mime: "image/jpeg",
                      size: 8 * 1024 * 1024,
                      phase: "receiving",
                      progress: 62,
                      bytesDone: Math.round(0.62 * 8 * 1024 * 1024),
                      speedBps: 1.4 * 1024 * 1024,
                      etaSecs: 3,
                    },
                  },
                  onCancelFile: () => {},
                }}"
              />
              <dimui-message-bubble
                .props="${{
                  message: {
                    id: "f-done",
                    direction: "in",
                    kind: "file",
                    body: "archive.zip",
                    status: "delivered",
                    createdAt: now,
                    attachment: {
                      name: "archive.zip",
                      mime: "application/zip",
                      size: 5 * 1024 * 1024,
                      phase: "complete",
                      progress: 100,
                      bytesDone: 5 * 1024 * 1024,
                      url: "blob:example",
                    },
                  },
                  onDownloadFile: () => {},
                }}"
              />
            `,
          }}"
        />`,
    };

    const LargeFile = {
      name: "Large file progress",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-message-bubble
              .props="${{
                message: {
                  id: "f-big",
                  direction: "out",
                  kind: "file",
                  body: "backup.iso",
                  status: "sent",
                  createdAt: now,
                  attachment: {
                    name: "backup.iso",
                    mime: "application/octet-stream",
                    size: 5 * 1024 * 1024 * 1024,
                    phase: "sending",
                    progress: 18,
                    bytesDone: Math.round(0.18 * 5 * 1024 * 1024 * 1024),
                    speedBps: 12.5 * 1024 * 1024,
                    etaSecs: 336,
                  },
                },
                onCancelFile: () => {},
              }}"
            />`,
          }}"
        />`,
    };

    return { default: __default, InBubbles, LargeFile };
  },
);
