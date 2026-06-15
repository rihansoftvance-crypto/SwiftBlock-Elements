(() => {
  "use strict";
  var e,
    t = {
      848() {
        const e = window.wp.blocks,
          t = window.wp.i18n,
          n = window.wp.components,
          s = window.wp.blockEditor;
        function l(e, t) {
          return e && "string" == typeof e
            ? "transparent" === e.toLowerCase()
              ? "transparent"
              : /^#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/.test(e)
                ? e
                : t
            : t;
        }
        const a = window.ReactJSXRuntime;
        function o({
          label: e,
          value: s,
          defaultColor: o,
          onChange: i,
          allowTransparent: r = !0,
        }) {
          const c = l(s, o),
            f = "transparent" === c ? void 0 : c;
          return (0, a.jsxs)("div", {
            className: "swiftblock-color-field",
            children: [
              (0, a.jsx)("p", {
                className: "components-base-control__label",
                children: e,
              }),
              (0, a.jsx)(n.ColorPalette, {
                value: f,
                onChange: (e) => i(l(e, o)),
                clearable: !1,
              }),
              (0, a.jsxs)("div", {
                className: "swiftblock-color-field__actions",
                children: [
                  (0, a.jsx)(n.TextControl, {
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
                    (0, a.jsx)(n.Button, {
                      variant: "secondary",
                      onClick: () => i("transparent"),
                      children: (0, t.__)("Transparent", "swiftblock-elements"),
                    }),
                ],
              }),
            ],
          });
        }
        const i = "1280",
          r = "#f3f4f6",
          c = "#a3ff33",
          f = "#0b1c10",
          d = "#0b1c10",
          b = "#a3ff33",
          u = "#ffffff",
          m = "#374151",
          p = "#6b7280",
          _ = "#0b1c10",
          g = "#ffffff",
          h = "#a3ff33",
          w = "#0b1c10",
          x = { 900: 900, 1140: 1140, 1280: 1280, 1560: 1560 };
        function k(e, t) {
          if (x[e]) return x[e];
          if ("custom" === e) {
            const e = parseInt(t, 10);
            return Number.isNaN(e) ? 1280 : Math.min(1920, Math.max(600, e));
          }
          return x[i];
        }
        const C = window.wp.element,
          v = [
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
          j = {
            "Sans Serif": "sans-serif",
            Serif: "serif",
            Monospace: "monospace",
            Handwriting: "cursive",
            Display: "sans-serif",
          };
        let y = null;
        function N({ label: e, value: s, onChange: l }) {
          const [o, i] = (0, C.useState)([]),
            [r, c] = (0, C.useState)(!0);
          ((0, C.useEffect)(() => {
            let e = !0;
            return (
              (async function () {
                if (y) return y;
                try {
                  const e = await fetch(
                    "https://fonts.google.com/metadata/fonts",
                    { credentials: "omit" },
                  );
                  if (!e.ok) return [];
                  const t = (await e.text()).replace(/^\)\]\}'\n?/, ""),
                    n = JSON.parse(t);
                  return (
                    (y = (n?.familyMetadataList || [])
                      .map((e) => {
                        return {
                          label: e.family,
                          value:
                            ((t = e.family),
                            (n = e.category),
                            `"${t}", ${j[n] || "sans-serif"}`),
                        };
                        var t, n;
                      })
                      .sort((e, t) => e.label.localeCompare(t.label))),
                    y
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
            (0, C.useEffect)(() => {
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
          const f = (0, C.useMemo)(() => [...v, ...o], [o]);
          return (0, a.jsxs)("div", {
            className: "swiftblock-font-family-control",
            children: [
              (0, a.jsx)(n.ComboboxControl, {
                __nextHasNoMarginBottom: !0,
                label: e || (0, t.__)("Font Family", "swiftblock-elements"),
                help: r
                  ? (0, t.__)("Loading Google Fonts…", "swiftblock-elements")
                  : (0, t.__)(
                      "Search system or Google fonts.",
                      "swiftblock-elements",
                    ),
                value: s,
                options: f,
                onChange: (e) => {
                  e && l(e);
                },
              }),
              r &&
                (0, a.jsx)("div", {
                  className: "swiftblock-font-family-control__loading",
                  children: (0, a.jsx)(n.Spinner, {}),
                }),
            ],
          });
        }
        function T(e, t, n = 0, s = 120) {
          const l = parseInt(e, 10);
          return Number.isNaN(l)
            ? t
            : 0 === l
              ? 0
              : Math.min(s, Math.max(n, l));
        }
        function F(e, t) {
          return T(e, t, 10, 72);
        }
        function B(e, t) {
          const n = {};
          return (
            t.forEach((t) => {
              const s = t.isFont ? F : T,
                l = t.isFont ? 10 : (t.min ?? 0),
                a = t.isFont ? 72 : (t.max ?? 120),
                o = s(e[t.key], t.default, l, a),
                i = s(e[`${t.key}Tablet`], 0, l, a),
                r = s(e[`${t.key}Mobile`], 0, l, a);
              !(function (e, t, n, s, l) {
                ((e[`--sb-${t}`] = `${n}px`),
                  s > 0 && (e[`--sb-${t}-tablet`] = `${s}px`),
                  l > 0 && (e[`--sb-${t}-mobile`] = `${l}px`));
              })(n, t.cssVar, o, i, r);
            }),
            n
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
        function P({ previewDevice: e, onChange: s }) {
          return (0, a.jsxs)(n.PanelBody, {
            title: (0, t.__)("Responsive Preview", "swiftblock-elements"),
            initialOpen: !0,
            children: [
              (0, a.jsx)("p", {
                className: "swiftblock-responsive-panel__help",
                children: (0, t.__)(
                  "Choose a device to edit and preview sizes in the canvas. Phone and tablet values of 0 inherit from the larger breakpoint.",
                  "swiftblock-elements",
                ),
              }),
              (0, a.jsx)("div", {
                className: "swiftblock-device-preview-tabs",
                children: S.map((t) =>
                  (0, a.jsx)(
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
        function $({
          title: e,
          fields: s,
          attributes: l,
          setAttributes: o,
          previewDevice: i = "desktop",
          initialOpen: r = !1,
        }) {
          const c = S.find((e) => e.name === i) || S[0];
          return (0, a.jsxs)(n.PanelBody, {
            title: e,
            initialOpen: r,
            children: [
              (0, a.jsxs)("p", {
                className: "swiftblock-responsive-panel__device",
                children: [
                  (0, t.__)("Editing:", "swiftblock-elements"),
                  " ",
                  (0, a.jsx)("strong", { children: c.title }),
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
                const c = e.isFont ? F : T,
                  f = e.isFont ? 10 : (e.min ?? 0),
                  d = e.isFont ? 72 : (e.max ?? 120),
                  b = "desktop" === i ? e.default : 0,
                  u = c(l[t], b, f, d);
                return (0, a.jsx)(
                  n.RangeControl,
                  {
                    __nextHasNoMarginBottom: !0,
                    label: e.label,
                    help: e.help,
                    value: u,
                    onChange: (e) => o({ [t]: c(e, b, f, d) }),
                    min: f,
                    max: d,
                  },
                  `${i}-${e.key}`,
                );
              }),
            ],
          });
        }
        const D = [
            {
              key: "sectionPaddingY",
              cssVar: "section-padding-y",
              label: (0, t.__)(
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
              label: (0, t.__)(
                "Section Padding (Horizontal)",
                "swiftblock-elements",
              ),
              default: 24,
              min: 0,
              max: 80,
            },
            {
              key: "cardPadding",
              cssVar: "card-padding",
              label: (0, t.__)("Card Padding", "swiftblock-elements"),
              default: 32,
              min: 8,
              max: 80,
            },
            {
              key: "cardGap",
              cssVar: "card-gap",
              label: (0, t.__)("Card Gap", "swiftblock-elements"),
              default: 24,
              min: 0,
              max: 64,
            },
          ],
          A = [
            {
              key: "headingFontSize",
              cssVar: "heading-size",
              label: (0, t.__)("Heading Font Size", "swiftblock-elements"),
              default: 48,
              isFont: !0,
            },
            {
              key: "descriptionFontSize",
              cssVar: "description-size",
              label: (0, t.__)("Plan Description Size", "swiftblock-elements"),
              default: 15,
              isFont: !0,
            },
            {
              key: "planNameFontSize",
              cssVar: "plan-name-size",
              label: (0, t.__)("Plan Name Size", "swiftblock-elements"),
              default: 22,
              isFont: !0,
            },
            {
              key: "priceFontSize",
              cssVar: "price-size",
              label: (0, t.__)("Price Size", "swiftblock-elements"),
              default: 56,
              isFont: !0,
            },
            {
              key: "featureFontSize",
              cssVar: "feature-size",
              label: (0, t.__)("Feature Text Size", "swiftblock-elements"),
              default: 16,
              isFont: !0,
            },
          ],
          R = [...D, ...A];
        function O() {
          return (0, a.jsx)("span", {
            className: "swiftblock-pricing-section__check",
            "aria-hidden": "true",
            children: (0, a.jsxs)("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              viewBox: "0 0 20 20",
              width: "20",
              height: "20",
              children: [
                (0, a.jsx)("circle", {
                  cx: "10",
                  cy: "10",
                  r: "10",
                  fill: "currentColor",
                }),
                (0, a.jsx)("path", {
                  d: "M6 10.2 8.6 12.8 14.2 7.2",
                  fill: "none",
                  stroke: "#0b1c10",
                  strokeWidth: "1.8",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                }),
              ],
            }),
          });
        }
        function M({ plan: e, onChange: n }) {
          const l = !!e.isFeatured;
          return (0, a.jsxs)("article", {
            className:
              "swiftblock-pricing-section__card" + (l ? " is-featured" : ""),
            children: [
              (0, a.jsx)(s.RichText, {
                tagName: "h3",
                className: "swiftblock-pricing-section__plan-name",
                value: e.name,
                onChange: (e) => n({ name: e }),
                placeholder: (0, t.__)("Plan name", "swiftblock-elements"),
                allowedFormats: [],
              }),
              (0, a.jsx)(s.RichText, {
                tagName: "p",
                className: "swiftblock-pricing-section__plan-desc",
                value: e.description,
                onChange: (e) => n({ description: e }),
                placeholder: (0, t.__)(
                  "Short description…",
                  "swiftblock-elements",
                ),
                allowedFormats: [],
              }),
              (0, a.jsxs)("div", {
                className: "swiftblock-pricing-section__price",
                "aria-label": (0, t.__)("Price", "swiftblock-elements"),
                children: [
                  (0, a.jsx)("span", {
                    className: "swiftblock-pricing-section__price-prefix",
                    children: e.pricePrefix || "$",
                  }),
                  (0, a.jsx)(s.RichText, {
                    tagName: "span",
                    className: "swiftblock-pricing-section__price-amount",
                    value: e.price,
                    onChange: (e) => n({ price: e }),
                    placeholder: "12",
                    allowedFormats: [],
                  }),
                  (0, a.jsx)("span", {
                    className: "swiftblock-pricing-section__price-suffix",
                    children: e.priceSuffix || "/mo",
                  }),
                ],
              }),
              (0, a.jsx)("span", {
                className:
                  "swiftblock-pricing-section__button" +
                  (l ? " is-accent" : ""),
                children: (0, a.jsx)(s.RichText, {
                  tagName: "span",
                  className: "swiftblock-pricing-section__button-label",
                  value: e.buttonText,
                  onChange: (e) => n({ buttonText: e }),
                  placeholder: (0, t.__)("Get started", "swiftblock-elements"),
                  allowedFormats: [],
                }),
              }),
              (0, a.jsx)(s.RichText, {
                tagName: "p",
                className: "swiftblock-pricing-section__features-heading",
                value: e.featuresHeader,
                onChange: (e) => n({ featuresHeader: e }),
                placeholder: (0, t.__)("What included:", "swiftblock-elements"),
                allowedFormats: [],
              }),
              (0, a.jsx)("ul", {
                className: "swiftblock-pricing-section__features",
                children: (e.features || []).map((l, o) =>
                  (0, a.jsxs)(
                    "li",
                    {
                      children: [
                        (0, a.jsx)(O, {}),
                        (0, a.jsx)(s.RichText, {
                          tagName: "span",
                          value: l,
                          onChange: (t) => {
                            const s = [...(e.features || [])];
                            ((s[o] = t), n({ features: s }));
                          },
                          placeholder: (0, t.__)(
                            "Feature",
                            "swiftblock-elements",
                          ),
                          allowedFormats: [],
                        }),
                      ],
                    },
                    `feature-${o}`,
                  ),
                ),
              }),
            ],
          });
        }
        const z = JSON.parse('{"UU":"swiftblock/pricing-section"}');
        (0, e.registerBlockType)(z.UU, {
          edit: function ({ attributes: e, setAttributes: x }) {
            const v = e.plans || [],
              {
                previewDevice: j,
                setPreviewDevice: y,
                previewClassName: S,
              } = (function () {
                const [e, t] = (0, C.useState)("desktop");
                return {
                  previewDevice: e,
                  setPreviewDevice: t,
                  previewClassName:
                    "desktop" !== e ? ` is-editor-preview-${e}` : "",
                };
              })(),
              O = (function (e, t = "desktop") {
                return (function (e, t, n, s) {
                  if (!s || "desktop" === s) return e;
                  const l = { ...e };
                  return (
                    n.forEach((e) => {
                      const n = e.isFont ? F : T,
                        a = e.isFont ? 10 : (e.min ?? 0),
                        o = e.isFont ? 72 : (e.max ?? 120),
                        i = n(t[e.key], e.default, a, o),
                        r = n(t[`${e.key}Tablet`], 0, a, o),
                        c = n(t[`${e.key}Mobile`], 0, a, o);
                      let f = i;
                      ("tablet" === s && r > 0 && (f = r),
                        "mobile" === s && (c > 0 ? (f = c) : r > 0 && (f = r)),
                        (l[`--sb-${e.cssVar}`] = `${f}px`));
                    }),
                    l
                  );
                })(
                  {
                    "--sb-section-bg": l(e.sectionBgColor, r),
                    "--sb-badge-bg": l(e.badgeBgColor, c),
                    "--sb-badge-text": l(e.badgeTextColor, f),
                    "--sb-heading-color": l(e.headingColor, d),
                    "--sb-accent": l(e.accentColor, b),
                    "--sb-card-bg": l(e.cardBgColor, u),
                    "--sb-text-color": l(e.textColor, m),
                    "--sb-muted-color": l(e.mutedColor, p),
                    "--sb-button-dark-bg": l(e.buttonDarkBgColor, _),
                    "--sb-button-dark-text": l(e.buttonDarkTextColor, g),
                    "--sb-button-accent-bg": l(e.buttonAccentBgColor, h),
                    "--sb-button-accent-text": l(e.buttonAccentTextColor, w),
                    "--sb-font-family": e.fontFamily || "system-ui, sans-serif",
                    "--sb-container-max-width": `${k(e.containerWidth, e.customContainerWidth)}px`,
                    ...B(e, R),
                  },
                  e,
                  R,
                  t,
                );
              })(e, j),
              z = (0, s.useBlockProps)({
                className: `swiftblock-pricing-section${S}`,
                style: O,
              }),
              V = (e, t) => {
                x({ plans: v.map((n, s) => (s === e ? { ...n, ...t } : n)) });
              };
            return (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsxs)(s.InspectorControls, {
                  children: [
                    (0, a.jsxs)(n.PanelBody, {
                      title: (0, t.__)("Layout", "swiftblock-elements"),
                      initialOpen: !0,
                      children: [
                        (0, a.jsx)(n.SelectControl, {
                          label: (0, t.__)(
                            "Container Max Width",
                            "swiftblock-elements",
                          ),
                          value: e.containerWidth || i,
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
                          onChange: (e) => x({ containerWidth: e }),
                        }),
                        "custom" === e.containerWidth &&
                          (0, a.jsx)(n.RangeControl, {
                            label: (0, t.__)(
                              "Custom Width (px)",
                              "swiftblock-elements",
                            ),
                            value: k("custom", e.customContainerWidth),
                            onChange: (e) => x({ customContainerWidth: e }),
                            min: 600,
                            max: 1920,
                            step: 10,
                          }),
                      ],
                    }),
                    (0, a.jsxs)(n.PanelBody, {
                      title: (0, t.__)("Section Colors", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Section Background",
                            "swiftblock-elements",
                          ),
                          value: e.sectionBgColor,
                          defaultColor: r,
                          onChange: (e) => x({ sectionBgColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Badge Background",
                            "swiftblock-elements",
                          ),
                          value: e.badgeBgColor,
                          defaultColor: c,
                          onChange: (e) => x({ badgeBgColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)("Badge Text", "swiftblock-elements"),
                          value: e.badgeTextColor,
                          defaultColor: f,
                          onChange: (e) => x({ badgeTextColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Heading Color",
                            "swiftblock-elements",
                          ),
                          value: e.headingColor,
                          defaultColor: d,
                          onChange: (e) => x({ headingColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Accent (Underline & Checks)",
                            "swiftblock-elements",
                          ),
                          value: e.accentColor,
                          defaultColor: b,
                          onChange: (e) => x({ accentColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Card Background",
                            "swiftblock-elements",
                          ),
                          value: e.cardBgColor,
                          defaultColor: u,
                          onChange: (e) => x({ cardBgColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)("Text Color", "swiftblock-elements"),
                          value: e.textColor,
                          defaultColor: m,
                          onChange: (e) => x({ textColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)("Muted Text", "swiftblock-elements"),
                          value: e.mutedColor,
                          defaultColor: p,
                          onChange: (e) => x({ mutedColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Dark Button Background",
                            "swiftblock-elements",
                          ),
                          value: e.buttonDarkBgColor,
                          defaultColor: _,
                          onChange: (e) => x({ buttonDarkBgColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Dark Button Text",
                            "swiftblock-elements",
                          ),
                          value: e.buttonDarkTextColor,
                          defaultColor: g,
                          onChange: (e) => x({ buttonDarkTextColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Accent Button Background",
                            "swiftblock-elements",
                          ),
                          value: e.buttonAccentBgColor,
                          defaultColor: h,
                          onChange: (e) => x({ buttonAccentBgColor: e }),
                        }),
                        (0, a.jsx)(o, {
                          label: (0, t.__)(
                            "Accent Button Text",
                            "swiftblock-elements",
                          ),
                          value: e.buttonAccentTextColor,
                          defaultColor: w,
                          onChange: (e) => x({ buttonAccentTextColor: e }),
                        }),
                      ],
                    }),
                    (0, a.jsx)(n.PanelBody, {
                      title: (0, t.__)("Typography", "swiftblock-elements"),
                      initialOpen: !1,
                      children: (0, a.jsx)(N, {
                        value: e.fontFamily,
                        onChange: (e) => x({ fontFamily: e }),
                      }),
                    }),
                    (0, a.jsx)(P, { previewDevice: j, onChange: y }),
                    (0, a.jsx)($, {
                      title: (0, t.__)(
                        "Responsive Spacing",
                        "swiftblock-elements",
                      ),
                      fields: D,
                      attributes: e,
                      setAttributes: x,
                      previewDevice: j,
                    }),
                    (0, a.jsx)($, {
                      title: (0, t.__)(
                        "Responsive Typography",
                        "swiftblock-elements",
                      ),
                      fields: A,
                      attributes: e,
                      setAttributes: x,
                      previewDevice: j,
                    }),
                    (0, a.jsxs)(n.PanelBody, {
                      title: (0, t.__)("Plans", "swiftblock-elements"),
                      initialOpen: !1,
                      children: [
                        v.map((e, s) =>
                          (0, a.jsxs)(
                            "div",
                            {
                              className:
                                "swiftblock-pricing-section__plan-settings",
                              children: [
                                (0, a.jsxs)("strong", {
                                  children: [
                                    e.name ||
                                      (0, t.__)("Plan", "swiftblock-elements"),
                                    " ",
                                    s + 1,
                                  ],
                                }),
                                (0, a.jsx)(n.ToggleControl, {
                                  label: (0, t.__)(
                                    "Featured plan",
                                    "swiftblock-elements",
                                  ),
                                  checked: !!e.isFeatured,
                                  onChange: () =>
                                    ((e) => {
                                      x({
                                        plans: v.map((t, n) => ({
                                          ...t,
                                          isFeatured: n === e,
                                        })),
                                      });
                                    })(s),
                                }),
                                (0, a.jsx)(n.TextControl, {
                                  label: (0, t.__)(
                                    "Button URL",
                                    "swiftblock-elements",
                                  ),
                                  value: e.buttonUrl || "",
                                  onChange: (e) => V(s, { buttonUrl: e }),
                                }),
                                (0, a.jsx)(n.TextControl, {
                                  label: (0, t.__)(
                                    "Price prefix",
                                    "swiftblock-elements",
                                  ),
                                  value: e.pricePrefix || "$",
                                  onChange: (e) => V(s, { pricePrefix: e }),
                                }),
                                (0, a.jsx)(n.TextControl, {
                                  label: (0, t.__)(
                                    "Price suffix",
                                    "swiftblock-elements",
                                  ),
                                  value: e.priceSuffix || "/mo",
                                  onChange: (e) => V(s, { priceSuffix: e }),
                                }),
                                (0, a.jsx)(n.TextareaControl, {
                                  label: (0, t.__)(
                                    "Features (one per line)",
                                    "swiftblock-elements",
                                  ),
                                  value: (e.features || []).join("\n"),
                                  onChange: (e) =>
                                    V(s, {
                                      features: e
                                        .split("\n")
                                        .map((e) => e.trim())
                                        .filter(Boolean),
                                    }),
                                  rows: 6,
                                }),
                                v.length > 1 &&
                                  (0, a.jsx)(n.Button, {
                                    variant: "link",
                                    isDestructive: !0,
                                    onClick: () =>
                                      ((e) => {
                                        v.length <= 1 ||
                                          x({
                                            plans: v.filter((t, n) => n !== e),
                                          });
                                      })(s),
                                    children: (0, t.__)(
                                      "Remove plan",
                                      "swiftblock-elements",
                                    ),
                                  }),
                              ],
                            },
                            `plan-settings-${s}`,
                          ),
                        ),
                        (0, a.jsx)(n.Button, {
                          variant: "secondary",
                          onClick: () => {
                            x({
                              plans: [
                                ...v,
                                {
                                  name: (0, t.__)(
                                    "New plan",
                                    "swiftblock-elements",
                                  ),
                                  description: "",
                                  price: "0",
                                  pricePrefix: "$",
                                  priceSuffix: "/mo",
                                  buttonText: (0, t.__)(
                                    "Get started",
                                    "swiftblock-elements",
                                  ),
                                  buttonUrl: "#",
                                  featuresHeader: (0, t.__)(
                                    "What included:",
                                    "swiftblock-elements",
                                  ),
                                  features: [
                                    (0, t.__)(
                                      "Feature item",
                                      "swiftblock-elements",
                                    ),
                                  ],
                                  isFeatured: !1,
                                },
                              ],
                            });
                          },
                          children: (0, t.__)(
                            "Add plan",
                            "swiftblock-elements",
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, a.jsx)("section", {
                  ...z,
                  children: (0, a.jsxs)("div", {
                    className: "swiftblock-pricing-section__container",
                    children: [
                      (0, a.jsxs)("header", {
                        className: "swiftblock-pricing-section__header",
                        children: [
                          e.badgeText &&
                            (0, a.jsx)("p", {
                              className: "swiftblock-pricing-section__badge",
                              children: (0, a.jsx)(s.RichText, {
                                tagName: "span",
                                value: e.badgeText,
                                onChange: (e) => x({ badgeText: e }),
                                placeholder: (0, t.__)(
                                  "Pricing",
                                  "swiftblock-elements",
                                ),
                                allowedFormats: [],
                              }),
                            }),
                          (0, a.jsx)(s.RichText, {
                            tagName: "h2",
                            className: "swiftblock-pricing-section__heading",
                            value: e.heading,
                            onChange: (e) => x({ heading: e }),
                            placeholder: (0, t.__)(
                              "Plans that works best for your business",
                              "swiftblock-elements",
                            ),
                            allowedFormats: [],
                          }),
                        ],
                      }),
                      (0, a.jsx)("div", {
                        className: "swiftblock-pricing-section__grid",
                        children: v.map((e, t) =>
                          (0, a.jsx)(
                            M,
                            { plan: e, onChange: (e) => V(t, e) },
                            `pricing-plan-${t}`,
                          ),
                        ),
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
    var a = (n[e] = { exports: {} });
    return (t[e](a, a.exports, s), a.exports);
  }
  ((s.m = t),
    (e = []),
    (s.O = (t, n, l, a) => {
      if (!n) {
        var o = 1 / 0;
        for (f = 0; f < e.length; f++) {
          for (var [n, l, a] = e[f], i = !0, r = 0; r < n.length; r++)
            (!1 & a || o >= a) && Object.keys(s.O).every((e) => s.O[e](n[r]))
              ? n.splice(r--, 1)
              : ((i = !1), a < o && (o = a));
          if (i) {
            e.splice(f--, 1);
            var c = l();
            void 0 !== c && (t = c);
          }
        }
        return t;
      }
      a = a || 0;
      for (var f = e.length; f > 0 && e[f - 1][2] > a; f--) e[f] = e[f - 1];
      e[f] = [n, l, a];
    }),
    (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (() => {
      var e = { 348: 0, 932: 0 };
      s.O.j = (t) => 0 === e[t];
      var t = (t, n) => {
          var l,
            a,
            [o, i, r] = n,
            c = 0;
          if (o.some((t) => 0 !== e[t])) {
            for (l in i) s.o(i, l) && (s.m[l] = i[l]);
            if (r) var f = r(s);
          }
          for (t && t(n); c < o.length; c++)
            ((a = o[c]), s.o(e, a) && e[a] && e[a][0](), (e[a] = 0));
          return s.O(f);
        },
        n = (globalThis.webpackChunkswiftblock_elements =
          globalThis.webpackChunkswiftblock_elements || []);
      (n.forEach(t.bind(null, 0)), (n.push = t.bind(null, n.push.bind(n))));
    })());
  var l = s.O(void 0, [932], () => s(848));
  l = s.O(l);
})();
