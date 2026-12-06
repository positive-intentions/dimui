(function () {
  var test = DimTest.test;
  var expect = DimTest.expect;
  var mount = DimTest.mount;
  var shadowText = DimTest.shadowText;

  test("contact-list-item shows handle and click", async function () {
    await BP.require("dimui/components/messaging/molecules/contact-list-item");
    var clicked = null;
    var el = await mount("dimui-contact-list-item", {
      id: "c1",
      name: "Alex Rivera",
      handle: "alex",
      onClick: function (id) {
        clicked = id;
      },
    });
    expect(shadowText(el)).toContain("Alex Rivera");
    expect(shadowText(el)).toContain("@alex");
    el.shadowRoot.querySelector("button.row").click();
    expect(clicked).toBe("c1");
  });
})();
