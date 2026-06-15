(() => {
  "use strict";
  var e,
    t = {
      866() {
        const e = window.wp.blocks,
          t = window.wp.element,
          n = window.wp.i18n,
          s = window.wp.components,
          l = window.wp.blockEditor;
        function o(e, t) {
          return e && "string" == typeof e
            ? "transparent" === e.toLowerCase()
              ? "transparent"
              : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(e)
                ? e
                : t
            : t;
        }
        const i = window.ReactJSXRuntime;
        function a({
          label: e,
          value: t,
          defaultColor: l,
          onChange: a,
          allowTransparent: c = !0,
        }) {
          const r = o(t, l),
            f = "transparent" === r ? void 0 : r;
          return (0, i.jsxs)("div", {
            className: "swiftblock-color-field",
            children: [
              (0, i.jsx)("p", {
                className: "components-base-control__label",
                children: e,
              }),
              (0, i.jsx)(s.ColorPalette, {
                value: f,
                onChange: (e) => a(o(e, l)),
                clearable: !1,
              }),
              (0, i.jsxs)("div", {
                className: "swiftblock-color-field__actions",
                children: [
                  (0, i.jsx)(s.TextControl, {
                    label: (0, n.__)(
                      "Custom color code",
                      "swiftblock-elements",
                    ),
                    value: "transparent" === r ? "transparent" : r,
                    placeholder: "#ffffff",
                    onChange: (e) =>
                      a(
                        (function (e, t) {
                          if (!e || "string" != typeof e) return t;
                          const n = e.trim();
                          return "transparent" === n.toLowerCase()
                            ? "transparent"
                            : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(n)
                              ? n
                              : t;
                        })(e, r),
                      ),
                    __nextHasNoMarginBottom: !0,
                  }),
                  c &&
                    (0, i.jsx)(s.Button, {
                      variant: "secondary",
                      onClick: () => a("transparent"),
                      children: (0, n.__)("Transparent", "swiftblock-elements"),
                    }),
                ],
              }),
            ],
          });
        }
        const c = "1280",
          r = "#f0fdf4",
          f = "#16a34a",
          m = "#0b1c10",
          d = "#4b5563",
          u = "#ffffff",
          b = "#86efac",
          p = { 900: 900, 1140: 1140, 1280: 1280, 1560: 1560 };
        function w(e, t) {
          if (p[e]) return p[e];
          if ("custom" === e) {
            const e = parseInt(t, 10);
            return Number.isNaN(e) ? 1280 : Math.min(1920, Math.max(600, e));
          }
          return p[c];
        }
        const _ = [
            {
              label: (0, n.__)("System UI", "swiftblock-elements"),
              value: "system-ui, sans-serif",
            },
            {
              label: (0, n.__)("Arial", "swiftblock-elements"),
              value: "Arial, Helvetica, sans-serif",
            },
            {
              label: (0, n.__)("Georgia", "swiftblock-elements"),
              value: "Georgia, serif",
            },
            {
              label: (0, n.__)("Times New Roman", "swiftblock-elements"),
              value: '"Times New Roman", Times, serif',
            },
            {
              label: (0, n.__)("Verdana", "swiftblock-elements"),
              value: "Verdana, sans-serif",
            },
            {
              label: (0, n.__)("Trebuchet MS", "swiftblock-elements"),
              value: '"Trebuchet MS", sans-serif',
            },
          ],
          h = {
            "Sans Serif": "sans-serif",
            Serif: "serif",
            Monospace: "monospace",
            Handwriting: "cursive",
            Display: "sans-serif",
          };
        let k = null;
        function g({ label: e, value: l, onChange: o }) {
          const [a, c] = (0, t.useState)([]),
            [r, f] = (0, t.useState)(!0);
          ((0, t.useEffect)(() => {
            let e = !0;
            return (
              (async function () {
                if (k) return k;
                try {
                  const e = await fetch(
                    "https://fonts.google.com/metadata/fonts",
                    { credentials: "omit" },
                  );
                  if (!e.ok) return [];
                  const t = (await e.text()).replace(/^\)\]\}'\n?/, ""),
                    n = JSON.parse(t);
                  return (
                    (k = (n?.familyMetadataList || [])
                      .map((e) => {
                        return {
                          label: e.family,
                          value:
                            ((t = e.family),
                            (n = e.category),
                            `"${t}", ${h[n] || "sans-serif"}`),
                        };
                        var t, n;
                      })
                      .sort((e, t) => e.label.localeCompare(t.label))),
                    k
                  );
                } catch {
                  return [];
                }
              })().then((t) => {
                e && (c(t), f(!1));
              }),
              () => {
                e = !1;
              }
            );
          }, []),
            (0, t.useEffect)(() => {
              const e = (function (e) {
                if (!e || "string" != typeof e) return "";
                const t = e.match(
                  /^"([^"]+)",\s*(?:sans-serif|serif|monospace|cursive|fantasy)$/i,
                );
                return t ? t[1] : "";
              })(l);
              e &&
                (function (e) {
                  if (!e) return;
                  const t = `swiftblock-gf-${e.replace(/\s+/g, "-").toLowerCase()}`,
                    n = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e).replace(/%20/g, "+")}:wght@400;500;600;700&display=swap`,
                    s = [document];
                  try {
                    window.parent &&
                      window.parent.document &&
                      window.parent.document !== document &&
                      s.push(window.parent.document);
                  } catch {}
                  s.forEach((e) => {
                    if (!e?.head || e.getElementById(t)) return;
                    const s = e.createElement("link");
                    ((s.id = t),
                      (s.rel = "stylesheet"),
                      (s.href = n),
                      e.head.appendChild(s));
                  });
                })(e);
            }, [l]));
          const m = (0, t.useMemo)(() => [..._, ...a], [a]);
          return (0, i.jsxs)("div", {
            className: "swiftblock-font-family-control",
            children: [
              (0, i.jsx)(s.ComboboxControl, {
                __nextHasNoMarginBottom: !0,
                label: e || (0, n.__)("Font Family", "swiftblock-elements"),
                help: r
                  ? (0, n.__)("Loading Google Fonts…", "swiftblock-elements")
                  : (0, n.__)(
                      "Search system or Google fonts.",
                      "swiftblock-elements",
                    ),
                value: l,
                options: m,
                onChange: (e) => {
                  e && o(e);
                },
              }),
              r &&
                (0, i.jsx)("div", {
                  className: "swiftblock-font-family-control__loading",
                  children: (0, i.jsx)(s.Spinner, {}),
                }),
            ],
          });
        }
        function v(e, t, n = 0, s = 120) {
          const l = parseInt(e, 10);
          return Number.isNaN(l)
            ? t
            : 0 === l
              ? 0
              : Math.min(s, Math.max(n, l));
        }
        function x(e, t) {
          return v(e, t, 10, 72);
        }
        function C(e, t) {
          const n = {};
          return (
            t.forEach((t) => {
              const s = t.isFont ? x : v,
                l = t.isFont ? 10 : (t.min ?? 0),
                o = t.isFont ? 72 : (t.max ?? 120),
                i = s(e[t.key], t.default, l, o),
                a = s(e[`${t.key}Tablet`], 0, l, o),
                c = s(e[`${t.key}Mobile`], 0, l, o);
              !(function (e, t, n, s, l) {
                ((e[`--sb-${t}`] = `${n}px`),
                  s > 0 && (e[`--sb-${t}-tablet`] = `${s}px`),
                  l > 0 && (e[`--sb-${t}-mobile`] = `${l}px`));
              })(n, t.cssVar, i, a, c);
            }),
            n
          );
        }
        const y = [
          {
            name: "desktop",
            title: (0, n.__)("Desktop", "swiftblock-elements"),
          },
          { name: "tablet", title: (0, n.__)("Tablet", "swiftblock-elements") },
          { name: "mobile", title: (0, n.__)("Phone", "swiftblock-elements") },
        ];
        function j({ previewDevice: e, onChange: t }) {
          return (0, i.jsxs)(s.PanelBody, {
            title: (0, n.__)("Responsive Preview", "swiftblock-elements"),
            initialOpen: !0,
            children: [
              (0, i.jsx)("p", {
                className: "swiftblock-responsive-panel__help",
                children: (0, n.__)(
                  "Choose a device to edit and preview sizes in the canvas. Phone and tablet values of 0 inherit from the larger breakpoint.",
                  "swiftblock-elements",
                ),
              }),
              (0, i.jsx)("div", {
                className: "swiftblock-device-preview-tabs",
                children: y.map((n) =>
                  (0, i.jsx)(
                    s.Button,
                    {
                      variant: e === n.name ? "primary" : "secondary",
                      onClick: () => t(n.name),
                      children: n.title,
                    },
                    n.name,
                  ),
                ),
              }),
            ],
          });
        }
        function F({
          title: e,
          fields: t,
          attributes: l,
          setAttributes: o,
          previewDevice: a = "desktop",
          initialOpen: c = !1,
        }) {
          const r = y.find((e) => e.name === a) || y[0];
          return (0, i.jsxs)(s.PanelBody, {
            title: e,
            initialOpen: c,
            children: [
              (0, i.jsxs)("p", {
                className: "swiftblock-responsive-panel__device",
                children: [
                  (0, n.__)("Editing:", "swiftblock-elements"),
                  " ",
                  (0, i.jsx)("strong", { children: r.title }),
                ],
              }),
              t.map((e) => {
                const t =
                  ((n = e.key),
                  "tablet" === (c = a)
                    ? `${n}Tablet`
                    : "mobile" === c
                      ? `${n}Mobile`
                      : n);
                var n, c;
                const r = e.isFont ? x : v,
                  f = e.isFont ? 10 : (e.min ?? 0),
                  m = e.isFont ? 72 : (e.max ?? 120),
                  d = "desktop" === a ? e.default : 0,
                  u = r(l[t], d, f, m);
                return (0, i.jsx)(
                  s.RangeControl,
                  {
                    __nextHasNoMarginBottom: !0,
                    label: e.label,
                    help: e.help,
                    value: u,
                    onChange: (e) => o({ [t]: r(e, d, f, m) }),
                    min: f,
                    max: m,
                  },
                  `${a}-${e.key}`,
                );
              }),
            ],
          });
        }
        const N = [
            {
              key: "sectionPaddingY",
              cssVar: "section-padding-y",
              label: (0, n.__)(
                "Section Padding (Vertical)",
                "swiftblock-elements",
              ),
              default: 64,
              min: 8,
              max: 120,
            },
            {
              key: "sectionPaddingX",
              cssVar: "section-padding-x",
              label: (0, n.__)(
                "Section Padding (Horizontal)",
                "swiftblock-elements",
              ),
              default: 24,
              min: 0,
              max: 80,
            },
            {
              key: "columnGap",
              cssVar: "column-gap",
              label: (0, n.__)("Column Gap", "swiftblock-elements"),
              default: 48,
              min: 0,
              max: 96,
            },
            {
              key: "itemGap",
              cssVar: "item-gap",
              label: (0, n.__)("FAQ Item Gap", "swiftblock-elements"),
              default: 12,
              min: 0,
              max: 48,
            },
          ],
          S = [
            {
              key: "labelFontSize",
              cssVar: "label-size",
              label: (0, n.__)("Label Font Size", "swiftblock-elements"),
              default: 14,
              isFont: !0,
            },
            {
              key: "headingFontSize",
              cssVar: "heading-size",
              label: (0, n.__)("Heading Font Size", "swiftblock-elements"),
              default: 48,
              isFont: !0,
            },
            {
              key: "descriptionFontSize",
              cssVar: "description-size",
              label: (0, n.__)("Description Font Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "questionFontSize",
              cssVar: "question-size",
              label: (0, n.__)("Question Font Size", "swiftblock-elements"),
              default: 17,
              isFont: !0,
            },
            {
              key: "answerFontSize",
              cssVar: "answer-size",
              label: (0, n.__)("Answer Font Size", "swiftblock-elements"),
              default: 15,
              isFont: !0,
            },
          ],
          O = [...N, ...S];
        function $({ isOpen: e }) {
          return (0, i.jsx)("span", {
            className: "swiftblock-faq-section__icon",
            "aria-hidden": "true",
            children: (0, i.jsxs)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              viewBox: "0 0 24 24",
              width: "18",
              height: "18",
              children: [
                (0, i.jsx)("circle", {
                  cx: "12",
                  cy: "12",
                  r: "11",
                  fill: "currentColor",
                  opacity: "0.12",
                }),
                (0, i.jsx)("path", {
                  d: e ? "M8 14l4-4 4 4" : "M8 10l4 4 4-4",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "1.8",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                }),
              ],
            }),
          });
        }
        function B({
          item: e,
          isOpen: t,
          onToggle: o,
          onChange: a,
          onRemove: c,
          canRemove: r,
        }) {
          return (0, i.jsxs)("div", {
            className: "swiftblock-faq-section__item" + (t ? " is-open" : ""),
            children: [
              (0, i.jsxs)("div", {
                className: "swiftblock-faq-section__trigger",
                children: [
                  (0, i.jsx)(l.RichText, {
                    tagName: "span",
                    className: "swiftblock-faq-section__question",
                    value: e.question,
                    onChange: (e) => a({ question: e }),
                    placeholder: (0, n.__)("Question…", "swiftblock-elements"),
                    allowedFormats: [],
                  }),
                  (0, i.jsx)("button", {
                    type: "button",
                    className: "swiftblock-faq-section__toggle",
                    onClick: o,
                    "aria-expanded": t,
                    "aria-label": (0, n.__)(
                      "Toggle answer",
                      "swiftblock-elements",
                    ),
                    children: (0, i.jsx)($, { isOpen: t }),
                  }),
                ],
              }),
              (0, i.jsx)("div", {
                className: "swiftblock-faq-section__panel",
                hidden: !t,
                children: (0, i.jsx)(l.RichText, {
                  tagName: "p",
                  className: "swiftblock-faq-section__answer",
                  value: e.answer,
                  onChange: (e) => a({ answer: e }),
                  placeholder: (0, n.__)("Answer…", "swiftblock-elements"),
                  allowedFormats: ["core/bold", "core/italic", "core/link"],
                }),
              }),
              r &&
                (0, i.jsx)(s.Button, {
                  className: "swiftblock-faq-section__remove",
                  variant: "link",
                  isDestructive: !0,
                  onClick: c,
                  children: (0, n.__)("Remove item", "swiftblock-elements"),
                }),
            ],
          });
        }
        const T = JSON.parse('{"UU":"swiftblock/faq-section"}');
        (0, e.registerBlockType)(T.UU, {
          edit: function ({ attributes: e, setAttributes: p }) {
            const _ = e.items || [],
              {
                previewDevice: h,
                setPreviewDevice: k,
                previewClassName: y,
              } = (function () {
                const [e, n] = (0, t.useState)("desktop");
                return {
                  previewDevice: e,
                  setPreviewDevice: n,
                  previewClassName:
                    "desktop" !== e ? ` is-editor-preview-${e}` : "",
                };
              })(),
              $ = (function (e, t = "desktop") {
                return (function (e, t, n, s) {
                  if (!s || "desktop" === s) return e;
                  const l = { ...e };
                  return (
                    n.forEach((e) => {
                      const n = e.isFont ? x : v,
                        o = e.isFont ? 10 : (e.min ?? 0),
                        i = e.isFont ? 72 : (e.max ?? 120),
                        a = n(t[e.key], e.default, o, i),
                        c = n(t[`${e.key}Tablet`], 0, o, i),
                        r = n(t[`${e.key}Mobile`], 0, o, i);
                      let f = a;
                      ("tablet" === s && c > 0 && (f = c),
                        "mobile" === s && (r > 0 ? (f = r) : c > 0 && (f = c)),
                        (l[`--sb-${e.cssVar}`] = `${f}px`));
                    }),
                    l
                  );
                })(
                  {
                    "--sb-section-bg": o(e.sectionBgColor, r),
                    "--sb-accent": o(e.accentColor, b),
                    "--sb-label-color": o(e.labelColor, f),
                    "--sb-heading-color": o(e.headingColor, m),
                    "--sb-text-color": o(e.textColor, d),
                    "--sb-item-bg": o(e.itemBgColor, u),
                    "--sb-font-family": e.fontFamily || "system-ui, sans-serif",
                    "--sb-container-max-width": `${w(e.containerWidth, e.customContainerWidth)}px`,
                    ...C(e, O),
                  },
                  e,
                  O,
                  t,
                );
              })(e, h),
              T = parseInt(e.defaultOpenIndex, 10) || 0,
              [q, M] = (0, t.useState)(() => (Number.isNaN(T) ? [] : [T])),
              A = e.sectionLayout || "full",
              R = (0, l.useBlockProps)({
                className: `swiftblock-faq-section${"contained" === A ? " is-section-contained" : ""}${y}`,
                style: $,
              });
            return (0, i.jsxs)(i.Fragment, {
              children: [
                (0, i.jsxs)(l.InspectorControls, {
                  children: [
                    (0, i.jsxs)(s.PanelBody, {
                      title: (0, n.__)("Layout", "swiftblock-elements"),
                      initialOpen: !0,
                      children: [
                        (0, i.jsx)(s.SelectControl, {
                          label: (0, n.__)(
                            "Section Width",
                            "swiftblock-elements",
                          ),
                          value: A,
                          options: [
                            {
                              label: (0, n.__)(
                                "Full Width Background",
                                "swiftblock-elements",
                              ),
                              value: "full",
                            },
                            {
                              label: (0, n.__)(
                                "Contained",
                                "swiftblock-elements",
                              ),
                              value: "contained",
                            },
                          ],
                          onChange: (e) => p({ sectionLayout: e }),
                          help: (0, n.__)(
                            "Full width stretches the background edge-to-edge while content stays inside the container.",
                            "swiftblock-elements",
                          ),
                        }),
                        (0, i.jsx)(s.SelectControl, {
                          label: (0, n.__)(
                            "Container Max Width",
                            "swiftblock-elements",
                          ),
                          value: e.containerWidth || c,
                          options: [
                            {
                              label: (0, n.__)(
                                "900px — Compact",
                                "swiftblock-elements",
                              ),
                              value: "900",
                            },
                            {
                              label: (0, n.__)(
                                "1140px — Standard",
                                "swiftblock-elements",
                              ),
                              value: "1140",
                            },
                            {
                              label: (0, n.__)(
                                "1280px — Wide",
                                "swiftblock-elements",
                              ),
                              value: "1280",
                            },
                            {
                              label: (0, n.__)(
                                "1560px — Extra Wide",
                                "swiftblock-elements",
                              ),
                              value: "1560",
                            },
                            {
                              label: (0, n.__)("Custom", "swiftblock-elements"),
                              value: "custom",
                            },
                          ],
                          onChange: (e) => p({ containerWidth: e }),
                        }),
                        "custom" === e.containerWidth &&
                          (0, i.jsx)(s.RangeControl, {
                            label: (0, n.__)(
                              "Custom Width (px)",
                              "swiftblock-elements",
                            ),
                            value: w("custom", e.customContainerWidth),
                            onChange: (e) => p({ customContainerWidth: e }),
                            min: 600,
                            max: 1920,
                            step: 10,
                          }),
                        (0, i.jsx)(s.RangeControl, {
                          label: (0, n.__)(
                            "Default Open Item",
                            "swiftblock-elements",
                          ),
                          value: T,
                          onChange: (e) => {
                            (p({ defaultOpenIndex: e }), M([e]));
                          },
                          min: 0,
                          max: Math.max(0, _.length - 1),
                        }),
                        (0, i.jsx)(s.ToggleControl, {
                          label: (0, n.__)(
                            "Allow multiple open items",
                            "swiftblock-elements",
                          ),
                          checked: !!e.allowMultipleOpen,
                          onChange: (e) => p({ allowMultipleOpen: e }),
                        }),
                      ],
                    }),
                    (0, i.jsxs)(s.PanelBody, {
                      title: (0, n.__)("Section Colors", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, i.jsx)(a, {
                          label: (0, n.__)(
                            "Section Background",
                            "swiftblock-elements",
                          ),
                          value: e.sectionBgColor,
                          defaultColor: r,
                          onChange: (e) => p({ sectionBgColor: e }),
                        }),
                        (0, i.jsx)(a, {
                          label: (0, n.__)(
                            "Gradient Accent",
                            "swiftblock-elements",
                          ),
                          value: e.accentColor,
                          defaultColor: b,
                          onChange: (e) => p({ accentColor: e }),
                        }),
                        (0, i.jsx)(a, {
                          label: (0, n.__)(
                            "Label Color",
                            "swiftblock-elements",
                          ),
                          value: e.labelColor,
                          defaultColor: f,
                          onChange: (e) => p({ labelColor: e }),
                        }),
                        (0, i.jsx)(a, {
                          label: (0, n.__)(
                            "Heading Color",
                            "swiftblock-elements",
                          ),
                          value: e.headingColor,
                          defaultColor: m,
                          onChange: (e) => p({ headingColor: e }),
                        }),
                        (0, i.jsx)(a, {
                          label: (0, n.__)("Body Text", "swiftblock-elements"),
                          value: e.textColor,
                          defaultColor: d,
                          onChange: (e) => p({ textColor: e }),
                        }),
                        (0, i.jsx)(a, {
                          label: (0, n.__)(
                            "FAQ Card Background",
                            "swiftblock-elements",
                          ),
                          value: e.itemBgColor,
                          defaultColor: u,
                          onChange: (e) => p({ itemBgColor: e }),
                        }),
                      ],
                    }),
                    (0, i.jsx)(s.PanelBody, {
                      title: (0, n.__)("Typography", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, i.jsx)(g, {
                        value: e.fontFamily,
                        onChange: (e) => p({ fontFamily: e }),
                      }),
                    }),
                    (0, i.jsx)(j, { previewDevice: h, onChange: k }),
                    (0, i.jsx)(F, {
                      title: (0, n.__)(
                        "Responsive Spacing",
                        "swiftblock-elements",
                      ),
                      fields: N,
                      attributes: e,
                      setAttributes: p,
                      previewDevice: h,
                    }),
                    (0, i.jsx)(F, {
                      title: (0, n.__)(
                        "Responsive Typography",
                        "swiftblock-elements",
                      ),
                      fields: S,
                      attributes: e,
                      setAttributes: p,
                      previewDevice: h,
                    }),
                    (0, i.jsx)(s.PanelBody, {
                      title: (0, n.__)("FAQ Items", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, i.jsx)(s.Button, {
                        variant: "secondary",
                        onClick: () => {
                          p({
                            items: [
                              ..._,
                              {
                                question: (0, n.__)(
                                  "New question",
                                  "swiftblock-elements",
                                ),
                                answer: "",
                              },
                            ],
                          });
                        },
                        children: (0, n.__)(
                          "Add FAQ item",
                          "swiftblock-elements",
                        ),
                      }),
                    }),
                  ],
                }),
                (0, i.jsx)("section", {
                  ...R,
                  children: (0, i.jsx)("div", {
                    className: "swiftblock-faq-section__container",
                    children: (0, i.jsxs)("div", {
                      className: "swiftblock-faq-section__layout",
                      children: [
                        (0, i.jsxs)("div", {
                          className: "swiftblock-faq-section__intro",
                          children: [
                            (0, i.jsx)("p", {
                              className: "swiftblock-faq-section__label",
                              children: (0, i.jsx)(l.RichText, {
                                tagName: "span",
                                value: e.label,
                                onChange: (e) => p({ label: e }),
                                placeholder: (0, n.__)(
                                  "FAQs",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                            }),
                            (0, i.jsx)(l.RichText, {
                              tagName: "h2",
                              className: "swiftblock-faq-section__heading",
                              value: e.heading,
                              onChange: (e) => p({ heading: e }),
                              placeholder: (0, n.__)(
                                "Frequently Asked Questions",
                                "swiftblock-elements",
                              ),
                              allowedFormats: [],
                            }),
                            (0, i.jsx)(l.RichText, {
                              tagName: "p",
                              className: "swiftblock-faq-section__description",
                              value: e.description,
                              onChange: (e) => p({ description: e }),
                              placeholder: (0, n.__)(
                                "Section description…",
                                "swiftblock-elements",
                              ),
                              allowedFormats: [],
                            }),
                          ],
                        }),
                        (0, i.jsx)("div", {
                          className: "swiftblock-faq-section__list",
                          children: _.map((t, n) =>
                            (0, i.jsx)(
                              B,
                              {
                                item: t,
                                isOpen: q.includes(n),
                                onToggle: () =>
                                  ((t) => {
                                    e.allowMultipleOpen
                                      ? M((e) =>
                                          e.includes(t)
                                            ? e.filter((e) => e !== t)
                                            : [...e, t],
                                        )
                                      : M((e) => (e.includes(t) ? [] : [t]));
                                  })(n),
                                onChange: (e) =>
                                  ((e, t) => {
                                    p({
                                      items: _.map((n, s) =>
                                        s === e ? { ...n, ...t } : n,
                                      ),
                                    });
                                  })(n, e),
                                onRemove: () =>
                                  ((e) => {
                                    _.length <= 1 ||
                                      (p({
                                        items: _.filter((t, n) => n !== e),
                                      }),
                                      M((t) =>
                                        t
                                          .filter((t) => t !== e)
                                          .map((t) => (t > e ? t - 1 : t)),
                                      ));
                                  })(n),
                                canRemove: _.length > 1,
                              },
                              `faq-item-${n}`,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
                }),
              ],
            });
          },
          save: function () {
            return null;
          },
        });
      },
    },
    n = {};
  function s(e) {
    var l = n[e];
    if (void 0 !== l) return l.exports;
    var o = (n[e] = { exports: {} });
    return (t[e](o, o.exports, s), o.exports);
  }
  ((s.m = t),
    (e = []),
    (s.O = (t, n, l, o) => {
      if (!n) {
        var i = 1 / 0;
        for (f = 0; f < e.length; f++) {
          for (var [n, l, o] = e[f], a = !0, c = 0; c < n.length; c++)
            (!1 & o || i >= o) && Object.keys(s.O).every((e) => s.O[e](n[c]))
              ? n.splice(c--, 1)
              : ((a = !1), o < i && (i = o));
          if (a) {
            e.splice(f--, 1);
            var r = l();
            void 0 !== r && (t = r);
          }
        }
        return t;
      }
      o = o || 0;
      for (var f = e.length; f > 0 && e[f - 1][2] > o; f--) e[f] = e[f - 1];
      e[f] = [n, l, o];
    }),
    (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = { 526: 0, 378: 0 };
      s.O.j = (t) => 0 === e[t];
      var t = (t, n) => {
          var l,
            o,
            [i, a, c] = n,
            r = 0;
          if (i.some((t) => 0 !== e[t])) {
            for (l in a) s.o(a, l) && (s.m[l] = a[l]);
            if (c) var f = c(s);
          }
          for (t && t(n); r < i.length; r++)
            ((o = i[r]), s.o(e, o) && e[o] && e[o][0](), (e[o] = 0));
          return s.O(f);
        },
        n = (globalThis.webpackChunkswiftblock_elements =
          globalThis.webpackChunkswiftblock_elements || []);
      (n.forEach(t.bind(null, 0)), (n.push = t.bind(null, n.push.bind(n))));
    })());
  var l = s.O(void 0, [378], () => s(866));
  l = s.O(l);
})();
