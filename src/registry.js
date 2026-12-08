BP.module(
  "dimui/registry",
  [
    "dimui/stories/welcome",
    "dimui/stories/atoms/button",
    "dimui/stories/atoms/file-transfer-progress",
    "dimui/stories/atoms/text-field",
    "dimui/stories/atoms/text-area",
    "dimui/stories/atoms/avatar",
    "dimui/stories/atoms/chip",
    "dimui/stories/atoms/fab",
    "dimui/stories/atoms/empty-state",
    "dimui/stories/atoms/qty-stepper",
    "dimui/stories/atoms/qr-code",
    "dimui/stories/molecules/unlock-screen",
    "dimui/stories/molecules/confirm-dialog",
    "dimui/stories/molecules/overflow-menu",
    "dimui/stories/molecules/note-item",
    "dimui/stories/molecules/note-list",
    "dimui/stories/molecules/note-editor",
    "dimui/stories/molecules/view-header",
    "dimui/stories/molecules/app-shell",
    "dimui/stories/molecules/product-card",
    "dimui/stories/molecules/qr-scanner",
    "dimui/stories/organisms/notes-shell",
    "dimui/stories/notes",
    "dimui/stories/messaging",
    "dimui/stories/messaging/file-transfer",
    "dimui/stories/messaging/chat-list-item",
    "dimui/stories/messaging/chat-list",
    "dimui/stories/messaging/contact-list-item",
    "dimui/stories/messaging/contact-list",
    "dimui/stories/messaging/call-list-item",
    "dimui/stories/messaging/call-list",
    "dimui/stories/messaging/call-details",
    "dimui/stories/messaging/list-split",
    "dimui/stories/shopping",
    "dimui/stories/benchmark",
  ],
  function (
    welcomeStory,
    buttonStories,
    fileTransferProgressStories,
    textFieldStories,
    textAreaStories,
    avatarStories,
    chipStories,
    fabStories,
    emptyStateStories,
    qtyStepperStories,
    qrCodeStories,
    unlockStories,
    confirmDialogStories,
    overflowMenuStories,
    noteItemStories,
    noteListStories,
    noteEditorStories,
    viewHeaderStories,
    appShellStories,
    productCardStories,
    qrScannerStories,
    notesShellStories,
    notesStory,
    messagingStory,
    fileTransferMessagingStories,
    chatListItemStories,
    chatListStories,
    contactListItemStories,
    contactListStories,
    callListItemStories,
    callListStories,
    callDetailsStories,
    listSplitStories,
    shoppingStory,
    benchmarkStory,
  ) {
  const modules = [
    welcomeStory,
    buttonStories,
    fileTransferProgressStories,
    textFieldStories,
    textAreaStories,
    avatarStories,
    chipStories,
    fabStories,
    emptyStateStories,
    qtyStepperStories,
    qrCodeStories,
    unlockStories,
    confirmDialogStories,
    overflowMenuStories,
    noteItemStories,
    noteListStories,
    noteEditorStories,
    viewHeaderStories,
    appShellStories,
    productCardStories,
    qrScannerStories,
    notesShellStories,
    notesStory,
    messagingStory,
    fileTransferMessagingStories,
    chatListItemStories,
    chatListStories,
    contactListItemStories,
    contactListStories,
    callListItemStories,
    callListStories,
    callDetailsStories,
    listSplitStories,
    shoppingStory,
    benchmarkStory,
  ];

  function titleToId(title) {
    return String(title)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function titleToName(title) {
    const parts = String(title).split("/");
    return parts[parts.length - 1] || title;
  }
  function normalizeStory(mod) {
    const title = mod.title || "Untitled";
    const id = mod.id || titleToId(title);
    return {
      id,
      title,
      name: mod.name || titleToName(title),
      render: mod.render,
    };
  }

  /** Expand a CSF module (default meta + named story exports) into story entries. */
  function expandModule(mod) {
    if (!mod || typeof mod !== "object") return [];

    const named = Object.entries(mod).filter(
      ([key, value]) =>
        key !== "default" &&
        value &&
        typeof value === "object" &&
        typeof value.render === "function",
    );

    const meta = mod.default && typeof mod.default === "object" ? mod.default : {};
    const baseTitle = meta.title || "";

    if (named.length === 0) {
      if (typeof meta.render === "function" && baseTitle) {
        return [normalizeStory(meta)];
      }
      return [];
    }

    return named.map(([exportName, story]) => {
      const name = story.name || exportName;
      const title = story.title || (baseTitle ? `${baseTitle}/${name}` : name);
      return normalizeStory({
        ...meta,
        ...story,
        title,
        name,
        id: story.id,
      });
    });
  }
  const stories = modules.flatMap(expandModule);
  const storiesById = Object.fromEntries(
    stories.map((story) => [story.id, story]),
  );
  function getStory(id) {
    return storiesById[id] || stories[0] || null;
  }
  function getDefaultStoryId() {
    return stories[0]?.id || "";
  }

  /** Build nested tree nodes from "Group/Sub/Name" titles. */
  function buildStoryTree(list = stories) {
    const root = { children: [] };

    for (const story of list) {
      const parts = story.title.split("/").map((p) => p.trim()).filter(Boolean);
      let cursor = root;
      let path = "";

      for (let i = 0; i < parts.length; i += 1) {
        const part = parts[i];
        path = path ? `${path}/${part}` : part;
        const isLeaf = i === parts.length - 1;

        if (isLeaf) {
          cursor.children.push({
            type: "story",
            id: story.id,
            name: part,
            story,
          });
        } else {
          let group = cursor.children.find(
            (c) => c.type === "group" && c.name === part,
          );
          if (!group) {
            group = {
              type: "group",
              id: `group-${titleToId(path)}`,
              name: part,
              children: [],
            };
            cursor.children.push(group);
          }
          cursor = group;
        }
      }
    }

    return root.children;
  }
  return { normalizeStory, expandModule, stories, storiesById, getStory, getDefaultStoryId, buildStoryTree };
  },
);
