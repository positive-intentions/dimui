BP.module(
  "dimui/stories/atoms/file-transfer-progress",
  [
    "dimui/components/atoms/file-transfer-progress",
    "dimui/stories/pad",
  ],
  function (__dep0, __dep1) {
    const { html } = Dim;
    const { FileTransferProgress } = __dep0;
    const { StoryPad } = __dep1;
    void FileTransferProgress;
    void StoryPad;

    const __default = {
      title: "Atoms/FileTransferProgress",
    };

    const AllStates = {
      name: "All states",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`
              <dimui-file-transfer-progress
                .props="${{
                  name: "notes.pdf",
                  phase: "sending",
                  bytesDone: 128 * 1024,
                  bytesTotal: 1024 * 1024,
                  progress: 12,
                  speedBps: 220 * 1024,
                  etaSecs: 4,
                  direction: "out",
                  onCancel: () => {},
                }}"
              />
              <dimui-file-transfer-progress
                .props="${{
                  name: "photo.jpg",
                  phase: "receiving",
                  bytesDone: 3.2 * 1024 * 1024,
                  bytesTotal: 8 * 1024 * 1024,
                  progress: 40,
                  speedBps: 1.1 * 1024 * 1024,
                  etaSecs: 5,
                  direction: "in",
                  onCancel: () => {},
                }}"
              />
              <dimui-file-transfer-progress
                .props="${{
                  name: "archive.zip",
                  phase: "complete",
                  bytesDone: 5 * 1024 * 1024,
                  bytesTotal: 5 * 1024 * 1024,
                  progress: 100,
                  direction: "in",
                  url: "blob:example",
                }}"
              />
            `,
          }}"
        />`,
    };

    const Sending = {
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-file-transfer-progress
              .props="${{
                name: "notes.pdf",
                phase: "sending",
                bytesDone: 128 * 1024,
                bytesTotal: 1024 * 1024,
                progress: 12,
                speedBps: 220 * 1024,
                etaSecs: 4,
                direction: "out",
                onCancel: () => {},
              }}"
            />`,
          }}"
        />`,
    };

    const Receiving = {
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-file-transfer-progress
              .props="${{
                name: "photo.jpg",
                phase: "receiving",
                bytesDone: 3.2 * 1024 * 1024,
                bytesTotal: 8 * 1024 * 1024,
                progress: 40,
                speedBps: 1.1 * 1024 * 1024,
                etaSecs: 5,
                direction: "in",
                onCancel: () => {},
              }}"
            />`,
          }}"
        />`,
    };

    const WithEta = {
      name: "Speed and ETA",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-file-transfer-progress
              .props="${{
                name: "backup.iso",
                phase: "sending",
                bytesDone: 900 * 1024 * 1024,
                bytesTotal: 5 * 1024 * 1024 * 1024,
                progress: 18,
                speedBps: 12.5 * 1024 * 1024,
                etaSecs: 336,
                direction: "out",
                onCancel: () => {},
              }}"
            />`,
          }}"
        />`,
    };

    const CompleteDownload = {
      name: "Complete with Download",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`<dimui-file-transfer-progress
              .props="${{
                name: "archive.zip",
                phase: "complete",
                bytesDone: 5 * 1024 * 1024,
                bytesTotal: 5 * 1024 * 1024,
                progress: 100,
                direction: "in",
                url: "blob:example",
              }}"
            />`,
          }}"
        />`,
    };

    // Inline SVG so the explorer shows a real-looking thumb without assets.
    const sampleImage =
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
          '<text x="32" y="92" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="16">Tap to enlarge</text>' +
          "</svg>",
      );

    const ImageThumbnail = {
      name: "Image thumbnail fullscreen",
      render: () =>
        html`<dimui-story-pad
          .props="${{
            layout: "column",
            content: html`
              <p style="margin:0 0 0.5rem;opacity:0.8;font-size:0.9rem">
                Tap the thumbnail to open fullscreen (Escape / backdrop closes).
              </p>
              <dimui-file-transfer-progress
                .props="${{
                  name: "sunset.jpg",
                  mime: "image/jpeg",
                  phase: "complete",
                  bytesDone: 842112,
                  bytesTotal: 842112,
                  progress: 100,
                  direction: "in",
                  url: sampleImage,
                }}"
              />
            `,
          }}"
        />`,
    };

    return {
      default: __default,
      AllStates,
      Sending,
      Receiving,
      WithEta,
      CompleteDownload,
      ImageThumbnail,
    };
  },
);
