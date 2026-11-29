/* Browser voice fallback. The MP3 and cue offsets were rendered from the same scene text. */
export function playRecordedScene({
  lesson,
  scene,
  cues,
  rate,
  progress,
  caption,
  needsTap,
  onEnd,
}) {
  const base = "/course-audio/" + encodeURIComponent(lesson) + "/" + scene;
  const sound = new Audio(base + ".mp3");
  const controller = new AbortController();
  let offsets = [],
    disposed = false,
    timer,
    frame;
  let silentStart = null;
  const readingDuration = Math.max(
    7,
    (cues.reduce((n, cue) => n + cue.text.split(/\s+/).length, 0) * 0.55) /
      rate,
  );
  sound.playbackRate = rate;
  const firstCue = cues[0]?.text || "";
  caption(firstCue);
  function update() {
    if (disposed) return;
    if (silentStart !== null) {
      const fraction = Math.min(
        1,
        (performance.now() - silentStart) / (readingDuration * 1000),
      );
      const at = fraction * (cues.at(-1)?.end || 1);
      caption(
        (cues.find((cue) => at < cue.end) || cues.at(-1))?.text || firstCue,
      );
      progress(fraction);
      if (fraction === 1) {
        sound.onended();
        return;
      }
    } else if (Number.isFinite(sound.duration)) {
      progress(Math.min(1, sound.currentTime / sound.duration));
      const index = offsets.findLastIndex(
        (start) => start <= sound.currentTime,
      );
      caption(cues[Math.max(0, index)]?.text || firstCue);
    }
    frame = requestAnimationFrame(update);
  }
  function resume() {
    if (disposed) return;
    sound
      .play()
      .then(() => {
        if (!disposed) {
          needsTap(false);
          removeGesture();
        }
      })
      .catch((error) => {
        if (disposed) return;
        if (error.name !== "NotAllowedError") {
          silentStart = performance.now();
          needsTap(false);
          removeGesture();
          return;
        }
        needsTap(true);
        window.addEventListener("click", resume, true);
        window.addEventListener("keydown", resume, true);
      });
  }
  function removeGesture() {
    window.removeEventListener("click", resume, true);
    window.removeEventListener("keydown", resume, true);
  }
  sound.onended = () => {
    progress(1);
    timer = setTimeout(() => {
      if (!disposed) onEnd();
    }, 1800 / rate);
  };
  fetch(base + ".json", { signal: controller.signal })
    .then((r) => r.json())
    .then((data) => {
      offsets = data;
    })
    .catch(() => {});
  timer = setTimeout(resume, 450);
  frame = requestAnimationFrame(update);
  return () => {
    disposed = true;
    controller.abort();
    removeGesture();
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    sound.onended = null;
    sound.pause();
    sound.removeAttribute("src");
    sound.load();
  };
}
