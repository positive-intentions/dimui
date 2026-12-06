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

  test("call-details actions and empty", async function () {
    await BP.require("dimui/components/messaging/organisms/call-details");
    var back = false;
    var messaged = null;
    var called = null;
    var el = await mount("dimui-call-details", {
      call: {
        id: "1",
        peerId: "p1",
        name: "Alex",
        kind: "voice",
        direction: "outgoing",
        time: "Today 3:00 PM",
        duration: "1:20",
      },
      onBack: function () {
        back = true;
      },
      onMessage: function (call) {
        messaged = call;
      },
      onCallBack: function (call) {
        called = call;
      },
    });
    expect(deepText(el)).toContain("Alex");
    expect(deepText(el)).toContain("1:20");

    var buttons = el.shadowRoot.querySelectorAll("dimui-button");
    buttons[0].shadowRoot.querySelector("button").click();
    expect(messaged && messaged.id).toBe("1");
    buttons[1].shadowRoot.querySelector("button").click();
    expect(called && called.id).toBe("1");

    el.shadowRoot
      .querySelector("dimui-icon-button")
      .shadowRoot.querySelector("button")
      .click();
    expect(back).toBe(true);

    var empty = await mount("dimui-call-details", {
      call: null,
      onBack: function () {},
    });
    expect(deepText(empty)).toContain("No call");
  });
})();
