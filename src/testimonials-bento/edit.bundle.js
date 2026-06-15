(() => {
  "use strict";
  var e,
    t = {
      609() {
        const e = window.wp.blocks,
          t = window.wp.i18n,
          l = window.wp.components,
          s = window.wp.blockEditor;
        function o(e, t) {
          return e && "string" == typeof e
            ? "transparent" === e.toLowerCase()
              ? "transparent"
              : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(e)
                ? e
                : t
            : t;
        }
        const n = window.ReactJSXRuntime;
        function a({
          label: e,
          value: s,
          defaultColor: a,
          onChange: i,
          allowTransparent: r = !0,
        }) {
          const c = o(s, a),
            m = "transparent" === c ? void 0 : c;
          return (0, n.jsxs)("div", {
            className: "swiftblock-color-field",
            children: [
              (0, n.jsx)("p", {
                className: "components-base-control__label",
                children: e,
              }),
              (0, n.jsx)(l.ColorPalette, {
                value: m,
                onChange: (e) => i(o(e, a)),
                clearable: !1,
              }),
              (0, n.jsxs)("div", {
                className: "swiftblock-color-field__actions",
                children: [
                  (0, n.jsx)(l.TextControl, {
                    label: (0, t.__)(
                      "Custom color code",
                      "swiftblock-elements",
                    ),
                    value: "transparent" === c ? "transparent" : c,
                    placeholder: "#ffffff",
                    onChange: (e) =>
                      i(
                        (function (e, t) {
                          if (!e || "string" != typeof e) return t;
                          const l = e.trim();
                          return "transparent" === l.toLowerCase()
                            ? "transparent"
                            : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(l)
                              ? l
                              : t;
                        })(e, c),
                      ),
                    __nextHasNoMarginBottom: !0,
                  }),
                  r &&
                    (0, n.jsx)(l.Button, {
                      variant: "secondary",
                      onClick: () => i("transparent"),
                      children: (0, t.__)("Transparent", "swiftblock-elements"),
                    }),
                ],
              }),
            ],
          });
        }
        const i = "#f7f5f2",
          r = "#ffffff",
          c = "#f3f4f6",
          m = "#111827",
          d = "#374151",
          b = "#6b7280",
          f = "#2b7fff",
          u = "#1e1e1e",
          _ = "#f3f4f6",
          h = "#111827",
          g = "1280",
          w = { 900: 900, 1140: 1140, 1280: 1280, 1560: 1560 };
        function k(e, t) {
          if (w[e]) return w[e];
          if ("custom" === e) {
            const e = parseInt(t, 10);
            return Number.isNaN(e) ? 1280 : Math.min(1920, Math.max(600, e));
          }
          return w[g];
        }
        const p = window.wp.element,
          x = [
            {
              label: (0, t.__)("System UI", "swiftblock-elements"),
              value: "system-ui, sans-serif",
            },
            {
              label: (0, t.__)("Arial", "swiftblock-elements"),
              value: "Arial, Helvetica, sans-serif",
            },
            {
              label: (0, t.__)("Georgia", "swiftblock-elements"),
              value: "Georgia, serif",
            },
            {
              label: (0, t.__)("Times New Roman", "swiftblock-elements"),
              value: '"Times New Roman", Times, serif',
            },
            {
              label: (0, t.__)("Verdana", "swiftblock-elements"),
              value: "Verdana, sans-serif",
            },
            {
              label: (0, t.__)("Trebuchet MS", "swiftblock-elements"),
              value: '"Trebuchet MS", sans-serif',
            },
          ],
          v = {
            "Sans Serif": "sans-serif",
            Serif: "serif",
            Monospace: "monospace",
            Handwriting: "cursive",
            Display: "sans-serif",
          };
        let C = null;
        function j({ label: e, value: s, onChange: o }) {
          const [a, i] = (0, p.useState)([]),
            [r, c] = (0, p.useState)(!0);
          ((0, p.useEffect)(() => {
            let e = !0;
            return (
              (async function () {
                if (C) return C;
                try {
                  const e = await fetch(
                    "https://fonts.google.com/metadata/fonts",
                    { credentials: "omit" },
                  );
                  if (!e.ok) return [];
                  const t = (await e.text()).replace(/^\)\]\}'\n?/, ""),
                    l = JSON.parse(t);
                  return (
                    (C = (l?.familyMetadataList || [])
                      .map((e) => {
                        return {
                          label: e.family,
                          value:
                            ((t = e.family),
                            (l = e.category),
                            `"${t}", ${v[l] || "sans-serif"}`),
                        };
                        var t, l;
                      })
                      .sort((e, t) => e.label.localeCompare(t.label))),
                    C
                  );
                } catch {
                  return [];
                }
              })().then((t) => {
                e && (i(t), c(!1));
              }),
              () => {
                e = !1;
              }
            );
          }, []),
            (0, p.useEffect)(() => {
              const e = (function (e) {
                if (!e || "string" != typeof e) return "";
                const t = e.match(
                  /^"([^"]+)",\s*(?:sans-serif|serif|monospace|cursive|fantasy)$/i,
                );
                return t ? t[1] : "";
              })(s);
              e &&
                (function (e) {
                  if (!e) return;
                  const t = `swiftblock-gf-${e.replace(/\s+/g, "-").toLowerCase()}`,
                    l = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e).replace(/%20/g, "+")}:wght@400;500;600;700&display=swap`,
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
                      (s.href = l),
                      e.head.appendChild(s));
                  });
                })(e);
            }, [s]));
          const m = (0, p.useMemo)(() => [...x, ...a], [a]);
          return (0, n.jsxs)("div", {
            className: "swiftblock-font-family-control",
            children: [
              (0, n.jsx)(l.ComboboxControl, {
                __nextHasNoMarginBottom: !0,
                label: e || (0, t.__)("Font Family", "swiftblock-elements"),
                help: r
                  ? (0, t.__)("Loading Google Fonts…", "swiftblock-elements")
                  : (0, t.__)(
                      "Search system or Google fonts.",
                      "swiftblock-elements",
                    ),
                value: s,
                options: m,
                onChange: (e) => {
                  e && o(e);
                },
              }),
              r &&
                (0, n.jsx)("div", {
                  className: "swiftblock-font-family-control__loading",
                  children: (0, n.jsx)(l.Spinner, {}),
                }),
            ],
          });
        }
        function y(e, t, l = 0, s = 120) {
          const o = parseInt(e, 10);
          return Number.isNaN(o)
            ? t
            : 0 === o
              ? 0
              : Math.min(s, Math.max(l, o));
        }
        function N(e, t) {
          return y(e, t, 10, 72);
        }
        function F(e, t) {
          const l = {};
          return (
            t.forEach((t) => {
              const s = t.isFont ? N : y,
                o = t.isFont ? 10 : (t.min ?? 0),
                n = t.isFont ? 72 : (t.max ?? 120),
                a = s(e[t.key], t.default, o, n),
                i = s(e[`${t.key}Tablet`], 0, o, n),
                r = s(e[`${t.key}Mobile`], 0, o, n);
              !(function (e, t, l, s, o) {
                ((e[`--sb-${t}`] = `${l}px`),
                  s > 0 && (e[`--sb-${t}-tablet`] = `${s}px`),
                  o > 0 && (e[`--sb-${t}-mobile`] = `${o}px`));
              })(l, t.cssVar, a, i, r);
            }),
            l
          );
        }
        const S = [
          {
            name: "desktop",
            title: (0, t.__)("Desktop", "swiftblock-elements"),
          },
          { name: "tablet", title: (0, t.__)("Tablet", "swiftblock-elements") },
          { name: "mobile", title: (0, t.__)("Phone", "swiftblock-elements") },
        ];
        function T({ previewDevice: e, onChange: s }) {
          return (0, n.jsxs)(l.PanelBody, {
            title: (0, t.__)("Responsive Preview", "swiftblock-elements"),
            initialOpen: !0,
            children: [
              (0, n.jsx)("p", {
                className: "swiftblock-responsive-panel__help",
                children: (0, t.__)(
                  "Choose a device to edit and preview sizes in the canvas. Phone and tablet values of 0 inherit from the larger breakpoint.",
                  "swiftblock-elements",
                ),
              }),
              (0, n.jsx)("div", {
                className: "swiftblock-device-preview-tabs",
                children: S.map((t) =>
                  (0, n.jsx)(
                    l.Button,
                    {
                      variant: e === t.name ? "primary" : "secondary",
                      onClick: () => s(t.name),
                      children: t.title,
                    },
                    t.name,
                  ),
                ),
              }),
            ],
          });
        }
        function B({
          title: e,
          fields: s,
          attributes: o,
          setAttributes: a,
          previewDevice: i = "desktop",
          initialOpen: r = !1,
        }) {
          const c = S.find((e) => e.name === i) || S[0];
          return (0, n.jsxs)(l.PanelBody, {
            title: e,
            initialOpen: r,
            children: [
              (0, n.jsxs)("p", {
                className: "swiftblock-responsive-panel__device",
                children: [
                  (0, t.__)("Editing:", "swiftblock-elements"),
                  " ",
                  (0, n.jsx)("strong", { children: c.title }),
                ],
              }),
              s.map((e) => {
                const t =
                  ((s = e.key),
                  "tablet" === (r = i)
                    ? `${s}Tablet`
                    : "mobile" === r
                      ? `${s}Mobile`
                      : s);
                var s, r;
                const c = e.isFont ? N : y,
                  m = e.isFont ? 10 : (e.min ?? 0),
                  d = e.isFont ? 72 : (e.max ?? 120),
                  b = "desktop" === i ? e.default : 0,
                  f = c(o[t], b, m, d);
                return (0, n.jsx)(
                  l.RangeControl,
                  {
                    __nextHasNoMarginBottom: !0,
                    label: e.label,
                    help: e.help,
                    value: f,
                    onChange: (e) => a({ [t]: c(e, b, m, d) }),
                    min: m,
                    max: d,
                  },
                  `${i}-${e.key}`,
                );
              }),
            ],
          });
        }
        const $ = [
            {
              key: "sectionPaddingY",
              cssVar: "section-padding-y",
              label: (0, t.__)(
                "Section Padding (Vertical)",
                "swiftblock-elements",
              ),
              default: 48,
              min: 8,
              max: 120,
            },
            {
              key: "sectionPaddingX",
              cssVar: "section-padding-x",
              label: (0, t.__)(
                "Section Padding (Horizontal)",
                "swiftblock-elements",
              ),
              default: 24,
              min: 0,
              max: 80,
            },
            {
              key: "containerPadding",
              cssVar: "container-padding",
              label: (0, t.__)("Container Padding", "swiftblock-elements"),
              default: 48,
              min: 8,
              max: 96,
            },
            {
              key: "cardPadding",
              cssVar: "card-padding",
              label: (0, t.__)("Card Padding", "swiftblock-elements"),
              default: 24,
              min: 8,
              max: 80,
            },
            {
              key: "gridGap",
              cssVar: "grid-gap",
              label: (0, t.__)("Grid Gap", "swiftblock-elements"),
              default: 20,
              min: 0,
              max: 64,
            },
            {
              key: "headerMarginBottom",
              cssVar: "header-margin-bottom",
              label: (0, t.__)("Header Bottom Margin", "swiftblock-elements"),
              default: 40,
              min: 0,
              max: 96,
            },
          ],
          z = [
            {
              key: "headingFontSize",
              cssVar: "heading-size",
              label: (0, t.__)("Heading Font Size", "swiftblock-elements"),
              default: 48,
              isFont: !0,
            },
            {
              key: "subHeadingFontSize",
              cssVar: "subheading-size",
              label: (0, t.__)("Subheading Font Size", "swiftblock-elements"),
              default: 32,
              isFont: !0,
            },
            {
              key: "descriptionFontSize",
              cssVar: "description-size",
              label: (0, t.__)("Description Font Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "labelFontSize",
              cssVar: "label-size",
              label: (0, t.__)("Label Font Size", "swiftblock-elements"),
              help: (0, t.__)("Top bracket label.", "swiftblock-elements"),
              default: 14,
              isFont: !0,
            },
            {
              key: "metricFontSize",
              cssVar: "metric-size",
              label: (0, t.__)("Metric Value Size", "swiftblock-elements"),
              help: (0, t.__)("Large numbers like 8X.", "swiftblock-elements"),
              default: 48,
              isFont: !0,
            },
            {
              key: "metricLabelFontSize",
              cssVar: "metric-label-size",
              label: (0, t.__)("Metric Label Size", "swiftblock-elements"),
              default: 18,
              isFont: !0,
            },
            {
              key: "contentFontSize",
              cssVar: "content-size",
              label: (0, t.__)("Large Card Quote Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "nameFontSize",
              cssVar: "name-size",
              label: (0, t.__)("Large Card Name Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "designationFontSize",
              cssVar: "designation-size",
              label: (0, t.__)("Large Card Role Size", "swiftblock-elements"),
              default: 14,
              isFont: !0,
            },
            {
              key: "smallCardFontSize",
              cssVar: "small-content-size",
              label: (0, t.__)("Small Card Quote Size", "swiftblock-elements"),
              default: 14,
              isFont: !0,
            },
            {
              key: "buttonFontSize",
              cssVar: "button-size",
              label: (0, t.__)("Button Font Size", "swiftblock-elements"),
              default: 14,
              isFont: !0,
            },
          ],
          M = [...$, ...z];
        function R(e, t = "image") {
          return e?.id
            ? {
                [`${t}Id`]: Math.abs(parseInt(e.id, 10)) || 0,
                [`${t}Url`]: "string" == typeof e.url ? e.url : "",
                [`${t}Alt`]:
                  "string" == typeof e.alt ? e.alt.slice(0, 200) : "",
              }
            : { [`${t}Id`]: 0, [`${t}Url`]: "", [`${t}Alt`]: "" };
        }
        function L() {
          return (0, n.jsx)("span", {
            className: "swiftblock-testimonials-bento__button-icon",
            "aria-hidden": "true",
            children: (0, n.jsxs)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2.5",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              children: [
                (0, n.jsx)("path", { d: "M7 17L17 7" }),
                (0, n.jsx)("path", { d: "M9 7h8v8" }),
              ],
            }),
          });
        }
        function V({ item: e, onChange: o }) {
          const a = "dark" === e.style;
          return (0, n.jsxs)("article", {
            className: `swiftblock-testimonials-bento__card swiftblock-testimonials-bento__card--${e.layout}${a ? " is-dark" : ""}`,
            children: [
              (e.metric || e.metricLabel) &&
                (0, n.jsxs)("div", {
                  className: "swiftblock-testimonials-bento__metric",
                  children: [
                    (0, n.jsx)(s.RichText, {
                      tagName: "strong",
                      className: "swiftblock-testimonials-bento__metric-value",
                      value: e.metric,
                      onChange: (e) => o({ metric: e }),
                      placeholder: "8X",
                      allowedFormats: [],
                    }),
                    (0, n.jsx)(s.RichText, {
                      tagName: "span",
                      className: "swiftblock-testimonials-bento__metric-label",
                      value: e.metricLabel,
                      onChange: (e) => o({ metricLabel: e }),
                      placeholder: (0, t.__)(
                        "Metric label…",
                        "swiftblock-elements",
                      ),
                      allowedFormats: [],
                    }),
                  ],
                }),
              (0, n.jsx)("span", {
                className: "swiftblock-testimonials-bento__quote",
                "aria-hidden": "true",
                children: "“",
              }),
              (0, n.jsx)(s.RichText, {
                tagName: "p",
                className: "swiftblock-testimonials-bento__content",
                value: e.content,
                onChange: (e) => o({ content: e }),
                placeholder: (0, t.__)(
                  "Testimonial text…",
                  "swiftblock-elements",
                ),
                allowedFormats: ["core/bold", "core/italic"],
              }),
              (0, n.jsxs)("footer", {
                className: "swiftblock-testimonials-bento__footer",
                children: [
                  (0, n.jsxs)("div", {
                    className: "swiftblock-testimonials-bento__author",
                    children: [
                      (0, n.jsxs)("div", {
                        className:
                          "swiftblock-testimonials-bento__media-control",
                        children: [
                          (0, n.jsx)(s.MediaUploadCheck, {
                            children: (0, n.jsx)(s.MediaUpload, {
                              onSelect: (e) => o(R(e, "image")),
                              allowedTypes: ["image"],
                              value: e.imageId || void 0,
                              render: ({ open: s }) =>
                                e.imageUrl
                                  ? (0, n.jsx)("button", {
                                      type: "button",
                                      className:
                                        "swiftblock-testimonials-bento__avatar-btn",
                                      onClick: s,
                                      children: (0, n.jsx)("img", {
                                        src: e.imageUrl,
                                        alt: e.imageAlt,
                                        className:
                                          "swiftblock-testimonials-bento__avatar",
                                      }),
                                    })
                                  : (0, n.jsx)(l.Button, {
                                      variant: "secondary",
                                      onClick: s,
                                      children: (0, t.__)(
                                        "Photo",
                                        "swiftblock-elements",
                                      ),
                                    }),
                            }),
                          }),
                          e.imageUrl &&
                            (0, n.jsx)(l.Button, {
                              variant: "link",
                              isDestructive: !0,
                              onClick: () => o(R(null, "image")),
                              children: (0, t.__)(
                                "Remove photo",
                                "swiftblock-elements",
                              ),
                            }),
                        ],
                      }),
                      (0, n.jsxs)("div", {
                        className: "swiftblock-testimonials-bento__meta",
                        children: [
                          (0, n.jsx)(s.RichText, {
                            tagName: "cite",
                            className: "swiftblock-testimonials-bento__name",
                            value: e.authorName,
                            onChange: (e) => o({ authorName: e }),
                            placeholder: (0, t.__)(
                              "Name",
                              "swiftblock-elements",
                            ),
                            allowedFormats: [],
                          }),
                          (0, n.jsx)(s.RichText, {
                            tagName: "span",
                            className:
                              "swiftblock-testimonials-bento__designation",
                            value: e.designation,
                            onChange: (e) => o({ designation: e }),
                            placeholder: (0, t.__)(
                              "Designation",
                              "swiftblock-elements",
                            ),
                            allowedFormats: [],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, n.jsxs)("div", {
                    className: "swiftblock-testimonials-bento__logo-control",
                    children: [
                      (0, n.jsx)(s.MediaUploadCheck, {
                        children: (0, n.jsx)(s.MediaUpload, {
                          onSelect: (e) => o(R(e, "logo")),
                          allowedTypes: ["image"],
                          value: e.logoId || void 0,
                          render: ({ open: s }) =>
                            e.logoUrl
                              ? (0, n.jsx)("button", {
                                  type: "button",
                                  onClick: s,
                                  children: (0, n.jsx)("img", {
                                    src: e.logoUrl,
                                    alt: e.logoAlt,
                                    className:
                                      "swiftblock-testimonials-bento__logo",
                                  }),
                                })
                              : (0, n.jsx)(l.Button, {
                                  variant: "link",
                                  onClick: s,
                                  children: (0, t.__)(
                                    "Logo",
                                    "swiftblock-elements",
                                  ),
                                }),
                        }),
                      }),
                      e.logoUrl &&
                        (0, n.jsx)(l.Button, {
                          variant: "link",
                          isDestructive: !0,
                          onClick: () => o(R(null, "logo")),
                          children: (0, t.__)(
                            "Remove logo",
                            "swiftblock-elements",
                          ),
                        }),
                    ],
                  }),
                ],
              }),
              (0, n.jsx)("div", {
                className: "swiftblock-testimonials-bento__card-tools",
                children: (0, n.jsx)(l.ToggleControl, {
                  label: (0, t.__)("Dark card style", "swiftblock-elements"),
                  checked: a,
                  onChange: (e) => o({ style: e ? "dark" : "light" }),
                }),
              }),
            ],
          });
        }
        const P = JSON.parse('{"UU":"swiftblock/testimonials-bento"}');
        (0, e.registerBlockType)(P.UU, {
          edit: function ({ attributes: e, setAttributes: w }) {
            const x = e.cards || [],
              {
                previewDevice: v,
                setPreviewDevice: C,
                previewClassName: S,
              } = (function () {
                const [e, t] = (0, p.useState)("desktop");
                return {
                  previewDevice: e,
                  setPreviewDevice: t,
                  previewClassName:
                    "desktop" !== e ? ` is-editor-preview-${e}` : "",
                };
              })(),
              R = (function (e, t = "desktop") {
                const l = o(e.subHeadingColor, b);
                return (function (e, t, l, s) {
                  if (!s || "desktop" === s) return e;
                  const o = { ...e };
                  return (
                    l.forEach((e) => {
                      const l = e.isFont ? N : y,
                        n = e.isFont ? 10 : (e.min ?? 0),
                        a = e.isFont ? 72 : (e.max ?? 120),
                        i = l(t[e.key], e.default, n, a),
                        r = l(t[`${e.key}Tablet`], 0, n, a),
                        c = l(t[`${e.key}Mobile`], 0, n, a);
                      let m = i;
                      ("tablet" === s && r > 0 && (m = r),
                        "mobile" === s && (c > 0 ? (m = c) : r > 0 && (m = r)),
                        (o[`--sb-${e.cssVar}`] = `${m}px`));
                    }),
                    o
                  );
                })(
                  {
                    "--sb-section-bg": o(e.sectionBgColor, i),
                    "--sb-container-bg": o(e.containerBgColor, r),
                    "--sb-card-bg": o(e.cardBgColor, c),
                    "--sb-card-dark-bg": o(e.cardDarkBgColor, u),
                    "--sb-heading-color": o(e.headingColor, m),
                    "--sb-muted-color": l,
                    "--sb-subheading-color": l,
                    "--sb-text-color": o(e.textColor, d),
                    "--sb-accent": o(e.accentColor, f),
                    "--sb-button-bg": o(e.buttonBgColor, _),
                    "--sb-button-text": o(e.buttonTextColor, h),
                    "--sb-font-family": e.fontFamily || "system-ui, sans-serif",
                    "--sb-container-max-width": `${k(e.containerWidth, e.customContainerWidth)}px`,
                    ...F(e, M),
                  },
                  e,
                  M,
                  t,
                );
              })(e, v),
              P = (0, s.useBlockProps)({
                className: `swiftblock-testimonials-bento${"full" === e.sectionLayout ? " is-section-full" : ""}${"transparent" === o(e.sectionBgColor, i) ? " is-section-bg-transparent" : ""}${S}`,
                style: R,
              }),
              D = (e, t) => {
                const l = x.map((l, s) => (s === e ? { ...l, ...t } : l));
                w({ cards: l });
              },
              U = x.findIndex((e) => "tall" === e.layout),
              O = x.findIndex((e) => "wide" === e.layout),
              A = x
                .map((e, t) => ("small" === e.layout ? t : -1))
                .filter((e) => e >= 0),
              H = U >= 0 ? x[U] : null,
              W = O >= 0 ? x[O] : null;
            return (0, n.jsxs)(n.Fragment, {
              children: [
                (0, n.jsxs)(s.InspectorControls, {
                  children: [
                    (0, n.jsxs)(l.PanelBody, {
                      title: (0, t.__)("Layout", "swiftblock-elements"),
                      initialOpen: !0,
                      children: [
                        (0, n.jsx)(l.SelectControl, {
                          label: (0, t.__)(
                            "Section Width",
                            "swiftblock-elements",
                          ),
                          value: e.sectionLayout || "contained",
                          options: [
                            {
                              label: (0, t.__)(
                                "Contained",
                                "swiftblock-elements",
                              ),
                              value: "contained",
                            },
                            {
                              label: (0, t.__)(
                                "Full Width",
                                "swiftblock-elements",
                              ),
                              value: "full",
                            },
                          ],
                          onChange: (e) => w({ sectionLayout: e }),
                        }),
                        (0, n.jsx)(l.SelectControl, {
                          label: (0, t.__)(
                            "Container Max Width",
                            "swiftblock-elements",
                          ),
                          value: e.containerWidth || g,
                          options: [
                            {
                              label: (0, t.__)(
                                "900px — Compact",
                                "swiftblock-elements",
                              ),
                              value: "900",
                            },
                            {
                              label: (0, t.__)(
                                "1140px — Standard",
                                "swiftblock-elements",
                              ),
                              value: "1140",
                            },
                            {
                              label: (0, t.__)(
                                "1280px — Wide",
                                "swiftblock-elements",
                              ),
                              value: "1280",
                            },
                            {
                              label: (0, t.__)(
                                "1560px — Extra Wide",
                                "swiftblock-elements",
                              ),
                              value: "1560",
                            },
                            {
                              label: (0, t.__)("Custom", "swiftblock-elements"),
                              value: "custom",
                            },
                          ],
                          onChange: (e) => w({ containerWidth: e }),
                        }),
                        "custom" === e.containerWidth &&
                          (0, n.jsx)(l.RangeControl, {
                            label: (0, t.__)(
                              "Custom Width (px)",
                              "swiftblock-elements",
                            ),
                            value: k("custom", e.customContainerWidth),
                            onChange: (e) =>
                              w({ customContainerWidth: k("custom", e) }),
                            min: 600,
                            max: 1920,
                            step: 10,
                          }),
                      ],
                    }),
                    (0, n.jsxs)(l.PanelBody, {
                      title: (0, t.__)("Section Colors", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Section Background",
                            "swiftblock-elements",
                          ),
                          value: e.sectionBgColor,
                          defaultColor: i,
                          onChange: (e) => w({ sectionBgColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Container Background",
                            "swiftblock-elements",
                          ),
                          value: e.containerBgColor,
                          defaultColor: r,
                          onChange: (e) => w({ containerBgColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Card Background",
                            "swiftblock-elements",
                          ),
                          value: e.cardBgColor,
                          defaultColor: c,
                          onChange: (e) => w({ cardBgColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Dark Card Background",
                            "swiftblock-elements",
                          ),
                          value: e.cardDarkBgColor,
                          defaultColor: u,
                          onChange: (e) => w({ cardDarkBgColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Heading Color",
                            "swiftblock-elements",
                          ),
                          value: e.headingColor,
                          defaultColor: m,
                          onChange: (e) => w({ headingColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Muted Text Color",
                            "swiftblock-elements",
                          ),
                          value: e.subHeadingColor,
                          defaultColor: b,
                          onChange: (e) => w({ subHeadingColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)("Text Color", "swiftblock-elements"),
                          value: e.textColor,
                          defaultColor: d,
                          onChange: (e) => w({ textColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Accent (Quotes & Brackets)",
                            "swiftblock-elements",
                          ),
                          value: e.accentColor,
                          defaultColor: f,
                          onChange: (e) => w({ accentColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Button Background",
                            "swiftblock-elements",
                          ),
                          value: e.buttonBgColor,
                          defaultColor: _,
                          onChange: (e) => w({ buttonBgColor: e }),
                        }),
                        (0, n.jsx)(a, {
                          label: (0, t.__)(
                            "Button Text",
                            "swiftblock-elements",
                          ),
                          value: e.buttonTextColor,
                          defaultColor: h,
                          onChange: (e) => w({ buttonTextColor: e }),
                        }),
                      ],
                    }),
                    (0, n.jsx)(l.PanelBody, {
                      title: (0, t.__)("Typography", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, n.jsx)(j, {
                        value: e.fontFamily,
                        onChange: (e) => w({ fontFamily: e }),
                      }),
                    }),
                    (0, n.jsx)(T, { previewDevice: v, onChange: C }),
                    (0, n.jsx)(B, {
                      title: (0, t.__)(
                        "Responsive Spacing",
                        "swiftblock-elements",
                      ),
                      fields: $,
                      attributes: e,
                      setAttributes: w,
                      previewDevice: v,
                    }),
                    (0, n.jsx)(B, {
                      title: (0, t.__)(
                        "Responsive Typography",
                        "swiftblock-elements",
                      ),
                      fields: z,
                      attributes: e,
                      setAttributes: w,
                      previewDevice: v,
                    }),
                    (0, n.jsx)(l.PanelBody, {
                      title: (0, t.__)("Footer Bar", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, n.jsx)(l.TextControl, {
                        label: (0, t.__)("Button URL", "swiftblock-elements"),
                        value: e.buttonUrl,
                        onChange: (e) => w({ buttonUrl: e }),
                      }),
                    }),
                  ],
                }),
                (0, n.jsx)("section", {
                  ...P,
                  children: (0, n.jsxs)("div", {
                    className: "swiftblock-testimonials-bento__container",
                    children: [
                      (0, n.jsxs)("header", {
                        className: "swiftblock-testimonials-bento__header",
                        children: [
                          (0, n.jsx)("p", {
                            className: "swiftblock-testimonials-bento__label",
                            children: (0, n.jsx)(s.RichText, {
                              tagName: "span",
                              value: e.label,
                              onChange: (e) => w({ label: e }),
                              placeholder: (0, t.__)(
                                "Testimonials",
                                "swiftblock-elements",
                              ),
                              allowedFormats: [],
                            }),
                          }),
                          (0, n.jsx)(s.RichText, {
                            tagName: "h2",
                            className: "swiftblock-testimonials-bento__heading",
                            value: e.heading,
                            onChange: (e) => w({ heading: e }),
                            placeholder: (0, t.__)(
                              "Main heading…",
                              "swiftblock-elements",
                            ),
                            allowedFormats: [],
                          }),
                          (0, n.jsx)(s.RichText, {
                            tagName: "p",
                            className:
                              "swiftblock-testimonials-bento__subheading",
                            value: e.subHeading,
                            onChange: (e) => w({ subHeading: e }),
                            placeholder: (0, t.__)(
                              "Sub heading…",
                              "swiftblock-elements",
                            ),
                            allowedFormats: [],
                          }),
                          (0, n.jsx)(s.RichText, {
                            tagName: "p",
                            className:
                              "swiftblock-testimonials-bento__description",
                            value: e.description,
                            onChange: (e) => w({ description: e }),
                            placeholder: (0, t.__)(
                              "Description…",
                              "swiftblock-elements",
                            ),
                            allowedFormats: [],
                          }),
                        ],
                      }),
                      (0, n.jsxs)("div", {
                        className: "swiftblock-testimonials-bento__grid",
                        children: [
                          H &&
                            (0, n.jsx)(V, {
                              item: H,
                              onChange: (e) => D(U, e),
                            }),
                          (0, n.jsxs)("div", {
                            className: "swiftblock-testimonials-bento__right",
                            children: [
                              W &&
                                (0, n.jsx)(V, {
                                  item: W,
                                  onChange: (e) => D(O, e),
                                }),
                              (0, n.jsx)("div", {
                                className:
                                  "swiftblock-testimonials-bento__bottom",
                                children: A.slice(0, 2).map((e) =>
                                  (0, n.jsx)(
                                    V,
                                    { item: x[e], onChange: (t) => D(e, t) },
                                    `bento-small-${e}`,
                                  ),
                                ),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, n.jsxs)("footer", {
                        className: "swiftblock-testimonials-bento__bar",
                        children: [
                          (0, n.jsx)(s.RichText, {
                            tagName: "p",
                            className: "swiftblock-testimonials-bento__clients",
                            value: e.clientsText,
                            onChange: (e) => w({ clientsText: e }),
                            placeholder: (0, t.__)(
                              "Clients text…",
                              "swiftblock-elements",
                            ),
                            allowedFormats: [],
                          }),
                          (0, n.jsxs)("div", {
                            className: "swiftblock-testimonials-bento__rating",
                            children: [
                              (0, n.jsx)("span", {
                                className:
                                  "swiftblock-testimonials-bento__stars",
                                "aria-hidden": "true",
                                children: "★★★★★",
                              }),
                              (0, n.jsx)(s.RichText, {
                                tagName: "strong",
                                className:
                                  "swiftblock-testimonials-bento__rating-value",
                                value: e.rating,
                                onChange: (e) => w({ rating: e }),
                                placeholder: "4.9",
                                allowedFormats: [],
                              }),
                              (0, n.jsx)(s.RichText, {
                                tagName: "span",
                                className:
                                  "swiftblock-testimonials-bento__reviews",
                                value: e.reviewsText,
                                onChange: (e) => w({ reviewsText: e }),
                                placeholder: (0, t.__)(
                                  "Reviews text…",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                            ],
                          }),
                          (0, n.jsxs)("div", {
                            className: "swiftblock-testimonials-bento__button",
                            children: [
                              (0, n.jsx)(s.RichText, {
                                tagName: "span",
                                className:
                                  "swiftblock-testimonials-bento__button-label",
                                value: e.buttonText,
                                onChange: (e) => w({ buttonText: e }),
                                placeholder: (0, t.__)(
                                  "View all reviews",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                              (0, n.jsx)(L, {}),
                            ],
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
    l = {};
  function s(e) {
    var o = l[e];
    if (void 0 !== o) return o.exports;
    var n = (l[e] = { exports: {} });
    return (t[e](n, n.exports, s), n.exports);
  }
  ((s.m = t),
    (e = []),
    (s.O = (t, l, o, n) => {
      if (!l) {
        var a = 1 / 0;
        for (m = 0; m < e.length; m++) {
          for (var [l, o, n] = e[m], i = !0, r = 0; r < l.length; r++)
            (!1 & n || a >= n) && Object.keys(s.O).every((e) => s.O[e](l[r]))
              ? l.splice(r--, 1)
              : ((i = !1), n < a && (a = n));
          if (i) {
            e.splice(m--, 1);
            var c = o();
            void 0 !== c && (t = c);
          }
        }
        return t;
      }
      n = n || 0;
      for (var m = e.length; m > 0 && e[m - 1][2] > n; m--) e[m] = e[m - 1];
      e[m] = [l, o, n];
    }),
    (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = { 153: 0, 885: 0 };
      s.O.j = (t) => 0 === e[t];
      var t = (t, l) => {
          var o,
            n,
            [a, i, r] = l,
            c = 0;
          if (a.some((t) => 0 !== e[t])) {
            for (o in i) s.o(i, o) && (s.m[o] = i[o]);
            if (r) var m = r(s);
          }
          for (t && t(l); c < a.length; c++)
            ((n = a[c]), s.o(e, n) && e[n] && e[n][0](), (e[n] = 0));
          return s.O(m);
        },
        l = (globalThis.webpackChunkswiftblock_elements =
          globalThis.webpackChunkswiftblock_elements || []);
      (l.forEach(t.bind(null, 0)), (l.push = t.bind(null, l.push.bind(l))));
    })());
  var o = s.O(void 0, [885], () => s(609));
  o = s.O(o);
})();
