(function () {
  var test = DimTest.test;
  var expect = DimTest.expect;
  var mount = DimTest.mount;

  test("list-split toggles onDetail class", async function () {
    await BP.require("dimui/components/messaging/templates/list-split");
    var el = await mount("dimui-list-split", {
      onDetail: false,
      list: "LIST",
      detail: "DETAIL",
      empty: "EMPTY",
    });
    var split = el.shadowRoot.querySelector(".split");
    expect(split.classList.contains("on-detail")).toBe(false);
    expect(el.shadowRoot.querySelector(".list").textContent).toContain("LIST");
    expect(el.shadowRoot.querySelector(".detail").textContent).toContain("EMPTY");

    var open = await mount("dimui-list-split", {
      onDetail: true,
      list: "LIST",
      detail: "DETAIL",
      empty: "EMPTY",
    });
    expect(
      open.shadowRoot.querySelector(".split").classList.contains("on-detail"),
    ).toBe(true);
    expect(open.shadowRoot.querySelector(".detail").textContent).toContain(
      "DETAIL",
    );
  });

  test("list-split projects named slots", async function () {
    await BP.require("dimui/components/messaging/templates/list-split");
    var host = document.createElement("div");
    host.innerHTML =
      '<dimui-list-split><div slot="list">SLOT-LIST</div><div slot="detail">SLOT-DETAIL</div></dimui-list-split>';
    var fixture = document.getElementById("dim-test-root") || document.body;
    fixture.appendChild(host);
    var el = host.querySelector("dimui-list-split");
    el.props = { onDetail: true };
    if (el.updateComplete) await el.updateComplete;
    await new Promise(function (r) {
      setTimeout(r, 0);
    });
    expect(el.shadowRoot.querySelector(".list").textContent).toContain(
      "SLOT-LIST",
    );
    expect(el.shadowRoot.querySelector(".detail").textContent).toContain(
      "SLOT-DETAIL",
    );
    host.remove();
  });
})();
