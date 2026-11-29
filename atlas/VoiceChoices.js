"use client";
import { useEffect, useRef } from "react";

export default function VoiceChoices({
  choices,
  selected,
  describe,
  select,
  preview,
}) {
  const sample = useRef(null);
  function stop() {
    if (sample.current) {
      sample.current.pause();
      sample.current = null;
    }
    window.speechSynthesis?.cancel();
  }
  useEffect(
    () => () => {
      if (sample.current) sample.current.pause();
    },
    [],
  );
  const voices = [
    { id: "", name: "Zira", detail: "US · Recorded lessons" },
    ...choices.map((voice) => ({
      id: voice.voiceURI,
      ...describe(voice),
      voice,
    })),
  ];
  return (
    <section className="appearance__section">
      <div className="appearance__label">
        Narrator voice{" "}
        <span className="appearance__hint">tap to hear a sample</span>
      </div>
      <div className="voices" role="radiogroup" aria-label="Narrator voice">
        {voices.map(({ id, name, detail, voice }) => (
          <button
            key={id}
            role="radio"
            aria-checked={id === selected}
            className={"voice" + (id === selected ? " is-on" : "")}
            onClick={() => {
              stop();
              select(id);
              if (voice) preview(voice);
              else {
                sample.current = new Audio("/narration/1-1.mp3");
                sample.current.play().catch(() => {});
              }
            }}
          >
            <span className="voice__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 9h4l5-4v14l-5-4H4z M16 8.5a5 5 0 0 1 0 7" />
              </svg>
            </span>
            <span className="voice__text">
              <span className="voice__name">{name}</span>
              <span className="voice__detail">{detail}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
