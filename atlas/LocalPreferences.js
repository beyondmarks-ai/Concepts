"use client";
import { useEffect, useState } from "react";

export default function LocalPreferences() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener("cft:cookies", open);
    return () => window.removeEventListener("cft:cookies", open);
  }, []);
  if (!visible) return null;
  return (
    <aside className="cookie" aria-label="Storage settings">
      <p>
        This site saves course progress, appearance settings and playground
        drafts in this browser.
      </p>
      <div className="cookie__actions">
        <button
          className="btn btn--primary btn--sm"
          onClick={() => setVisible(false)}
        >
          Done
        </button>
      </div>
    </aside>
  );
}
