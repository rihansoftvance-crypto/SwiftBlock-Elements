(() => {
  "use strict";
  var e,
    t = {
      158() {
        const e = window.wp.blocks,
          t = window.wp.element,
          s = window.wp.i18n,
          i = window.wp.components,
          n = window.wp.blockEditor;
        function l(e, t) {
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
          defaultColor: n,
          onChange: a,
          allowTransparent: r = !0,
        }) {
          const c = l(t, n),
            d = "transparent" === c ? void 0 : c;
          return (0, o.jsxs)("div", {
            className: "swiftblock-color-field",
            children: [
              (0, o.jsx)("p", {
                className: "components-base-control__label",
                children: e,
              }),
              (0, o.jsx)(i.ColorPalette, {
                value: d,
                onChange: (e) => a(l(e, n)),
                clearable: !1,
              }),
              (0, o.jsxs)("div", {
                className: "swiftblock-color-field__actions",
                children: [
                  (0, o.jsx)(i.TextControl, {
                    label: (0, s.__)(
                      "Custom color code",
                      "swiftblock-elements",
                    ),
                    value: "transparent" === c ? "transparent" : c,
                    placeholder: "#ffffff",
                    onChange: (e) =>
                      a(
                        (function (e, t) {
                          if (!e || "string" != typeof e) return t;
                          const s = e.trim();
                          return "transparent" === s.toLowerCase()
                            ? "transparent"
                            : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(s)
                              ? s
                              : t;
                        })(e, c),
                      ),
                    __nextHasNoMarginBottom: !0,
                  }),
                  r &&
                    (0, o.jsx)(i.Button, {
                      variant: "secondary",
                      onClick: () => a("transparent"),
                      children: (0, s.__)("Transparent", "swiftblock-elements"),
                    }),
                ],
              }),
            ],
          });
        }
        const r = "#f7f5f2",
          c = "#ffffff",
          d = "#111827",
          m = "#374151",
          f = "#6b7280",
          b = "#2b7fff",
          u = "#111827",
          _ = "#cbd5e1",
          p = "1280",
          h = { 900: 900, 1140: 1140, 1280: 1280, 1560: 1560 };
        function w(e, t) {
          if (h[e]) return h[e];
          if ("custom" === e) {
            const e = parseInt(t, 10);
            return Number.isNaN(e) ? 1280 : Math.min(1920, Math.max(600, e));
          }
          return h[p];
        }
        const k = [
            {
              label: (0, s.__)("System UI", "swiftblock-elements"),
              value: "system-ui, sans-serif",
            },
            {
              label: (0, s.__)("Arial", "swiftblock-elements"),
              value: "Arial, Helvetica, sans-serif",
            },
            {
              label: (0, s.__)("Georgia", "swiftblock-elements"),
              value: "Georgia, serif",
            },
            {
              label: (0, s.__)("Times New Roman", "swiftblock-elements"),
              value: '"Times New Roman", Times, serif',
            },
            {
              label: (0, s.__)("Verdana", "swiftblock-elements"),
              value: "Verdana, sans-serif",
            },
            {
              label: (0, s.__)("Trebuchet MS", "swiftblock-elements"),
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
        let x = null;
        function g({ label: e, value: n, onChange: l }) {
          const [a, r] = (0, t.useState)([]),
            [c, d] = (0, t.useState)(!0);
          ((0, t.useEffect)(() => {
            let e = !0;
            return (
              (async function () {
                if (x) return x;
                try {
                  const e = await fetch(
                    "https://fonts.google.com/metadata/fonts",
                    { credentials: "omit" },
                  );
                  if (!e.ok) return [];
                  const t = (await e.text()).replace(/^\)\]\}'\n?/, ""),
                    s = JSON.parse(t);
                  return (
                    (x = (s?.familyMetadataList || [])
                      .map((e) => {
                        return {
                          label: e.family,
                          value:
                            ((t = e.family),
                            (s = e.category),
                            `"${t}", ${v[s] || "sans-serif"}`),
                        };
                        var t, s;
                      })
                      .sort((e, t) => e.label.localeCompare(t.label))),
                    x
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
              })(n);
              e &&
                (function (e) {
                  if (!e) return;
                  const t = `swiftblock-gf-${e.replace(/\s+/g, "-").toLowerCase()}`,
                    s = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(e).replace(/%20/g, "+")}:wght@400;500;600;700&display=swap`,
                    i = [document];
                  try {
                    window.parent &&
                      window.parent.document &&
                      window.parent.document !== document &&
                      i.push(window.parent.document);
                  } catch {}
                  i.forEach((e) => {
                    if (!e?.head || e.getElementById(t)) return;
                    const i = e.createElement("link");
                    ((i.id = t),
                      (i.rel = "stylesheet"),
                      (i.href = s),
                      e.head.appendChild(i));
                  });
                })(e);
            }, [n]));
          const m = (0, t.useMemo)(() => [...k, ...a], [a]);
          return (0, o.jsxs)("div", {
            className: "swiftblock-font-family-control",
            children: [
              (0, o.jsx)(i.ComboboxControl, {
                __nextHasNoMarginBottom: !0,
                label: e || (0, s.__)("Font Family", "swiftblock-elements"),
                help: c
                  ? (0, s.__)("Loading Google Fonts…", "swiftblock-elements")
                  : (0, s.__)(
                      "Search system or Google fonts.",
                      "swiftblock-elements",
                    ),
                value: n,
                options: m,
                onChange: (e) => {
                  e && l(e);
                },
              }),
              c &&
                (0, o.jsx)("div", {
                  className: "swiftblock-font-family-control__loading",
                  children: (0, o.jsx)(i.Spinner, {}),
                }),
            ],
          });
        }
        function C(e, t, s = 0, i = 120) {
          const n = parseInt(e, 10);
          return Number.isNaN(n)
            ? t
            : 0 === n
              ? 0
              : Math.min(i, Math.max(s, n));
        }
        function j(e, t) {
          return C(e, t, 10, 72);
        }
        function y(e, t) {
          const s = {};
          return (
            t.forEach((t) => {
              const i = t.isFont ? j : C,
                n = t.isFont ? 10 : (t.min ?? 0),
                l = t.isFont ? 72 : (t.max ?? 120),
                o = i(e[t.key], t.default, n, l),
                a = i(e[`${t.key}Tablet`], 0, n, l),
                r = i(e[`${t.key}Mobile`], 0, n, l);
              !(function (e, t, s, i, n) {
                ((e[`--sb-${t}`] = `${s}px`),
                  i > 0 && (e[`--sb-${t}-tablet`] = `${i}px`),
                  n > 0 && (e[`--sb-${t}-mobile`] = `${n}px`));
              })(s, t.cssVar, o, a, r);
            }),
            s
          );
        }
        const N = [
          {
            name: "desktop",
            title: (0, s.__)("Desktop", "swiftblock-elements"),
          },
          { name: "tablet", title: (0, s.__)("Tablet", "swiftblock-elements") },
          { name: "mobile", title: (0, s.__)("Phone", "swiftblock-elements") },
        ];
        function F({ previewDevice: e, onChange: t }) {
          return (0, o.jsxs)(i.PanelBody, {
            title: (0, s.__)("Responsive Preview", "swiftblock-elements"),
            initialOpen: !0,
            children: [
              (0, o.jsx)("p", {
                className: "swiftblock-responsive-panel__help",
                children: (0, s.__)(
                  "Choose a device to edit and preview sizes in the canvas. Phone and tablet values of 0 inherit from the larger breakpoint.",
                  "swiftblock-elements",
                ),
              }),
              (0, o.jsx)("div", {
                className: "swiftblock-device-preview-tabs",
                children: N.map((s) =>
                  (0, o.jsx)(
                    i.Button,
                    {
                      variant: e === s.name ? "primary" : "secondary",
                      onClick: () => t(s.name),
                      children: s.title,
                    },
                    s.name,
                  ),
                ),
              }),
            ],
          });
        }
        function S({
          title: e,
          fields: t,
          attributes: n,
          setAttributes: l,
          previewDevice: a = "desktop",
          initialOpen: r = !1,
        }) {
          const c = N.find((e) => e.name === a) || N[0];
          return (0, o.jsxs)(i.PanelBody, {
            title: e,
            initialOpen: r,
            children: [
              (0, o.jsxs)("p", {
                className: "swiftblock-responsive-panel__device",
                children: [
                  (0, s.__)("Editing:", "swiftblock-elements"),
                  " ",
                  (0, o.jsx)("strong", { children: c.title }),
                ],
              }),
              t.map((e) => {
                const t =
                  ((s = e.key),
                  "tablet" === (r = a)
                    ? `${s}Tablet`
                    : "mobile" === r
                      ? `${s}Mobile`
                      : s);
                var s, r;
                const c = e.isFont ? j : C,
                  d = e.isFont ? 10 : (e.min ?? 0),
                  m = e.isFont ? 72 : (e.max ?? 120),
                  f = "desktop" === a ? e.default : 0,
                  b = c(n[t], f, d, m);
                return (0, o.jsx)(
                  i.RangeControl,
                  {
                    __nextHasNoMarginBottom: !0,
                    label: e.label,
                    help: e.help,
                    value: b,
                    onChange: (e) => l({ [t]: c(e, f, d, m) }),
                    min: d,
                    max: m,
                  },
                  `${a}-${e.key}`,
                );
              }),
            ],
          });
        }
        const B = [
            {
              key: "sectionPaddingY",
              cssVar: "section-padding-y",
              label: (0, s.__)(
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
              label: (0, s.__)(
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
              label: (0, s.__)("Column Gap", "swiftblock-elements"),
              default: 48,
              min: 0,
              max: 96,
            },
          ],
          T = [
            {
              key: "headingFontSize",
              cssVar: "heading-size",
              label: (0, s.__)("Heading Font Size", "swiftblock-elements"),
              default: 48,
              isFont: !0,
            },
            {
              key: "descriptionFontSize",
              cssVar: "description-size",
              label: (0, s.__)("Description Font Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "contentFontSize",
              cssVar: "content-size",
              label: (0, s.__)("Quote Font Size", "swiftblock-elements"),
              default: 22,
              isFont: !0,
            },
            {
              key: "nameFontSize",
              cssVar: "name-size",
              label: (0, s.__)("Name Font Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "designationFontSize",
              cssVar: "designation-size",
              label: (0, s.__)("Designation Font Size", "swiftblock-elements"),
              default: 14,
              isFont: !0,
            },
          ],
          $ = [...B, ...T],
          M = {
            content: "",
            authorName: "",
            designation: "",
            imageId: 0,
            imageUrl: "",
            imageAlt: "",
          };
        function R(e) {
          return e?.id
            ? {
                imageId: Math.abs(parseInt(e.id, 10)) || 0,
                imageUrl: "string" == typeof e.url ? e.url : "",
                imageAlt: "string" == typeof e.alt ? e.alt.slice(0, 200) : "",
              }
            : { imageId: 0, imageUrl: "", imageAlt: "" };
        }
        function P({ direction: e, onClick: t, disabled: i }) {
          const n =
            "prev" === e
              ? (0, s.__)("Previous testimonial", "swiftblock-elements")
              : (0, s.__)("Next testimonial", "swiftblock-elements");
          return (0, o.jsx)("button", {
            type: "button",
            className: "swiftblock-testimonials-slider__nav-btn",
            "data-slider-action": e,
            "aria-label": n,
            onClick: t,
            disabled: i,
            children: (0, o.jsx)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              viewBox: "0 0 24 24",
              "aria-hidden": "true",
              width: "18",
              height: "18",
              children:
                "prev" === e
                  ? (0, o.jsx)("path", {
                      fill: "currentColor",
                      d: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
                    })
                  : (0, o.jsx)("path", {
                      fill: "currentColor",
                      d: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
                    }),
            }),
          });
        }
        function z({ current: e, total: t }) {
          const s = String(e + 1).padStart(2, "0"),
            i = String(t).padStart(2, "0");
          return (0, o.jsxs)("span", {
            className: "swiftblock-testimonials-slider__counter",
            "aria-live": "polite",
            children: [
              (0, o.jsx)("span", {
                className: "swiftblock-testimonials-slider__counter-current",
                children: s,
              }),
              (0, o.jsx)("span", {
                className: "swiftblock-testimonials-slider__counter-sep",
                children: "/",
              }),
              (0, o.jsx)("span", {
                className: "swiftblock-testimonials-slider__counter-total",
                children: i,
              }),
            ],
          });
        }
        function O({
          item: e,
          index: t,
          isActive: l,
          onChange: a,
          onRemove: r,
          canRemove: c,
        }) {
          return (0, o.jsxs)("article", {
            className:
              "swiftblock-testimonials-slider__slide" + (l ? " is-active" : ""),
            "aria-hidden": !l,
            children: [
              (0, o.jsx)("span", {
                className: "swiftblock-testimonials-slider__quote",
                "aria-hidden": "true",
                children: "“",
              }),
              (0, o.jsx)(n.RichText, {
                tagName: "p",
                className: "swiftblock-testimonials-slider__content",
                value: e.content,
                onChange: (e) => a(t, { content: e }),
                placeholder: (0, s.__)(
                  "Testimonial text…",
                  "swiftblock-elements",
                ),
                allowedFormats: ["core/bold", "core/italic"],
              }),
              (0, o.jsxs)("footer", {
                className: "swiftblock-testimonials-slider__footer",
                children: [
                  (0, o.jsxs)("div", {
                    className: "swiftblock-testimonials-slider__media",
                    children: [
                      (0, o.jsx)(n.MediaUploadCheck, {
                        children: (0, o.jsx)(n.MediaUpload, {
                          onSelect: (e) => a(t, R(e)),
                          allowedTypes: ["image"],
                          value: e.imageId || void 0,
                          render: ({ open: t }) =>
                            e.imageUrl
                              ? (0, o.jsx)("div", {
                                  className:
                                    "swiftblock-testimonials-slider__avatar-wrap",
                                  children: (0, o.jsx)("button", {
                                    type: "button",
                                    className:
                                      "swiftblock-testimonials-slider__avatar-btn",
                                    onClick: t,
                                    children: (0, o.jsx)("img", {
                                      src: e.imageUrl,
                                      alt: e.imageAlt,
                                      className:
                                        "swiftblock-testimonials-slider__avatar",
                                    }),
                                  }),
                                })
                              : (0, o.jsx)(i.Button, {
                                  variant: "secondary",
                                  onClick: t,
                                  children: (0, s.__)(
                                    "Photo",
                                    "swiftblock-elements",
                                  ),
                                }),
                        }),
                      }),
                      e.imageUrl &&
                        (0, o.jsx)(i.Button, {
                          variant: "link",
                          isDestructive: !0,
                          onClick: () => a(t, R(null)),
                          children: (0, s.__)(
                            "Remove photo",
                            "swiftblock-elements",
                          ),
                        }),
                    ],
                  }),
                  (0, o.jsxs)("div", {
                    className: "swiftblock-testimonials-slider__meta",
                    children: [
                      (0, o.jsx)(n.RichText, {
                        tagName: "cite",
                        className: "swiftblock-testimonials-slider__name",
                        value: e.authorName,
                        onChange: (e) => a(t, { authorName: e }),
                        placeholder: (0, s.__)("Name", "swiftblock-elements"),
                        allowedFormats: [],
                      }),
                      (0, o.jsx)(n.RichText, {
                        tagName: "span",
                        className:
                          "swiftblock-testimonials-slider__designation",
                        value: e.designation,
                        onChange: (e) => a(t, { designation: e }),
                        placeholder: (0, s.__)(
                          "Designation",
                          "swiftblock-elements",
                        ),
                        allowedFormats: [],
                      }),
                    ],
                  }),
                ],
              }),
              c &&
                (0, o.jsx)(i.Button, {
                  className: "swiftblock-testimonials-slider__remove",
                  variant: "link",
                  isDestructive: !0,
                  onClick: () => r(t),
                  children: (0, s.__)("Remove slide", "swiftblock-elements"),
                }),
            ],
          });
        }
        const A = JSON.parse('{"UU":"swiftblock/testimonials-slider"}');
        (0, e.registerBlockType)(A.UU, {
          edit: function ({ attributes: e, setAttributes: k }) {
            const { heading: v, description: x, testimonials: N } = e,
              [R, A] = (0, t.useState)(0),
              {
                previewDevice: D,
                setPreviewDevice: U,
                previewClassName: I,
              } = (function () {
                const [e, s] = (0, t.useState)("desktop");
                return {
                  previewDevice: e,
                  setPreviewDevice: s,
                  previewClassName:
                    "desktop" !== e ? ` is-editor-preview-${e}` : "",
                };
              })(),
              V = (function (e, t = "desktop") {
                const s = (function (e) {
                    if (e.containerWidth)
                      return w(e.containerWidth, e.customContainerWidth);
                    const t = parseInt(e.containerMaxWidth, 10);
                    return !Number.isNaN(t) && t >= 600 && t <= 1920 ? t : h[p];
                  })(e),
                  i = l(e.descriptionColor, f);
                return (function (e, t, s, i) {
                  if (!i || "desktop" === i) return e;
                  const n = { ...e };
                  return (
                    s.forEach((e) => {
                      const s = e.isFont ? j : C,
                        l = e.isFont ? 10 : (e.min ?? 0),
                        o = e.isFont ? 72 : (e.max ?? 120),
                        a = s(t[e.key], e.default, l, o),
                        r = s(t[`${e.key}Tablet`], 0, l, o),
                        c = s(t[`${e.key}Mobile`], 0, l, o);
                      let d = a;
                      ("tablet" === i && r > 0 && (d = r),
                        "mobile" === i && (c > 0 ? (d = c) : r > 0 && (d = r)),
                        (n[`--sb-${e.cssVar}`] = `${d}px`));
                    }),
                    n
                  );
                })(
                  {
                    "--sb-section-bg": l(e.sectionBgColor, r),
                    "--sb-card-bg": l(e.cardBgColor, c),
                    "--sb-heading-color": l(e.headingColor, d),
                    "--sb-muted-color": i,
                    "--sb-description-color": i,
                    "--sb-text-color": l(e.textColor, m),
                    "--sb-accent": l(e.accentColor, b),
                    "--sb-button-border": l(e.buttonBorderColor, _),
                    "--sb-button-text": l(e.buttonTextColor, u),
                    "--sb-font-family": e.fontFamily || "system-ui, sans-serif",
                    "--sb-container-max-width": `${s}px`,
                    ...y(e, $),
                  },
                  e,
                  $,
                  t,
                );
              })(e, D),
              W = N.length,
              E = R >= W ? Math.max(0, W - 1) : R,
              H = (0, n.useBlockProps)({
                className: `swiftblock-testimonials-slider${I}`,
                style: V,
              }),
              L = (e, t) => {
                k({
                  testimonials: N.map((s, i) => (i === e ? { ...s, ...t } : s)),
                });
              },
              G = (e) => {
                N.length <= 1 ||
                  (k({ testimonials: N.filter((t, s) => s !== e) }),
                  E >= e && E > 0 && A(E - 1));
              };
            return (0, o.jsxs)(o.Fragment, {
              children: [
                (0, o.jsxs)(n.InspectorControls, {
                  children: [
                    (0, o.jsxs)(i.PanelBody, {
                      title: (0, s.__)("Layout", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, o.jsx)(i.SelectControl, {
                          label: (0, s.__)(
                            "Container Max Width",
                            "swiftblock-elements",
                          ),
                          value: e.containerWidth || p,
                          options: [
                            {
                              label: (0, s.__)(
                                "900px — Compact",
                                "swiftblock-elements",
                              ),
                              value: "900",
                            },
                            {
                              label: (0, s.__)(
                                "1140px — Standard",
                                "swiftblock-elements",
                              ),
                              value: "1140",
                            },
                            {
                              label: (0, s.__)(
                                "1280px — Wide",
                                "swiftblock-elements",
                              ),
                              value: "1280",
                            },
                            {
                              label: (0, s.__)(
                                "1560px — Extra Wide",
                                "swiftblock-elements",
                              ),
                              value: "1560",
                            },
                            {
                              label: (0, s.__)("Custom", "swiftblock-elements"),
                              value: "custom",
                            },
                          ],
                          onChange: (e) => k({ containerWidth: e }),
                        }),
                        "custom" === e.containerWidth &&
                          (0, o.jsx)(i.RangeControl, {
                            label: (0, s.__)(
                              "Custom Width (px)",
                              "swiftblock-elements",
                            ),
                            value: w("custom", e.customContainerWidth),
                            onChange: (e) => k({ customContainerWidth: e }),
                            min: 600,
                            max: 1920,
                            step: 10,
                          }),
                      ],
                    }),
                    (0, o.jsxs)(i.PanelBody, {
                      title: (0, s.__)("Section Colors", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, o.jsx)(a, {
                          label: (0, s.__)(
                            "Section Background",
                            "swiftblock-elements",
                          ),
                          value: e.sectionBgColor,
                          defaultColor: r,
                          onChange: (e) => k({ sectionBgColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, s.__)(
                            "Card Background",
                            "swiftblock-elements",
                          ),
                          value: e.cardBgColor,
                          defaultColor: c,
                          onChange: (e) => k({ cardBgColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, s.__)("Heading", "swiftblock-elements"),
                          value: e.headingColor,
                          defaultColor: d,
                          onChange: (e) => k({ headingColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, s.__)(
                            "Description",
                            "swiftblock-elements",
                          ),
                          value: e.descriptionColor,
                          defaultColor: f,
                          onChange: (e) => k({ descriptionColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, s.__)("Quote Text", "swiftblock-elements"),
                          value: e.textColor,
                          defaultColor: m,
                          onChange: (e) => k({ textColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, s.__)("Quote Mark", "swiftblock-elements"),
                          value: e.accentColor,
                          defaultColor: b,
                          onChange: (e) => k({ accentColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, s.__)(
                            "Button Border",
                            "swiftblock-elements",
                          ),
                          value: e.buttonBorderColor,
                          defaultColor: _,
                          onChange: (e) => k({ buttonBorderColor: e }),
                        }),
                        (0, o.jsx)(a, {
                          label: (0, s.__)(
                            "Button Icon",
                            "swiftblock-elements",
                          ),
                          value: e.buttonTextColor,
                          defaultColor: u,
                          onChange: (e) => k({ buttonTextColor: e }),
                        }),
                      ],
                    }),
                    (0, o.jsx)(i.PanelBody, {
                      title: (0, s.__)("Typography", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, o.jsx)(g, {
                        value: e.fontFamily,
                        onChange: (e) => k({ fontFamily: e }),
                      }),
                    }),
                    (0, o.jsx)(F, { previewDevice: D, onChange: U }),
                    (0, o.jsx)(S, {
                      title: (0, s.__)(
                        "Responsive Spacing",
                        "swiftblock-elements",
                      ),
                      fields: B,
                      attributes: e,
                      setAttributes: k,
                      previewDevice: D,
                    }),
                    (0, o.jsx)(S, {
                      title: (0, s.__)(
                        "Responsive Typography",
                        "swiftblock-elements",
                      ),
                      fields: T,
                      attributes: e,
                      setAttributes: k,
                      previewDevice: D,
                    }),
                    (0, o.jsxs)(i.PanelBody, {
                      title: (0, s.__)("Slides", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, o.jsx)("p", {
                          children: (0, s.__)(
                            "Use arrows in the block to preview slides. Edit the active slide directly on canvas.",
                            "swiftblock-elements",
                          ),
                        }),
                        (0, o.jsx)(i.Button, {
                          variant: "secondary",
                          onClick: () => {
                            (k({ testimonials: [...N, { ...M }] }), A(W));
                          },
                          children: (0, s.__)(
                            "Add slide",
                            "swiftblock-elements",
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, o.jsx)("section", {
                  ...H,
                  "data-active-slide": E,
                  children: (0, o.jsx)("div", {
                    className: "swiftblock-testimonials-slider__container",
                    children: (0, o.jsx)("div", {
                      className: "swiftblock-testimonials-slider__shell",
                      children: (0, o.jsxs)("div", {
                        className: "swiftblock-testimonials-slider__layout",
                        children: [
                          (0, o.jsxs)("div", {
                            className: "swiftblock-testimonials-slider__intro",
                            children: [
                              (0, o.jsx)("span", {
                                className:
                                  "swiftblock-testimonials-slider__eyebrow",
                                children: (0, s.__)(
                                  "Testimonials",
                                  "swiftblock-elements",
                                ),
                              }),
                              (0, o.jsx)(n.RichText, {
                                tagName: "h2",
                                className:
                                  "swiftblock-testimonials-slider__heading",
                                value: v,
                                onChange: (e) => k({ heading: e }),
                                placeholder: (0, s.__)(
                                  "From our community.",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: ["core/bold", "core/italic"],
                              }),
                              (0, o.jsx)(n.RichText, {
                                tagName: "p",
                                className:
                                  "swiftblock-testimonials-slider__description",
                                value: x,
                                onChange: (e) => k({ description: e }),
                                placeholder: (0, s.__)(
                                  "Section description…",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: ["core/bold", "core/italic"],
                              }),
                              (0, o.jsxs)("div", {
                                className:
                                  "swiftblock-testimonials-slider__nav",
                                children: [
                                  (0, o.jsx)(z, { current: E, total: W }),
                                  (0, o.jsx)(P, {
                                    direction: "prev",
                                    onClick: () => {
                                      A((E - 1 + W) % W);
                                    },
                                    disabled: W <= 1,
                                  }),
                                  (0, o.jsx)(P, {
                                    direction: "next",
                                    onClick: () => {
                                      A((E + 1) % W);
                                    },
                                    disabled: W <= 1,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, o.jsx)("div", {
                            className: "swiftblock-testimonials-slider__stage",
                            children: N.map((e, t) =>
                              (0, o.jsx)(
                                O,
                                {
                                  item: e,
                                  index: t,
                                  isActive: t === E,
                                  onChange: L,
                                  onRemove: G,
                                  canRemove: N.length > 1,
                                },
                                t,
                              ),
                            ),
                          }),
                        ],
                      }),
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
    s = {};
  function i(e) {
    var n = s[e];
    if (void 0 !== n) return n.exports;
    var l = (s[e] = { exports: {} });
    return (t[e](l, l.exports, i), l.exports);
  }
  ((i.m = t),
    (e = []),
    (i.O = (t, s, n, l) => {
      if (!s) {
        var o = 1 / 0;
        for (d = 0; d < e.length; d++) {
          for (var [s, n, l] = e[d], a = !0, r = 0; r < s.length; r++)
            (!1 & l || o >= l) && Object.keys(i.O).every((e) => i.O[e](s[r]))
              ? s.splice(r--, 1)
              : ((a = !1), l < o && (o = l));
          if (a) {
            e.splice(d--, 1);
            var c = n();
            void 0 !== c && (t = c);
          }
        }
        return t;
      }
      l = l || 0;
      for (var d = e.length; d > 0 && e[d - 1][2] > l; d--) e[d] = e[d - 1];
      e[d] = [s, n, l];
    }),
    (i.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = { 394: 0, 145: 0 };
      i.O.j = (t) => 0 === e[t];
      var t = (t, s) => {
          var n,
            l,
            [o, a, r] = s,
            c = 0;
          if (o.some((t) => 0 !== e[t])) {
            for (n in a) i.o(a, n) && (i.m[n] = a[n]);
            if (r) var d = r(i);
          }
          for (t && t(s); c < o.length; c++)
            ((l = o[c]), i.o(e, l) && e[l] && e[l][0](), (e[l] = 0));
          return i.O(d);
        },
        s = (globalThis.webpackChunkswiftblock_elements =
          globalThis.webpackChunkswiftblock_elements || []);
      (s.forEach(t.bind(null, 0)), (s.push = t.bind(null, s.push.bind(s))));
    })());
  var n = i.O(void 0, [145], () => i(158));
  n = i.O(n);
})();
