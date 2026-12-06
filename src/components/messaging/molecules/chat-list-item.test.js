(function () {
  var test = DimTest.test;
  var expect = DimTest.expect;
  var mount = DimTest.mount;
  var shadowText = DimTest.shadowText;

  test("chat-list-item shows name preview unread and click", async function () {
    await BP.require("dimui/components/messaging/molecules/chat-list-item");
    var clicked = null;
    var el = await mount("dimui-chat-list-item", {
      id: "p1",
      name: "Alex Rivera",
      preview: "Hello there",
      time: "2:01 PM",
      unread: 3,
      selected: true,
      online: true,
      onClick: function (id) {
        clicked = id;
      },
    });
    expect(shadowText(el)).toContain("Alex Rivera");
    expect(shadowText(el)).toContain("Hello there");
    expect(shadowText(el)).toContain("3");
    el.shadowRoot.querySelector("button.row").click();
    expect(clicked).toBe("p1");
  });
})();
