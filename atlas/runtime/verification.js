"use client";
import { useState } from "react";

const issuer = "https://aiatlas.codefirsttech.ai/#/verify";
export default function Verification({ token = "" }) {
  const [id, setId] = useState(token);
  const officialUrl = issuer + "/" + encodeURIComponent(id.trim());
  return (
    <div className="xflow">
      <nav className="xflow__crumbs">
        <a href="#/exam">Certification</a> / <b>Verify a certificate</b>
      </nav>
      <section className="xpanel xverify">
        <h1>Verify a certificate</h1>
        <p className="xhint">
          Enter the credential ID printed on your certificate to check it with
          Code First Technologies.
        </p>
        <form
          className="xform"
          onSubmit={(e) => {
            e.preventDefault();
            if (id.trim()) window.location.assign(officialUrl);
          }}
        >
          <label>
            Credential ID
            <input
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
              placeholder="CFT-…"
              autoComplete="off"
            />
          </label>
          <button className="btn btn--primary" disabled={!id.trim()}>
            Verify on AI Atlas ↗
          </button>
        </form>
      </section>
    </div>
  );
}
