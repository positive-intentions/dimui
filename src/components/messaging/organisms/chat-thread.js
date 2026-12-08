BP.module(
  "dimui/components/messaging/organisms/chat-thread",
  [
    "dimui/lib/messaging/tokens",
    "dimui/lib/messaging/messages",
    "dimui/components/messaging/molecules/chat-header",
    "dimui/components/messaging/molecules/composer",
    "dimui/components/messaging/molecules/message-bubble",
    "dimui/components/messaging/molecules/incoming-call-banner",
    "dimui/components/atoms/empty-state",
  ],
  function (tokens, messagesLib, header, composer, bubble, banner, empty) {
    const { define, css } = Dim;
    const { messagingTokens } = tokens;
    const { withDateChips } = messagesLib;
    const { ChatHeader } = header;
    const { Composer } = composer;
    const { MessageBubble } = bubble;
    const { IncomingCallBanner } = banner;
    const { EmptyState } = empty;

    const STICK_PX = 80;

    const styles = css`
      ${messagingTokens}

      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }

      .thread {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
        background: var(--dimui-color-bg);
        color: var(--dimui-color-text);
      }

      .messages {
        flex: 1;
        min-height: 0;
        overflow: auto;
        padding: 0.75rem;
        display: flex;
        flex-direction: column;
      }

      .chip {
        align-self: center;
        margin: 0.5rem 0;
        padding: 0.2rem 0.65rem;
        border-radius: 999px;
        background: var(--dimui-color-surface);
        color: var(--dimui-color-text-muted);
        font-size: 0.75rem;
      }

      .bottom-sentinel {
        width: 100%;
        height: 1px;
        flex-shrink: 0;
      }
    `;

    function prefersReducedMotion() {
      try {
        return Boolean(
          window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        );
      } catch (e) {
        return false;
      }
    }

    function isNearBottom(el) {
      if (!el) return true;
      return el.scrollHeight - el.scrollTop - el.clientHeight < STICK_PX;
    }

    function lastMessage(list) {
      if (!list || !list.length) return null;
      return list[list.length - 1];
    }

    function messageFingerprint(list) {
      const last = lastMessage(list);
      if (!last) return "0";
      return (
        String(list.length) +
        ":" +
        String(last.id || "") +
        ":" +
        String((last.attachment && last.attachment.phase) || "") +
        ":" +
        String((last.attachment && last.attachment.bytesDone) || "")
      );
    }

    const ChatThread = define({
      tag: "dimui-chat-thread",
      component: (
        props,
        {
          html: tpl,
          useStyle: style,
          useScope: scope,
          useRef: ref,
          useEffect: effect,
        },
      ) => {
        style(styles);
        scope({
          ChatHeader,
          Composer,
          MessageBubble,
          IncomingCallBanner,
          EmptyState,
        });

        const theme = props.theme === "light" ? "light" : "dark";
        const peer = props.peer || {};
        const peerKey = String(peer.id || peer.handle || peer.name || "");
        const connected = Boolean(props.connected);
        const online = Boolean(props.online);
        const typing = Boolean(props.typing);
        const list = Array.isArray(props.messages) ? props.messages : [];
        const rows = withDateChips(list);
        const incomingOpen = Boolean(props.incomingOpen);
        const incomingKind = props.incomingKind || "voice";

        const onSend =
          typeof props.onSend === "function" ? props.onSend : () => {};
        const onAttach =
          typeof props.onAttach === "function" ? props.onAttach : () => {};
        const onTyping =
          typeof props.onTyping === "function" ? props.onTyping : () => {};
        const onVoice =
          typeof props.onVoice === "function" ? props.onVoice : () => {};
        const onVideo =
          typeof props.onVideo === "function" ? props.onVideo : () => {};
        const onLock =
          typeof props.onLock === "function" ? props.onLock : () => {};
        const onPeerClick =
          typeof props.onPeerClick === "function" ? props.onPeerClick : null;
        const onCancelFile =
          typeof props.onCancelFile === "function" ? props.onCancelFile : null;
        const onDownloadFile =
          typeof props.onDownloadFile === "function"
            ? props.onDownloadFile
            : null;
        const onAcceptIncoming =
          typeof props.onAcceptIncoming === "function"
            ? props.onAcceptIncoming
            : () => {};
        const onDeclineIncoming =
          typeof props.onDeclineIncoming === "function"
            ? props.onDeclineIncoming
            : () => {};
        const menuItems = Array.isArray(props.menuItems) ? props.menuItems : [];

        const messagesRef = ref(null);
        const stickRef = ref(true);
        const peerSeenRef = ref("");
        const fingerprint = messageFingerprint(list);

        const onMessagesScroll = () => {
          const el = messagesRef.current;
          if (!el) return;
          stickRef.current = isNearBottom(el);
        };

        effect(() => {
          const el = messagesRef.current;
          if (!el) return;

          const threadChanged = peerSeenRef.current !== peerKey;
          if (threadChanged) {
            peerSeenRef.current = peerKey;
            stickRef.current = true;
          }

          const last = lastMessage(list);
          const outgoing = last && last.direction === "out";
          const shouldScroll =
            threadChanged || outgoing || stickRef.current === true;
          if (!shouldScroll) return;

          const smooth =
            !threadChanged && !prefersReducedMotion() ? "smooth" : "auto";
          const run = () => {
            const box = messagesRef.current;
            if (!box) return;
            box.scrollTo({ top: box.scrollHeight, behavior: smooth });
            stickRef.current = true;
          };
          // Wait a frame so new bubbles have laid out.
          if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(run);
          } else {
            setTimeout(run, 0);
          }
        }, [peerKey, fingerprint]);

        return tpl`
          <div class="thread frame" data-theme="${theme}">
            <dimui-chat-header
              .props="${{
                peer,
                online,
                typing,
                onVoice,
                onVideo,
                onLock,
                onPeerClick,
                menuItems,
              }}"
            />
            <dimui-incoming-call-banner
              .props="${{
                open: incomingOpen,
                peer,
                kind: incomingKind,
                onAccept: onAcceptIncoming,
                onDecline: onDeclineIncoming,
              }}"
            />
            <div
              class="messages"
              ref=${messagesRef}
              @scroll="${onMessagesScroll}"
            >
              ${
                rows.length
                  ? rows.map((row) => {
                      if (row.type === "chip") {
                        return tpl`<div class="chip">${row.label}</div>`;
                      }
                      return tpl`
                        <dimui-message-bubble
                          .props="${{
                            message: row.message,
                            onCancelFile,
                            onDownloadFile,
                          }}"
                        />
                      `;
                    })
                  : tpl`
                      <dimui-empty-state
                        .props="${{
                          title: "No messages yet",
                          hint: "Say hello once you are connected.",
                        }}"
                      />
                    `
              }
              <div class="bottom-sentinel" aria-hidden="true"></div>
            </div>
            <dimui-composer
              .props="${{
                enabled: connected,
                disabledHint: connected
                  ? "Waiting for peer…"
                  : "Wait for connection",
                onSend,
                onAttach,
                onTyping,
              }}"
            />
          </div>
        `;
      },
    });

    return { ChatThread };
  },
);
