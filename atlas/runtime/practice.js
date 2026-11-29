import { e as S, M as Q, T as D, r as b, j as s, E as B } from "./course.js";
import { P as N, Q as T } from "./questions.js";
import { b as A, f as z } from "./question-state.js";
const _ = (e) => {
    const a = [...e];
    for (let t = a.length - 1; t > 0; t--) {
      const l = Math.floor(Math.random() * (t + 1));
      [a[t], a[l]] = [a[l], a[t]];
    }
    return a;
  },
  $ = (e) => [...Array(e).keys()],
  C = (e) => Q.filter((a) => (a.track || "ai") === e);
function F(e, a, { module: t, count: l }) {
  if (t) return _(e.filter((n) => n.module === t)).slice(0, l);
  const i = C(a),
    o = i.reduce((n, r) => n + r.lessons.length, 0) || 1,
    c = Math.min(l || S(a).questions, e.length),
    p = i.map((n) => ({ id: n.id, exact: (n.lessons.length / o) * c }));
  p.forEach((n) => (n.n = Math.floor(n.exact)));
  let x = c - p.reduce((n, r) => n + r.n, 0);
  [...p]
    .sort((n, r) => r.exact - r.n - (n.exact - n.n))
    .forEach((n) => x-- > 0 && n.n++);
  const d = [],
    f = [];
  for (const n of p) {
    const r = _(e.filter((m) => m.module === n.id));
    (d.push(...r.slice(0, n.n)), f.push(...r.slice(n.n)));
  }
  d.push(..._(f).slice(0, Math.max(0, c - d.length)));
  const j = i.map((n) => n.id);
  return d
    .slice(0, c)
    .sort((n, r) => j.indexOf(n.module) - j.indexOf(r.module));
}
function V(e) {
  switch (e.type) {
    case "single":
    case "multi":
      return _($(e.options.length));
    case "order": {
      let a = _($(e.items.length));
      for (; a.every((t, l) => t === l); ) a = _(a);
      return a;
    }
    case "match":
      return _($(e.choices.length));
    default:
      return [];
  }
}
function Y(e, a, t, l) {
  const i = C(l).find((c) => c.id === e.module),
    o = {
      n: t,
      type: e.type,
      stem: e.stem,
      module: i ? i.title : "",
      ...(e.code
        ? {
            code: {
              lang: e.code.lang,
              lines: e.code.text.replace(/\n$/, "").split(`
`),
            },
          }
        : {}),
    };
  switch (e.type) {
    case "single":
      return { ...o, options: a.map((c) => e.options[c]) };
    case "multi":
      return {
        ...o,
        options: a.map((c) => e.options[c]),
        pick: e.answer.length,
      };
    case "order":
      return { ...o, items: a.map((c) => e.items[c]) };
    case "match":
      return { ...o, prompts: e.prompts, choices: a.map((c) => e.choices[c]) };
    case "yesno":
      return { ...o, statements: e.statements.map((c) => c.text) };
    case "hotspot":
      return { ...o, pick: e.answer.length };
    default:
      return o;
  }
}
function R(e, a) {
  const t = (l) => a.indexOf(l);
  switch (e.type) {
    case "single":
      return t(e.answer);
    case "multi":
      return e.answer.map(t).sort((l, i) => l - i);
    case "order":
      return $(e.items.length).map(t);
    case "match":
      return e.answer.map(t);
    case "yesno":
      return e.statements.map((l) => l.answer);
    case "hotspot":
      return [...e.answer].sort((l, i) => l - i);
    default:
      return null;
  }
}
function E(e, a, t) {
  const l = (i) => (Number.isInteger(i) && i >= 0 && i < a.length ? a[i] : -1);
  switch (e.type) {
    case "single":
      return l(t) === e.answer ? 1 : 0;
    case "multi": {
      if (!Array.isArray(t) || !t.length || t.length > e.answer.length)
        return 0;
      const i = new Set(t.map(l));
      return e.answer.filter((o) => i.has(o)).length / e.answer.length;
    }
    case "order":
      return Array.isArray(t) &&
        t.length === e.items.length &&
        t.every((i, o) => l(i) === o)
        ? 1
        : 0;
    case "match":
      return Array.isArray(t)
        ? e.answer.filter((i, o) => l(t[o]) === i).length / e.answer.length
        : 0;
    case "yesno":
      return Array.isArray(t)
        ? e.statements.filter((i, o) => t[o] === i.answer).length /
            e.statements.length
        : 0;
    case "hotspot": {
      if (!Array.isArray(t) || !t.length || t.length > e.answer.length)
        return 0;
      const i = new Set(t);
      return e.answer.filter((o) => i.has(o)).length / e.answer.length;
    }
    default:
      return 0;
  }
}
const P = "cft-atlas:practice";
function I() {
  try {
    return JSON.parse(localStorage.getItem(P) || "{}");
  } catch {
    return {};
  }
}
function J(e, a) {
  var t, l;
  try {
    const i = I();
    ((i[e] = {
      best: Math.max(a, ((t = i[e]) == null ? void 0 : t.best) || 0),
      last: a,
      tries: (((l = i[e]) == null ? void 0 : l.tries) || 0) + 1,
    }),
      localStorage.setItem(P, JSON.stringify(i)));
  } catch {}
}
const k = new Map();
function K(e) {
  const [a, t] = b.useState({ bank: k.get(e) || null, error: null });
  return (
    b.useEffect(() => {
      !N[e] ||
        k.has(e) ||
        N[e]
          .load()
          .then((l) => {
            (k.set(e, l.default || []),
              t({ bank: l.default || [], error: null }));
          })
          .catch((l) => t({ bank: null, error: l }));
    }, [e]),
    k.has(e) ? { bank: k.get(e), error: null } : a
  );
}
function W({ track: e, module: a }) {
  const t = B[e],
    l = D.find((d) => d.id === e),
    { bank: i, error: o } = K(e),
    [c, p] = b.useState(null);
  if (!N[e] || !t)
    return s.jsx("div", {
      className: "xflow",
      children: s.jsxs("div", {
        className: "xpanel",
        children: [
          s.jsx("h1", { children: "Practice tests" }),
          s.jsx("p", {
            className: "xhint",
            children: "There are no practice tests for this course yet.",
          }),
          s.jsx("a", {
            className: "btn btn--primary",
            href: "#/exam",
            children: "Back to certification",
          }),
        ],
      }),
    });
  if (o)
    return s.jsx("div", {
      className: "xflow",
      children: s.jsxs("div", {
        className: "xpanel",
        children: [
          s.jsx("p", {
            className: "xerr",
            children:
              "The practice questions couldn't be loaded. Check your connection and try again.",
          }),
          s.jsx("button", {
            className: "btn btn--primary",
            onClick: () => window.location.reload(),
            children: "Try again",
          }),
        ],
      }),
    });
  if (!i)
    return s.jsx("div", {
      className: "xloading",
      children: "Loading practice questions…",
    });
  const x = (d, f) => {
    var m;
    const j = N[e],
      n = S(e),
      r = F(
        i,
        e,
        d === "topic"
          ? { module: f, count: j.topic }
          : { count: j.mock || n.questions },
      ).map((w, y) => {
        const g = V(w);
        return { q: w, p: g, v: Y(w, g, y, e) };
      });
    r.length &&
      (p({
        mode: d,
        module: f || null,
        qs: r,
        answers: {},
        checked: {},
        cur: 0,
        start: Date.now(),
        minutes:
          d === "mock" ? Math.round((n.minutes * r.length) / n.questions) : 0,
        feedback: d === "topic",
        done: !1,
      }),
      (m = window.scrollTo) == null || m.call(window, 0, 0));
  };
  return c && !c.done
    ? s.jsx(q, { run: c, setRun: p, track: e, exam: t })
    : c != null && c.done
      ? s.jsx(G, { run: c, setRun: p, start: x, track: e, exam: t })
      : s.jsx(L, { track: e, t: l, exam: t, bank: i, start: x, focus: a });
}
function L({ track: e, t: a, exam: t, bank: l, start: i, focus: o }) {
  const c = S(e),
    p = C(e),
    x = I(),
    d = (n) => l.filter((r) => r.module === n).length,
    f = Math.min(N[e].mock || c.questions, l.length),
    j = b.useRef(null);
  return (
    b.useEffect(() => {
      var n, r;
      o &&
        ((r =
          (n = j.current) == null
            ? void 0
            : n.querySelector(`[data-mod="${o}"]`)) == null ||
          r.scrollIntoView({ block: "center" }));
    }, [o]),
    s.jsxs("div", {
      className: "xflow prx",
      ref: j,
      children: [
        s.jsxs("nav", {
          className: "xflow__crumbs",
          children: [
            s.jsx("a", { href: "#/exam", children: "Certification" }),
            " ",
            s.jsx("span", { children: "/" }),
            " ",
            s.jsxs("b", {
              children: ["Practice tests: ", a == null ? void 0 : a.title],
            }),
          ],
        }),
        s.jsxs("section", {
          className: "xpanel prx__hero",
          children: [
            s.jsx("span", {
              className: "eyebrow",
              children: "Practice tests · free · unlimited",
            }),
            s.jsxs("h1", { children: ["Practise for ", t.code] }),
            s.jsxs("p", {
              children: [
                "Get ready for the ",
                s.jsx("b", { children: t.title }),
                " certification. Same question types as the real exam (scenarios, multiple answers, drag and drop, yes/no and practical code questions), but no sign-in, no camera and no time pressure unless you want it. The practice questions are different from the certification questions.",
              ],
            }),
          ],
        }),
        s.jsxs("section", {
          className: "prx__modes",
          children: [
            s.jsxs("article", {
              className: "xpanel prx__mode prx__mode--mock",
              children: [
                s.jsxs("div", {
                  className: "prx__modehead",
                  children: [
                    s.jsx("span", {
                      className: "prx__badge",
                      children: "Full mock exam",
                    }),
                    x[`${e}:mock`] &&
                      s.jsxs("span", {
                        className: "prx__best",
                        children: [
                          "Best ",
                          Math.round(x[`${e}:mock`].best * 10),
                          " / 1000",
                        ],
                      }),
                  ],
                }),
                s.jsx("h2", { children: "Exam simulation" }),
                s.jsxs("p", {
                  children: [
                    f,
                    " questions across every module, timed at the real exam’s pace (",
                    Math.round((c.minutes * f) / c.questions),
                    " minutes). Answers and explanations at the end, with a score out of",
                    " ",
                    c.maxScore,
                    " against the ",
                    c.passScore,
                    " pass mark.",
                  ],
                }),
                s.jsx("button", {
                  className: "btn btn--primary",
                  onClick: () => i("mock"),
                  disabled: !l.length,
                  children: "Start mock exam",
                }),
              ],
            }),
            s.jsxs("article", {
              className: "xpanel prx__mode",
              children: [
                s.jsx("div", {
                  className: "prx__modehead",
                  children: s.jsx("span", {
                    className: "prx__badge prx__badge--topic",
                    children: "Topic quizzes",
                  }),
                }),
                s.jsx("h2", { children: "Practise one module" }),
                s.jsxs("p", {
                  children: [
                    N[e].topic,
                    " questions from one module. Check each answer as you go and read why it is right, with a link back to the lesson.",
                  ],
                }),
                s.jsx("ul", {
                  className: "prx__mods",
                  children: p.map((n) => {
                    const r = d(n.id),
                      m = x[`${e}:${n.id}`];
                    return s.jsxs(
                      "li",
                      {
                        "data-mod": n.id,
                        className: o === n.id ? "is-focus" : "",
                        children: [
                          s.jsx("span", {
                            className: `prx__num cmod--${n.color}`,
                            children: n.num,
                          }),
                          s.jsxs("span", {
                            className: "prx__modtitle",
                            children: [
                              s.jsx("b", { children: n.title }),
                              s.jsxs("small", {
                                children: [
                                  r
                                    ? `${Math.min(r, N[e].topic)} questions`
                                    : "Coming soon",
                                  m ? ` · best ${m.best}%` : "",
                                ],
                              }),
                            ],
                          }),
                          s.jsx("button", {
                            className: "btn btn--ghost btn--sm",
                            disabled: !r,
                            onClick: () => i("topic", n.id),
                            children: m ? "Retake" : "Start",
                          }),
                        ],
                      },
                      n.id,
                    );
                  }),
                }),
              ],
            }),
          ],
        }),
        s.jsxs("p", {
          className: "xhint prx__note",
          children: [
            "Your scores are kept in this browser only. Ready for the real thing? ",
            s.jsxs("a", {
              href: `#/exam/${e}`,
              children: ["View the ", t.code, " certification"],
            }),
            ".",
          ],
        }),
      ],
    })
  );
}
function q({ run: e, setRun: a, track: t, exam: l }) {
  var v;
  const { qs: i, cur: o, answers: c, checked: p, feedback: x } = e,
    d = i[o],
    [f, j] = b.useState(Date.now());
  b.useEffect(() => {
    if (!e.minutes) return;
    const h = setInterval(() => j(Date.now()), 1e3);
    return () => clearInterval(h);
  }, [e.minutes]);
  const n = e.minutes ? e.start + e.minutes * 6e4 - f : null,
    r = () => a((h) => ({ ...h, done: !0, end: Date.now() }));
  b.useEffect(() => {
    n != null && n <= 0 && r();
  }, [n]);
  const m = (h) =>
      !p[o] && a((u) => ({ ...u, answers: { ...u.answers, [o]: h } })),
    w = (h) =>
      a((u) => ({ ...u, cur: Math.max(0, Math.min(i.length - 1, h)) })),
    y = !!p[o],
    g = y ? { correct: R(d.q, d.p), earned: E(d.q, d.p, c[o]) } : null,
    M = i.filter((h, u) => A(h.v, c[u])).length;
  return s.jsxs("div", {
    className: "xflow prx",
    children: [
      s.jsxs("div", {
        className: "prx__bar",
        children: [
          s.jsx("span", {
            className: "prx__title",
            children:
              e.mode === "mock"
                ? `${l.code} mock exam`
                : (v = C(t).find((h) => h.id === e.module)) == null
                  ? void 0
                  : v.title,
          }),
          s.jsxs("span", {
            className: "prx__count",
            children: [
              "Question ",
              o + 1,
              " of ",
              i.length,
              " · ",
              M,
              " answered",
            ],
          }),
          n != null &&
            s.jsx("span", {
              className: `prx__timer ${n < 5 * 6e4 ? "is-low" : ""}`,
              children: z(Math.max(0, n)),
            }),
          s.jsxs("label", {
            className: "prx__toggle",
            title: "Show the correct answer after each question",
            children: [
              s.jsx("input", {
                type: "checkbox",
                checked: x,
                onChange: (h) =>
                  a((u) => ({ ...u, feedback: h.target.checked })),
              }),
              " Check as I go",
            ],
          }),
          s.jsx("button", {
            className: "btn btn--ghost btn--sm",
            onClick: () =>
              window.confirm("Finish now and see your score?") ? r() : null,
            children: "Finish",
          }),
        ],
      }),
      s.jsx("div", {
        className: "prx__progress",
        children: s.jsx("i", {
          style: { width: `${((o + 1) / i.length) * 100}%` },
        }),
      }),
      s.jsxs("div", {
        className: "xpanel prx__q",
        children: [
          s.jsx(T, { q: d.v, value: c[o], onChange: m, review: g }),
          g && s.jsx(O, { item: d, review: g }),
        ],
      }),
      s.jsxs("div", {
        className: "prx__nav",
        children: [
          s.jsx("button", {
            className: "btn btn--ghost",
            onClick: () => w(o - 1),
            disabled: o === 0,
            children: "← Previous",
          }),
          s.jsx("span", { className: "prx__gap" }),
          x &&
            !y &&
            s.jsx("button", {
              className: "btn btn--ghost",
              disabled: !A(d.v, c[o]),
              onClick: () =>
                a((h) => ({ ...h, checked: { ...h.checked, [o]: !0 } })),
              children: "Check answer",
            }),
          o < i.length - 1
            ? s.jsx("button", {
                className: "btn btn--primary",
                onClick: () => w(o + 1),
                children: "Next →",
              })
            : s.jsx("button", {
                className: "btn btn--primary",
                onClick: r,
                children: "See my score",
              }),
        ],
      }),
      s.jsx("div", {
        className: "prx__dots",
        "aria-label": "Questions",
        children: i.map((h, u) =>
          s.jsx(
            "button",
            {
              className: `${u === o ? "is-cur" : ""} ${A(h.v, c[u]) ? "is-done" : ""} ${p[u] ? (E(h.q, h.p, c[u]) === 1 ? "is-ok" : "is-bad") : ""}`,
              onClick: () => w(u),
              "aria-label": `Question ${u + 1}`,
              children: u + 1,
            },
            u,
          ),
        ),
      }),
    ],
  });
}
function O({ item: e, review: a }) {
  const t = a.earned === 1,
    l = a.earned > 0 && !t;
  return s.jsxs("div", {
    className: `prx__explain ${t ? "is-ok" : l ? "is-part" : "is-bad"}`,
    children: [
      s.jsx("b", {
        children: t
          ? "Correct"
          : l
            ? `Partly correct (${Math.round(a.earned * 100)}%)`
            : "Not quite",
      }),
      s.jsx("p", { children: e.q.explain }),
      e.q.lesson &&
        s.jsx("a", {
          href: `#/${e.q.lesson}/1`,
          target: "_blank",
          rel: "noopener",
          children: "Review the lesson ↗",
        }),
    ],
  });
}
function G({ run: e, setRun: a, start: t, track: l, exam: i }) {
  const o = S(l),
    c = b.useMemo(() => {
      const r = {};
      let m = 0;
      const w = e.qs.map((g, M) => {
          var u;
          const v = E(g.q, g.p, e.answers[M]);
          m += v;
          const h =
            r[(u = g.q.module)] ||
            (r[u] = { got: 0, of: 0, title: g.v.module });
          return (
            (h.got += v),
            (h.of += 1),
            { ...g, earned: v, correct: R(g.q, g.p) }
          );
        }),
        y = Math.round((m / e.qs.length) * 100);
      return {
        items: w,
        pct: y,
        score: Math.round((m / e.qs.length) * o.maxScore),
        per: Object.values(r),
      };
    }, [e, o.maxScore]),
    p = `${l}:${e.mode === "mock" ? "mock" : e.module}`,
    x = b.useRef(!1);
  b.useEffect(() => {
    x.current ||
      ((x.current = !0), J(p, e.mode === "mock" ? c.score / 10 : c.pct));
  }, [p, c, e.mode]);
  const d = c.score >= o.passScore,
    [f, j] = b.useState(!1),
    n = Math.round(((e.end || Date.now()) - e.start) / 6e4);
  return s.jsxs("div", {
    className: "xflow prx",
    children: [
      s.jsxs("section", {
        className: `xpanel prx__result ${d ? "is-pass" : "is-fail"}`,
        children: [
          s.jsxs("span", {
            className: "eyebrow",
            children: [
              e.mode === "mock" ? `${i.code} mock exam` : "Topic quiz",
              " · practice",
            ],
          }),
          s.jsxs("div", {
            className: "prx__score",
            children: [
              s.jsx("b", {
                children: e.mode === "mock" ? c.score : `${c.pct}%`,
              }),
              s.jsx("span", {
                children:
                  e.mode === "mock"
                    ? `out of ${o.maxScore} · pass mark ${o.passScore}`
                    : `${c.items.filter((r) => r.earned === 1).length} of ${c.items.length} fully correct`,
              }),
            ],
          }),
          s.jsxs("p", {
            children: [
              d
                ? e.mode === "mock"
                  ? "You would pass the real exam at this level. Take another mock to make sure it is consistent, then go for the certificate."
                  : "Strong result. Try another module, or a full mock exam."
                : "Not there yet. Review the explanations below and the lessons for the weakest modules, then try again.",
              " ",
              "Time: ",
              n,
              " min.",
            ],
          }),
          c.per.length > 1 &&
            s.jsx("ul", {
              className: "prx__per",
              children: c.per.map((r) => {
                const m = Math.round((r.got / r.of) * 100);
                return s.jsxs(
                  "li",
                  {
                    children: [
                      s.jsx("span", { children: r.title }),
                      s.jsx("span", {
                        className: "prx__perbar",
                        children: s.jsx("i", {
                          style: { width: `${m}%` },
                          className: m >= 70 ? "is-ok" : "is-bad",
                        }),
                      }),
                      s.jsxs("b", { children: [m, "%"] }),
                    ],
                  },
                  r.title,
                );
              }),
            }),
          s.jsxs("div", {
            className: "prx__actions",
            children: [
              s.jsx("button", {
                className: "btn btn--primary",
                onClick: () => t(e.mode, e.module),
                children: "Try again (new questions)",
              }),
              s.jsx("button", {
                className: "btn btn--ghost",
                onClick: () => j(!f),
                children: f ? "Hide answers" : "Review answers",
              }),
              s.jsx("button", {
                className: "btn btn--ghost",
                onClick: () => a(null),
                children: "All practice tests",
              }),
            ],
          }),
        ],
      }),
      f &&
        s.jsx("div", {
          className: "prx__review",
          children: c.items.map((r, m) =>
            s.jsxs(
              "div",
              {
                className: "xpanel prx__q",
                children: [
                  s.jsxs("div", {
                    className: "prx__rhead",
                    children: [
                      "Question ",
                      m + 1,
                      " · ",
                      s.jsx("b", {
                        className:
                          r.earned === 1
                            ? "is-ok"
                            : r.earned > 0
                              ? "is-part"
                              : "is-bad",
                        children:
                          r.earned === 1
                            ? "correct"
                            : r.earned > 0
                              ? `partly (${Math.round(r.earned * 100)}%)`
                              : "incorrect",
                      }),
                    ],
                  }),
                  s.jsx(T, {
                    q: r.v,
                    value: e.answers[m],
                    onChange: () => {},
                    review: { correct: r.correct, earned: r.earned },
                  }),
                  s.jsx(O, { item: r, review: { earned: r.earned } }),
                ],
              },
              m,
            ),
          ),
        }),
    ],
  });
}
export { W as default };
