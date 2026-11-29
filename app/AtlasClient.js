"use client";
import dynamic from "next/dynamic";
import { useEffect } from "react";

const Course = dynamic(async () => {
  const course = await import("../atlas/runtime/course");
  let lessons;
  try {
    const response = await fetch("/api/ai-lessons", { cache: "no-store" });
    if (response.ok) lessons = await response.json();
  } catch {}
  try {
    if (Array.isArray(lessons)) localStorage.setItem("concepts:ai-library", JSON.stringify(lessons));
    else lessons = JSON.parse(localStorage.getItem("concepts:ai-library") || "[]");
  } catch {}
  if (Array.isArray(lessons)) course.installPublishedAI(lessons);
  return course.default;
}, { ssr: false });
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
