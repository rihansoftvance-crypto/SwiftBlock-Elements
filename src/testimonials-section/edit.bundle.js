(() => {
  "use strict";
  var e,
    t = {
      812() {
        const e = window.wp.blocks,
          t = window.wp.i18n,
          s = window.wp.components,
          n = window.wp.blockEditor;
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
        function l({
          label: e,
          value: n,
          defaultColor: l,
          onChange: a,
          allowTransparent: c = !0,
        }) {
          const r = i(n, l),
            d = "transparent" === r ? void 0 : r;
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
                    label: (0, t.__)(
                      "Custom color code",
                      "swiftblock-elements",
                    ),
                    value: "transparent" === r ? "transparent" : r,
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
                        })(e, r),
                      ),
                    __nextHasNoMarginBottom: !0,
                  }),
                  c &&
                    (0, o.jsx)(s.Button, {
                      variant: "secondary",
                      onClick: () => a("transparent"),
                      children: (0, t.__)("Transparent", "swiftblock-elements"),
                    }),
                ],
              }),
            ],
          });
        }
        const a = "#f7f5f2",
          c = "#ffffff",
          r = "#f3f4f6",
          d = "#111827",
          m = "#374151",
          f = "#2b7fff",
          b = "#111827",
          u = "#ffffff",
          h = "1280",
          _ = { 900: 900, 1140: 1140, 1280: 1280, 1560: 1560 };
        function w(e, t) {
          if (_[e]) return _[e];
          if ("custom" === e) {
            const e = parseInt(t, 10);
            return Number.isNaN(e) ? 1280 : Math.min(1920, Math.max(600, e));
          }
          return _[h];
        }
        const g = window.wp.element,
          p = [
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
          k = {
            "Sans Serif": "sans-serif",
            Serif: "serif",
            Monospace: "monospace",
            Handwriting: "cursive",
            Display: "sans-serif",
          };
        let x = null;
        function v({ label: e, value: n, onChange: i }) {
          const [l, a] = (0, g.useState)([]),
            [c, r] = (0, g.useState)(!0);
          ((0, g.useEffect)(() => {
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
                            `"${t}", ${k[s] || "sans-serif"}`),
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
                e && (a(t), r(!1));
              }),
              () => {
                e = !1;
              }
            );
          }, []),
            (0, g.useEffect)(() => {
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
                    n = [document];
                  try {
                    window.parent &&
                      window.parent.document &&
                      window.parent.document !== document &&
                      n.push(window.parent.document);
                  } catch {}
                  n.forEach((e) => {
                    if (!e?.head || e.getElementById(t)) return;
                    const n = e.createElement("link");
                    ((n.id = t),
                      (n.rel = "stylesheet"),
                      (n.href = s),
                      e.head.appendChild(n));
                  });
                })(e);
            }, [n]));
          const d = (0, g.useMemo)(() => [...p, ...l], [l]);
          return (0, o.jsxs)("div", {
            className: "swiftblock-font-family-control",
            children: [
              (0, o.jsx)(s.ComboboxControl, {
                __nextHasNoMarginBottom: !0,
                label: e || (0, t.__)("Font Family", "swiftblock-elements"),
                help: c
                  ? (0, t.__)("Loading Google Fonts…", "swiftblock-elements")
                  : (0, t.__)(
                      "Search system or Google fonts.",
                      "swiftblock-elements",
                    ),
                value: n,
                options: d,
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
        function C(e, t, s = 0, n = 120) {
          const i = parseInt(e, 10);
          return Number.isNaN(i)
            ? t
            : 0 === i
              ? 0
              : Math.min(n, Math.max(s, i));
        }
        function j(e, t) {
          return C(e, t, 10, 72);
        }
        function y(e, t) {
          const s = {};
          return (
            t.forEach((t) => {
              const n = t.isFont ? j : C,
                i = t.isFont ? 10 : (t.min ?? 0),
                o = t.isFont ? 72 : (t.max ?? 120),
                l = n(e[t.key], t.default, i, o),
                a = n(e[`${t.key}Tablet`], 0, i, o),
                c = n(e[`${t.key}Mobile`], 0, i, o);
              !(function (e, t, s, n, i) {
                ((e[`--sb-${t}`] = `${s}px`),
                  n > 0 && (e[`--sb-${t}-tablet`] = `${n}px`),
                  i > 0 && (e[`--sb-${t}-mobile`] = `${i}px`));
              })(s, t.cssVar, l, a, c);
            }),
            s
          );
        }
        const N = [
          {
            name: "desktop",
            title: (0, t.__)("Desktop", "swiftblock-elements"),
          },
          { name: "tablet", title: (0, t.__)("Tablet", "swiftblock-elements") },
          { name: "mobile", title: (0, t.__)("Phone", "swiftblock-elements") },
        ];
        function B({ previewDevice: e, onChange: n }) {
          return (0, o.jsxs)(s.PanelBody, {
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
                children: N.map((t) =>
                  (0, o.jsx)(
                    s.Button,
                    {
                      variant: e === t.name ? "primary" : "secondary",
                      onClick: () => n(t.name),
                      children: t.title,
                    },
                    t.name,
                  ),
                ),
              }),
            ],
          });
        }
        function F({
          title: e,
          fields: n,
          attributes: i,
          setAttributes: l,
          previewDevice: a = "desktop",
          initialOpen: c = !1,
        }) {
          const r = N.find((e) => e.name === a) || N[0];
          return (0, o.jsxs)(s.PanelBody, {
            title: e,
            initialOpen: c,
            children: [
              (0, o.jsxs)("p", {
                className: "swiftblock-responsive-panel__device",
                children: [
                  (0, t.__)("Editing:", "swiftblock-elements"),
                  " ",
                  (0, o.jsx)("strong", { children: r.title }),
                ],
              }),
              n.map((e) => {
                const t =
                  ((n = e.key),
                  "tablet" === (c = a)
                    ? `${n}Tablet`
                    : "mobile" === c
                      ? `${n}Mobile`
                      : n);
                var n, c;
                const r = e.isFont ? j : C,
                  d = e.isFont ? 10 : (e.min ?? 0),
                  m = e.isFont ? 72 : (e.max ?? 120),
                  f = "desktop" === a ? e.default : 0,
                  b = r(i[t], f, d, m);
                return (0, o.jsx)(
                  s.RangeControl,
                  {
                    __nextHasNoMarginBottom: !0,
                    label: e.label,
                    help: e.help,
                    value: b,
                    onChange: (e) => l({ [t]: r(e, f, d, m) }),
                    min: d,
                    max: m,
                  },
                  `${a}-${e.key}`,
                );
              }),
            ],
          });
        }
        const S = [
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
              key: "cardGap",
              cssVar: "card-gap",
              label: (0, t.__)("Card Gap", "swiftblock-elements"),
              help: (0, t.__)(
                "Space between slider cards.",
                "swiftblock-elements",
              ),
              default: 20,
              min: 0,
              max: 64,
            },
          ],
          T = [
            {
              key: "headingFontSize",
              cssVar: "heading-size",
              label: (0, t.__)("Heading Font Size", "swiftblock-elements"),
              default: 40,
              isFont: !0,
            },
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
          $ = [...S, ...T],
          R = {
            content: "",
            authorName: "",
            designation: "",
            imageId: 0,
            imageUrl: "",
            imageAlt: "",
          };
        function M(e) {
          const t = parseInt(e, 10);
          return Number.isNaN(t) ? 60 : Math.min(120, Math.max(20, t));
        }
        function O({
          item: e,
          index: i,
          onChange: l,
          onRemove: a,
          canRemove: c,
        }) {
          return (0, o.jsxs)("article", {
            className: "swiftblock-testimonials-section__card",
            children: [
              (0, o.jsx)("span", {
                className: "swiftblock-testimonials-section__quote",
                "aria-hidden": "true",
                children: (0, o.jsx)("svg", {
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "currentColor",
                  xmlns: "http://www.w3.org/2000/svg",
                  focusable: "false",
                  children: (0, o.jsx)("path", {
                    d: "M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179Zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179Z",
                  }),
                }),
              }),
              (0, o.jsx)(n.RichText, {
                tagName: "p",
                className: "swiftblock-testimonials-section__content",
                value: e.content,
                onChange: (e) => l(i, { content: e }),
                placeholder: (0, t.__)(
                  "Testimonial text…",
                  "swiftblock-elements",
                ),
                allowedFormats: ["core/bold", "core/italic"],
              }),
              (0, o.jsxs)("footer", {
                className: "swiftblock-testimonials-section__footer",
                children: [
                  (0, o.jsx)("div", {
                    className: "swiftblock-testimonials-section__media",
                    children: (0, o.jsx)(n.MediaUploadCheck, {
                      children: (0, o.jsx)(n.MediaUpload, {
                        onSelect: (e) => {
                          l(
                            i,
                            (function (e) {
                              return e?.id
                                ? {
                                    imageId: Math.abs(parseInt(e.id, 10)) || 0,
                                    imageUrl:
                                      "string" == typeof e.url ? e.url : "",
                                    imageAlt:
                                      "string" == typeof e.alt
                                        ? e.alt.slice(0, 200)
                                        : "",
                                  }
                                : { imageId: 0, imageUrl: "", imageAlt: "" };
                            })(e),
                          );
                        },
                        allowedTypes: ["image"],
                        value: e.imageId || void 0,
                        render: ({ open: n }) =>
                          e.imageUrl
                            ? (0, o.jsx)("button", {
                                type: "button",
                                className:
                                  "swiftblock-testimonials-section__image-btn",
                                onClick: n,
                                children: (0, o.jsx)("img", {
                                  src: e.imageUrl,
                                  alt: e.imageAlt,
                                  className:
                                    "swiftblock-testimonials-section__avatar",
                                }),
                              })
                            : (0, o.jsx)(s.Button, {
                                variant: "secondary",
                                onClick: n,
                                children: (0, t.__)(
                                  "Photo",
                                  "swiftblock-elements",
                                ),
                              }),
                      }),
                    }),
                  }),
                  (0, o.jsxs)("div", {
                    className: "swiftblock-testimonials-section__meta",
                    children: [
                      (0, o.jsx)(n.RichText, {
                        tagName: "cite",
                        className: "swiftblock-testimonials-section__name",
                        value: e.authorName,
                        onChange: (e) => l(i, { authorName: e }),
                        placeholder: (0, t.__)("Name", "swiftblock-elements"),
                        allowedFormats: [],
                      }),
                      (0, o.jsx)(n.RichText, {
                        tagName: "span",
                        className:
                          "swiftblock-testimonials-section__designation",
                        value: e.designation,
                        onChange: (e) => l(i, { designation: e }),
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
              c &&
                (0, o.jsx)(s.Button, {
                  className: "swiftblock-testimonials-section__remove",
                  variant: "link",
                  isDestructive: !0,
                  onClick: () => a(i),
                  children: (0, t.__)("Remove", "swiftblock-elements"),
                }),
            ],
          });
        }
        const P = JSON.parse('{"UU":"swiftblock/testimonials-section"}');
        (0, e.registerBlockType)(P.UU, {
          edit: function ({ attributes: e, setAttributes: _ }) {
            const { badgeText: p, heading: k, testimonials: x } = e,
              {
                previewDevice: N,
                setPreviewDevice: P,
                previewClassName: A,
              } = (function () {
                const [e, t] = (0, g.useState)("desktop");
                return {
                  previewDevice: e,
                  setPreviewDevice: t,
                  previewClassName:
                    "desktop" !== e ? ` is-editor-preview-${e}` : "",
                };
              })(),
              D = (function (e, t = "desktop") {
                const s = w(e.containerWidth, e.customContainerWidth);
                return (function (e, t, s, n) {
                  if (!n || "desktop" === n) return e;
                  const i = { ...e };
                  return (
                    s.forEach((e) => {
                      const s = e.isFont ? j : C,
                        o = e.isFont ? 10 : (e.min ?? 0),
                        l = e.isFont ? 72 : (e.max ?? 120),
                        a = s(t[e.key], e.default, o, l),
                        c = s(t[`${e.key}Tablet`], 0, o, l),
                        r = s(t[`${e.key}Mobile`], 0, o, l);
                      let d = a;
                      ("tablet" === n && c > 0 && (d = c),
                        "mobile" === n && (r > 0 ? (d = r) : c > 0 && (d = c)),
                        (i[`--sb-${e.cssVar}`] = `${d}px`));
                    }),
                    i
                  );
                })(
                  {
                    "--sb-section-bg": i(e.sectionBgColor, a),
                    "--sb-container-bg": i(e.containerBgColor, c),
                    "--sb-card-bg": i(e.cardBgColor, r),
                    "--sb-heading-color": i(e.headingColor, d),
                    "--sb-text-color": i(e.textColor, m),
                    "--sb-accent": i(e.accentColor, f),
                    "--sb-badge-bg": i(e.badgeBgColor, b),
                    "--sb-badge-text": i(e.badgeTextColor, u),
                    "--sb-font-family": e.fontFamily || "system-ui, sans-serif",
                    "--sb-slider-duration": `${M(e.sliderDuration)}s`,
                    "--sb-container-max-width": `${s}px`,
                    ...y(e, $),
                  },
                  e,
                  $,
                  t,
                );
              })(e, N),
              { rowOne: z, rowTwo: U } = (function (e) {
                const t = [],
                  s = [];
                return (
                  e.forEach((e, n) => {
                    n % 2 == 0
                      ? t.push({ item: e, index: n })
                      : s.push({ item: e, index: n });
                  }),
                  { rowOne: t, rowTwo: s }
                );
              })(x),
              V = (0, n.useBlockProps)({
                className: `swiftblock-testimonials-section${"full" === e.sectionLayout ? " is-section-full" : ""}${"transparent" === i(e.sectionBgColor, a) ? " is-section-bg-transparent" : ""}${A}`,
                style: D,
              }),
              W = (e, t) => {
                const s = x.map((s, n) => (n === e ? { ...s, ...t } : s));
                _({ testimonials: s });
              },
              E = (e) => {
                x.length <= 1 ||
                  _({ testimonials: x.filter((t, s) => s !== e) });
              };
            return (0, o.jsxs)(o.Fragment, {
              children: [
                (0, o.jsxs)(n.InspectorControls, {
                  children: [
                    (0, o.jsxs)(s.PanelBody, {
                      title: (0, t.__)("Layout", "swiftblock-elements"),
                      initialOpen: !0,
                      children: [
                        (0, o.jsx)(s.SelectControl, {
                          label: (0, t.__)(
                            "Section Width",
                            "swiftblock-elements",
                          ),
                          help: (0, t.__)(
                            "Full width stretches the background edge to edge.",
                            "swiftblock-elements",
                          ),
                          value: e.sectionLayout || "contained",
                          options: [
                            {
                              label: (0, t.__)(
                                "Contained (theme width)",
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
                          onChange: (e) => _({ sectionLayout: e }),
                        }),
                        (0, o.jsx)(s.SelectControl, {
                          label: (0, t.__)(
                            "Container Max Width",
                            "swiftblock-elements",
                          ),
                          help: (0, t.__)(
                            "Controls the white header box width. Slider stays full section width.",
                            "swiftblock-elements",
                          ),
                          value: e.containerWidth || h,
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
                          onChange: (e) => _({ containerWidth: e }),
                        }),
                        "custom" === e.containerWidth &&
                          (0, o.jsx)(s.RangeControl, {
                            label: (0, t.__)(
                              "Custom Container Width (px)",
                              "swiftblock-elements",
                            ),
                            value: w("custom", e.customContainerWidth),
                            onChange: (e) =>
                              _({ customContainerWidth: w("custom", e) }),
                            min: 600,
                            max: 1920,
                            step: 10,
                          }),
                      ],
                    }),
                    (0, o.jsxs)(s.PanelBody, {
                      title: (0, t.__)("Section Colors", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, o.jsx)(l, {
                          label: (0, t.__)(
                            "Outer Background",
                            "swiftblock-elements",
                          ),
                          value: e.sectionBgColor,
                          defaultColor: a,
                          onChange: (e) => _({ sectionBgColor: e }),
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)(
                            "Container Background",
                            "swiftblock-elements",
                          ),
                          value: e.containerBgColor,
                          defaultColor: c,
                          onChange: (e) => _({ containerBgColor: e }),
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)(
                            "Card Background",
                            "swiftblock-elements",
                          ),
                          value: e.cardBgColor,
                          defaultColor: r,
                          onChange: (e) => _({ cardBgColor: e }),
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)(
                            "Heading Color",
                            "swiftblock-elements",
                          ),
                          value: e.headingColor,
                          defaultColor: d,
                          onChange: (e) => _({ headingColor: e }),
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)("Text Color", "swiftblock-elements"),
                          value: e.textColor,
                          defaultColor: m,
                          onChange: (e) => _({ textColor: e }),
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)(
                            "Accent (Quote & Star)",
                            "swiftblock-elements",
                          ),
                          value: e.accentColor,
                          defaultColor: f,
                          onChange: (e) => _({ accentColor: e }),
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)(
                            "Badge Background",
                            "swiftblock-elements",
                          ),
                          value: e.badgeBgColor,
                          defaultColor: b,
                          onChange: (e) => _({ badgeBgColor: e }),
                        }),
                        (0, o.jsx)(l, {
                          label: (0, t.__)("Badge Text", "swiftblock-elements"),
                          value: e.badgeTextColor,
                          defaultColor: u,
                          onChange: (e) => _({ badgeTextColor: e }),
                        }),
                      ],
                    }),
                    (0, o.jsx)(s.PanelBody, {
                      title: (0, t.__)("Slider", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, o.jsx)(s.RangeControl, {
                        label: (0, t.__)(
                          "Auto-scroll Speed (seconds)",
                          "swiftblock-elements",
                        ),
                        help: (0, t.__)(
                          "Higher = slower scroll. Preview on frontend after publish.",
                          "swiftblock-elements",
                        ),
                        value: M(e.sliderDuration),
                        onChange: (e) => _({ sliderDuration: M(e) }),
                        min: 20,
                        max: 120,
                      }),
                    }),
                    (0, o.jsx)(s.PanelBody, {
                      title: (0, t.__)("Typography", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, o.jsx)(v, {
                        value: e.fontFamily,
                        onChange: (e) => _({ fontFamily: e }),
                      }),
                    }),
                    (0, o.jsx)(B, { previewDevice: N, onChange: P }),
                    (0, o.jsx)(F, {
                      title: (0, t.__)(
                        "Responsive Spacing",
                        "swiftblock-elements",
                      ),
                      fields: S,
                      attributes: e,
                      setAttributes: _,
                      previewDevice: N,
                    }),
                    (0, o.jsx)(F, {
                      title: (0, t.__)(
                        "Responsive Typography",
                        "swiftblock-elements",
                      ),
                      fields: T,
                      attributes: e,
                      setAttributes: _,
                      previewDevice: N,
                    }),
                  ],
                }),
                (0, o.jsxs)("section", {
                  ...V,
                  children: [
                    (0, o.jsx)("div", {
                      className: "swiftblock-testimonials-section__glow",
                      "aria-hidden": "true",
                    }),
                    (0, o.jsxs)("div", {
                      className: "swiftblock-testimonials-section__container",
                      children: [
                        (0, o.jsxs)("header", {
                          className: "swiftblock-testimonials-section__header",
                          children: [
                            (0, o.jsxs)("div", {
                              className:
                                "swiftblock-testimonials-section__badge",
                              children: [
                                (0, o.jsx)("span", {
                                  className:
                                    "swiftblock-testimonials-section__badge-icon",
                                  "aria-hidden": "true",
                                  children: "★",
                                }),
                                (0, o.jsx)(n.RichText, {
                                  tagName: "span",
                                  className:
                                    "swiftblock-testimonials-section__badge-text",
                                  value: p,
                                  onChange: (e) => _({ badgeText: e }),
                                  placeholder: (0, t.__)(
                                    "Badge text…",
                                    "swiftblock-elements",
                                  ),
                                  allowedFormats: [],
                                }),
                              ],
                            }),
                            (0, o.jsx)(n.RichText, {
                              tagName: "h2",
                              className:
                                "swiftblock-testimonials-section__heading",
                              value: k,
                              onChange: (e) => _({ heading: e }),
                              placeholder: (0, t.__)(
                                "Section heading…",
                                "swiftblock-elements",
                              ),
                              allowedFormats: [],
                            }),
                          ],
                        }),
                        (0, o.jsx)("div", {
                          className: "swiftblock-testimonials-section__actions",
                          children: (0, o.jsx)(s.Button, {
                            variant: "secondary",
                            onClick: () => {
                              _({ testimonials: [...x, { ...R }] });
                            },
                            children: (0, t.__)(
                              "Add Testimonial",
                              "swiftblock-elements",
                            ),
                          }),
                        }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      className:
                        "swiftblock-testimonials-section__slider swiftblock-testimonials-section__slider--editor",
                      children: [
                        (0, o.jsx)("div", {
                          className:
                            "swiftblock-testimonials-section__track swiftblock-testimonials-section__track--right",
                          children: (0, o.jsx)("div", {
                            className:
                              "swiftblock-testimonials-section__track-inner",
                            children: z.map(({ item: e, index: t }) =>
                              (0, o.jsx)(
                                O,
                                {
                                  item: e,
                                  index: t,
                                  onChange: W,
                                  onRemove: E,
                                  canRemove: x.length > 1,
                                },
                                `row-one-${t}`,
                              ),
                            ),
                          }),
                        }),
                        U.length > 0 &&
                          (0, o.jsx)("div", {
                            className:
                              "swiftblock-testimonials-section__track swiftblock-testimonials-section__track--left",
                            children: (0, o.jsx)("div", {
                              className:
                                "swiftblock-testimonials-section__track-inner",
                              children: U.map(({ item: e, index: t }) =>
                                (0, o.jsx)(
                                  O,
                                  {
                                    item: e,
                                    index: t,
                                    onChange: W,
                                    onRemove: E,
                                    canRemove: x.length > 1,
                                  },
                                  `row-two-${t}`,
                                ),
                              ),
                            }),
                          }),
                      ],
                    }),
                    (0, o.jsxs)("div", {
                      className:
                        "swiftblock-testimonials-section__controls swiftblock-testimonials-section__controls--preview",
                      children: [
                        (0, o.jsx)("div", {
                          className: "swiftblock-testimonials-section__dots",
                          "aria-hidden": "true",
                          children: x.map((e, t) =>
                            (0, o.jsx)(
                              "span",
                              {
                                className:
                                  "swiftblock-testimonials-section__dot" +
                                  (0 === t ? " is-active" : ""),
                              },
                              `dot-${t}`,
                            ),
                          ),
                        }),
                        (0, o.jsx)("span", {
                          className:
                            "swiftblock-testimonials-section__toggle is-playing",
                          "aria-hidden": "true",
                          children: (0, o.jsx)("span", {
                            className:
                              "swiftblock-testimonials-section__toggle-icon swiftblock-testimonials-section__toggle-icon--pause",
                            children: (0, o.jsxs)("svg", {
                              width: "18",
                              height: "18",
                              viewBox: "0 0 18 18",
                              fill: "currentColor",
                              children: [
                                (0, o.jsx)("rect", {
                                  x: "3",
                                  y: "2",
                                  width: "4",
                                  height: "14",
                                  rx: "1",
                                }),
                                (0, o.jsx)("rect", {
                                  x: "11",
                                  y: "2",
                                  width: "4",
                                  height: "14",
                                  rx: "1",
                                }),
                              ],
                            }),
                          }),
                        }),
                      ],
                    }),
                  ],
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
  function n(e) {
    var i = s[e];
    if (void 0 !== i) return i.exports;
    var o = (s[e] = { exports: {} });
    return (t[e](o, o.exports, n), o.exports);
  }
  ((n.m = t),
    (e = []),
    (n.O = (t, s, i, o) => {
      if (!s) {
        var l = 1 / 0;
        for (d = 0; d < e.length; d++) {
          for (var [s, i, o] = e[d], a = !0, c = 0; c < s.length; c++)
            (!1 & o || l >= o) && Object.keys(n.O).every((e) => n.O[e](s[c]))
              ? s.splice(c--, 1)
              : ((a = !1), o < l && (l = o));
          if (a) {
            e.splice(d--, 1);
            var r = i();
            void 0 !== r && (t = r);
          }
        }
        return t;
      }
      o = o || 0;
      for (var d = e.length; d > 0 && e[d - 1][2] > o; d--) e[d] = e[d - 1];
      e[d] = [s, i, o];
    }),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = { 880: 0, 512: 0 };
      n.O.j = (t) => 0 === e[t];
      var t = (t, s) => {
          var i,
            o,
            [l, a, c] = s,
            r = 0;
          if (l.some((t) => 0 !== e[t])) {
            for (i in a) n.o(a, i) && (n.m[i] = a[i]);
            if (c) var d = c(n);
          }
          for (t && t(s); r < l.length; r++)
            ((o = l[r]), n.o(e, o) && e[o] && e[o][0](), (e[o] = 0));
          return n.O(d);
        },
        s = (globalThis.webpackChunkswiftblock_elements =
          globalThis.webpackChunkswiftblock_elements || []);
      (s.forEach(t.bind(null, 0)), (s.push = t.bind(null, s.push.bind(s))));
    })());
  var i = n.O(void 0, [512], () => n(812));
  i = n.O(i);
})();
