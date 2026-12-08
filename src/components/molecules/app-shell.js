BP.module(
  "dimui/components/molecules/app-shell",
  ["dimui/theme","dimui/components/atoms/badge"],
  function (__dep0, __dep1) {
  const { define, html, css, useStyle, useScope } = Dim;
  const { themeTokens } = __dep0;
  const { Badge } = __dep1;
  const styles = css`
    ${themeTokens}
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      flex: 1;
      width: 100%;
    }
    .app {
      display: flex;
      flex-direction: row;
      align-items: stretch;
      flex: 1;
      min-height: 0;
      width: 100%;
      height: 100%;
      background: var(--dimui-color-bg);
      color: var(--dimui-color-text);
      overflow: hidden;
      position: relative;
    }
    .sidebar {
      width: 72px;
      align-self: stretch;
      height: auto;
      min-height: 100%;
      background: var(--dimui-color-surface);
      border-right: 1px solid var(--dimui-color-border-subtle);
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1rem 0;
      flex-shrink: 0;
    }
    .logo {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--dimui-color-primary) 18%, transparent);
      display: grid;
      place-items: center;
      margin-bottom: 1.5rem;
      font-size: 1.25rem;
    }
    .tab {
      position: relative;
      width: 48px;
      height: 48px;
      border: none;
      border-radius: 12px;
      background: transparent;
      cursor: pointer;
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
      color: var(--dimui-color-text);
    }
    .tab:hover {
      background: var(--dimui-color-surface-hover);
    }
    .tab.active {
      background: color-mix(in srgb, var(--dimui-color-primary) 16%, transparent);
    }
    .tab-badge {
      position: absolute;
      top: 4px;
      right: 4px;
    }
    .main {
      flex: 1;
      align-self: stretch;
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
    }
    .main.hide-chrome .app-header,
    .main.hide-chrome .bottom-nav,
    .main.hide-header .app-header,
    .main.hide-bottom-nav .bottom-nav {
      display: none;
    }
    .bottom-nav .tab-badge {
      position: absolute;
      top: 4px;
      right: calc(50% - 18px);
    }
    .app-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 52px;
      padding: 0 1rem;
      border-bottom: 1px solid var(--dimui-color-border-subtle);
      background: var(--dimui-color-surface);
      flex-shrink: 0;
    }
    .app-header h1 {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 650;
    }
    .content {
      flex: 1;
      min-height: 0;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .content > * {
      flex: 1;
      min-height: 0;
      min-width: 0;
      height: 100%;
    }
    ::slotted([slot="content"]) {
      flex: 1;
      min-height: 0;
      min-width: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .bottom-nav {
      display: none;
      border-top: 1px solid var(--dimui-color-border-subtle);
      background: var(--dimui-color-surface);
      padding-bottom: env(safe-area-inset-bottom, 0);
      flex-shrink: 0;
    }
    .bottom-nav .tabs {
      display: flex;
      width: 100%;
    }
    .bottom-nav button {
      flex: 1;
      min-height: 52px;
      border: none;
      background: transparent;
      color: var(--dimui-color-text-muted);
      font: inherit;
      font-size: 0.75rem;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.15rem;
      position: relative;
    }
    .bottom-nav button.active {
      color: var(--dimui-color-primary);
    }
    /* Mobile: hide left rail, pin tabs to the viewport bottom. */
    @media (max-width: 900px) {
      .sidebar {
        display: none;
      }
      .app {
        flex-direction: column;
      }
      .main {
        width: 100%;
        flex: 1;
        min-height: 0;
      }
      .main:not(.hide-bottom-nav):not(.hide-chrome) {
        padding-bottom: calc(52px + env(safe-area-inset-bottom, 0px));
      }
      .bottom-nav {
        display: block;
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 40;
        width: 100%;
        box-sizing: border-box;
      }
      .main.hide-chrome .bottom-nav,
      .main.hide-bottom-nav .bottom-nav {
        display: none;
      }
    }
  `;
  const AppShell = define({
    tag: "dimui-app-shell",
    component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
      style(styles);
      scope({ Badge });

      const tabs = Array.isArray(props.tabs) ? props.tabs : [];
      const activeTab = props.activeTab ?? 0;
      const title = props.title || "";
      const hideChrome = Boolean(props.hideChrome);
      const hideHeader =
        hideChrome || Boolean(props.hideHeader);
      const hideBottomNav =
        hideChrome || Boolean(props.hideBottomNav);
      const logo = props.logo || "✦";
      const headerEnd = props.headerEnd || null;
      const content = props.content;
      const cartBadge = props.cartBadge;
      const onTabChange =
        typeof props.onTabChange === "function" ? props.onTabChange : () => {};

      const mainClasses = ["main"];
      if (hideChrome) mainClasses.push("hide-chrome");
      if (hideHeader) mainClasses.push("hide-header");
      if (hideBottomNav) mainClasses.push("hide-bottom-nav");
      const mainClass = mainClasses.join(" ");

      function tabBadge(tab) {
        const badge =
          tab && tab.badge != null
            ? tab.badge
            : tab && tab.id === 1 && cartBadge != null
              ? cartBadge
              : null;
        if (badge == null || badge === "" || badge === 0) return null;
        return tpl`<span class="tab-badge"><dimui-badge .props="${{ label: String(badge) }}" /></span>`;
      }

      // Prefer light-DOM slot so nested custom elements stay in the parent's
      // template (TemplateResults inside .props do not reliably upgrade under
      // DimTest.mount). props.content still works for stories/demos.
      const body =
        content != null ? content : tpl`<slot name="content"></slot>`;

      return tpl`
        <div class="app">
          <nav class="sidebar" aria-label="Primary">
            <div class="logo">${logo}</div>
            ${tabs.map(
              (tab) => tpl`
                <button
                  type="button"
                  class="tab${tab.id === activeTab ? " active" : ""}"
                  title="${tab.label}"
                  aria-label="${tab.label}"
                  @click="${() => onTabChange(tab.id)}"
                >
                  ${tab.icon}
                  ${tabBadge(tab)}
                </button>
              `,
            )}
          </nav>
          <div class="${mainClass}">
            <header class="app-header">
              <h1>${title}</h1>
              <div>${headerEnd}</div>
            </header>
            <div class="content">${body}</div>
            <nav class="bottom-nav" aria-label="Primary mobile">
              <div class="tabs">
                ${tabs.map(
                  (tab) => tpl`
                    <button
                      type="button"
                      class="${tab.id === activeTab ? "active" : ""}"
                      @click="${() => onTabChange(tab.id)}"
                    >
                      <span>${tab.icon}</span>
                      <span>${tab.label}</span>
                      ${tabBadge(tab)}
                    </button>
                  `,
                )}
              </div>
            </nav>
          </div>
        </div>
      `;
    },
  });
  return { AppShell };
  },
);
