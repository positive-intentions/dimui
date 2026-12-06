BP.module(
  "dimui/stories/messaging/contact-list",
  ["dimui/components/messaging/organisms/contact-list"],
  function (listMod) {
    const { html } = Dim;
    const { ContactList } = listMod;
    void ContactList;

    const items = [
      { id: "alex", name: "Alex Morgan", handle: "alex", online: true },
      { id: "bo", name: "Bo Chen", handle: "bo" },
      { id: "cara", name: "Cara Diaz", handle: "cara", online: true },
    ];

    const __default = { title: "Messaging/Contact list" };

    const Default = {
      render: () =>
        html`<div style="height:100%;min-height:420px">
          <dimui-contact-list
            .props="${{
              items,
              selectedId: null,
              onSelect: () => {},
              onAdd: () => {},
            }}"
          ></dimui-contact-list>
        </div>`,
    };

    return { Default, default: __default };
  },
);
