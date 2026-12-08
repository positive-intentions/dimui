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
              <dimui-message-bubble
                .props="${{
                  message: {
                    id: "f-img",
                    direction: "in",
                    kind: "file",
                    body: "sunset.jpg",
                    status: "delivered",
                    createdAt: now,
                    attachment: {
                      name: "sunset.jpg",
                      mime: "image/jpeg",
                      size: 842112,
                      phase: "complete",
                      progress: 100,
                      bytesDone: 842112,
                      url:
                        "data:image/svg+xml;charset=utf-8," +
                        encodeURIComponent(
                          '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">' +
                            '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
                            '<stop offset="0%" stop-color="#38bdf8"/>' +
                            '<stop offset="55%" stop-color="#0284c7"/>' +
                            '<stop offset="100%" stop-color="#0f172a"/>' +
                            "</linearGradient></defs>" +
                            '<rect width="640" height="400" fill="url(#g)"/>' +
                            '<circle cx="480" cy="90" r="48" fill="#fde68a"/>' +
                            '<path d="M0 280 L120 210 L220 250 L340 170 L460 230 L640 150 L640 400 L0 400 Z" fill="#14532d"/>' +
                            '<path d="M0 320 L160 250 L280 300 L420 220 L640 280 L640 400 L0 400 Z" fill="#166534" opacity="0.85"/>' +
                            '<text x="32" y="56" fill="#e2e8f0" font-family="system-ui,sans-serif" font-size="28" font-weight="700">Sample photo</text>' +
                            "</svg>",
                        ),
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
