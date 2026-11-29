import { _ as j, j as s, r as _ } from "./course.js";
const P = {
    dsa: {
      prefix: "pdsa",
      topic: 10,
      load: () => j(() => import("./dsa-bank.js"), []),
    },
    sys: {
      prefix: "psys",
      topic: 10,
      load: () => j(() => import("./systems-bank.js"), []),
    },
  },
  N = "ABCDEFGH";
function b({ q: t }) {
  return s.jsx("div", {
    className: "xq__stem",
    children: t.stem
      .split(/\n\n+/)
      .map((r, p) => s.jsx("p", { children: r }, p)),
  });
}
const g = {
  yaml: "YAML",
  dockerfile: "Dockerfile",
  hcl: "Terraform (HCL)",
  bash: "Shell",
  json: "JSON",
  python: "Python",
  ini: "Config",
  text: "Output",
};
function f({ code: t, pick: r = 0, value: p, onChange: n, review: a }) {
  const o = Array.isArray(p) ? p : [],
    d = r > 0 && !a,
    l = (i) => {
      if (r === 1) return n(o[0] === i ? [] : [i]);
      o.includes(i)
        ? n(o.filter((h) => h !== i))
        : o.length < r && n([...o, i].sort((h, m) => h - m));
    };
  return s.jsxs("figure", {
    className: `xsnip ${r ? "xsnip--hot" : ""}`,
    children: [
      s.jsx("figcaption", { children: g[t.lang] || t.lang }),
      s.jsx("div", {
        className: "xsnip__body",
        role: r ? (r === 1 ? "radiogroup" : "group") : void 0,
        children: t.lines.map((i, h) => {
          const m = h + 1,
            e = o.includes(m),
            c = a && r ? (a.correct.includes(m) ? "ok" : e ? "bad" : "") : "",
            x = `xsnip__line ${e ? "is-on" : ""} ${c && "is-" + c}`,
            u = s.jsxs(s.Fragment, {
              children: [
                s.jsx("span", {
                  className: "xsnip__n",
                  "aria-hidden": "true",
                  children: m,
                }),
                s.jsx("code", { children: i || " " }),
                c === "ok" &&
                  s.jsx("span", {
                    className: "xsnip__tag",
                    children: e ? "Correct" : "Correct line",
                  }),
                c === "bad" &&
                  s.jsx("span", {
                    className: "xsnip__tag",
                    children: "Your answer",
                  }),
              ],
            });
          return r
            ? s.jsx(
                "button",
                {
                  type: "button",
                  role: r === 1 ? "radio" : "checkbox",
                  "aria-checked": e,
                  "aria-label": `Line ${m}: ${i}`,
                  disabled: !d,
                  className: `${x} ${d && !e && o.length >= r && r > 1 ? "is-full" : ""}`,
                  onClick: () => l(m),
                  children: u,
                },
                m,
              )
            : s.jsx("div", { className: x, children: u }, m);
        }),
      }),
    ],
  });
}
function y({ q: t, value: r, review: p }) {
  const n = Array.isArray(r) ? r : [];
  return p
    ? n.length
      ? null
      : s.jsx("p", { className: "xhint", children: "Not answered." })
    : s.jsxs("p", {
        className: "xhint",
        children: [
          t.pick === 1
            ? "Click the line in the code above"
            : `Click ${t.pick} lines in the code above`,
          " · ",
          n.length,
          "/",
          t.pick,
          " selected",
          n.length ? ` (line ${n.join(" and ")})` : "",
        ],
      });
}
function k({ q: t, value: r, onChange: p, review: n }) {
  return s.jsx("div", {
    className: "xopts",
    role: "radiogroup",
    children: t.options.map((a, o) => {
      const d = r === o,
        l = n ? (n.correct === o ? "ok" : d ? "bad" : "") : "";
      return s.jsxs(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": d,
          disabled: !!n,
          className: `xopt ${d ? "is-on" : ""} ${l && "is-" + l}`,
          onClick: () => p(o),
          children: [
            s.jsx("span", {
              className: "xopt__mark",
              "aria-hidden": "true",
              children: N[o],
            }),
            s.jsx("span", { className: "xopt__text", children: a }),
            l === "ok" &&
              s.jsx("span", {
                className: "xopt__tag",
                children: "Correct answer",
              }),
            l === "bad" &&
              s.jsx("span", {
                className: "xopt__tag",
                children: "Your answer",
              }),
          ],
        },
        o,
      );
    }),
  });
}
function D({ q: t, value: r, onChange: p, review: n }) {
  const a = Array.isArray(r) ? r : [],
    o = (d) => {
      a.includes(d)
        ? p(a.filter((l) => l !== d))
        : a.length < t.pick && p([...a, d].sort((l, i) => l - i));
    };
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("p", {
        className: "xhint",
        children: [
          "Select ",
          t.pick,
          " answers · ",
          a.length,
          "/",
          t.pick,
          " selected",
        ],
      }),
      s.jsx("div", {
        className: "xopts",
        children: t.options.map((d, l) => {
          const i = a.includes(l),
            h = n ? (n.correct.includes(l) ? "ok" : i ? "bad" : "") : "";
          return s.jsxs(
            "button",
            {
              type: "button",
              role: "checkbox",
              "aria-checked": i,
              disabled: !!n,
              className: `xopt xopt--check ${i ? "is-on" : ""} ${h && "is-" + h} ${!i && a.length >= t.pick && !n ? "is-full" : ""}`,
              onClick: () => o(l),
              children: [
                s.jsx("span", {
                  className: "xopt__mark",
                  "aria-hidden": "true",
                  children: i ? "✓" : N[l],
                }),
                s.jsx("span", { className: "xopt__text", children: d }),
                h === "ok" &&
                  s.jsx("span", {
                    className: "xopt__tag",
                    children: "Correct",
                  }),
                h === "bad" &&
                  s.jsx("span", {
                    className: "xopt__tag",
                    children: "Your answer",
                  }),
              ],
            },
            l,
          );
        }),
      }),
    ],
  });
}
function v({ q: t, value: r, onChange: p, review: n }) {
  const a = Array.isArray(r) ? r : [],
    o = t.items.map((e, c) => c).filter((e) => !a.includes(e)),
    [d, l] = _.useState(null),
    i = (e, c) => {
      const x = a.filter((u) => u !== e);
      (x.splice(c === void 0 ? x.length : Math.min(c, x.length), 0, e), p(x));
    },
    h = (e) => p(a.filter((c) => c !== e)),
    m = (e, c) => {
      const x = [...a],
        u = e + c;
      u < 0 || u >= x.length || (([x[e], x[u]] = [x[u], x[e]]), p(x));
    };
  return n
    ? s.jsxs("div", {
        className: "xdd xdd--review",
        children: [
          s.jsxs("div", {
            className: "xdd__col",
            children: [
              s.jsx("div", {
                className: "xdd__head",
                children: "Your sequence",
              }),
              t.items.length && a.length
                ? a.map((e, c) =>
                    s.jsxs(
                      "div",
                      {
                        className: `xtile ${n.correct[c] === e ? "is-ok" : "is-bad"}`,
                        children: [
                          s.jsx("b", { children: c + 1 }),
                          " ",
                          t.items[e],
                        ],
                      },
                      e,
                    ),
                  )
                : s.jsx("p", { className: "xhint", children: "Not answered" }),
            ],
          }),
          s.jsxs("div", {
            className: "xdd__col",
            children: [
              s.jsx("div", {
                className: "xdd__head",
                children: "Correct sequence",
              }),
              n.correct.map((e, c) =>
                s.jsxs(
                  "div",
                  {
                    className: "xtile is-ok",
                    children: [
                      s.jsx("b", { children: c + 1 }),
                      " ",
                      t.items[e],
                    ],
                  },
                  e,
                ),
              ),
            ],
          }),
        ],
      })
    : s.jsxs("div", {
        className: "xdd",
        children: [
          s.jsxs("div", {
            className: "xdd__col",
            onDragOver: (e) => e.preventDefault(),
            onDrop: (e) => {
              (e.preventDefault(),
                (d == null ? void 0 : d.from) === "seq" && h(d.i),
                l(null));
            },
            children: [
              s.jsx("div", { className: "xdd__head", children: "Actions" }),
              o.map((e) =>
                s.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "xtile xtile--drag",
                    draggable: !0,
                    onDragStart: () => l({ from: "pool", i: e }),
                    onClick: () => i(e),
                    title: "Drag to the answer area, or click to add",
                    children: [
                      s.jsx("span", {
                        className: "xtile__grip",
                        "aria-hidden": "true",
                        children: "⋮⋮",
                      }),
                      t.items[e],
                    ],
                  },
                  e,
                ),
              ),
              !o.length &&
                s.jsx("p", {
                  className: "xhint",
                  children: "All actions placed.",
                }),
            ],
          }),
          s.jsxs("div", {
            className: "xdd__col xdd__col--answer",
            onDragOver: (e) => e.preventDefault(),
            onDrop: (e) => {
              (e.preventDefault(), d && i(d.i), l(null));
            },
            children: [
              s.jsx("div", { className: "xdd__head", children: "Answer area" }),
              a.map((e, c) =>
                s.jsxs(
                  "div",
                  {
                    className: "xtile xtile--placed",
                    draggable: !0,
                    onDragStart: (x) => {
                      (x.stopPropagation(), l({ from: "seq", i: e }));
                    },
                    onDragOver: (x) => x.preventDefault(),
                    onDrop: (x) => {
                      (x.preventDefault(),
                        x.stopPropagation(),
                        d && i(d.i, c),
                        l(null));
                    },
                    children: [
                      s.jsx("b", { children: c + 1 }),
                      s.jsx("span", {
                        className: "xtile__text",
                        children: t.items[e],
                      }),
                      s.jsxs("span", {
                        className: "xtile__btns",
                        children: [
                          s.jsx("button", {
                            type: "button",
                            "aria-label": "Move up",
                            onClick: () => m(c, -1),
                            disabled: c === 0,
                            children: "↑",
                          }),
                          s.jsx("button", {
                            type: "button",
                            "aria-label": "Move down",
                            onClick: () => m(c, 1),
                            disabled: c === a.length - 1,
                            children: "↓",
                          }),
                          s.jsx("button", {
                            type: "button",
                            "aria-label": "Remove",
                            onClick: () => h(e),
                            children: "✕",
                          }),
                        ],
                      }),
                    ],
                  },
                  e,
                ),
              ),
              a.length < t.items.length &&
                s.jsxs("div", {
                  className: "xslot",
                  children: [
                    "Drop here (",
                    t.items.length - a.length,
                    " left)",
                  ],
                }),
            ],
          }),
        ],
      });
}
function C({ q: t, value: r, onChange: p, review: n }) {
  const a = Array.isArray(r) ? r : t.prompts.map(() => null),
    [o, d] = _.useState(null),
    [l, i] = _.useState(null),
    h = (m, e) => {
      const c = t.prompts.map((x, u) => (Number.isInteger(a[u]) ? a[u] : null));
      ((c[m] = e), p(c));
    };
  return s.jsxs("div", {
    className: "xmatch",
    children: [
      !n &&
        s.jsxs("div", {
          className: "xmatch__bank",
          children: [
            s.jsx("div", {
              className: "xdd__head",
              children: "Choices · drag onto a box, or tap one then tap a box",
            }),
            s.jsx("div", {
              className: "xmatch__choices",
              children: t.choices.map((m, e) =>
                s.jsx(
                  "button",
                  {
                    type: "button",
                    draggable: !0,
                    onDragStart: () => i(e),
                    onClick: () => d(o === e ? null : e),
                    className: `xtile xtile--chip ${o === e ? "is-picked" : ""}`,
                    children: m,
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
      s.jsx("div", {
        className: "xmatch__rows",
        children: t.prompts.map((m, e) => {
          const c = a[e],
            x = n ? (n.correct[e] === c ? "ok" : "bad") : "";
          return s.jsxs(
            "div",
            {
              className: "xmatch__row",
              children: [
                s.jsx("div", { className: "xmatch__prompt", children: m }),
                s.jsx("div", {
                  className: `xmatch__drop ${Number.isInteger(c) ? "is-full" : ""} ${x && "is-" + x}`,
                  onDragOver: (u) => !n && u.preventDefault(),
                  onDrop: (u) => {
                    (u.preventDefault(), l !== null && h(e, l), i(null));
                  },
                  onClick: () => {
                    n || (o !== null && (h(e, o), d(null)));
                  },
                  role: n ? void 0 : "button",
                  tabIndex: n ? void 0 : 0,
                  children: Number.isInteger(c)
                    ? s.jsxs(s.Fragment, {
                        children: [
                          s.jsx("span", { children: t.choices[c] }),
                          !n &&
                            s.jsx("button", {
                              type: "button",
                              className: "xmatch__clear",
                              "aria-label": "Clear",
                              onClick: (u) => {
                                (u.stopPropagation(), h(e, null));
                              },
                              children: "✕",
                            }),
                        ],
                      })
                    : s.jsx("span", {
                        className: "xmatch__ph",
                        children: n
                          ? "Not answered"
                          : o !== null
                            ? "Tap to place here"
                            : "Drop answer here",
                      }),
                }),
                x === "bad" &&
                  s.jsxs("div", {
                    className: "xmatch__fix",
                    children: ["Correct: ", t.choices[n.correct[e]]],
                  }),
              ],
            },
            e,
          );
        }),
      }),
    ],
  });
}
function A({ q: t, value: r, onChange: p, review: n }) {
  const a = Array.isArray(r) ? r : t.statements.map(() => null),
    o = (d, l) => {
      const i = t.statements.map((h, m) =>
        typeof a[m] == "boolean" ? a[m] : null,
      );
      ((i[d] = l), p(i));
    };
  return s.jsxs("table", {
    className: "xyn",
    children: [
      s.jsx("thead", {
        children: s.jsxs("tr", {
          children: [
            s.jsx("th", { children: "Statement" }),
            s.jsx("th", { children: "Yes" }),
            s.jsx("th", { children: "No" }),
          ],
        }),
      }),
      s.jsx("tbody", {
        children: t.statements.map((d, l) => {
          const i = n ? (n.correct[l] === a[l] ? "ok" : "bad") : "";
          return s.jsxs(
            "tr",
            {
              className: i && "is-" + i,
              children: [
                s.jsxs("td", {
                  children: [
                    d,
                    i === "bad" &&
                      s.jsxs("div", {
                        className: "xmatch__fix",
                        children: ["Correct: ", n.correct[l] ? "Yes" : "No"],
                      }),
                  ],
                }),
                [!0, !1].map((h) =>
                  s.jsx(
                    "td",
                    {
                      children: s.jsx("button", {
                        type: "button",
                        role: "radio",
                        "aria-checked": a[l] === h,
                        "aria-label": h ? "Yes" : "No",
                        disabled: !!n,
                        className: `xyn__radio ${a[l] === h ? "is-on" : ""}`,
                        onClick: () => o(l, h),
                      }),
                    },
                    String(h),
                  ),
                ),
              ],
            },
            l,
          );
        }),
      }),
    ],
  });
}
const $ = {
  single: "Choose one",
  multi: "Choose multiple",
  order: "Drag and drop · sequence",
  match: "Drag and drop · match",
  yesno: "Yes / No",
  hotspot: "Hotspot · select in code",
};
function Y({ q: t, value: r, onChange: p, review: n }) {
  const a = { single: k, multi: D, order: v, match: C, yesno: A, hotspot: y }[
      t.type
    ],
    o = t.type === "hotspot";
  return s.jsxs("div", {
    className: "xq",
    children: [
      s.jsxs("div", {
        className: "xq__meta",
        children: [
          s.jsx("span", { className: "xq__type", children: $[t.type] }),
          t.code &&
            s.jsx("span", {
              className: "xq__type xq__type--practical",
              children: "Practical",
            }),
          t.module &&
            s.jsx("span", { className: "xq__mod", children: t.module }),
        ],
      }),
      s.jsx(b, { q: t }),
      t.code &&
        s.jsx(f, {
          code: t.code,
          pick: o ? t.pick : 0,
          value: o ? r : null,
          onChange: p,
          review: o ? n : null,
        }),
      a && s.jsx(a, { q: t, value: r, onChange: p, review: n }),
    ],
  });
}
export { P, Y as Q };
