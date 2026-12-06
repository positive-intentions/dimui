(function () {
  var test = DimTest.test;
  var expect = DimTest.expect;
  var mount = DimTest.mount;
  var shadowText = DimTest.shadowText;

  function sleep(ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  }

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

  test("contact-list select and add", async function () {
    await BP.require("dimui/components/messaging/organisms/contact-list");
    var selected = null;
    var added = false;
    var el = await mount("dimui-contact-list", {
      items: [
        { id: "c1", name: "Alex", handle: "alex" },
        { id: "c2", name: "Bo", handle: "bo" },
      ],
      onSelect: function (id) {
        selected = id;
      },
      onAdd: function () {
        added = true;
      },
    });
    expect(deepText(el)).toContain("Alex");
    el.shadowRoot
      .querySelector("dimui-contact-list-item")
      .shadowRoot.querySelector("button")
      .click();
    expect(selected).toBe("c1");
    el.shadowRoot.querySelector("dimui-fab").shadowRoot.querySelector("button").click();
    expect(added).toBe(true);
  });

  test("contact-list empty state", async function () {
    await BP.require("dimui/components/messaging/organisms/contact-list");
    var el = await mount("dimui-contact-list", { items: [] });
    expect(deepText(el)).toContain("No contacts yet");
  });

  test("contact-list search local and controlled", async function () {
    await BP.require("dimui/components/messaging/organisms/contact-list");
    var el = await mount("dimui-contact-list", {
      items: [
        { id: "c1", name: "Alex", handle: "alex" },
        { id: "c2", name: "Bo", handle: "bo" },
      ],
    });
    var input = el.shadowRoot
      .querySelector("dimui-search-field")
      .shadowRoot.querySelector("input");
    input.value = "bo";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await sleep(0);
    expect(
      el.shadowRoot.querySelectorAll("dimui-contact-list-item").length,
    ).toBe(1);

    var seen = "";
    var controlled = await mount("dimui-contact-list", {
      items: [
        { id: "c1", name: "Alex", handle: "alex" },
        { id: "c2", name: "Bo", handle: "bo" },
      ],
      query: "alex",
      onQueryChange: function (v) {
        seen = v;
      },
    });
    expect(
      controlled.shadowRoot.querySelectorAll("dimui-contact-list-item").length,
    ).toBe(1);
    var cInput = controlled.shadowRoot
      .querySelector("dimui-search-field")
      .shadowRoot.querySelector("input");
    cInput.value = "zz";
    cInput.dispatchEvent(new Event("input", { bubbles: true }));
    await sleep(0);
    expect(seen).toBe("zz");
  });
})();

