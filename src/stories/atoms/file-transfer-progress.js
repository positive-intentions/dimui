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

    return {
      default: __default,
      AllStates,
      Sending,
      Receiving,
      WithEta,
      CompleteDownload,
    };
  },
);
