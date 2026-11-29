import {
  r as u,
  j as e,
  e as $,
  E as ve,
  a as fe,
  b as we,
  c as ye,
  L as re,
} from "./course.js";
import { P as $e } from "./questions.js";
function Ge(t, a) {
  const r = ye(t)
    .flatMap((s) => s.lessons)
    .filter((s) => re[s]);
  return {
    done: r.filter((s) => (a[s] || 0) >= re[s].stepCount).length,
    total: r.length,
  };
}
const A = {
    clock: "M12 7v5l3 2 M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
    list: "M9 6h11 M9 12h11 M9 18h11 M4 6h.01 M4 12h.01 M4 18h.01",
    target:
      "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 12h.01",
    shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M9 12l2 2 4-4",
    mail: "M4 6h16v12H4z M4 7l8 6 8-6",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 3.6-6 8-6s8 2 8 6",
    camera: "M4 8h3l2-3h6l2 3h3v11H4z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    flag: "M5 21V4 M5 4h11l-2 4 2 4H5",
    award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M8.5 14 7 22l5-3 5 3-1.5-8",
    expand: "M4 9V4h5 M20 9V4h-5 M4 15v5h5 M20 15v5h-5",
  },
  L = ({ d: t, size: a = 18 }) =>
    e.jsx("svg", {
      width: a,
      height: a,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.9",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: e.jsx("path", { d: t }),
    });
function ze({ visited: t }) {
  const a = { ready: true };
  return e.jsxs("div", {
    className: "xhub",
    children: [
      e.jsxs("section", {
        className: "xhub__hero",
        children: [
          e.jsx("span", {
            className: "eyebrow",
            children: "AI Atlas certification",
          }),
          e.jsx("h1", {
            children:
              "Prove what you've learned. Earn a professional certificate.",
          }),
          e.jsxs("p", {
            children: [
              "Each learning path ends with a proctored certification exam in the style of professional cloud exams: scenario questions, multiple answers, drag and drop, yes/no statements and, for professional exams, practical questions on real code and configuration. Score",
              " ",
              fe.passScore,
              " or more out of ",
              fe.maxScore,
              " to earn a verifiable Code First Technologies certificate.",
            ],
          }),
          e.jsx("ol", {
            className: "xsteps",
            children: [
              ["mail", "Verify your email", "We email you a one-time code."],
              [
                "user",
                "Your name & photo",
                "As it should appear on the certificate.",
              ],
              [
                "expand",
                "Secure exam mode",
                "A timed exam in full screen, with flag and review.",
              ],
              [
                "award",
                "Result & certificate",
                "Review answers and download your certificate.",
              ],
            ].map(([r, n, s], i) =>
              e.jsxs(
                "li",
                {
                  children: [
                    e.jsx("span", {
                      className: "xsteps__n",
                      children: e.jsx(L, { d: A[r] }),
                    }),
                    e.jsxs("b", { children: [i + 1, ". ", n] }),
                    e.jsx("span", { children: s }),
                  ],
                },
                n,
              ),
            ),
          }),
        ],
      }),
      a &&
        !a.ready &&
        e.jsxs("div", {
          className: "xbanner",
          children: [
            e.jsx("b", { children: "Certification exams are launching soon." }),
            " Registration opens as soon as the exam service is switched on",
            a.offline
              ? " (the exam service is not reachable from this server)"
              : "",
            ".",
          ],
        }),
      e.jsx("div", {
        className: "xcards",
        children: we.map((r) => {
          const n = ve[r],
            s = $(r),
            i = Ge(r, t);
          return e.jsxs(
            "article",
            {
              className: `xcard xcard--${n.color}`,
              children: [
                e.jsxs("div", {
                  className: "xcard__top",
                  children: [
                    e.jsx("span", {
                      className: "xcard__code",
                      children: n.code,
                    }),
                    e.jsx("span", {
                      className: "xcard__level",
                      children: n.level,
                    }),
                  ],
                }),
                e.jsx("h2", { children: n.title }),
                e.jsx("p", { children: n.blurb }),
                e.jsxs("ul", {
                  className: "xcard__facts",
                  children: [
                    e.jsxs("li", {
                      children: [
                        e.jsx(L, { d: A.list, size: 15 }),
                        " ",
                        s.questions,
                        " questions",
                      ],
                    }),
                    e.jsxs("li", {
                      children: [
                        e.jsx(L, { d: A.clock, size: 15 }),
                        " ",
                        s.minutes,
                        " minutes",
                      ],
                    }),
                    e.jsxs("li", {
                      children: [
                        e.jsx(L, { d: A.target, size: 15 }),
                        " Pass ",
                        s.passScore,
                        "/",
                        s.maxScore,
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "xcard__prog",
                  children: [
                    e.jsx("div", {
                      className: "xcard__bar",
                      children: e.jsx("i", {
                        style: { width: `${(i.done / i.total) * 100}%` },
                      }),
                    }),
                    e.jsxs("span", {
                      children: [
                        "Course progress: ",
                        i.done,
                        "/",
                        i.total,
                        " lessons",
                      ],
                    }),
                  ],
                }),
                e.jsxs("div", {
                  className: "xcard__actions",
                  children: [
                    e.jsx("a", {
                      className: "btn btn--primary xcard__go",
                      href: `#/exam/${r}`,
                      children:
                        i.done < i.total
                          ? "View exam details"
                          : "Start certification",
                    }),
                    $e[r] &&
                      e.jsx("a", {
                        className: "btn btn--ghost",
                        href: `#/practice/${r}`,
                        children: "Practice tests",
                      }),
                  ],
                }),
              ],
            },
            r,
          );
        }),
      }),
      e.jsxs("p", {
        className: "xhub__verify",
        children: [
          "Have a certificate to check? Open its verification link, or go to",
          " ",
          e.jsx("a", { href: "#/verify", children: "Verify a certificate" }),
          ".",
        ],
      }),
    ],
  });
}
function rs({ exam: t, cfg: a, s: r, patch: n }) {
  const s = ye(t.track);
  return e.jsxs("div", {
    className: "xpanel xpanel--wide xintro",
    children: [
      e.jsxs("div", {
        className: `xintro__badge xcard--${t.color}`,
        children: [
          e.jsx("span", { children: t.code }),
          e.jsx("small", { children: t.level }),
        ],
      }),
      e.jsxs("h1", { children: [t.title, " certification exam"] }),
      e.jsx("p", { className: "xintro__lead", children: t.blurb }),
      e.jsxs("div", {
        className: "xrules__facts",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("b", { children: $(t.track).questions }),
              e.jsx("span", { children: "questions" }),
            ],
          }),
          e.jsxs("div", {
            children: [
              e.jsx("b", { children: $(t.track).minutes }),
              e.jsx("span", { children: "minutes" }),
            ],
          }),
          e.jsxs("div", {
            children: [
              e.jsx("b", { children: $(t.track).passScore }),
              e.jsx("span", { children: "passing score" }),
            ],
          }),
        ],
      }),
      e.jsx("h2", { children: "Skills measured" }),
      e.jsx("ul", {
        className: "xskills",
        children: s.map((o) =>
          e.jsxs(
            "li",
            {
              children: [
                e.jsxs("span", {
                  children: [o.prefix ? `${o.prefix}: ` : "", o.title],
                }),
                e.jsxs("b", { children: [Math.round(o.weight * 100), "%"] }),
              ],
            },
            o.id,
          ),
        ),
      }),
      e.jsx("p", {
        className: "xnote",
        children:
          "Registration, identity checks and certificate issuance take place on the official Code First Technologies site.",
      }),
      e.jsx("a", {
        className: "btn btn--primary btn--lg",
        href:
          "https://aiatlas.codefirsttech.ai/#/exam/" +
          encodeURIComponent(t.track),
        children: "Register on AI Atlas ↗",
      }),
    ],
  });
}
export { ze as ExamHub };
export default function ExamDetails({ track }) {
  const exam = ve[track];
  return exam
    ? e.jsx("div", { className: "xflow", children: e.jsx(rs, { exam }) })
    : e.jsx(ze, { visited: {} });
}
