(() => {
  "use strict";
  var e,
    t = {
      740() {
        const e = window.wp.blocks,
          t = window.wp.i18n,
          n = window.wp.components,
          s = window.wp.blockEditor;
        function a(e, t) {
          return e && "string" == typeof e
            ? "transparent" === e.toLowerCase()
              ? "transparent"
              : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(e)
                ? e
                : t
            : t;
        }
        function i(e, t) {
          return e &&
            "string" == typeof e &&
            /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(e)
            ? e
            : t;
        }
        const o = window.ReactJSXRuntime;
        function l({
          label: e,
          value: s,
          defaultColor: i,
          onChange: l,
          allowTransparent: r = !0,
        }) {
          const c = a(s, i),
            m = "transparent" === c ? void 0 : c;
          return (0, o.jsxs)("div", {
            className: "swiftblock-color-field",
            children: [
              (0, o.jsx)("p", {
                className: "components-base-control__label",
                children: e,
              }),
              (0, o.jsx)(n.ColorPalette, {
                value: m,
                onChange: (e) => l(a(e, i)),
                clearable: !1,
              }),
              (0, o.jsxs)("div", {
                className: "swiftblock-color-field__actions",
                children: [
                  (0, o.jsx)(n.TextControl, {
                    label: (0, t.__)(
                      "Custom color code",
                      "swiftblock-elements",
                    ),
                    value: "transparent" === c ? "transparent" : c,
                    placeholder: "#ffffff",
                    onChange: (e) =>
                      l(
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
                    (0, o.jsx)(n.Button, {
                      variant: "secondary",
                      onClick: () => l("transparent"),
                      children: (0, t.__)("Transparent", "swiftblock-elements"),
                    }),
                ],
              }),
            ],
          });
        }
        const r = window.wp.element,
          c = [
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
          m = {
            "Sans Serif": "sans-serif",
            Serif: "serif",
            Monospace: "monospace",
            Handwriting: "cursive",
            Display: "sans-serif",
          };
        let f = null;
        function d({ label: e, value: s, onChange: a }) {
          const [i, l] = (0, r.useState)([]),
            [d, u] = (0, r.useState)(!0);
          ((0, r.useEffect)(() => {
            let e = !0;
            return (
              (async function () {
                if (f) return f;
                try {
                  const e = await fetch(
                    "https://fonts.google.com/metadata/fonts",
                    { credentials: "omit" },
                  );
                  if (!e.ok) return [];
                  const t = (await e.text()).replace(/^\)\]\}'\n?/, ""),
                    n = JSON.parse(t);
                  return (
                    (f = (n?.familyMetadataList || [])
                      .map((e) => {
                        return {
                          label: e.family,
                          value:
                            ((t = e.family),
                            (n = e.category),
                            `"${t}", ${m[n] || "sans-serif"}`),
                        };
                        var t, n;
                      })
                      .sort((e, t) => e.label.localeCompare(t.label))),
                    f
                  );
                } catch {
                  return [];
                }
              })().then((t) => {
                e && (l(t), u(!1));
              }),
              () => {
                e = !1;
              }
            );
          }, []),
            (0, r.useEffect)(() => {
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
            }, [s]));
          const b = (0, r.useMemo)(() => [...c, ...i], [i]);
          return (0, o.jsxs)("div", {
            className: "swiftblock-font-family-control",
            children: [
              (0, o.jsx)(n.ComboboxControl, {
                __nextHasNoMarginBottom: !0,
                label: e || (0, t.__)("Font Family", "swiftblock-elements"),
                help: d
                  ? (0, t.__)("Loading Google Fonts…", "swiftblock-elements")
                  : (0, t.__)(
                      "Search system or Google fonts.",
                      "swiftblock-elements",
                    ),
                value: s,
                options: b,
                onChange: (e) => {
                  e && a(e);
                },
              }),
              d &&
                (0, o.jsx)("div", {
                  className: "swiftblock-font-family-control__loading",
                  children: (0, o.jsx)(n.Spinner, {}),
                }),
            ],
          });
        }
        function u(e, t, n = 0, s = 120) {
          const a = parseInt(e, 10);
          return Number.isNaN(a)
            ? t
            : 0 === a
              ? 0
              : Math.min(s, Math.max(n, a));
        }
        function b(e, t) {
          return u(e, t, 10, 72);
        }
        function p(e, t) {
          const n = {};
          return (
            t.forEach((t) => {
              const s = t.isFont ? b : u,
                a = t.isFont ? 10 : (t.min ?? 0),
                i = t.isFont ? 72 : (t.max ?? 120),
                o = s(e[t.key], t.default, a, i),
                l = s(e[`${t.key}Tablet`], 0, a, i),
                r = s(e[`${t.key}Mobile`], 0, a, i);
              !(function (e, t, n, s, a) {
                ((e[`--sb-${t}`] = `${n}px`),
                  s > 0 && (e[`--sb-${t}-tablet`] = `${s}px`),
                  a > 0 && (e[`--sb-${t}-mobile`] = `${a}px`));
              })(n, t.cssVar, o, l, r);
            }),
            n
          );
        }
        const w = [
          {
            name: "desktop",
            title: (0, t.__)("Desktop", "swiftblock-elements"),
          },
          { name: "tablet", title: (0, t.__)("Tablet", "swiftblock-elements") },
          { name: "mobile", title: (0, t.__)("Phone", "swiftblock-elements") },
        ];
        function _({ previewDevice: e, onChange: s }) {
          return (0, o.jsxs)(n.PanelBody, {
            title: (0, t.__)("Responsive Preview", "swiftblock-elements"),
            initialOpen: !0,
            children: [
              (0, o.jsx)("p", {
                className: "swiftblock-responsive-panel__help",
                children: (0, t.__)(
                  "Choose a device to edit and preview sizes in the canvas. Phone and tablet values of 0 inherit from the larger breakpoint.",
                  "swiftblock-elements",
                ),
              }),
              (0, o.jsx)("div", {
                className: "swiftblock-device-preview-tabs",
                children: w.map((t) =>
                  (0, o.jsx)(
                    n.Button,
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
        function k({
          title: e,
          fields: s,
          attributes: a,
          setAttributes: i,
          previewDevice: l = "desktop",
          initialOpen: r = !1,
        }) {
          const c = w.find((e) => e.name === l) || w[0];
          return (0, o.jsxs)(n.PanelBody, {
            title: e,
            initialOpen: r,
            children: [
              (0, o.jsxs)("p", {
                className: "swiftblock-responsive-panel__device",
                children: [
                  (0, t.__)("Editing:", "swiftblock-elements"),
                  " ",
                  (0, o.jsx)("strong", { children: c.title }),
                ],
              }),
              s.map((e) => {
                const t =
                  ((s = e.key),
                  "tablet" === (r = l)
                    ? `${s}Tablet`
                    : "mobile" === r
                      ? `${s}Mobile`
                      : s);
                var s, r;
                const c = e.isFont ? b : u,
                  m = e.isFont ? 10 : (e.min ?? 0),
                  f = e.isFont ? 72 : (e.max ?? 120),
                  d = "desktop" === l ? e.default : 0,
                  p = c(a[t], d, m, f);
                return (0, o.jsx)(
                  n.RangeControl,
                  {
                    __nextHasNoMarginBottom: !0,
                    label: e.label,
                    help: e.help,
                    value: p,
                    onChange: (e) => i({ [t]: c(e, d, m, f) }),
                    min: m,
                    max: f,
                  },
                  `${l}-${e.key}`,
                );
              }),
            ],
          });
        }
        const h = [
            {
              key: "cardPadding",
              cssVar: "card-padding",
              label: (0, t.__)("Card Padding", "swiftblock-elements"),
              default: 24,
              min: 8,
              max: 80,
            },
            {
              key: "innerGap",
              cssVar: "inner-gap",
              label: (0, t.__)("Content Gap", "swiftblock-elements"),
              help: (0, t.__)(
                "Space between image and text.",
                "swiftblock-elements",
              ),
              default: 20,
              min: 0,
              max: 64,
            },
          ],
          g = [
            {
              key: "contentFontSize",
              cssVar: "content-size",
              label: (0, t.__)("Quote Font Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "nameFontSize",
              cssVar: "name-size",
              label: (0, t.__)("Name Font Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
            {
              key: "designationFontSize",
              cssVar: "designation-size",
              label: (0, t.__)("Designation Font Size", "swiftblock-elements"),
              default: 14,
              isFont: !0,
            },
          ],
          v = [...h, ...g],
          x = "#f3f4f6",
          y = "#374151";
        function C(e, t = "desktop") {
          return (function (e, t, n, s) {
            if (!s || "desktop" === s) return e;
            const a = { ...e };
            return (
              n.forEach((e) => {
                const n = e.isFont ? b : u,
                  i = e.isFont ? 10 : (e.min ?? 0),
                  o = e.isFont ? 72 : (e.max ?? 120),
                  l = n(t[e.key], e.default, i, o),
                  r = n(t[`${e.key}Tablet`], 0, i, o),
                  c = n(t[`${e.key}Mobile`], 0, i, o);
                let m = l;
                ("tablet" === s && r > 0 && (m = r),
                  "mobile" === s && (c > 0 ? (m = c) : r > 0 && (m = r)),
                  (a[`--sb-${e.cssVar}`] = `${m}px`));
              }),
              a
            );
          })(
            {
              backgroundColor: i(e.backgroundColor, x),
              color: i(e.textColor, y),
              "--sb-font-family": e.fontFamily || "system-ui, sans-serif",
              ...p(e, v),
            },
            e,
            v,
            t,
          );
        }
        const j = JSON.parse('{"UU":"swiftblock/testimonial"}');
        (0, e.registerBlockType)(j.UU, {
          edit: function ({ attributes: e, setAttributes: a }) {
            const {
                content: c,
                authorName: m,
                designation: f,
                imageId: u,
                imageUrl: b,
                imageAlt: p,
              } = e,
              {
                previewDevice: w,
                setPreviewDevice: v,
                previewClassName: j,
              } = (function () {
                const [e, t] = (0, r.useState)("desktop");
                return {
                  previewDevice: e,
                  setPreviewDevice: t,
                  previewClassName:
                    "desktop" !== e ? ` is-editor-preview-${e}` : "",
                };
              })(),
              N = (0, s.useBlockProps)({
                className: `swiftblock-testimonial${j}`,
                style: C(e, w),
              }),
              F = () => {
                a({ imageId: 0, imageUrl: "", imageAlt: "" });
              };
            return (0, o.jsxs)(o.Fragment, {
              children: [
                (0, o.jsxs)(s.InspectorControls, {
                  children: [
                    (0, o.jsxs)(s.PanelBody, {
                      title: (0, t.__)("Colors", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, o.jsx)(l, {
                          label: (0, t.__)(
                            "Background Color",
                            "swiftblock-elements",
                          ),
                          value: e.backgroundColor,
                          defaultColor: x,
                          onChange: (e) => a({ backgroundColor: i(e, x) }),
                          allowTransparent: !1,
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)("Text Color", "swiftblock-elements"),
                          value: e.textColor,
                          defaultColor: y,
                          onChange: (e) => a({ textColor: i(e, y) }),
                          allowTransparent: !1,
                        }),
                      ],
                    }),
                    (0, o.jsx)(s.PanelBody, {
                      title: (0, t.__)("Typography", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, o.jsx)(d, {
                        value: e.fontFamily,
                        onChange: (e) => a({ fontFamily: e }),
                      }),
                    }),
                    (0, o.jsx)(_, { previewDevice: w, onChange: v }),
                    (0, o.jsx)(k, {
                      title: (0, t.__)(
                        "Responsive Spacing",
                        "swiftblock-elements",
                      ),
                      fields: h,
                      attributes: e,
                      setAttributes: a,
                      previewDevice: w,
                    }),
                    (0, o.jsx)(k, {
                      title: (0, t.__)(
                        "Responsive Typography",
                        "swiftblock-elements",
                      ),
                      fields: g,
                      attributes: e,
                      setAttributes: a,
                      previewDevice: w,
                    }),
                  ],
                }),
                (0, o.jsx)("blockquote", {
                  ...N,
                  children: (0, o.jsxs)("div", {
                    className: "swiftblock-testimonial__inner",
                    children: [
                      (0, o.jsx)("div", {
                        className: "swiftblock-testimonial__media",
                        children: (0, o.jsx)(s.MediaUploadCheck, {
                          children: (0, o.jsx)(s.MediaUpload, {
                            onSelect: (e) => {
                              a(
                                (function (e) {
                                  if (!e || !e.id)
                                    return {
                                      imageId: 0,
                                      imageUrl: "",
                                      imageAlt: "",
                                    };
                                  const t =
                                    "string" == typeof e.alt
                                      ? e.alt.slice(0, 200)
                                      : "";
                                  return {
                                    imageId: Math.abs(parseInt(e.id, 10)) || 0,
                                    imageUrl:
                                      "string" == typeof e.url ? e.url : "",
                                    imageAlt: t,
                                  };
                                })(e),
                              );
                            },
                            allowedTypes: ["image"],
                            value: u || void 0,
                            render: ({ open: e }) =>
                              (0, o.jsxs)("div", {
                                className:
                                  "swiftblock-testimonial__media-control",
                                children: [
                                  b
                                    ? (0, o.jsx)("button", {
                                        type: "button",
                                        className:
                                          "swiftblock-testimonial__image-button",
                                        onClick: e,
                                        children: (0, o.jsx)("img", {
                                          src: b,
                                          alt: p,
                                          className:
                                            "swiftblock-testimonial__image",
                                        }),
                                      })
                                    : (0, o.jsx)(n.Button, {
                                        variant: "secondary",
                                        onClick: e,
                                        children: (0, t.__)(
                                          "Select image",
                                          "swiftblock-elements",
                                        ),
                                      }),
                                  b &&
                                    (0, o.jsx)(n.Button, {
                                      variant: "link",
                                      isDestructive: !0,
                                      onClick: F,
                                      children: (0, t.__)(
                                        "Remove image",
                                        "swiftblock-elements",
                                      ),
                                    }),
                                ],
                              }),
                          }),
                        }),
                      }),
                      (0, o.jsxs)("div", {
                        className: "swiftblock-testimonial__body",
                        children: [
                          (0, o.jsx)(s.RichText, {
                            tagName: "p",
                            className: "swiftblock-testimonial__content",
                            value: c,
                            onChange: (e) => a({ content: e }),
                            placeholder: (0, t.__)(
                              "Write the testimonial…",
                              "swiftblock-elements",
                            ),
                            allowedFormats: ["core/bold", "core/italic"],
                          }),
                          (0, o.jsxs)("footer", {
                            className: "swiftblock-testimonial__footer",
                            children: [
                              (0, o.jsx)(s.RichText, {
                                tagName: "cite",
                                className:
                                  "swiftblock-testimonial__author-name",
                                value: m,
                                onChange: (e) => a({ authorName: e }),
                                placeholder: (0, t.__)(
                                  "Name",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                              (0, o.jsx)(s.RichText, {
                                tagName: "span",
                                className:
                                  "swiftblock-testimonial__designation",
                                value: f,
                                onChange: (e) => a({ designation: e }),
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
    var a = n[e];
    if (void 0 !== a) return a.exports;
    var i = (n[e] = { exports: {} });
    return (t[e](i, i.exports, s), i.exports);
  }
  ((s.m = t),
    (e = []),
    (s.O = (t, n, a, i) => {
      if (!n) {
        var o = 1 / 0;
        for (m = 0; m < e.length; m++) {
          for (var [n, a, i] = e[m], l = !0, r = 0; r < n.length; r++)
            (!1 & i || o >= i) && Object.keys(s.O).every((e) => s.O[e](n[r]))
              ? n.splice(r--, 1)
              : ((l = !1), i < o && (o = i));
          if (l) {
            e.splice(m--, 1);
            var c = a();
            void 0 !== c && (t = c);
          }
        }
        return t;
      }
      i = i || 0;
      for (var m = e.length; m > 0 && e[m - 1][2] > i; m--) e[m] = e[m - 1];
      e[m] = [n, a, i];
    }),
    (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = { 673: 0, 421: 0 };
      s.O.j = (t) => 0 === e[t];
      var t = (t, n) => {
          var a,
            i,
            [o, l, r] = n,
            c = 0;
          if (o.some((t) => 0 !== e[t])) {
            for (a in l) s.o(l, a) && (s.m[a] = l[a]);
            if (r) var m = r(s);
          }
          for (t && t(n); c < o.length; c++)
            ((i = o[c]), s.o(e, i) && e[i] && e[i][0](), (e[i] = 0));
          return s.O(m);
        },
        n = (globalThis.webpackChunkswiftblock_elements =
          globalThis.webpackChunkswiftblock_elements || []);
      (n.forEach(t.bind(null, 0)), (n.push = t.bind(null, n.push.bind(n))));
    })());
  var a = s.O(void 0, [421], () => s(740));
  a = s.O(a);
})();
