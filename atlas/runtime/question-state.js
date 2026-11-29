const p = (e) => {
    const t = Math.max(0, Math.ceil(e / 1e3)),
      r = Math.floor(t / 3600),
      n = Math.floor((t % 3600) / 60),
      s = t % 60;
    return `${r ? r + ":" : ""}${String(n).padStart(r ? 2 : 1, "0")}:${String(s).padStart(2, "0")}`;
  },
  g = (e, t) => {
    if (t == null) return !1;
    switch (e.type) {
      case "single":
        return Number.isInteger(t);
      case "multi":
        return Array.isArray(t) && t.length === e.pick;
      case "order":
        return Array.isArray(t) && t.length === e.items.length;
      case "match":
        return (
          Array.isArray(t) && e.prompts.every((r, n) => Number.isInteger(t[n]))
        );
      case "yesno":
        return (
          Array.isArray(t) &&
          e.statements.every((r, n) => typeof t[n] == "boolean")
        );
      case "hotspot":
        return Array.isArray(t) && t.length === e.pick;
      default:
        return !1;
    }
  };
export { p as f, g as b };
