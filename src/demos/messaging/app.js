BP.module(
  "dimui/demos/messaging/app",
  [
    "dimui/theme",
    "dimui/demos/messaging/mockData",
    "dimui/components/molecules/app-shell",
    "dimui/components/messaging/templates/list-split",
    "dimui/components/messaging/organisms/chat-list",
    "dimui/components/messaging/organisms/contact-list",
    "dimui/components/messaging/organisms/call-list",
    "dimui/components/messaging/organisms/call-details",
    "dimui/components/messaging/organisms/chat-thread",
    "dimui/components/messaging/organisms/contact-details",
    "dimui/components/messaging/organisms/profile",
    "dimui/components/atoms/empty-state",
  ],
  function (
    themeMod,
    mock,
    appShell,
    listSplit,
    chatList,
    contactList,
    callList,
    callDetails,
    chatThread,
    contactDetails,
    profile,
    empty,
  ) {
    const { define, css } = Dim;
    const { getStoredTheme, subscribeExplorerTheme } = themeMod;
    const {
      MOCK_USER,
      MOCK_CONVERSATIONS,
      MOCK_CONTACTS,
      MOCK_CALLS,
      getConversationById,
      getContactById,
      getMessagesForConversation,
    } = mock;
    const { AppShell } = appShell;
    const { ListSplit } = listSplit;
    const { ChatList } = chatList;
    const { ContactList } = contactList;
    const { CallList } = callList;
    const { CallDetails } = callDetails;
    const { ChatThread } = chatThread;
    const { ContactDetails } = contactDetails;
    const { Profile } = profile;
    const { EmptyState } = empty;

    const TABS = [
      { id: "chats", label: "Chats", icon: "💬" },
      { id: "calls", label: "Calls", icon: "📞" },
      { id: "contacts", label: "Contacts", icon: "👥" },
      { id: "profile", label: "Profile", icon: "👤" },
    ];

    const styles = css`
      :host {
        display: block;
        height: 100%;
        min-height: 100vh;
      }

      .host {
        height: 100%;
        min-height: 100vh;
      }

      .splash {
        color: var(--dimui-color-text-muted);
        font-size: 0.95rem;
        padding: 2rem;
        text-align: center;
      }
    `;

    function toThreadMessages(raw) {
      if (!Array.isArray(raw)) return [];
      return raw.map(function (m, i) {
        const direction =
          m.type === "sent" || m.direction === "out" ? "out" : "in";
        const isFile =
          m.kind === "file" ||
          (m.attachment && typeof m.attachment === "object");
        if (isFile) {
          const att = m.attachment || {};
          return {
            id: m.id || "m-" + i,
            direction: direction,
            kind: "file",
            body: att.name || m.message || m.body || "file.bin",
            status: direction === "out" ? "sent" : "delivered",
            createdAt: m.createdAt || new Date().toISOString(),
            attachment: {
              name: att.name || "file.bin",
              mime: att.mime || "application/octet-stream",
              size: Number(att.size) || 0,
              phase: att.phase || "complete",
              progress: Number(att.progress) || 0,
              bytesDone: Number(att.bytesDone) || 0,
              speedBps: Number(att.speedBps) || 0,
              etaSecs: att.etaSecs != null ? Number(att.etaSecs) : null,
              url: att.url || null,
            },
          };
        }
        return {
          id: m.id || "m-" + i,
          direction: direction,
          kind: "text",
          body: m.message || m.body || "",
          status: direction === "out" ? "read" : "delivered",
          createdAt: m.createdAt || new Date().toISOString(),
        };
      });
    }

    function chatItems() {
      return MOCK_CONVERSATIONS.filter(function (c) {
        return !c.isGroup;
      }).map(function (c) {
        return {
          id: c.id,
          name: c.name,
          preview: c.lastMessage,
          time: c.timestamp,
          unread: c.unreadCount || 0,
          online: Boolean(c.isOnline),
        };
      });
    }

    function contactItems() {
      return MOCK_CONTACTS.map(function (c) {
        return {
          id: c.id,
          name: c.name,
          handle: (c.email || "").split("@")[0] || c.id,
          online: Boolean(c.isOnline),
        };
      });
    }

    function callItems() {
      return MOCK_CALLS.map(function (c) {
        return {
          id: c.id,
          peerId: c.contactId,
          name: c.name,
          kind: c.callType === "video" ? "video" : "voice",
          direction: c.type || "outgoing",
          time: c.timestamp,
          duration: c.duration || "",
        };
      });
    }

    const MessagingAppDemo = define({
      tag: "dimui-messaging-app",
      component: (
        _,
        {
          html: tpl,
          useState: state,
          useEffect: effect,
          useRef: ref,
          useStyle: style,
          useScope: scope,
        },
      ) => {
        style(styles);
        scope({
          AppShell,
          ListSplit,
          ChatList,
          ContactList,
          CallList,
          CallDetails,
          ChatThread,
          ContactDetails,
          Profile,
          EmptyState,
        });

        const [theme, setTheme] = state(getStoredTheme());
        const [tab, setTab] = state("chats");
        const [chatId, setChatId] = state(null);
        const [contactId, setContactId] = state(null);
        const [callId, setCallId] = state(null);
        const hostRef = ref();

        effect(() => subscribeExplorerTheme(setTheme), []);
        effect(() => {
          const host = hostRef.current;
          if (host && host.setAttribute) host.setAttribute("data-theme", theme);
        }, [theme]);

        const onDetail =
          (tab === "chats" && Boolean(chatId)) ||
          (tab === "contacts" && Boolean(contactId)) ||
          (tab === "calls" && Boolean(callId));

        const handleTab = (id) => {
          setTab(id);
          setChatId(null);
          setContactId(null);
          setCallId(null);
        };

        let body = null;

        if (tab === "profile") {
          body = tpl`
            <dimui-profile
              .props="${{
                theme,
                profile: {
                  displayName: MOCK_USER.name,
                  handle: "alex",
                  icePreset: "public",
                },
                icePresets: [{ id: "public", label: "Public STUN" }],
                onSave: () => {},
                onLock: () => {},
              }}"
            ></dimui-profile>
          `;
        } else if (tab === "chats") {
          const conv = chatId ? getConversationById(chatId) : null;
          const messages = chatId
            ? toThreadMessages(getMessagesForConversation(chatId))
            : [];
          body = tpl`
            <dimui-list-split .props="${{ onDetail: Boolean(chatId) }}">
              <div slot="list">
                <dimui-chat-list
                  .props="${{
                    items: chatItems(),
                    selectedId: chatId,
                    onSelect: setChatId,
                    onNewChat: () => handleTab("contacts"),
                  }}"
                ></dimui-chat-list>
              </div>
              <div slot="detail">
                ${
                  conv
                    ? tpl`
                        <dimui-chat-thread
                          .props="${{
                            theme,
                            peer: {
                              displayName: conv.name,
                              handle: conv.id,
                            },
                            connected: true,
                            online: Boolean(conv.isOnline),
                            messages,
                            onSend: () => {},
                            onPeerClick: () => {
                              setContactId(conv.id);
                              setTab("contacts");
                              setChatId(null);
                            },
                            menuItems: [
                              {
                                id: "back",
                                label: "Back to chats",
                                onClick: () => setChatId(null),
                              },
                            ],
                          }}"
                        ></dimui-chat-thread>
                      `
                    : tpl`<div class="splash">Select a chat</div>`
                }
              </div>
            </dimui-list-split>
          `;
        } else if (tab === "contacts") {
          const contact = contactId
            ? getContactById(contactId) || getConversationById(contactId)
            : null;
          body = tpl`
            <dimui-list-split .props="${{ onDetail: Boolean(contactId) }}">
              <div slot="list">
                <dimui-contact-list
                  .props="${{
                    items: contactItems(),
                    selectedId: contactId,
                    onSelect: setContactId,
                    onAdd: () => {},
                  }}"
                ></dimui-contact-list>
              </div>
              <div slot="detail">
                ${
                  contact
                    ? tpl`
                        <dimui-messaging-contact
                          .props="${{
                            theme,
                            contact: {
                              displayName: contact.name,
                              handle: contact.id,
                            },
                            online: Boolean(contact.isOnline),
                            onBack: () => setContactId(null),
                            onMessage: () => {
                              setChatId(contact.id);
                              setTab("chats");
                              setContactId(null);
                            },
                          }}"
                        ></dimui-messaging-contact>
                      `
                    : tpl`<div class="splash">Select a contact</div>`
                }
              </div>
            </dimui-list-split>
          `;
        } else {
          const call = callId
            ? callItems().find(function (c) {
                return c.id === callId;
              })
            : null;
          body = tpl`
            <dimui-list-split .props="${{ onDetail: Boolean(callId) }}">
              <div slot="list">
                <dimui-call-list
                  .props="${{
                    items: callItems(),
                    selectedId: callId,
                    onSelect: setCallId,
                  }}"
                ></dimui-call-list>
              </div>
              <div slot="detail">
                ${
                  call
                    ? tpl`
                        <dimui-call-details
                          .props="${{
                            call,
                            onBack: () => setCallId(null),
                            onMessage: function (row) {
                              setChatId(row.peerId);
                              setTab("chats");
                              setCallId(null);
                            },
                            onCallBack: function () {},
                          }}"
                        ></dimui-call-details>
                      `
                    : tpl`<div class="splash">Select a call</div>`
                }
              </div>
            </dimui-list-split>
          `;
        }

        const unread = MOCK_CONVERSATIONS.reduce(function (sum, c) {
          return sum + (c.unreadCount || 0);
        }, 0);

        return tpl`
          <div class="host" data-theme="${theme}">
            <dimui-app-shell
              .props="${{
                logo: "💬",
                title: "",
                hideHeader: true,
                hideBottomNav: onDetail,
                activeTab: tab,
                tabs: TABS.map(function (t) {
                  return Object.assign({}, t, {
                    badge: t.id === "chats" && unread ? unread : null,
                  });
                }),
                onTabChange: handleTab,
                content: body,
              }}"
            ></dimui-app-shell>
          </div>
        `;
      },
    });

    return { default: MessagingAppDemo, MessagingAppDemo };
  },
);
