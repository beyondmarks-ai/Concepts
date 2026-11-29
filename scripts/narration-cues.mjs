import fs from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";

const jobs = [];
for (const file of fs
  .readdirSync("atlas/lessons")
  .filter((name) => name.endsWith(".json"))) {
  const lesson = JSON.parse(
    fs.readFileSync(path.join("atlas/lessons", file), "utf8"),
  );
  lesson.steps.forEach((step, index) => {
    const parts = [step.title, ...(step.body || []), step.callout?.text].filter(
      Boolean,
    );
    const text = parts
      .map((part) =>
        part
          .replace(/<[^>]+>/g, "")
          .replace(/&nbsp;/g, " ")
          .replace(/&amp;/g, "&")
          .replace(/\s+/g, " ")
          .trim(),
      )
      .map((part) => (/[.!?…:]$/.test(part) ? part : part + "."))
      .join(" ");
    const sentences = text.match(/.*?[.!?…](?:\s+|$)|.+$/g) || [text];
    const cues = [];
    for (const sentence of sentences) {
      let start = 0;
      if (sentence.trim().length > 110) {
        for (const match of sentence.matchAll(/, |; | — | – |: /g)) {
          const end = match.index + match[0].length;
          if (end - start >= 55 && sentence.length - end >= 30) {
            cues.push(sentence.slice(start, end).trim());
            start = end;
          }
        }
      }
      cues.push(sentence.slice(start).trim());
    }
    jobs.push({ lesson: lesson.id, scene: index + 1, cues });
  });
}
const destination = path.join(tmpdir(), "atlas-all-cues.json");
fs.writeFileSync(destination, JSON.stringify(jobs));
console.log(destination);
