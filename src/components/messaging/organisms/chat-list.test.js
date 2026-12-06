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

  test("chat-list filters unread and selects", async function () {
    await BP.require("dimui/components/messaging/organisms/chat-list");
    var selected = null;
    var newChat = false;
    var el = await mount("dimui-chat-list", {
      items: [
        {
          id: "a",
          name: "Alex",
          preview: "hi",
          time: "1:00",
          unread: 2,
        },
        {
          id: "b",
          name: "Bo",
          preview: "yo",
          time: "2:00",
          unread: 0,
        },
      ],
      selectedId: "a",
      onSelect: function (id) {
        selected = id;
      },
      onNewChat: function () {
        newChat = true;
      },
    });
    expect(deepText(el)).toContain("Alex");
    expect(deepText(el)).toContain("Bo");

    var chips = el.shadowRoot.querySelectorAll("dimui-chip");
    chips[1].shadowRoot.querySelector("button").click();
    await sleep(0);
    expect(el.shadowRoot.querySelectorAll("dimui-chat-list-item").length).toBe(
      1,
    );

    el.shadowRoot.querySelector("dimui-fab").shadowRoot.querySelector("button").click();
    expect(newChat).toBe(true);

    el.shadowRoot
      .querySelector("dimui-chat-list-item")
      .shadowRoot.querySelector("button")
      .click();
    expect(selected).toBe("a");
  });

  test("chat-list empty state", async function () {
    await BP.require("dimui/components/messaging/organisms/chat-list");
    var el = await mount("dimui-chat-list", { items: [] });
    expect(deepText(el)).toContain("No chats yet");
  });

  test("chat-list search local and controlled", async function () {
    await BP.require("dimui/components/messaging/organisms/chat-list");
    var el = await mount("dimui-chat-list", {
      items: [
        { id: "a", name: "Alex", preview: "hi", time: "1:00", unread: 0 },
        { id: "b", name: "Bo", preview: "yo", time: "2:00", unread: 0 },
      ],
    });
    var input = el.shadowRoot
      .querySelector("dimui-search-field")
      .shadowRoot.querySelector("input");
    input.value = "alex";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await sleep(0);
    expect(el.shadowRoot.querySelectorAll("dimui-chat-list-item").length).toBe(
      1,
    );

    var seen = "";
    var controlled = await mount("dimui-chat-list", {
      items: [
        { id: "a", name: "Alex", preview: "hi", time: "1:00", unread: 0 },
        { id: "b", name: "Bo", preview: "yo", time: "2:00", unread: 0 },
      ],
      query: "bo",
      filter: "all",
      onQueryChange: function (v) {
        seen = v;
      },
      onFilterChange: function () {},
    });
    expect(
      controlled.shadowRoot.querySelectorAll("dimui-chat-list-item").length,
    ).toBe(1);
    var cInput = controlled.shadowRoot
      .querySelector("dimui-search-field")
      .shadowRoot.querySelector("input");
    cInput.value = "x";
    cInput.dispatchEvent(new Event("input", { bubbles: true }));
    await sleep(0);
    expect(seen).toBe("x");
    controlled.shadowRoot
      .querySelectorAll("dimui-chip")[1]
      .shadowRoot.querySelector("button")
      .click();
    await sleep(0);
  });
})();

