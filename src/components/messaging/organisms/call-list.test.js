(function () {
  var test = DimTest.test;
  var expect = DimTest.expect;
  var mount = DimTest.mount;
  var shadowText = DimTest.shadowText;

  function deepText(el) {
    if (!el) return "";
    var parts = [shadowText(el)];
    var root = el.shadowRoot;
    if (!root) return parts.join(" ");
    root.querySelectorAll("*").forEach(function (node) {
      if (node.shadowRoot) parts.push(deepText(node));
    });
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }

  test("call-list shows rows and empty", async function () {
    await BP.require("dimui/components/messaging/organisms/call-list");
    var selected = null;
    var el = await mount("dimui-call-list", {
      items: [
        {
          id: "1",
          name: "Alex",
          kind: "voice",
          direction: "outgoing",
          time: "Today",
        },
      ],
      onSelect: function (id) {
        selected = id;
      },
    });
    expect(deepText(el)).toContain("Alex");
    el.shadowRoot
      .querySelector("dimui-call-list-item")
      .shadowRoot.querySelector("button")
      .click();
    expect(selected).toBe("1");

    var empty = await mount("dimui-call-list", { items: [] });
    expect(deepText(empty)).toContain("No calls yet");
  });
})();
