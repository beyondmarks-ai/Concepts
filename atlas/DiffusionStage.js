import { createContext, useContext, useMemo, useState } from "react";
import "./diffusion.css";

const View = createContext(null);
const phrases = [
  ["red", "Color: crimson paper"],
  ["paper boat", "Subject: folded edges"],
  ["still teal lake", "Setting: calm water"],
];

// This display is mounted on a node of the existing rotatable packet diagram.
export function DiffusionDisplay({ screen, flat }) {
  const { scene, seed, frame } = useContext(View);
  const side = screen === "other" || (seed === 42 && scene !== 6) ? "right" : "left";
  const grid = screen === "latent" && scene === 5;
  const decode = screen === "output" && scene === 5;
  let step = 24;
  if (screen === "latent") step = scene === 1 ? 8 : scene === 3 ? 0 : frame;
  if (screen === "output" && scene === 0) step = frame;
  const asset = kind => "/assets/diffusion/" + kind + "-" + side + ".webp";
  const tiled = !grid && !decode && step < 24;
  const w = 128, h = 84;
  return <g className="df-monitor" transform={flat ? "translate(0 32)" : "translate(0 -5)"} role="img"
    aria-label={grid ? "Schematic latent features" : decode ? "Decoded RGB image" : "Image preview, update " + step}>
    <path d="M-10 -9h20l3 10h-26Z" fill="#5d768b" />
    <rect x={-w/2-4} y={-h-14} width={w+8} height={h+9} rx="6" fill="#253e50" stroke="#7895a7" strokeWidth="2" />
    <svg x={-w/2} y={-h-10} width={w} height={h} viewBox={tiled ? ((step%5)*300)+" "+(Math.floor(step/5)*200)+" 300 200" : "0 0 300 200"} overflow="hidden" preserveAspectRatio="none">
      <image href={asset(tiled ? "steps" : grid || decode ? "grid" : "boat")} width={tiled ? 1500 : 300} height={tiled ? 1000 : 200} />
      {decode && <svg width={frame*12.5} height="200" overflow="hidden"><image href={asset("boat")} width="300" height="200" /></svg>}
    </svg>
  </g>;
}

export default function DiffusionStage({ diagram, scene, Stage, speed, look }) {
  const [seed, setSeed] = useState(17);
  const [phrase, setPhrase] = useState(1);
  const [run, setRun] = useState({ scene, frame: 0, paused: false });
  if (run.scene !== scene) setRun({ scene, frame: 0, paused: false });
  const animated = useMemo(() => {
    const ents = { ...diagram.ents };
    const notes = diagram.notes.map(n => scene === 2 ? { ...n, lines: [phrases[phrase][1]] } : n);
    if (scene === 3) ents.seed = { ...ents.seed, tag: "Seed " + seed };
    const flows = diagram.flows.map(flow => {
      if (scene === 2 && flow.kind === "token")
        return { ...flow, label: phrases[phrase][0], key: flow.key + phrase };
      if (!flow.arrive) return flow;
      return { ...flow, onArrival() {
        setRun(prev => {
          if (prev.scene !== scene || prev.paused) return prev;
          const frame = Math.min(24, prev.frame + (scene === 4 ? 1 : 6));
          return frame === prev.frame ? prev : { ...prev, frame };
        });
      }};
    });
    return { ...diagram, ents, notes, flows };
  }, [diagram, scene, phrase, seed]);
  return <View.Provider value={{ scene, seed, frame: run.frame }}>
    <div className={"df-stage df-s" + scene}>
      <Stage scene={animated} speed={speed} look={look} />
      {scene === 2 && <div className="df-tools" role="group" aria-label="Prompt phrase">
        {phrases.map(([word], i) => <button key={word} aria-pressed={phrase===i} onClick={() => setPhrase(i)}>{word}</button>)}
      </div>}
      {scene === 3 && <div className="df-tools" role="group" aria-label="Starting seed">
        {[17,42].map(n => <button key={n} aria-pressed={seed===n} onClick={() => setSeed(n)}>Seed {n}</button>)}
      </div>}
      {scene === 4 && <div className="df-tools">
        <label htmlFor="df-step">Update {run.frame}/24</label>
        <input id="df-step" type="range" min="0" max="24" value={run.frame} onChange={e => setRun({scene, frame: Number(e.target.value), paused: true})} />
        <button onClick={() => setRun({scene, frame:0, paused:false})}>Replay updates</button>
      </div>}
    </div>
  </View.Provider>;
}
