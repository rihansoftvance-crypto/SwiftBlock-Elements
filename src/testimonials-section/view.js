document
  .querySelectorAll(".wp-block-swiftblock-testimonials-section")
  .forEach(function (t) {
    const e = parseInt(t.dataset.slideCount, 10);
    if (!e) return;
    const s = t.querySelector(".swiftblock-testimonials-section__toggle"),
      i = t.querySelectorAll(".swiftblock-testimonials-section__track-inner");
    if (!s || !i.length) return;
    const n = t.querySelectorAll(".swiftblock-testimonials-section__track"),
      a = () => {
        n.forEach((e) =>
          (function (t, e) {
            const s = t.querySelector(
              ".swiftblock-testimonials-section__track-inner",
            );
            if (!s) return;
            if (!t.dataset.marqueeTemplate) {
              const e = s.querySelector(
                ".swiftblock-testimonials-section__track-set",
              );
              if (!e) return;
              t.dataset.marqueeTemplate = e.innerHTML;
            }
            s.innerHTML = "";
            const i = document.createElement("div");
            ((i.className = "swiftblock-testimonials-section__track-set"),
              (i.innerHTML = t.dataset.marqueeTemplate));
            const n = Array.from(
              i.querySelectorAll(".swiftblock-testimonials-section__card"),
            );
            if (!n.length) return;
            const a = 2 * (t.offsetWidth || window.innerWidth);
            let o = 0;
            for (; i.scrollWidth < a && o < 50; ) {
              const t = n[o % n.length];
              (i.appendChild(t.cloneNode(!0)), (o += 1));
            }
            s.appendChild(i);
            const r = i.cloneNode(!0);
            (r.setAttribute("aria-hidden", "true"),
              s.appendChild(r),
              (function (t, e) {
                const s = t.querySelector(
                    ".swiftblock-testimonials-section__track-inner",
                  ),
                  i = s?.querySelector(
                    ".swiftblock-testimonials-section__track-set",
                  );
                if (!s || !i) return;
                const n = parseInt(e.dataset.sliderDuration, 10) || 60,
                  a = t.classList.contains(
                    "swiftblock-testimonials-section__track--left",
                  ),
                  o = a
                    ? parseInt(e.dataset.rowTwoCount, 10) || 1
                    : parseInt(e.dataset.rowOneCount, 10) || 1,
                  r = n * ((i.children.length || o) / Math.max(o, 1)),
                  l = a ? 1.15 * r : r;
                ((s.style.animationDuration = `${l}s`),
                  e.style.setProperty(
                    a
                      ? "--sb-slider-duration-left"
                      : "--sb-slider-duration-right",
                    `${l}s`,
                  ));
              })(t, e));
          })(e, t),
        );
      };
    if (
      (window.requestAnimationFrame(() => {
        window.requestAnimationFrame(a);
      }),
      window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    )
      return (
        t.classList.add("is-paused"),
        i.forEach((t) => {
          t.style.animationPlayState = "paused";
        }),
        void (s.hidden = !0)
      );
    const o = t.querySelectorAll(".swiftblock-testimonials-section__dot");
    let r = !0,
      l = 0,
      c = null;
    const d = (e) => {
        ((r = e),
          t.classList.toggle("is-paused", !e),
          i.forEach((t) => {
            t.style.animationPlayState = e ? "running" : "paused";
          }),
          s.classList.toggle("is-playing", e),
          s.setAttribute("aria-pressed", e ? "false" : "true"),
          s.setAttribute("aria-label", e ? "Pause slider" : "Play slider"),
          e ? f() : m());
      },
      u = (t) => {
        ((l = t),
          o.forEach((e, s) => {
            const i = s === t;
            (e.classList.toggle("is-active", i),
              e.setAttribute("aria-selected", i ? "true" : "false"));
          }));
      },
      f = () => {
        m();
        const s = (1e3 * (parseInt(t.dataset.sliderDuration, 10) || 60)) / e;
        c = window.setInterval(() => {
          u((l + 1) % e);
        }, s);
      },
      m = () => {
        c && (window.clearInterval(c), (c = null));
      };
    (s.addEventListener("click", () => {
      d(!r);
    }),
      o.forEach((t) => {
        t.addEventListener("click", () => {
          const e = parseInt(t.dataset.slide, 10);
          Number.isNaN(e) || (u(e), r && f());
        });
      }));
    let w = null;
    (window.addEventListener("resize", () => {
      (window.clearTimeout(w), (w = window.setTimeout(a, 250)));
    }),
      u(0),
      d(!0));
  });
