// Run: node tools/build.mjs   (writes every animation in assets/)
import { writeFileSync } from "node:fs";

const F = "Verdana, 'DejaVu Sans', Geneva, sans-serif", M = "Menlo, 'DejaVu Sans Mono', Consolas, monospace";
const HUE = { coral: "#ff7d6e", cyan: "#4cc9f0", amber: "#ffc247", violet: "#a98bff", mint: "#4fdcaa" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const n = (v) => +v.toFixed(4);

// Each scene loops every T seconds. These helpers turn times in seconds into SVG animation.
function kit(T) {
  const loop = (attr, frames, extra = "") => {
    const f = [...frames];
    if (f[0][0] > 0) f.unshift([0, f[0][1]]);
    if (f.at(-1)[0] < T) f.push([T, f.at(-1)[1]]);
    return `<animate attributeName="${attr}" dur="${T}s" repeatCount="indefinite" values="${f.map((x) => x[1]).join(";")}" keyTimes="${f.map((x) => n(x[0] / T)).join(";")}" ${extra}/>`;
  };
  const turn = (type, frames) => loop("transform", frames).replace("<animate ", `<animateTransform type="${type}" `);
  const show = (a, b, body, still = 0) =>
    `<g opacity="${still}">${loop("opacity", [[0, 0], [a, 0], [a + 0.25, 1], [b - 0.25, 1], [b, 0]].filter((x, i, l) => !i || x[0] > l[i - 1][0]))}${body}</g>`;
  const move = (frames, body, attrs = "") => `<g transform="translate(${frames[0][1]})" ${attrs}>${turn("translate", frames)}${body}</g>`;
  return { loop, turn, show, move, T };
}
const text = (x, y, s, size, fill, more = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${more}>${esc(s)}</text>`;
const box = (x, y, w, h, fill, r = 8, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const BOLD = 'font-weight="700"', MID = 'text-anchor="middle"';
const save = (name, h, bg, label, body) =>
  writeFileSync(`assets/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 ${h}" role="img" aria-label="${esc(label)}" font-family="${F}">${box(0, 0, 880, h, bg, 14)}${body}</svg>`);

/* Header: a voice waveform in the colours of the five projects */
{
  const hues = Object.values(HUE), bars = [];
  for (let i = 0; i < 68; i++) {
    const x = 36 + i * 12, peak = 16 + 62 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11 + 0.6));
    const at = [0.35, 1, 0.5, 0.85, 0.35].map((k, j) => n(peak * (0.35 + 0.65 * Math.abs(Math.sin(i * 0.9 + j * 1.7)) * k + 0.1)));
    at[4] = at[0];
    bars.push(`<rect x="${x}" y="${n(238 - at[0])}" width="7" height="${n(at[0] * 2)}" rx="3.500" fill="${hues[Math.min(4, Math.floor(i / 13.6))]}"><animate attributeName="height" dur="3.200s" repeatCount="indefinite" values="${at.map((a) => n(a * 2)).join(";")}"/><animate attributeName="y" dur="3.200s" repeatCount="indefinite" values="${at.map((a) => n(238 - a)).join(";")}"/></rect>`);
  }
  save("hero", 330, "#17143a", "Adarsh Kumar Chaurasiya. I build voice agents and the backend services behind them.",
    text(36, 76, "Adarsh Kumar Chaurasiya", 46, "#fff", BOLD) +
    text(38, 114, "I build voice agents and the backend services behind them.", 20, "#cfc9f5") + bars.join(""));
}

/* 1. Voice agent: a phone call beside the booking calendar */
{
  const { show, loop } = kit(16), C = HUE.coral, bg = "#33163b";
  const say = (t, who, y, lines) => {
    const w = 316, x = who ? 254 : 296;
    return show(t, 15.7, box(x, y, w, 22 + lines.length * 21, who ? "#5a2c63" : C, 14) +
      lines.map((l, i) => text(x + 16, y + 27 + i * 21, l, 15, who ? "#fff" : "#2a0f1f")).join(""));
  };
  const wave = Array.from({ length: 13 }, (_, i) => {
    const h = 10 + 34 * Math.abs(Math.sin(i * 1.1 + 0.5));
    return `<rect x="${60 + i * 11}" y="${n(216 - h / 2)}" width="6" height="${n(h)}" rx="3" fill="${C}"><animate attributeName="height" dur="0.900s" begin="-${n(i * 0.13)}s" repeatCount="indefinite" values="6;${n(h)};6"/><animate attributeName="y" dur="0.900s" begin="-${n(i * 0.13)}s" repeatCount="indefinite" values="213;${n(216 - h / 2)};213"/></rect>`;
  }).join("");
  const slots = ["10:00", "11:00", "12:00", "2:00", "3:00", "4:00"].map((s, i) => {
    const x = 636 + (i % 2) * 106, y = 104 + (i >> 1) * 62, full = i === 0 || i === 4;
    return box(x, y, 96, 50, full ? "#452350" : "#fff", 8, i === 1 ? "" : "") +
      (i === 1 ? `<g>${loop("opacity", [[0, 0], [7.4, 0], [7.5, 1], [7.9, 0.3], [8.3, 1], [8.7, 0.3], [9.1, 1]])}${box(x, y, 96, 50, HUE.mint)}</g>` : "") +
      text(x + 48, y + 23, s, 15, full ? "#b48dbd" : "#33163b", `${BOLD} ${MID}`) +
      (i === 1 ? show(0, 9, text(x + 48, y + 40, "open", 11.5, "#6a4a72", MID), 1) + show(9, 16, text(x + 48, y + 40, "booked", 11.5, "#0c4431", MID))
        : text(x + 48, y + 40, full ? "full" : "open", 11.5, full ? "#b48dbd" : "#6a4a72", MID));
  }).join("");
  const state = [[0, 2.8, "Speaking"], [2.8, 5.2, "Listening"], [5.2, 9.2, "Checking the calendar"], [9.2, 12.4, "Speaking"], [12.4, 16, "Call finished"]]
    .map(([a, b, s], i) => show(a, b, text(130, 268, s, 15, "#fff", `${MID} ${BOLD}`), i ? 0 : 1)).join("");
  save("voicebot", 380, bg, "A phone call. The agent asks when the customer can visit, the customer says tomorrow at 11, the 11 o'clock slot turns green, and the agent confirms.",
    box(28, 28, 204, 324, "#4a2453", 26) + `<circle cx="130" cy="104" r="38" fill="${C}"/><path d="M114 98v12M122 90v28M130 95v18M138 86v36M146 98v12" stroke="#33163b" stroke-width="5" stroke-linecap="round"/>` +
    text(130, 168, "Voice agent", 17, "#fff", `${MID} ${BOLD}`) + wave + state +
    `<circle cx="130" cy="312" r="20" fill="#e5484d"/><path d="M120 315c5-5 15-5 20 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>` +
    say(0.3, 1, 48, ["Hello! When would you like to", "visit for your release?"]) + say(3, 0, 134, ["Tomorrow at 11 works for me."]) +
    show(5.4, 9.2, text(264, 214, "agreed: yes, time: 11:00", 14, "#ffb8ae", `font-family="${M}"`)) + say(9.4, 1, 234, ["Done. You are booked for 11", "tomorrow. See you then!"]) +
    text(636, 74, "Tomorrow", 20, "#fff", BOLD) + slots);
}

/* 2. Chatbot: tools circle the model, with the trace beside them */
{
  const { show, move, loop } = kit(15), C = HUE.cyan, cx = 238, cy = 190;
  const tools = ["Weather", "Loan lookup", "arXiv", "Wikipedia", "Web search"].map((name, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return { name, x: n(cx + 158 * Math.cos(a)), y: n(cy + 132 * Math.sin(a)) };
  });
  const call = (i, t) => {
    const p = tools[i], a = `${cx} ${cy}`, b = `${p.x} ${p.y}`;
    return show(t, t + 3, `<path d="M${a}L${b}" stroke="${C}" stroke-width="5"/>`) +
      `<g opacity="0">${loop("opacity", [[0, 0], [t, 0], [t + 0.1, 1], [t + 2.9, 1], [t + 3, 0]])}${move([[0, a], [t, a], [t + 1.1, b], [t + 1.8, b], [t + 2.9, a]], `<circle r="9" fill="#fff"/>`)}</g>`;
  };
  const hit = (i, t) => show(t + 1, t + 3, `<ellipse cx="${tools[i].x}" cy="${tools[i].y}" rx="64" ry="27" fill="${C}"/>${text(tools[i].x, tools[i].y + 5, tools[i].name, 14.5, "#06213f", `${MID} ${BOLD}`)}`);
  const lines = [[0.4, "you", "What’s my loan rate, and"], [0.4, "", "is it raining in Noida?"], [2.2, "think", "two questions, two tools"], [3.2, "call", "get_loan(“Adarsh|interest”)"], [5.6, "got", "interest rate"], [6.6, "call", "get_weather(“Noida”)"], [9, "got", "light rain, 24°C"], [10.4, "say", "I found your rate, and yes,"], [10.4, "", "it is raining in Noida."]];
  save("chatbot", 380, "#0c2350", "A model sits in the middle of five tools. One question makes it call loan lookup, then weather, and then answer.",
    `<ellipse cx="${cx}" cy="${cy}" rx="158" ry="132" fill="none" stroke="#2c4f8f" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>` + call(1, 3) + call(0, 6.5) +
    tools.map((t) => `<ellipse cx="${t.x}" cy="${t.y}" rx="62" ry="25" fill="#1d3f7c"/>${text(t.x, t.y + 5, t.name, 14, "#dbe9ff", MID)}`).join("") + hit(1, 3) + hit(0, 6.5) +
    `<circle cx="${cx}" cy="${cy}" r="50" fill="none" stroke="${C}" stroke-width="3"><animate attributeName="r" dur="2.500s" repeatCount="indefinite" values="48;66"/><animate attributeName="opacity" dur="2.500s" repeatCount="indefinite" values="0.800;0"/></circle><circle cx="${cx}" cy="${cy}" r="48" fill="${C}"/>` +
    text(cx, cy - 1, "Model", 17, "#06213f", `${MID} ${BOLD}`) + text(cx, cy + 18, "decides", 13, "#06213f", MID) +
    box(476, 36, 376, 308, "#071633", 10) + lines.map(([t, k, s], i) => show(t, 14.7, text(496, 74 + i * 31, k, 14, C, `font-family="${M}" ${BOLD}`) + text(556, 74 + i * 31, s, 14, "#e6f0ff", `font-family="${M}"`))).join(""));
}

/* 3. eSign: documents on rails, and a switch that changes track */
{
  const T = 18, { show, loop, turn } = kit(T), C = HUE.amber;
  const page = `<rect x="-12" y="-16" width="24" height="32" rx="3" fill="#fff"/><path d="M-7-8H7M-7-2H7" stroke="#9db7ae" stroke-width="2.500"/>`;
  const signed = `<path d="M-7 8c3-7 5 4 7-2s3 3 7-1" stroke="#1668c7" stroke-width="2.500" fill="none"/>`;
  const doc = (t, way) => {
    const A = way !== "b", y = A ? 112 : 252, end = way === "fail" ? 640 : 852, f = [[0, "40 182"], [t, "40 182"], [t + 1, "330 182"], [t + 1.5, `440 ${y}`], [t + 2.1, `640 ${y}`], ...(way === "fail" ? [[t + 2.7, `640 ${y + 70}`]] : [[t + 2.8, `${end} ${y}`]])];
    const out = way === "fail" ? t + 2.7 : t + 2.8;
    return `<g opacity="0">${loop("opacity", [[0, 0], [t, 0], [t + 0.15, 1], [out - 0.2, 1], [out, 0]])}<g transform="translate(40 182)">${turn("translate", f)}${page}${way === "fail" ? "" : `<g opacity="0">${loop("opacity", [[0, 0], [t + 2.1, 0], [t + 2.2, 1]])}${signed}</g>`}</g></g>`;
  };
  const docs = [[0, "a"], [1, "a"], [2.2, "fail"], [3.2, "fail"], [4.2, "fail"], [7, "b"], [8, "b"], [9, "b"], [10, "b"], [12, "a"], [13.6, "a"], [14.6, "a"]].map((d) => doc(...d)).join("");
  const server = (y, name, bad) => box(588, y - 34, 104, 68, "#2c6b5e", 8) + (bad ? show(4.2, 11.8, box(588, y - 34, 104, 68, "#e5533d", 8)) : "") + text(640, y - 42, name, 15, "#fff", `${MID} ${BOLD}`);
  const status = [[0, 4.2, "All documents go to Provider A"], [4.2, 6.9, "Provider A is failing. Failures are counted"], [6.9, 11.8, "Limit reached: the switch flips to Provider B"], [11.8, 14, "One trial document tests Provider A"], [14, 18, "The trial worked. Back on Provider A"]];
  save("esign", 380, "#12423a", "Documents travel along a rail to Provider A. When it fails three times, a switch sends them to Provider B. A trial document succeeds and the switch returns.",
    `<path d="M20 182H330L440 112H870M330 182L440 252H870" stroke="#2f7565" stroke-width="14" fill="none" stroke-linejoin="round"/><path d="M20 182H330L440 112H870M330 182L440 252H870" stroke="#7fc0ae" stroke-width="2.500" stroke-dasharray="2 10" fill="none"/>` +
    server(112, "Provider A", 1) + server(252, "Provider B") + docs +
    `<g transform="translate(330 182)"><circle r="21" fill="${C}"/><g>${turn("rotate", [[0, -32], [6.7, -32], [7, 32], [12.6, 32], [12.9, -32]])}<path d="M0 0H58" stroke="${C}" stroke-width="9" stroke-linecap="round"/></g><circle r="7" fill="#12423a"/></g>` +
    text(330, 236, "Circuit breaker", 14, "#fff", `${MID} ${BOLD}`) +
    text(30, 60, "Failures", 14, "#bfe3d8") + [0, 1, 2].map((i) => `<circle cx="${112 + i * 26}" cy="55" r="9" fill="#2f7565"/>` + show(4.4 + i, 14.6, `<circle cx="${112 + i * 26}" cy="55" r="9" fill="#ff6b52"/>`)).join("") +
    status.map(([a, b, s], i) => show(a, b, text(440, 340, s, 19, "#fff", `${MID} ${BOLD}`), i ? 0 : 1)).join(""));
}

/* 4. BookNest: a real shelf, and a duplicate that bounces off it */
{
  const { show, move, loop } = kit(14), V = "#6b45d6", ink = "#2c1b52";
  const spine = (h, c, title) => `<rect x="0" y="${-h}" width="40" height="${h}" rx="3" fill="${c}"/><rect x="0" y="${-h + 14}" width="40" height="4" fill="#fff" opacity="0.600"/><text transform="translate(25 -12) rotate(-90)" font-size="12.500" font-weight="700" fill="#fff">${title}</text>`;
  const fixed = [[60, 132, "#e0567a", "Dracula"], [104, 150, "#1f8fb8", "Frankenstein"], [148, 124, "#d98a1c", "Gitanjali"]];
  const book = spine(144, V, "Meditations"), from = "440 330", slot = "196 218";
  const log = [[1.6, "POST /api/shelf", ink], [2.6, "201 saved", "#0f7a4f"], [5.8, "POST /api/shelf", ink], [7, "409 already on shelf", "#c22e4b"], [10, "PATCH /api/shelf/7", ink], [10.8, "200 reading", "#0f7a4f"]];
  save("booknest", 380, "#efe8ff", "A book flies onto a shelf and is saved. A second click sends it again, and the shelf bounces the duplicate back with a 409.",
    text(40, 44, "My shelf", 20, ink, BOLD) + `<path d="M36 224H500" stroke="#8a6a4a" stroke-width="12" stroke-linecap="round"/>` +
    fixed.map(([x, h, c, t]) => `<g transform="translate(${x} 218)">${spine(h, c, t)}</g>`).join("") +
    `<g opacity="0">${loop("opacity", [[0, 0], [1.4, 0], [1.5, 1], [13.6, 1], [14, 0]])}${move([[0, from], [1.5, from], [2, "330 190"], [2.6, slot]], book)}</g>` +
    `<g opacity="0">${loop("opacity", [[0, 0], [5.6, 0], [5.7, 0.75], [7.6, 0.75], [8.2, 0]])}${move([[0, from], [5.7, from], [6.3, "330 190"], [6.9, "240 214"], [7.4, "350 210"], [8.2, "420 350"]], book)}</g>` +
    show(10.6, 13.7, `<path d="M206 66h20v34l-10-8-10 8z" fill="${HUE.mint}"/>` + text(236, 84, "Reading", 14, ink, BOLD)) +
    box(66, 268, 330, 76, "#fff", 10) + text(86, 300, "Meditations", 16, ink, BOLD) + text(86, 324, "Marcus Aurelius", 13.5, "#6d5f92") + box(268, 286, 108, 40, V, 8) + text(322, 311, "Add", 15, "#fff", `${MID} ${BOLD}`) +
    move([[0, "420 360"], [0.8, "420 360"], [1.3, "334 316"], [4.8, "334 316"], [5.4, "334 316"], [9, "334 316"], [9.6, "216 160"], [13.4, "216 160"]], `<path d="M0 0v22l6-5 4 9 5-2-4-9h8z" fill="${ink}" stroke="#fff" stroke-width="2"/>`) +
    [1.4, 5.6].map((t) => show(t, t + 0.6, `<circle cx="334" cy="316" r="17" fill="none" stroke="${ink}" stroke-width="3"/>`)).join("") +
    box(540, 36, 304, 308, ink, 10) + text(562, 68, "What the server says", 14, "#c9bcf2") +
    log.map(([t, s, c], i) => show(t, 13.7, box(560, 84 + i * 42, 264, 34, c === ink ? "#46317a" : "#fff", 6) + text(574, 106 + i * 42, s, 14, c === ink ? "#fff" : c, `font-family="${M}" ${c === ink ? "" : BOLD}`))).join(""));
}

/* 5. TenMoves: two screens and a referee between them */
{
  const { show, move, loop } = kit(14), S = 32, Y = 74, M1 = HUE.mint;
  const G = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
  const at = (X, sq) => `${X + (sq.charCodeAt(0) - 97) * S + S / 2} ${Y + (8 - sq[1]) * S + S / 2}`;
  const piece = (g, w) => `<text y="10" font-size="27" text-anchor="middle" font-family="'DejaVu Sans','Segoe UI Symbol','Apple Symbols',sans-serif" fill="${w ? "#fff" : "#17143a"}" stroke="#17143a" stroke-width="${w ? 1 : 0}">${G[g]}\uFE0E</text>`;
  const board = (X, moves) => {
    let o = "";
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) o += box(X + f * S, Y + r * S, S, S, (r + f) % 2 ? "#6f62c9" : "#ddd8fb", 0);
    "r.bqkbnr/pppp.ppp/..n...../....p.../....P.../.....N../PPPP.PPP/RNBQKB.R".split("/").forEach((row, r) => [...row].forEach((c, f) => {
      const sq = "abcdefgh"[f] + (8 - r); if (c === ".") return;
      const b = piece(c.toLowerCase(), c < "a");
      o += moves[sq] ? move(moves[sq].map(([t, s]) => [t, at(X, s)]), b) : `<g transform="translate(${at(X, sq)})">${b}</g>`;
    }));
    return o;
  };
  const L = 28, R = 596, packet = (t, a, b, c) => `<g opacity="0">${loop("opacity", [[0, 0], [t, 0], [t + 0.1, 1], [t + 0.9, 1], [t + 1, 0]])}${move([[0, `${a} 202`], [t, `${a} 202`], [t + 1, `${b} 202`]], `<circle r="9" fill="${c}"/>`)}</g>`;
  save("tenmoves", 380, "#201b56", "Two chess boards with a server between them. A legal bishop move is checked, saved and appears on the other board. An illegal move snaps back and the other board never sees it.",
    text(L, 50, "White’s screen", 16, "#fff", BOLD) + text(R, 50, "Black’s screen", 16, "#fff", BOLD) +
    `<path d="M288 202H592" stroke="#5a50a8" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>` +
    board(L, { f1: [[0, "f1"], [1, "f1"], [1.6, "b5"], [13.6, "b5"], [13.9, "f1"]], a1: [[0, "a1"], [7.4, "a1"], [8, "a5"], [10.2, "a5"], [10.5, "a1"]] }) + board(R, { f1: [[0, "f1"], [4.4, "f1"], [5, "b5"], [13.6, "b5"], [13.9, "f1"]] }) +
    packet(1.7, 292, 380, "#fff") + packet(3.5, 500, 590, M1) + packet(8.1, 292, 380, "#fff") + packet(9.3, 380, 292, "#ff6b6b") +
    box(376, 152, 128, 100, "#fff", 12) + show(2.7, 6.6, box(376, 152, 128, 100, M1, 12)) + show(9.1, 12, box(376, 152, 128, 100, "#ff8f8f", 12)) +
    text(440, 186, "Server", 17, "#201b56", `${MID} ${BOLD}`) + show(0, 2.7, text(440, 214, "referee", 14, "#201b56", MID), 1) + show(2.7, 6.6, text(440, 210, "Bb5: legal,", 14, "#201b56", MID) + text(440, 230, "saved", 14, "#201b56", MID)) + show(6.6, 9.1, text(440, 214, "referee", 14, "#201b56", MID)) + show(9.1, 14, text(440, 210, "Ra5: not", 14, "#201b56", MID) + text(440, 230, "White’s turn", 14, "#201b56", MID)) +
    [[0, 7, "A legal move reaches both screens"], [7, 14, "An illegal move goes back, and Black never sees it"]].map(([a, b, s], i) => show(a, b, text(440, 360, s, 18, "#fff", `${MID} ${BOLD}`), i ? 0 : 1)).join(""));
}

/* Awards, as a row of medals */
{
  const items = [["1st", "GIH Hackathon", "Winner", "amber"], ["2nd", "Nest Hackathon", "Runner-up, regional", "cyan"], ["4th", "Intercollege", "Coding competition", "coral"], ["3rd", "Department", "B.Tech IT, CGPA 8.6", "violet"], ["3520", "TCS CodeVita", "Global rank, season 11", "mint"], ["1000+", "LeetCode", "Problems solved", "amber"], ["1500+", "Code Studio", "Problems solved", "cyan"], ["4.73", "Coding Ninjas", "Mentor rating of 5", "coral"]];
  save("awards", 420, "#17143a", items.map((i) => i.slice(0, 3).join(" ")).join(". "), items.map(([big, a, b, c], i) => {
    const x = 116 + (i % 4) * 216, y = 84 + (i >> 2) * 200, h = HUE[c];
    const teeth = Array.from({ length: 48 }, (_, k) => { const r = k % 2 ? 50 : 56, q = (k * Math.PI) / 24; return `${n(x + r * Math.cos(q))},${n(y + r * Math.sin(q))}`; }).join(" ");
    return `<path d="M${x - 26} ${y + 36}l-9 36 17-7 11 13 7-30 7 30 11-13 17 7-9-36z" fill="${h}" opacity="0.550"/><polygon points="${teeth}" fill="${h}"/><circle cx="${x}" cy="${y}" r="41" fill="#17143a"/><g><animateTransform attributeName="transform" type="rotate" from="0 ${x} ${y}" to="360 ${x} ${y}" dur="14s" begin="-${i * 1.7}s" repeatCount="indefinite"/><circle cx="${x}" cy="${y}" r="35" fill="none" stroke="${h}" stroke-width="2.500" stroke-dasharray="150 70" stroke-linecap="round"/></g>` +
      text(x, y + 7, big, big.length > 4 ? 16 : 20, "#fff", `${MID} ${BOLD}`) + text(x, y + 100, a, 16, "#fff", `${MID} ${BOLD}`) + text(x, y + 121, b, 13, "#bdb6ea", MID);
  }).join(""));
}

/* Experience: a timeline whose newest stop shows the results */
{
  const T = 12, { loop } = kit(T), bg = "#17143a", P = "#2a2560", soft = "#cfc9f5";
  const stop = (y, hue, i) => `<circle cx="58" cy="${y}" r="13" fill="${bg}" stroke="${HUE[hue]}" stroke-width="5"/><circle cx="58" cy="${y}" r="13" fill="none" stroke="${HUE[hue]}" stroke-width="3"><animate attributeName="r" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite" values="13;26"/><animate attributeName="opacity" dur="3s" begin="${i * 0.7}s" repeatCount="indefinite" values="0.900;0"/></circle>`;
  const race = (y, label, w, hue, value) => text(130, y + 15, label, 14, soft) + box(206, y, 330, 22, "#3a3480", 11) +
    `<rect x="206" y="${y}" height="22" rx="11" width="${w}" fill="${HUE[hue]}">${loop("width", [[0, 22], [w > 200 ? 5 : 0.7, w], [11.6, w], [12, 22]])}</rect>` + text(550, y + 16, value, 15, "#fff", BOLD);
  const win = (x, hue, a, b) => box(x, 236, 230, 62, bg, 10) + box(x, 236, 6, 62, HUE[hue], 3) + text(x + 20, 262, a, 14.5, "#fff", BOLD) + text(x + 20, 283, b, 12.5, soft);
  const role = (y, hue, i, title, when, l1, l2) => stop(y + 28, hue, i) + box(104, y, 744, 88, P, 14) + text(128, y + 32, title, 18, "#fff", BOLD) + text(826, y + 32, when, 13.5, HUE[hue], `${BOLD} text-anchor="end"`) + text(128, y + 57, l1, 14, soft) + text(128, y + 76, l2, 14, soft);
  save("experience", 648, bg, "Experience timeline. SDE-1 at Rupeek since September 2025: renewals cut from 2 to 3 days to 2 to 3 hours, voice agents, eSign failover, document platform. SDE intern at Rupeek, April to August 2025. DSA and ML mentor at Coding Ninjas, 2024. Machine learning intern at The Sparks Foundation, 2023 to 2024.",
    `<path d="M58 60V606" stroke="#3a3480" stroke-width="5"/>` + stop(60, "coral", 0) +
    box(104, 28, 744, 292, P, 14) + text(128, 64, "Software Engineer, SDE-1", 23, "#fff", BOLD) + text(826, 64, "Sep 2025 to now", 13.5, HUE.coral, `${BOLD} text-anchor="end"`) + text(128, 88, "Rupeek Fintech, Bengaluru", 15, soft) +
    text(128, 124, "Loan renewal time, when nothing goes wrong", 15, "#fff", BOLD) + race(138, "Before", 330, "coral", "2 to 3 days") + race(172, "Now", 28, "mint", "2 to 3 hours") +
    win(124, "coral", "Voice agents", "Talk, decide, book a slot") + win(364, "amber", "eSign failover", "Two providers, automatic") + win(604, "cyan", "Document platform", "Designed HLD and LLD") +
    role(340, "amber", 1, "Software Engineering Intern, Rupeek", "Apr to Aug 2025", "Built a LangGraph chatbot with custom tools, and the eSign service", "other teams call to request and track signatures.") +
    role(444, "violet", 2, "DSA and ML Mentor, Coding Ninjas", "Jan to May 2024", "Resolved about 600 doubts in data structures, algorithms and", "machine learning. Rated 4.73 out of 5.") +
    role(548, "mint", 3, "Machine Learning Intern, The Sparks Foundation", "Nov 2023 to Jan 2024", "Built regression models and worked on natural", "language processing."));
}

/* Tools: grouped pills, lit up one group at a time */
{
  const groups = [["Languages", "coral", ["JavaScript", "Python", "Java", "C++", "SQL"]], ["Backend", "amber", ["Node.js", "Express", "FastAPI", "Socket.IO", "Kafka", "Zeebe / Camunda", "Opossum"]], ["AI and voice", "cyan", ["LangGraph", "LiveKit", "LLM tool calling", "Speech to text", "Text to speech", "scikit-learn"]], ["Data", "mint", ["PostgreSQL", "MongoDB", "Redis", "MySQL", "SQLite"]], ["Documents", "violet", ["Chromium", "Ghostscript", "Apache PDFBox", "Strapi"]], ["Cloud and delivery", "coral", ["AWS S3 and EKS", "Docker", "Jenkins", "Grafana", "Liquibase", "Flagsmith"]], ["Frontend", "amber", ["React", "HTML", "CSS"]]];
  const T = groups.length * 2, { loop } = kit(T), wide = (s) => Math.round(s.length * 8.9 + 32);
  let y = 26, out = "";
  groups.forEach(([name, hue, list], g) => {
    let x = 218, top = y; const pills = [];
    for (const t of list) { const w = wide(t); if (x + w > 852) { x = 218; y += 44; } pills.push([x, y, w, t]); x += w + 10; }
    out += text(32, top + 23, name, 15.5, HUE[hue], BOLD) + pills.map(([a, b, w, t]) => box(a, b, w, 34, "#2a2560", 17) + `<g opacity="0">${loop("opacity", [[0, g ? 0 : 1], [Math.max(0.01, g * 2), g ? 0 : 1], [g * 2 + 0.3, 1], [g * 2 + 1.8, 1], [Math.min(T, g * 2 + 2.2), 0]].filter((f, i, l) => !i || f[0] > l[i - 1][0]))}${box(a, b, w, 34, HUE[hue], 17)}</g>` + `<text x="${a + w / 2}" y="${b + 22}" font-size="14" ${MID} ${BOLD} fill="#fff" stroke="#17143a" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${esc(t)}</text>`).join("");
    y += 56;
  });
  save("tools", y - 2, "#17143a", "Tools. " + groups.map((g) => `${g[0]}: ${g[2].join(", ")}`).join(". "), out);
}

/* More projects: one linked card each, with its own small picture */
{
  const { loop, turn } = kit(6), D = "#17143a";
  const card = (name, bg, title, lines, art, live) => writeFileSync(`assets/card-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 220" role="img" aria-label="${esc(title)}. ${esc(lines.join(" "))}" font-family="${F}"><clipPath id="c"><rect width="430" height="220" rx="14"/></clipPath><g clip-path="url(#c)">${box(0, 0, 430, 220, bg, 0)}${art}${box(0, 122, 430, 98, D, 0)}</g>${text(20, 151, title, 17.5, "#fff", BOLD)}${lines.map((l, i) => text(20, 176 + i * 21, l, 13.5, "#cfc9f5")).join("")}${live ? box(342, 134, 68, 25, HUE.mint, 13) + text(376, 151, "Live", 13, D, `${MID} ${BOLD}`) : ""}</svg>`);
  const film = (x, c, k) => box(x, 24, 58, 80, c, 5) + `<path d="M${x + 22} 52v24l20-12z" fill="#fff"/>` + (k ? "" : `<rect x="${x - 5}" y="19" width="68" height="90" rx="8" fill="none" stroke="#fff" stroke-width="4"/>`);
  card("movies", "#a8324a", "Movie recommender", ["Name a film you like and get similar", "Bollywood and Hollywood picks."], `<g>${turn("translate", [[0, "0 0"], [1.2, "0 0"], [1.7, "-78 0"], [3.2, "-78 0"], [3.7, "-156 0"], [5.4, "-156 0"], [6, "0 0"]])}${["#5b1a3a", "#d98a1c", "#1f8fb8", "#6b45d6", "#0f7a4f", "#5b1a3a", "#d98a1c", "#1f8fb8"].map((c, i) => film(30 + i * 78, c, 1)).join("")}</g><rect x="181" y="18" width="68" height="92" rx="8" fill="none" stroke="#fff" stroke-width="5"/>`, 1);
  card("otp", "#0f6b6b", "OTP fraud prevention", ["A payment goes through only when the", "payer is within 200 m of the cardholder."], `<circle cx="150" cy="62" r="48" fill="#138a86"/><circle cx="150" cy="62" r="48" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="5 6"/><circle cx="150" cy="62" r="8" fill="#fff"/><g>${turn("translate", [[0, "330 40"], [1, "330 40"], [2.6, "172 74"], [5, "172 74"], [6, "330 40"]])}<path d="M0 14C-16-6-9-20 0-20S16-6 0 14Z" fill="${HUE.amber}"/><circle cy="-8" r="4" fill="${D}"/></g><g opacity="0">${loop("opacity", [[0, 0], [2.6, 0], [2.8, 1], [4.900, 1], [5.1, 0]])}<path d="M246 62l12 12 24-26" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);
  card("digits", "#3b2f9e", "Handwritten digits", ["A neural network that reads digits:", "97.6% right on 10,000 test images."], Array.from({ length: 60 }, (_, i) => box(40 + (i % 10) * 9, 32 + Math.floor(i / 10) * 11, 7, 9, "#5548c9", 1)).join("") + `<path d="M58 38H112L82 96" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="130">${loop("stroke-dashoffset", [[0, 130], [1.6, 0], [5.8, 0], [6, 130]])}</path>` + Array.from({ length: 10 }, (_, i) => text(188 + i * 23, 112, i, 13, "#fff", MID) + `<rect x="${180 + i * 23}" width="16" rx="3" y="${i === 7 ? 28 : 94 - (i * 5) % 9}" height="${i === 7 ? 68 : 2 + (i * 5) % 9}" fill="${i === 7 ? HUE.mint : "#8f84ee"}">${i === 7 ? loop("height", [[0, 3], [1.6, 3], [2.2, 68], [5.8, 68], [6, 3]]) + loop("y", [[0, 93], [1.6, 93], [2.2, 28], [5.8, 28], [6, 93]]) : ""}</rect>`).join(""));
  card("customers", "#0e5c8f", "Shopper segments", ["Sorts shop customers into four groups", "and finds three lookalikes for each."], [["coral", 90, 44], ["amber", 180, 78], ["mint", 270, 42], ["violet", 350, 80]].map(([c, x, y], g) => Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, r = 5 + i * 2.6, sx = 40 + ((g * 9 + i) * 67) % 350, sy = 20 + ((g * 9 + i) * 37) % 84; return `<circle r="5.500" fill="${HUE[c]}" transform="translate(${n(x + r * Math.cos(a))} ${n(y + r * Math.sin(a))})">${turn("translate", [[0, `${sx} ${sy}`], [1, `${sx} ${sy}`], [2.4, `${n(x + r * Math.cos(a))} ${n(y + r * Math.sin(a))}`], [5.3, `${n(x + r * Math.cos(a))} ${n(y + r * Math.sin(a))}`], [6, `${sx} ${sy}`]])}</circle>`; }).join("")).join(""));
  card("loans", "#1d6e45", "Bank loan dashboard", ["A Tableau dashboard built on", "38,576 loan records."], [38, 56, 44, 70, 62, 84, 76].map((h, i) => `<rect x="${34 + i * 30}" y="${106 - h}" width="20" height="${h}" rx="3" fill="#6fd9a0">${loop("height", [[0, 4], [0.5 + i * 0.2, 4], [1.1 + i * 0.2, h], [5.7, h], [6, 4]])}${loop("y", [[0, 102], [0.5 + i * 0.2, 102], [1.1 + i * 0.2, 106 - h], [5.7, 106 - h], [6, 102]])}</rect>`).join("") + `<circle cx="336" cy="62" r="32" fill="none" stroke="#2f8f60" stroke-width="16"/><circle cx="336" cy="62" r="32" fill="none" stroke="${HUE.amber}" stroke-width="16" stroke-dasharray="130 202" transform="rotate(-90 336 62)">${loop("stroke-dasharray", [[0, "0 202"], [2.2, "130 202"], [5.7, "130 202"], [6, "0 202"]])}</circle>`);
  card("startups", "#8a4b12", "Startup funding study", ["Which cities and investors fund Indian", "startups, answered with pandas."], `<path d="M30 100C90 96 120 84 170 78S260 60 300 38 370 26 400 18" fill="none" stroke="#ffd58a" stroke-width="6" stroke-linecap="round" stroke-dasharray="420">${loop("stroke-dashoffset", [[0, 420], [3, 0], [5.6, 0], [6, 420]])}</path>` + [[100, 93], [170, 78], [250, 62], [330, 31]].map(([x, y], i) => `<g opacity="1">${loop("opacity", [[0, 0], [0.6 + i * 0.6, 0], [0.8 + i * 0.6, 1], [5.6, 1], [6, 0]])}<circle cx="${x}" cy="${y}" r="14" fill="${HUE.amber}"/>${text(x, y + 6, "₹", 16, D, `${MID} ${BOLD}`)}</g>`).join(""));
  card("portfolio", "#5b2a86", "My portfolio site", ["Plays a real chess opening as you", "scroll. Plain HTML, CSS and JavaScript."], box(90, 18, 250, 110, "#efe8ff", 8) + `<circle cx="104" cy="30" r="4" fill="#e0567a"/><circle cx="117" cy="30" r="4" fill="#d98a1c"/><circle cx="130" cy="30" r="4" fill="#0f7a4f"/><svg x="90" y="42" width="250" height="80"><g>${turn("translate", [[0, "0 0"], [1.5, "0 0"], [2.8, "0 -90"], [4.6, "0 -90"], [5.8, "0 0"]])}${box(16, 10, 120, 14, "#6b45d6", 4)}${box(16, 34, 90, 8, "#b9a6ee", 4)}${box(16, 50, 104, 8, "#b9a6ee", 4)}${box(160, 8, 70, 60, "#a98bff", 6)}${[0, 1, 2].map((i) => box(16 + i * 74, 98, 64, 62, ["#ff7d6e", "#4cc9f0", "#4fdcaa"][i], 6)).join("")}</g></svg>`, 1);
  card("dsa", "#334155", "LeetCode solutions", ["My solutions, saved as I solve them.", "More than 1,000 problems so far."], Array.from({ length: 80 }, (_, i) => { const x = 36 + (i % 20) * 18, y = 24 + Math.floor(i / 20) * 20, t = 0.2 + ((i * 29) % 80) * 0.045; return `<rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="#4b5d75"/><rect x="${x}" y="${y}" width="14" height="14" rx="3" fill="${[HUE.mint, HUE.mint, HUE.amber, HUE.coral][(i * 7) % 4]}">${loop("opacity", [[0, 0], [t, 0], [t + 0.2, 1], [5.6, 1], [6, 0]])}</rect>`; }).join(""));
}

/* Link buttons */
const icons = { portfolio: ["Portfolio", 134, "coral", '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>'], linkedin: ["LinkedIn", 130, "cyan", '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-9 14-9 14 0M16 4.500a4 4 0 0 1 0 7M18 14.500c3 1 4 3 4 6.500"/>'], email: ["Email", 106, "amber", '<rect x="2.500" y="5" width="19" height="14" rx="1.500"/><path d="M3 6l9 7 9-7"/>'], leetcode: ["LeetCode", 132, "violet", '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>'], resume: ["Resume", 122, "mint", '<path d="M5 2.500h9l5 5v14H5zM14 2.500v5h5M8.500 12h7M8.500 16h7"/>'] };
for (const [k, [label, w, c, d]] of Object.entries(icons))
  writeFileSync(`assets/btn-${k}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="38" viewBox="0 0 ${w} 38" role="img" aria-label="${label}">${box(0, 0, w, 38, HUE[c], 19)}<g transform="translate(13 9) scale(.84)" fill="none" stroke="#17143a" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round">${d}</g><text x="41" y="24" font-family="${F}" font-size="14" font-weight="700" fill="#17143a">${label}</text></svg>`);
console.log("Built");
