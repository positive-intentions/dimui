(function () {
  var test = DimTest.test;
  var expect = DimTest.expect;
  var mount = DimTest.mount;
  var shadowText = DimTest.shadowText;

  test("call-list-item shows direction and click", async function () {
    await BP.require("dimui/components/messaging/molecules/call-list-item");
    var clicked = null;
    var el = await mount("dimui-call-list-item", {
      id: "call1",
      name: "Alex",
      kind: "video",
      direction: "incoming",
      time: "Yesterday",
      duration: "4:12",
      onClick: function (id) {
        clicked = id;
      },
    });
    expect(shadowText(el)).toContain("Alex");
    expect(shadowText(el)).toContain("Incoming");
    expect(shadowText(el)).toContain("Video");
    expect(shadowText(el)).toContain("4:12");
    el.shadowRoot.querySelector("button.row").click();
    expect(clicked).toBe("call1");
  });
})();
