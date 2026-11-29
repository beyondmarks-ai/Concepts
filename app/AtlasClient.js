"use client";
import dynamic from "next/dynamic";
import { useEffect } from "react";

const Course = dynamic(() => import("../atlas/runtime/course"), { ssr: false });
export default function AtlasClient() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then((registration) =>
          registration.active?.postMessage({
            type: "prime",
            urls: performance
              .getEntriesByType("resource")
              .map((entry) => entry.name),
          }),
        )
        .catch(() => {});
    }
  }, []);
  return (
    <div id="root">
      <Course />
    </div>
  );
}
