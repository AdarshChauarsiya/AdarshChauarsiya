// Run: node tools/build.mjs   (writes the header line and the three project pictures, light and dark)
import { writeFileSync } from "node:fs";
const themes = {
  light: { bg: "#eef2f7", card: "#ffffff", line: "#b8c4d3", ink: "#33475f", accent: "#3b6ea8", soft: "#dbe4ee" },
  dark: { bg: "#1a222d", card: "#263241", line: "#46566a", ink: "#c3cfdd", accent: "#7aa7d9", soft: "#303e50" },
};
const n = (v) => +v.toFixed(2);
const anim = (attr, dur, values, times = "") => `<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" values="${values}"${times ? ` keyTimes="${times}"` : ""}/>`;
const go = (dur, values, times) => `<animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" values="${values}" keyTimes="${times}"/>`;
const box = (x, y, w, h, fill, r = 6, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const label = (x, y, t, c, s = 13) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${c}">${t}</text>`;

for (const [name, c] of Object.entries(themes)) {
  const save = (file, w, h, alt, body, bg = c.bg) => writeFileSync(`assets/${file}-${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif">${bg ? box(0, 0, w, h, bg, 0) : ""}${body}</svg>`);

  // Header: one quiet voice line
  save("wave", 880, 64, "A gentle sound wave", Array.from({ length: 110 }, (_, i) => {
    const env = Math.sin((i / 109) * Math.PI), a = 3 + 22 * env * Math.abs(Math.sin(i * 0.33)), b = 3 + 22 * env * Math.abs(Math.sin(i * 0.33 + 1.1));
    return `<rect x="${i * 8 + 2}" width="3" rx="1.5" y="${n(32 - a)}" height="${n(a * 2)}" fill="${c.accent}" opacity="${n(0.25 + 0.6 * env)}">${anim("height", 6, `${n(a * 2)};${n(b * 2)};${n(a * 2)}`)}${anim("y", 6, `${n(32 - a)};${n(32 - b)};${n(32 - a)}`)}</rect>`;
  }).join(""), "");

  // Voice agent: speech in, a booked slot out
  save("voice", 400, 200, "A voice wave leads to a booked calendar slot",
    Array.from({ length: 15 }, (_, i) => { const a = 8 + 26 * Math.abs(Math.sin(i * 0.8 + 0.4)); return `<rect x="${44 + i * 9}" width="4" rx="2" y="${n(100 - a)}" height="${n(a * 2)}" fill="${c.accent}">${anim("height", 2.4, `${n(a * 2)};${n(a * 0.8)};${n(a * 2)}`)}${anim("y", 2.4, `${n(100 - a)};${n(100 - a * 0.4)};${n(100 - a)}`)}</rect>`; }).join("") +
    `<path d="M192 100h28m-7-7 7 7-7 7" stroke="${c.line}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    box(242, 46, 118, 108, c.card, 8, `stroke="${c.line}"`) + label(301, 68, "Tomorrow", c.ink) +
    Array.from({ length: 6 }, (_, i) => box(254 + (i % 3) * 33, 80 + (i > 2 ? 33 : 0), 28, 26, c.soft, 4)).join("") +
    `<g opacity="1">${anim("opacity", 6, "0;0;1;1;0", "0;0.35;0.45;0.94;1")}${box(287, 80, 28, 26, c.accent, 4)}<path d="M294 93l5 5 9-10" stroke="${c.card}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);

  // Chatbot: one model, five tools
  const tools = [["Weather", 200, 30], ["Loans", 326, 78], ["Papers", 288, 168], ["Wiki", 112, 168], ["Web", 74, 78]];
  save("chatbot", 400, 200, "A model connected to five tools, calling them one at a time",
    tools.map(([, x, y]) => `<path d="M200 102L${x} ${y}" stroke="${c.line}" stroke-width="1.5"/>`).join("") +
    `<circle r="5" fill="${c.accent}">${go(8, "200 102;326 78;200 102;200 30;200 102;200 102", "0;0.18;0.36;0.54;0.72;1")}</circle>` +
    tools.map(([t, x, y]) => box(x - 36, y - 15, 72, 30, c.card, 15, `stroke="${c.line}"`) + label(x, y + 5, t, c.ink)).join("") +
    `<circle cx="200" cy="102" r="29" fill="${c.accent}"/>` + label(200, 107, "Model", c.card, 14));

  // eSign: documents move to the backup when the first provider fails
  const doc = `<rect x="-8" y="-11" width="16" height="22" rx="2" fill="${c.card}" stroke="${c.accent}" stroke-width="1.5"/><path d="M-4-4h8M-4 1h8" stroke="${c.line}" stroke-width="1.5"/>`;
  const send = (y, t) => { const k = (s) => n((t + s) / 9); return `<g transform="translate(-20 100)">${go(9, `-20 100;-20 100;140 100;200 ${y};420 ${y};420 ${y}`, `0;${k(0)};${k(0.8)};${k(1.2)};${k(2.2)};1`)}${doc}</g>`; };
  save("esign", 400, 200, "Documents switch to a backup provider when the first one fails",
    `<path d="M0 100H140L200 56H400M140 100L200 144H400" stroke="${c.line}" stroke-width="2" fill="none"/>` +
    [[0.05, 56], [1, 56], [3.4, 144], [4.4, 144], [6.4, 56]].map(([t, y]) => send(y, t)).join("") +
    `<circle cx="140" cy="100" r="9" fill="${c.accent}"/>` + label(110, 134, "Circuit breaker", c.ink, 12) +
    [["Primary", 56, "1;1;0.35;0.35;1;1"], ["Backup", 144, "0.45;0.45;1;1;0.45;0.45"]].map(([t, y, v]) => `<g>${anim("opacity", 9, v, "0;0.34;0.38;0.66;0.70;1")}${box(262, y - 19, 88, 38, c.card, 6, `stroke="${c.line}"`)}${label(306, y + 5, t, c.ink)}</g>`).join(""));
}
console.log("Built");
