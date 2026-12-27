// Run: node tools/build.mjs   (writes assets/*.svg and simulator/index.html)
import { readFileSync, writeFileSync } from "node:fs";
import { scenarios, W, H } from "./scenarios.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const C = { board: "#1f4a3a", line: "#7fa592", buff: "#efe6cc", ink: "#1b2a23", soft: "#54645b", gold: "#f2c14e", bad: "#f0a08e", ok: "#a9dbb0", off: "#8fa79b", text: "#fbf5e3" };
const FILL = { "": C.buff, on: C.gold, bad: C.bad, ok: C.ok, off: C.off };
const NW = 180, NH = 62;
const SANS = "Verdana, 'DejaVu Sans', Geneva, sans-serif";
const h = (n) => n.h ?? NH;
const mid = (n) => [n.x + NW / 2, n.y + h(n) / 2];
const rest = (n) => [n.x, n.y + h(n) / 2]; // the pawn waits on a box's left edge, clear of its label
const PAWN = `<path d="M0-21a7.500 7.500 0 0 1 4.600 13.400H6.500v3.400H4C4.600 2 7 5.500 10 8.500V13H-10V8.500C-7 5.500-4.600 2-4-4.200H-6.500V-7.600H-4.600A7.500 7.500 0 0 1 0-21Z" fill="#fff" stroke="${C.ink}" stroke-width="2"/>`;

// Shows an element only during the steps listed.
function during(steps, total, dur) {
  if (steps.length === total) return "";
  const on = Array.from({ length: total }, (_, i) => (steps.includes(i) ? 1 : 0));
  return `<animate attributeName="opacity" calcMode="discrete" dur="${dur}s" repeatCount="indefinite" values="${on.join(";")}" keyTimes="${on.map((_, i) => (i / total).toFixed(4)).join(";")}"/>`;
}

function diagram(s) {
  const steps = s.choices[0].steps, n = steps.length, dur = n * 3;
  const state = Object.fromEntries(Object.entries(s.nodes).map(([k, v]) => [k, ["", v.sub]]));
  const frames = steps.map(([from, to, , set]) => {
    // A changed box shows its new state from the step where the pawn sets it.
    for (const [k, v] of Object.entries(set ?? {})) state[k] = v;
    const f = structuredClone(state);
    for (const k of [from, to]) if (f[k][0] === "") f[k] = ["on", f[k][1]];
    return f;
  });
  const lines = s.edges.map(([a, b]) => {
    const [p, q] = [mid(s.nodes[a]), mid(s.nodes[b])];
    return `<path d="M${p}L${q}"/>`;
  }).join("");
  const nodes = Object.entries(s.nodes).map(([k, v]) => {
    const looks = new Map();
    frames.forEach((f, i) => {
      const key = JSON.stringify(f[k]);
      looks.set(key, [...(looks.get(key) ?? []), i]);
    });
    const y1 = v.y + h(v) / 2 - 5, y2 = v.y + h(v) / 2 + 15, cx = v.x + NW / 2;
    return [...looks].map(([key, at]) => {
      const [look, sub] = JSON.parse(key);
      return `<g opacity="${at.includes(0) ? 1 : 0}">${during(at, n, dur)}<rect x="${v.x}" y="${v.y}" width="${NW}" height="${h(v)}" rx="3" fill="${FILL[look]}"/><text x="${cx}" y="${y1}" font-size="16" font-weight="700" fill="${C.ink}">${esc(v.label)}</text><text x="${cx}" y="${y2}" font-size="${sub.length > 24 ? 10.5 : 12.5}" fill="${look === "" ? C.soft : C.ink}">${esc(sub)}</text></g>`;
    }).join("");
  }).join("\n");
  const pos = [], times = [];
  steps.forEach(([from, to], i) => {
    const p = rest(s.nodes[from]).join(" "), q = rest(s.nodes[to]).join(" ");
    pos.push(p, p, q, q);
    times.push(i / n, (i + 0.2) / n, (i + 0.65) / n, (i + 0.999) / n);
  });
  pos.push(pos.at(-1)); times.push(1);
  const captions = steps.map(([, , text], i) =>
    `<text x="${W / 2}" y="358" font-size="18" fill="${C.text}" opacity="${i ? 0 : 1}">${during([i], n, dur)}${esc(text)}</text>`).join("\n");
  const dots = steps.map((_, i) => `<rect x="${W / 2 - n * 11 + i * 22}" y="380" width="16" height="4" fill="${C.line}"/><rect x="${W / 2 - n * 11 + i * 22}" y="380" width="16" height="4" fill="${C.gold}" opacity="0">${during([i], n, dur)}</rect>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.title)}: ${esc(steps.map((x) => x[2]).join(". "))}" font-family="${SANS}" text-anchor="middle">
<rect width="${W}" height="${H}" rx="6" fill="${C.board}"/>
<g stroke="${C.line}" stroke-width="2.500">${lines}</g>
${nodes}
<g transform="translate(${pos[0]})"><animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" values="${pos.join(";")}" keyTimes="${times.map((t) => t.toFixed(4)).join(";")}"/>${PAWN}</g>
${captions}
${dots}
</svg>`;
}

function hero() {
  const S = 44, X = 24, Y = 24, moves = [
    ["e4", "e2", "e4", "B.Tech in IT, 2021 to 2025"],
    ["e5", "e7", "e5", "DSA and ML mentor, Coding Ninjas, 2024"],
    ["Nf3", "g1", "f3", "SDE intern, Rupeek, April 2025"],
    ["Nc6", "b8", "c6", "SDE-1, Rupeek, September 2025"],
    ["Bb5", "f1", "b5", "Owner of a new document service, 2026"],
  ];
  const dur = 16, xy = (sq) => [X + (sq.charCodeAt(0) - 97) * S + S / 2, Y + (8 - sq[1]) * S + S / 2];
  let squares = "", pieces = "";
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++)
    squares += `<rect x="${X + f * S}" y="${Y + r * S}" width="${S}" height="${S}" fill="${(r + f) % 2 ? "#5b8f77" : C.buff}"/>`;
  const back = "♜♞♝♛♚♝♞♜";
  for (const [rank, white] of [[8, 0], [7, 0], [2, 1], [1, 1]]) for (let f = 0; f < 8; f++) {
    const sq = "abcdefgh"[f] + rank, [x, y] = xy(sq), i = moves.findIndex((m) => m[1] === sq);
    let anim = "";
    if (i >= 0) {
      const [tx, ty] = xy(moves[i][2]), t = (1 + i * 2) / dur;
      anim = `<animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" values="${x} ${y};${x} ${y};${tx} ${ty};${tx} ${ty};${x} ${y}" keyTimes="0;${t.toFixed(4)};${(t + 0.7 / dur).toFixed(4)};0.97;1"/>`;
    }
    pieces += `<g transform="translate(${x} ${y})">${anim}<text y="13" font-size="36" fill="${white ? "#fff" : C.ink}" stroke="${C.ink}" stroke-width="${white ? 1.2 : 0}">${rank === 2 || rank === 7 ? "♟" : back[f]}\uFE0E</text></g>`;
  }
  const rows = moves.map(([san, , , text], i) => {
    const y = 226 + i * 33, t = ((1 + i * 2) / dur).toFixed(4);
    return `<g><animate attributeName="opacity" calcMode="discrete" dur="${dur}s" repeatCount="indefinite" values="0.300;1" keyTimes="0;${t}"/><text x="424" y="${y}" font-size="17" font-weight="700" fill="${C.gold}">${san}</text><text x="484" y="${y}" font-size="17" fill="${C.text}">${text}</text></g>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Adarsh Kumar Chaurasiya, backend and conversational AI engineer. A chessboard plays the Ruy Lopez while five moves name five career steps." font-family="${SANS}">
<rect width="${W}" height="${H}" rx="6" fill="${C.board}"/>${squares}<g text-anchor="middle" font-family="'DejaVu Sans', 'Segoe UI Symbol', 'Apple Symbols', 'Noto Sans Symbols 2', sans-serif">${pieces}</g>
<g font-family="Georgia, 'DejaVu Serif', serif" fill="${C.text}"><text x="422" y="72" font-size="42">Adarsh Kumar</text><text x="422" y="120" font-size="42">Chaurasiya</text></g>
<text x="424" y="160" font-size="17" fill="${C.text}">I build backend services and voice agents.</text>${rows}</svg>`;
}

writeFileSync("assets/hero.svg", hero());
for (const s of scenarios) writeFileSync(`assets/${s.file}.svg`, diagram(s));
const page = readFileSync("tools/simulator.template.html", "utf8");
const data = JSON.stringify({ scenarios, W, NW, NH, PAWN }).replace(/</g, "\\u003c");
writeFileSync("simulator/index.html", page.replace("__DATA__", () => data));
console.log("Built");
