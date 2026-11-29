export function migratePreviewProgress() {
  try {
    if (localStorage.getItem("atlas:preview-migrated")) return;
    const visits = JSON.parse(
      localStorage.getItem("cft-atlas:visited") || "{}",
    );
    if (
      localStorage.getItem("atlas-finished") === "yes" &&
      !visits["llm-basics"]
    ) {
      visits["llm-basics"] = 8;
      localStorage.setItem("cft-atlas:visited", JSON.stringify(visits));
    }
    if (
      !localStorage.getItem("cft-atlas:prefs") &&
      localStorage.getItem("atlas-theme") === "dark"
    ) {
      localStorage.setItem(
        "cft-atlas:prefs",
        JSON.stringify({ pv: 5, palette: "midnight" }),
      );
    }
    localStorage.setItem("atlas:preview-migrated", "1");
  } catch {}
}
