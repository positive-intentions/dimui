BP.module(
  "dimui/components/atoms/text-field",
  ["dimui/theme", "dimui/components/atoms/icon-button"],
  function (__dep0, __dep1) {
  const { define, html, css, useStyle, useScope } = Dim;
  const { themeTokens } = __dep0;
  const { IconButton } = __dep1;
  const styles = css`
    ${themeTokens}
    * {
      box-sizing: border-box;
    }
    :host {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: var(--dimui-space-1);
      max-width: 100%;
      min-width: 0;
    }
    label {
      font-size: 0.8rem;
      color: var(--dimui-color-text-muted);
    }
    .control {
      display: flex;
      align-items: center;
      gap: var(--dimui-space-1);
      width: 100%;
      max-width: 100%;
      min-width: 0;
      min-height: 36px;
      padding: 0 var(--dimui-space-1) 0 0.75rem;
      border: 1px solid var(--dimui-color-border);
      border-radius: var(--dimui-radius);
      background: var(--dimui-color-surface);
    }
    .control:focus-within {
      outline: 2px solid var(--dimui-color-focus);
      outline-offset: 1px;
    }
    .control.disabled {
      opacity: 0.55;
    }
    input {
      flex: 1;
      min-width: 0;
      min-height: 36px;
      padding: 0.5rem 0;
      border: none;
      background: transparent;
      color: var(--dimui-color-text);
      font: inherit;
      font-size: 0.875rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    input::placeholder {
      color: var(--dimui-color-text-faint);
    }
    input:focus {
      outline: none;
    }
    input:disabled {
      cursor: not-allowed;
    }
    input:read-only {
      cursor: default;
    }
    dimui-icon-button {
      --dimui-touch: 32px;
      flex-shrink: 0;
    }
  `;
  const TextField = define({
    tag: "dimui-text-field",
    component: (props, { html: tpl, useStyle: style, useScope: scope }) => {
      style(styles);
      scope({ IconButton });

      const id = props.id || "dimui-field";
      const label = props.label || "";
      const value = props.value ?? "";
      const placeholder = props.placeholder || "";
      const type = props.type || "text";
      const disabled = Boolean(props.disabled);
      const readOnly = Boolean(props.readOnly);
      const autocomplete = props.autocomplete || "off";
      const endAdornment =
        props.endAdornment && typeof props.endAdornment === "object"
          ? props.endAdornment
          : null;
      const onInput =
        typeof props.onInput === "function" ? props.onInput : () => {};
      const onKeydown =
        typeof props.onKeydown === "function" ? props.onKeydown : () => {};

      const controlClass = disabled ? "control disabled" : "control";
      const adornment =
        endAdornment && endAdornment.name
          ? tpl`<dimui-icon-button
              .props="${{
                name: endAdornment.name,
                label: endAdornment.label || endAdornment.name,
                size: "sm",
                disabled: Boolean(endAdornment.disabled) || disabled,
                onClick:
                  typeof endAdornment.onClick === "function"
                    ? endAdornment.onClick
                    : () => {},
              }}"
            />`
          : null;

      return tpl`
        <div class="field">
          ${label ? tpl`<label for="${id}">${label}</label>` : null}
          <div class="${controlClass}">
            <input
              id="${id}"
              type="${type}"
              autocomplete="${autocomplete}"
              placeholder="${placeholder}"
              .value="${value}"
              ?disabled="${disabled}"
              ?readonly="${readOnly}"
              @input="${(e) => onInput(e.target.value, e)}"
              @keydown="${onKeydown}"
            />
            ${adornment}
          </div>
        </div>
      `;
    },
  });
  return { TextField };
  },
);
