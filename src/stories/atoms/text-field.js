BP.module(
  "dimui/stories/atoms/text-field",
  ["dimui/components/atoms/text-field","dimui/stories/pad"],
  function (__dep0, __dep1) {
  const { html, define, useState, useScope } = Dim;
  const { TextField } = __dep0;
  const { StoryPad } = __dep1;
  void TextField;
  void StoryPad;

  const TextDemo = define({
    tag: "dimui-story-text-demo",
    component: (_, { html: tpl, useState: state, useScope: scope }) => {
      scope({ TextField, StoryPad });
      const [value, setValue] = state("Shopping list");
      return tpl`
        <dimui-story-pad
          .props="${{
            content: tpl`
              <dimui-text-field
                .props="${{
                  id: "story-text",
                  label: "Title",
                  value,
                  onInput: setValue,
                }}"
              />
            `,
          }}"
              />
      `;
    },
  });

  const PasswordDemo = define({
    tag: "dimui-story-password-demo",
    component: (_, { html: tpl, useState: state, useScope: scope }) => {
      scope({ TextField, StoryPad });
      const [value, setValue] = state("");
      return tpl`
        <dimui-story-pad
          .props="${{
            content: tpl`
              <dimui-text-field
                .props="${{
                  id: "story-password",
                  label: "Password",
                  type: "password",
                  autocomplete: "current-password",
                  value,
                  onInput: setValue,
                }}"
              />
            `,
          }}"
              />
      `;
    },
  });

  const CopyAdornmentDemo = define({
    tag: "dimui-story-text-copy-demo",
    component: (_, { html: tpl, useState: state, useScope: scope }) => {
      scope({ TextField, StoryPad });
      const longCode =
        "wu1:eyJ0eXBlIjoib2ZmZXIiLCJzZHAiOiJ2PTAgT0ZGRVIuLi4iLCJpY2UiOlt7InVybHMiOlsic3R1bjoxIn1dfQ";
      const [copied, setCopied] = state(false);
      const copy = async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(longCode);
          }
        } catch (e) {}
        setCopied(true);
      };
      return tpl`
        <dimui-story-pad
          .props="${{
            layout: "stack",
            content: tpl`
              <dimui-text-field
                .props="${{
                  id: "story-copy-code",
                  label: "Connection string",
                  value: longCode,
                  readOnly: true,
                  endAdornment: {
                    name: "copy",
                    label: copied ? "Copied" : "Copy code",
                    onClick: copy,
                  },
                }}"
              />
            `,
          }}"
        />
      `;
    },
  });

  const __default = {
    title: "Atoms/TextField",
  };
  const Text = {
    render: () => html`<dimui-story-text-demo />`,
  };
  const Password = {
    render: () => html`<dimui-story-password-demo />`,
  };
  const ReadOnlyCopy = {
    name: "Read-only with copy",
    render: () => html`<dimui-story-text-copy-demo />`,
  };

  void TextDemo;
  void PasswordDemo;
  void CopyAdornmentDemo;
  return { Text, Password, ReadOnlyCopy, default: __default };
  },
);
