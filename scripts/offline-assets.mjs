import fs from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";

const chunks=(await fs.readdir(".next/static",{recursive:true}))
  .filter(name=>/\.(js|css)$/.test(name)).map(name=>"/_next/static/"+name.split(path.sep).join("/"));
const assets=(await fs.readdir("public/assets")).filter(name=>/\.css$|latin-wght-normal.*\.woff2$/.test(name)).map(name=>"/assets/"+name);
const illustrations=(await fs.readdir("public/assets/diffusion")).map(name=>"/assets/diffusion/"+name);
const files=[...chunks,...assets,...illustrations,"/brand/atlas-wordmark.webp","/brand/cft-logo.jpg","/brand/icon-192.png"].sort();
const worker=await fs.readFile("atlas/offline-worker.js","utf8");
const revision=createHash("sha256").update(worker+files.join("\n")).digest("hex").slice(0,14);
await fs.writeFile("public/sw.js",`const CACHE="concept-atlas-${revision}";\nconst PRECACHE=${JSON.stringify(files)};\n${worker}`);
console.log("Offline manifest:",files.length,"assets");
