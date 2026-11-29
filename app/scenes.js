import lesson from "./llm-lesson.json";

const plain = text => text.replace(/<[^>]*>/g,"");
const chapters = {setup:"Setup",concept:"Concept",flow:"Flow",tradeoff:"Trade-off",problem:"Problem"};
const glyphs = {setup:"flag",concept:"spark",flow:"repeat",tradeoff:"scale",problem:"bolt"};
const notes = {insight:"Key idea",tip:"Tip",next:"Up next"};

export const scenes = lesson.steps.map(step=>{
 const {tin,tout,lat,cost}=step.metrics;
 return {
  name:step.short, type:chapters[step.chapter], icon:glyphs[step.chapter], title:step.title,
  lines:step.body, cues:[step.title+".",...step.body.flatMap(p=>plain(p).split(/(?<=[.!?])\s+(?=[A-Z“])/u))],
  note:step.callout&&[notes[step.callout.kind],step.callout.text], changes:step.changes,
  metric:[tin,tout,lat<1000?lat+" ms":lat/1000+" s","$"+cost.toFixed(3)]
 };
});
export const colors=["#f5e6c5","#d5e5fb","#d5e5fb","#d5e5fb","#e5dcfa","#ffdac1","#e5dcfa","#fadce7"];
