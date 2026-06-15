(() => {
  "use strict";
  var e,
    t = {
      457() {
        const e = window.wp.blocks,
          t = window.wp.element,
          n = window.wp.i18n,
          s = window.wp.components,
          l = window.wp.blockEditor;
        function i(e, t) {
          return e && "string" == typeof e
            ? "transparent" === e.toLowerCase()
              ? "transparent"
              : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(e)
                ? e
                : t
            : t;
        }
        const o = window.ReactJSXRuntime;
        function a({
          label: e,
          value: t,
          defaultColor: l,
          onChange: a,
          allowTransparent: r = !0,
        }) {
          const c = i(t, l),
            d = "transparent" === c ? void 0 : c;
          return (0, o.jsxs)("div", {
            className: "swiftblock-color-field",
            children: [
              (0, o.jsx)("p", {
                className: "components-base-control__label",
                children: e,
              }),
              (0, o.jsx)(s.ColorPalette, {
                value: d,
                onChange: (e) => a(i(e, l)),
                clearable: !1,
              }),
              (0, o.jsxs)("div", {
                className: "swiftblock-color-field__actions",
                children: [
                  (0, o.jsx)(s.TextControl, {
                    label: (0, n.__)(
                      "Custom color code",
                      "swiftblock-elements",
                    ),
                    value: "transparent" === c ? "transparent" : c,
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
                        })(e, c),
                      ),
                    __nextHasNoMarginBottom: !0,
                  }),
                  r &&
                    (0, o.jsx)(s.Button, {
                      variant: "secondary",
                      onClick: () => a("transparent"),
                      children: (0, n.__)("Transparent", "swiftblock-elements"),
                    }),
                ],
              }),
            ],
          });
        }
        const r = "1280",
          c = "#f8f6f2",
          d = "#ffffff",
          f = "#121212",
          m = "#5a5a5a",
          u = "#121212",
          b = "#b8956a",
          h = { 900: 900, 1140: 1140, 1280: 1280, 1560: 1560 };
        function p(e, t) {
          if (h[e]) return h[e];
          if ("custom" === e) {
            const e = parseInt(t, 10);
            return Number.isNaN(e) ? 1280 : Math.min(1920, Math.max(600, e));
          }
          return h[r];
        }
        const w = [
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
          _ = {
            "Sans Serif": "sans-serif",
            Serif: "serif",
            Monospace: "monospace",
            Handwriting: "cursive",
            Display: "sans-serif",
          };
        let k = null;
        function g({ label: e, value: l, onChange: i }) {
          const [a, r] = (0, t.useState)([]),
            [c, d] = (0, t.useState)(!0);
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
                            `"${t}", ${_[n] || "sans-serif"}`),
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
                e && (r(t), d(!1));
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
          const f = (0, t.useMemo)(() => [...w, ...a], [a]);
          return (0, o.jsxs)("div", {
            className: "swiftblock-font-family-control",
            children: [
              (0, o.jsx)(s.ComboboxControl, {
                __nextHasNoMarginBottom: !0,
                label: e || (0, n.__)("Font Family", "swiftblock-elements"),
                help: c
                  ? (0, n.__)("Loading Google Fonts…", "swiftblock-elements")
                  : (0, n.__)(
                      "Search system or Google fonts.",
                      "swiftblock-elements",
                    ),
                value: l,
                options: f,
                onChange: (e) => {
                  e && i(e);
                },
              }),
              c &&
                (0, o.jsx)("div", {
                  className: "swiftblock-font-family-control__loading",
                  children: (0, o.jsx)(s.Spinner, {}),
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
                i = t.isFont ? 72 : (t.max ?? 120),
                o = s(e[t.key], t.default, l, i),
                a = s(e[`${t.key}Tablet`], 0, l, i),
                r = s(e[`${t.key}Mobile`], 0, l, i);
              !(function (e, t, n, s, l) {
                ((e[`--sb-${t}`] = `${n}px`),
                  s > 0 && (e[`--sb-${t}-tablet`] = `${s}px`),
                  l > 0 && (e[`--sb-${t}-mobile`] = `${l}px`));
              })(n, t.cssVar, o, a, r);
            }),
            n
          );
        }
        const j = [
          {
            name: "desktop",
            title: (0, n.__)("Desktop", "swiftblock-elements"),
          },
          { name: "tablet", title: (0, n.__)("Tablet", "swiftblock-elements") },
          { name: "mobile", title: (0, n.__)("Phone", "swiftblock-elements") },
        ];
        function y({ previewDevice: e, onChange: t }) {
          return (0, o.jsxs)(s.PanelBody, {
            title: (0, n.__)("Responsive Preview", "swiftblock-elements"),
            initialOpen: !0,
            children: [
              (0, o.jsx)("p", {
                className: "swiftblock-responsive-panel__help",
                children: (0, n.__)(
                  "Choose a device to edit and preview sizes in the canvas. Phone and tablet values of 0 inherit from the larger breakpoint.",
                  "swiftblock-elements",
                ),
              }),
              (0, o.jsx)("div", {
                className: "swiftblock-device-preview-tabs",
                children: j.map((n) =>
                  (0, o.jsx)(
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
        function N({
          title: e,
          fields: t,
          attributes: l,
          setAttributes: i,
          previewDevice: a = "desktop",
          initialOpen: r = !1,
        }) {
          const c = j.find((e) => e.name === a) || j[0];
          return (0, o.jsxs)(s.PanelBody, {
            title: e,
            initialOpen: r,
            children: [
              (0, o.jsxs)("p", {
                className: "swiftblock-responsive-panel__device",
                children: [
                  (0, n.__)("Editing:", "swiftblock-elements"),
                  " ",
                  (0, o.jsx)("strong", { children: c.title }),
                ],
              }),
              t.map((e) => {
                const t =
                  ((n = e.key),
                  "tablet" === (r = a)
                    ? `${n}Tablet`
                    : "mobile" === r
                      ? `${n}Mobile`
                      : n);
                var n, r;
                const c = e.isFont ? x : v,
                  d = e.isFont ? 10 : (e.min ?? 0),
                  f = e.isFont ? 72 : (e.max ?? 120),
                  m = "desktop" === a ? e.default : 0,
                  u = c(l[t], m, d, f);
                return (0, o.jsx)(
                  s.RangeControl,
                  {
                    __nextHasNoMarginBottom: !0,
                    label: e.label,
                    help: e.help,
                    value: u,
                    onChange: (e) => i({ [t]: c(e, m, d, f) }),
                    min: d,
                    max: f,
                  },
                  `${a}-${e.key}`,
                );
              }),
            ],
          });
        }
        const F = [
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
              default: 56,
              min: 0,
              max: 96,
            },
            {
              key: "itemGap",
              cssVar: "item-gap",
              label: (0, n.__)("FAQ Item Gap", "swiftblock-elements"),
              default: 10,
              min: 0,
              max: 32,
            },
          ],
          L = [
            {
              key: "navFontSize",
              cssVar: "nav-size",
              label: (0, n.__)("Navigation Font Size", "swiftblock-elements"),
              default: 15,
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
              default: 16,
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
          S = [...F, ...L];
        function B(e) {
          return e?.id
            ? {
                imageId: Math.abs(parseInt(e.id, 10)) || 0,
                imageUrl: "string" == typeof e.url ? e.url : "",
                imageAlt: "string" == typeof e.alt ? e.alt.slice(0, 200) : "",
              }
            : { imageId: 0, imageUrl: "", imageAlt: "" };
        }
        function R() {
          return (0, o.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 20 20",
            width: "16",
            height: "16",
            "aria-hidden": "true",
            children: (0, o.jsx)("path", {
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.6",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              d: "M5 15L15 5M8 5h7v7",
            }),
          });
        }
        function T() {
          return (0, o.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            viewBox: "0 0 20 20",
            width: "16",
            height: "16",
            "aria-hidden": "true",
            children: (0, o.jsx)("path", {
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.6",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              d: "M4 10h12M11 5l5 5-5 5",
            }),
          });
        }
        function M({ isOpen: e }) {
          return (0, o.jsx)("span", {
            className: "swiftblock-faq-studio__toggle-icon",
            "aria-hidden": "true",
            children: e
              ? (0, o.jsx)("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  viewBox: "0 0 20 20",
                  width: "18",
                  height: "18",
                  children: (0, o.jsx)("path", {
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.8",
                    strokeLinecap: "round",
                    d: "M5 5l10 10M15 5L5 15",
                  }),
                })
              : (0, o.jsx)("svg", {
                  xmlns: "http://www.w3.org/2000/svg",
                  viewBox: "0 0 20 20",
                  width: "18",
                  height: "18",
                  children: (0, o.jsx)("path", {
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.8",
                    strokeLinecap: "round",
                    d: "M10 4v12M4 10h12",
                  }),
                }),
          });
        }
        function O({
          item: e,
          isOpen: t,
          onToggle: i,
          onChange: a,
          onRemove: r,
          canRemove: c,
        }) {
          return (0, o.jsxs)("div", {
            className: "swiftblock-faq-studio__item" + (t ? " is-open" : ""),
            children: [
              (0, o.jsxs)("div", {
                className: "swiftblock-faq-studio__trigger",
                children: [
                  (0, o.jsx)(l.RichText, {
                    tagName: "span",
                    className: "swiftblock-faq-studio__question",
                    value: e.question,
                    onChange: (e) => a({ question: e }),
                    placeholder: (0, n.__)("Question…", "swiftblock-elements"),
                    allowedFormats: [],
                  }),
                  (0, o.jsx)("button", {
                    type: "button",
                    className: "swiftblock-faq-studio__toggle",
                    onClick: i,
                    "aria-expanded": t,
                    "aria-label": (0, n.__)(
                      "Toggle answer",
                      "swiftblock-elements",
                    ),
                    children: (0, o.jsx)(M, { isOpen: t }),
                  }),
                ],
              }),
              (0, o.jsx)("div", {
                className: "swiftblock-faq-studio__panel",
                hidden: !t,
                children: (0, o.jsx)(l.RichText, {
                  tagName: "p",
                  className: "swiftblock-faq-studio__answer",
                  value: e.answer,
                  onChange: (e) => a({ answer: e }),
                  placeholder: (0, n.__)("Answer…", "swiftblock-elements"),
                  allowedFormats: ["core/bold", "core/italic", "core/link"],
                }),
              }),
              c &&
                (0, o.jsx)(s.Button, {
                  className: "swiftblock-faq-studio__remove",
                  variant: "link",
                  isDestructive: !0,
                  onClick: r,
                  children: (0, n.__)("Remove item", "swiftblock-elements"),
                }),
            ],
          });
        }
        const q = JSON.parse('{"UU":"swiftblock/faq-studio"}');
        (0, e.registerBlockType)(q.UU, {
          edit: function ({ attributes: e, setAttributes: h }) {
            const w = e.items || [],
              {
                previewDevice: _,
                setPreviewDevice: k,
                previewClassName: j,
              } = (function () {
                const [e, n] = (0, t.useState)("desktop");
                return {
                  previewDevice: e,
                  setPreviewDevice: n,
                  previewClassName:
                    "desktop" !== e ? ` is-editor-preview-${e}` : "",
                };
              })(),
              M = (function (e, t = "desktop") {
                return (function (e, t, n, s) {
                  if (!s || "desktop" === s) return e;
                  const l = { ...e };
                  return (
                    n.forEach((e) => {
                      const n = e.isFont ? x : v,
                        i = e.isFont ? 10 : (e.min ?? 0),
                        o = e.isFont ? 72 : (e.max ?? 120),
                        a = n(t[e.key], e.default, i, o),
                        r = n(t[`${e.key}Tablet`], 0, i, o),
                        c = n(t[`${e.key}Mobile`], 0, i, o);
                      let d = a;
                      ("tablet" === s && r > 0 && (d = r),
                        "mobile" === s && (c > 0 ? (d = c) : r > 0 && (d = r)),
                        (l[`--sb-${e.cssVar}`] = `${d}px`));
                    }),
                    l
                  );
                })(
                  {
                    "--sb-section-bg": i(e.sectionBgColor, c),
                    "--sb-item-bg": i(e.itemBgColor, d),
                    "--sb-accent": i(e.accentColor, b),
                    "--sb-heading-color": i(e.headingColor, f),
                    "--sb-text-color": i(e.textColor, m),
                    "--sb-link-color": i(e.linkColor, u),
                    "--sb-font-family": e.fontFamily || "system-ui, sans-serif",
                    "--sb-container-max-width": `${p(e.containerWidth, e.customContainerWidth)}px`,
                    ...C(e, S),
                  },
                  e,
                  S,
                  t,
                );
              })(e, _),
              q = e.sectionLayout || "full",
              $ = parseInt(e.defaultOpenIndex, 10) || 0,
              [A, U] = (0, t.useState)(() => (Number.isNaN($) ? [] : [$])),
              P = (0, l.useBlockProps)({
                className: `swiftblock-faq-studio${"contained" === q ? " is-section-contained" : ""}${j}`,
                style: M,
              });
            return (0, o.jsxs)(o.Fragment, {
              children: [
                (0, o.jsxs)(l.InspectorControls, {
                  children: [
                    (0, o.jsxs)(s.PanelBody, {
                      title: (0, n.__)("Layout", "swiftblock-elements"),
                      initialOpen: !0,
                      children: [
                        (0, o.jsx)(s.SelectControl, {
                          label: (0, n.__)(
                            "Section Width",
                            "swiftblock-elements",
                          ),
                          value: q,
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
                          onChange: (e) => h({ sectionLayout: e }),
                        }),
                        (0, o.jsx)(s.SelectControl, {
                          label: (0, n.__)(
                            "Container Max Width",
                            "swiftblock-elements",
                          ),
                          value: e.containerWidth || r,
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
                          onChange: (e) => h({ containerWidth: e }),
                        }),
                        "custom" === e.containerWidth &&
                          (0, o.jsx)(s.RangeControl, {
                            label: (0, n.__)(
                              "Custom Width (px)",
                              "swiftblock-elements",
                            ),
                            value: p("custom", e.customContainerWidth),
                            onChange: (e) => h({ customContainerWidth: e }),
                            min: 600,
                            max: 1920,
                            step: 10,
                          }),
                        (0, o.jsx)(s.RangeControl, {
                          label: (0, n.__)(
                            "Default Open Item",
                            "swiftblock-elements",
                          ),
                          value: $,
                          onChange: (e) => {
                            (h({ defaultOpenIndex: e }), U([e]));
                          },
                          min: 0,
                          max: Math.max(0, w.length - 1),
                        }),
                        (0, o.jsx)(s.ToggleControl, {
                          label: (0, n.__)(
                            "Allow multiple open items",
                            "swiftblock-elements",
                          ),
                          checked: !!e.allowMultipleOpen,
                          onChange: (e) => h({ allowMultipleOpen: e }),
                        }),
                      ],
                    }),
                    (0, o.jsxs)(s.PanelBody, {
                      title: (0, n.__)("Header Links", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, o.jsx)(s.TextControl, {
                          label: (0, n.__)(
                            "Left Link Label",
                            "swiftblock-elements",
                          ),
                          value: e.headerLeftLabel,
                          onChange: (e) => h({ headerLeftLabel: e }),
                        }),
                        (0, o.jsx)(s.TextControl, {
                          label: (0, n.__)(
                            "Left Link URL",
                            "swiftblock-elements",
                          ),
                          value: e.headerLeftUrl,
                          onChange: (e) => h({ headerLeftUrl: e }),
                        }),
                        (0, o.jsx)(s.TextControl, {
                          label: (0, n.__)(
                            "Right Link Label",
                            "swiftblock-elements",
                          ),
                          value: e.headerRightLabel,
                          onChange: (e) => h({ headerRightLabel: e }),
                        }),
                        (0, o.jsx)(s.TextControl, {
                          label: (0, n.__)(
                            "Right Link URL",
                            "swiftblock-elements",
                          ),
                          value: e.headerRightUrl,
                          onChange: (e) => h({ headerRightUrl: e }),
                        }),
                      ],
                    }),
                    (0, o.jsxs)(s.PanelBody, {
                      title: (0, n.__)("Section Colors", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, o.jsx)(a, {
                          label: (0, n.__)(
                            "Section Background",
                            "swiftblock-elements",
                          ),
                          value: e.sectionBgColor,
                          defaultColor: c,
                          onChange: (e) => h({ sectionBgColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, n.__)(
                            "FAQ Item Background",
                            "swiftblock-elements",
                          ),
                          value: e.itemBgColor,
                          defaultColor: d,
                          onChange: (e) => h({ itemBgColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, n.__)(
                            "Accent (Gold)",
                            "swiftblock-elements",
                          ),
                          value: e.accentColor,
                          defaultColor: b,
                          onChange: (e) => h({ accentColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, n.__)(
                            "Heading Color",
                            "swiftblock-elements",
                          ),
                          value: e.headingColor,
                          defaultColor: f,
                          onChange: (e) => h({ headingColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, n.__)("Body Text", "swiftblock-elements"),
                          value: e.textColor,
                          defaultColor: m,
                          onChange: (e) => h({ textColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, n.__)("Link Color", "swiftblock-elements"),
                          value: e.linkColor,
                          defaultColor: u,
                          onChange: (e) => h({ linkColor: e }),
                        }),
                      ],
                    }),
                    (0, o.jsx)(s.PanelBody, {
                      title: (0, n.__)("Typography", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, o.jsx)(g, {
                        value: e.fontFamily,
                        onChange: (e) => h({ fontFamily: e }),
                      }),
                    }),
                    (0, o.jsx)(y, { previewDevice: _, onChange: k }),
                    (0, o.jsx)(N, {
                      title: (0, n.__)(
                        "Responsive Spacing",
                        "swiftblock-elements",
                      ),
                      fields: F,
                      attributes: e,
                      setAttributes: h,
                      previewDevice: _,
                    }),
                    (0, o.jsx)(N, {
                      title: (0, n.__)(
                        "Responsive Typography",
                        "swiftblock-elements",
                      ),
                      fields: L,
                      attributes: e,
                      setAttributes: h,
                      previewDevice: _,
                    }),
                    (0, o.jsx)(s.PanelBody, {
                      title: (0, n.__)("FAQ Items", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, o.jsx)(s.Button, {
                        variant: "secondary",
                        onClick: () => {
                          h({
                            items: [
                              ...w,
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
                (0, o.jsx)("section", {
                  ...P,
                  children: (0, o.jsxs)("div", {
                    className: "swiftblock-faq-studio__container",
                    children: [
                      (0, o.jsxs)("div", {
                        className: "swiftblock-faq-studio__topbar",
                        children: [
                          (0, o.jsxs)("span", {
                            className:
                              "swiftblock-faq-studio__nav-link is-left",
                            children: [
                              (0, o.jsx)(l.RichText, {
                                tagName: "span",
                                value: e.headerLeftLabel,
                                onChange: (e) => h({ headerLeftLabel: e }),
                                placeholder: (0, n.__)(
                                  "General Questions",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                              (0, o.jsx)(R, {}),
                            ],
                          }),
                          (0, o.jsxs)("span", {
                            className:
                              "swiftblock-faq-studio__nav-link is-right",
                            children: [
                              (0, o.jsx)(l.RichText, {
                                tagName: "span",
                                value: e.headerRightLabel,
                                onChange: (e) => h({ headerRightLabel: e }),
                                placeholder: (0, n.__)(
                                  "Contact Us",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                              (0, o.jsx)(T, {}),
                            ],
                          }),
                        ],
                      }),
                      (0, o.jsxs)("div", {
                        className: "swiftblock-faq-studio__layout",
                        children: [
                          (0, o.jsxs)("div", {
                            className: "swiftblock-faq-studio__intro",
                            children: [
                              (0, o.jsxs)("div", {
                                className: "swiftblock-faq-studio__media",
                                children: [
                                  (0, o.jsx)(l.MediaUploadCheck, {
                                    children: (0, o.jsx)(l.MediaUpload, {
                                      onSelect: (e) => h(B(e)),
                                      allowedTypes: ["image"],
                                      value: e.imageId || void 0,
                                      render: ({ open: t }) =>
                                        e.imageUrl
                                          ? (0, o.jsx)("button", {
                                              type: "button",
                                              className:
                                                "swiftblock-faq-studio__image-btn",
                                              onClick: t,
                                              children: (0, o.jsx)("img", {
                                                src: e.imageUrl,
                                                alt: e.imageAlt,
                                              }),
                                            })
                                          : (0, o.jsx)(s.Button, {
                                              variant: "secondary",
                                              onClick: t,
                                              children: (0, n.__)(
                                                "Select image",
                                                "swiftblock-elements",
                                              ),
                                            }),
                                    }),
                                  }),
                                  e.imageUrl &&
                                    (0, o.jsx)(s.Button, {
                                      variant: "link",
                                      isDestructive: !0,
                                      onClick: () => h(B(null)),
                                      children: (0, n.__)(
                                        "Remove image",
                                        "swiftblock-elements",
                                      ),
                                    }),
                                ],
                              }),
                              (0, o.jsx)(l.RichText, {
                                tagName: "p",
                                className: "swiftblock-faq-studio__description",
                                value: e.description,
                                onChange: (e) => h({ description: e }),
                                placeholder: (0, n.__)(
                                  "Intro description…",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                            ],
                          }),
                          (0, o.jsx)("div", {
                            className: "swiftblock-faq-studio__list",
                            children: w.map((t, n) =>
                              (0, o.jsx)(
                                O,
                                {
                                  item: t,
                                  isOpen: A.includes(n),
                                  onToggle: () =>
                                    ((t) => {
                                      e.allowMultipleOpen
                                        ? U((e) =>
                                            e.includes(t)
                                              ? e.filter((e) => e !== t)
                                              : [...e, t],
                                          )
                                        : U((e) => (e.includes(t) ? [] : [t]));
                                    })(n),
                                  onChange: (e) =>
                                    ((e, t) => {
                                      h({
                                        items: w.map((n, s) =>
                                          s === e ? { ...n, ...t } : n,
                                        ),
                                      });
                                    })(n, e),
                                  onRemove: () =>
                                    ((e) => {
                                      w.length <= 1 ||
                                        (h({
                                          items: w.filter((t, n) => n !== e),
                                        }),
                                        U((t) =>
                                          t
                                            .filter((t) => t !== e)
                                            .map((t) => (t > e ? t - 1 : t)),
                                        ));
                                    })(n),
                                  canRemove: w.length > 1,
                                },
                                `faq-studio-item-${n}`,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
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
    var i = (n[e] = { exports: {} });
    return (t[e](i, i.exports, s), i.exports);
  }
  ((s.m = t),
    (e = []),
    (s.O = (t, n, l, i) => {
      if (!n) {
        var o = 1 / 0;
        for (d = 0; d < e.length; d++) {
          for (var [n, l, i] = e[d], a = !0, r = 0; r < n.length; r++)
            (!1 & i || o >= i) && Object.keys(s.O).every((e) => s.O[e](n[r]))
              ? n.splice(r--, 1)
              : ((a = !1), i < o && (o = i));
          if (a) {
            e.splice(d--, 1);
            var c = l();
            void 0 !== c && (t = c);
          }
        }
        return t;
      }
      i = i || 0;
      for (var d = e.length; d > 0 && e[d - 1][2] > i; d--) e[d] = e[d - 1];
      e[d] = [n, l, i];
    }),
    (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = { 641: 0, 525: 0 };
      s.O.j = (t) => 0 === e[t];
      var t = (t, n) => {
          var l,
            i,
            [o, a, r] = n,
            c = 0;
          if (o.some((t) => 0 !== e[t])) {
            for (l in a) s.o(a, l) && (s.m[l] = a[l]);
            if (r) var d = r(s);
          }
          for (t && t(n); c < o.length; c++)
            ((i = o[c]), s.o(e, i) && e[i] && e[i][0](), (e[i] = 0));
          return s.O(d);
        },
        n = (globalThis.webpackChunkswiftblock_elements =
          globalThis.webpackChunkswiftblock_elements || []);
      (n.forEach(t.bind(null, 0)), (n.push = t.bind(null, n.push.bind(n))));
    })());
  var l = s.O(void 0, [525], () => s(457));
  l = s.O(l);
})();
