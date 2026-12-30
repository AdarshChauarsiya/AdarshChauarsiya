// Run: node tools/build.mjs   (writes every picture in assets/, light and dark)
import { writeFileSync } from "node:fs";
const I = { // 24 by 24 line icons
  code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="1.500"/><rect x="3" y="13" width="18" height="7" rx="1.500"/><path d="M7 7.500h.01M7 16.500h.01M11 7.500h6M11 16.500h6"/>',
  mic: '<rect x="9" y="2.500" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.500M8.500 21.500h7"/>',
  data: '<ellipse cx="12" cy="5.500" rx="8" ry="3"/><path d="M4 5.500v13c0 4 16 4 16 0v-13M4 12c0 4 16 4 16 0"/>',
  cloud: '<path d="M7 19a5 5 0 0 1-.5-9.970 6 6 0 0 1 11.500 1.500A4.300 4.300 0 0 1 17.500 19z"/>',
  screen: '<rect x="2.500" y="4" width="19" height="13" rx="1.500"/><path d="M8.500 21h7M12 17v4"/>',
  cup: '<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H3c0 4 1 6 4 6M17 5h4c0 4-1 6-4 6M12 15v4M8 21h8"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8.500 10L5 2.500M15.500 10L19 2.500M12 12.500v5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>',
  flag: '<path d="M5 22V3c5-3 9 3 14 0v11c-5 3-9-3-14 0"/>',
  cap: '<path d="M1.500 9L12 4l10.500 5L12 14zM6 11.500V17c3 3 9 3 12 0v-5.500"/>',
  star: '<path d="M12 2.500l2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/>',
  people: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-9 14-9 14 0M16 4.500a4 4 0 0 1 0 7M18 14.500c3 1 4 3 4 6.500"/>',
  mail: '<rect x="2.500" y="5" width="19" height="14" rx="1.500"/><path d="M3 6l9 7 9-7"/>',
  page: '<path d="M5 2.500h9l5 5v14H5zM14 2.500v5h5M8.500 12h7M8.500 16h7"/>',
};
// Brand marks from Simple Icons (CC0), 24 by 24
const B = {"linkedin": "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", "leetcode": "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z", "codingninjas": "M23.198 0c-.499.264-1.209.675-1.79.984a542.82 542.82 0 000 6.242c.995-.526 1.761-.834 1.79-2.066V0zM8.743.181C7.298.144 5.613.65 4.47 1.414c-1.17.8-1.987 1.869-2.572 3.179A16.787 16.787 0 00.9 8.87c-.15 1.483-.128 3.079.025 4.677.27 1.855.601 3.724 1.616 5.456 1.57 2.62 4.313 4.109 7.262 4.19 3.41.246 7.233.53 11.411.807.022-2.005.01-5.418 0-6.25-3.206-.21-7.398-.524-11.047-.782-.443-.043-.896-.056-1.324-.172-1.086-.295-1.806-.802-2.374-1.757-.643-1.107-.875-2.832-.797-4.294.11-1.27.287-2.41 1.244-3.44.669-.56 1.307-.758 2.161-.84 5.17.345 7.609.53 12.137.858.032-1.133.01-3.46 0-6.229C16.561.752 12.776.474 8.743.181zm-.281 9.7c.174.675.338 1.305.729 1.903.537.832 1.375 1.127 2.388.877.76-.196 1.581-.645 2.35-1.282zm12.974 1.04l-5.447.689c.799.739 1.552 1.368 2.548 1.703.988.319 1.78.01 2.308-.777.209-.329.56-1.148.591-1.614zm.842 6.461c-.388.01-.665.198-.87.355.002 1.798 0 4.127 0 6.223.586-.297 1.135-.644 1.793-.998-.005-1.454.002-3.137-.005-4.707a.904.904 0 00-.917-.873z"};
const themes = {
  light: { bg: "#eef2f7", card: "#ffffff", line: "#b8c4d3", ink: "#33475f", accent: "#3b6ea8", soft: "#dbe4ee", hues: ["#3b6ea8", "#7a55c2", "#0f8577", "#b06d12", "#c03d66", "#3d8538"] },
  dark: { bg: "#1a222d", card: "#263241", line: "#46566a", ink: "#c3cfdd", accent: "#7aa7d9", soft: "#303e50", hues: ["#7aa7d9", "#b49cf0", "#5cc9b8", "#eeb05a", "#f088a8", "#8ecf7e"] },
};
const n = (v) => +v.toFixed(2);
const anim = (attr, dur, values, times = "") => `<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" values="${values}"${times ? ` keyTimes="${times}"` : ""}/>`;
const go = (dur, values, times) => `<animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" values="${values}" keyTimes="${times}"/>`;
const box = (x, y, w, h, fill, r = 6, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const label = (x, y, t, c, s = 13) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="${c}">${t}</text>`;

for (const [name, c] of Object.entries(themes)) {
  const save = (file, w, h, alt, body, bg = c.bg) => writeFileSync(`assets/${file}-${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif">${bg ? box(0, 0, w, h, bg, 0) : ""}${body}</svg>`);


  const left = (x, y, t, col, size, more = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${col}" ${more}>${t}</text>`;
  const bold = 'font-weight="600"';
  const icon = (d, x, y, z = 1, col = c.accent) => `<g transform="translate(${x} ${y}) scale(${z})" fill="none" stroke="${col}" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
  // Profile links: one pill per profile, brand-coloured icon, a soft shine that passes over each in turn
  {
    const links = [["portfolio", "Portfolio", I.globe, 0, c.hues[1]], ["linkedin", "LinkedIn", B.linkedin, 1, name === "light" ? "#0a66c2" : "#5aa5ec"], ["resume", "Resume", I.page, 0, c.hues[2]], ["leetcode", "LeetCode", B.leetcode, 1, name === "light" ? "#d98a00" : "#ffa116"], ["codestudio", "Code Studio", B.codingninjas, 1, name === "light" ? "#d35f1c" : "#f28a4c"], ["email", "Email", I.mail, 0, c.hues[4]]];
    links.forEach(([file, text, d, solid, col], i) => {
      const w = Math.round(48 + text.length * 7.9 + 16), H = 36, D = 9, t = n(0.08 + i * 0.1);
      const mark = solid ? `<g transform="translate(12 9) scale(0.75)"><path d="${d}" fill="${col}"/></g>` : icon(d, 12, 9, 0.75, col);
      writeFileSync(`assets/link-${file}-${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" role="img" aria-label="${text}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif">` +
        `<defs><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset="0.5" stop-color="${col}" stop-opacity="0.22"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient><clipPath id="cl"><rect width="${w}" height="${H}" rx="18"/></clipPath></defs>` +
        `<rect x="0.75" y="0.75" width="${w - 1.5}" height="${H - 1.5}" rx="17.25" fill="${c.card}" stroke="${col}" stroke-opacity="0.55" stroke-width="1.5"/><rect width="${w}" height="${H}" rx="18" fill="${col}" fill-opacity="0.08"/>` +
        `<g clip-path="url(#cl)"><rect y="0" width="40" height="${H}" fill="url(#sh)" transform="skewX(-20)"><animate attributeName="x" dur="${D}s" repeatCount="indefinite" values="-60;-60;${w + 20};${w + 20}" keyTimes="0;${t};${n(t + 0.12)};1"/></rect></g>` +
        `<circle cx="21" cy="18" r="13" fill="${col}" fill-opacity="0.14"/>${mark}` +
        `<text x="42" y="23" font-size="14" font-weight="600" fill="${c.ink}">${text}</text></svg>`);
    });
  }

  // Hero: what I build, one phrase at a time, over a quiet wave
  {
    const phrases = ["Voice agents that book appointments", "Document and eSign platforms", "AI tools that pick the right API", "Real-time apps with React and Node.js"], D = 12, q = 1 / phrases.length;
    save("hero", 880, 120, "I build voice agents, document and eSign platforms, AI tools and real-time web apps",
      Array.from({ length: 110 }, (_, i) => {
        const env = Math.sin((i / 109) * Math.PI), a = 2 + 14 * env * Math.abs(Math.sin(i * 0.33)), b = 2 + 14 * env * Math.abs(Math.sin(i * 0.33 + 1.1));
        return `<rect x="${i * 8 + 2}" width="3" rx="1.5" y="${n(96 - a)}" height="${n(a * 2)}" fill="url(#hw)" opacity="${n(0.3 + 0.55 * env)}">${anim("height", 6, `${n(a * 2)};${n(b * 2)};${n(a * 2)}`)}${anim("y", 6, `${n(96 - a)};${n(96 - b)};${n(96 - a)}`)}</rect>`;
      }).join("") + `<defs><linearGradient id="hw" gradientUnits="userSpaceOnUse" x1="0" x2="880"><stop offset="0" stop-color="${c.hues[0]}"/><stop offset="0.35" stop-color="${c.hues[1]}"/><stop offset="0.65" stop-color="${c.hues[4]}"/><stop offset="1" stop-color="${c.hues[3]}"/></linearGradient></defs>` +
      label(440, 26, "I BUILD", "url(#hw)", 13).replace("<text ", '<text letter-spacing="3" font-weight="600" ') +
      phrases.map((t, i) => { const s = i * q, e = s + q; return `<g opacity="0">${anim("opacity", D, "0;0;1;1;0;0", `0;${n(s)};${n(s + 0.03)};${n(e - 0.03)};${n(e)};1`)}<g>${go(D, "0 8;0 8;0 0;0 0;0 -8;0 -8", `0;${n(s)};${n(s + 0.03)};${n(e - 0.03)};${n(e)};1`)}${label(440, 60, t, c.ink, 26).replace("<text ", '<text font-weight="600" ')}</g></g>`; }).join(""), "");
  }

  // KarmaX: an agent chains tool calls, then answers
  {
    const ring = [["Web", 200, 24], ["Wiki", 318, 50], ["arXiv", 352, 112], ["Weather", 300, 172], ["Loans", 200, 182], ["Dictionary", 92, 172], ["Webpage", 50, 112], ["+9 more", 84, 50]];
    const D = 9, hops = [1, 3, 6, 4], pts = ["200 104"], times = ["0"];
    hops.forEach((h, i) => { const [, x, y] = ring[h]; const t = 0.06 + i * 0.2; pts.push("200 104", `${x} ${y}`, "200 104"); times.push(n(t), n(t + 0.08), n(t + 0.16)); });
    pts.push("200 104"); times.push("1");
    const lit = (i) => { const k = hops.indexOf(i); if (k < 0) return ""; const t = 0.06 + k * 0.2 + 0.08; return `<rect x="${ring[i][1] - 40}" y="${ring[i][2] - 14}" width="80" height="28" rx="14" fill="none" stroke="${c.accent}" stroke-width="2" opacity="0">${anim("opacity", D, "0;0;1;0;0", `0;${n(t - 0.02)};${n(t)};${n(t + 0.1)};1`)}</rect>`; };
    save("karmax", 400, 210, "An AI agent calls web search, weather, webpage reader and loan tools in a chain before answering",
      ring.map(([, x, y]) => `<path d="M200 104L${x} ${y}" stroke="${c.line}" stroke-width="1.2" stroke-dasharray="3 4"/>`).join("") +
      ring.map(([t, x, y], i) => box(x - 40, y - 14, 80, 28, c.card, 14, `stroke="${c.line}"`) + label(x, y + 4.5, t, c.ink, 12) + lit(i)).join("") +
      `<circle r="5" fill="${c.accent}">${go(D, pts.join(";"), times.join(";"))}</circle>` +
      `<circle cx="200" cy="104" r="30" fill="none" stroke="${c.accent}">${anim("r", 2, "30;42")}${anim("opacity", 2, "0.6;0")}</circle><circle cx="200" cy="104" r="30" fill="${c.accent}"/>` + label(200, 101, "Agent", c.card, 13).replace("<text ", '<text font-weight="600" ') + label(200, 117, "LangGraph", c.card, 10));
  }

  // Voice agent: a short conversation that ends in a booking
  {
    const D = 9, k = (t) => n(t / D);
    const show = (t, body) => `<g>${anim("opacity", D, "0;0;1;1;0", `0;${k(t)};${k(t + 0.4)};0.95;1`)}${body}</g>`;
    const during = (from, to, body) => `<g opacity="0">${anim("opacity", D, "0;0;1;1;0;0", `0;${k(from)};${k(from + 0.2)};${k(to - 0.2)};${k(to)};1`)}${body}</g>`;
    const wave = (x, w, col, amp) => Array.from({ length: w }, (_, i) => { const e = Math.sin(((i + 0.5) / w) * Math.PI), q = 2 + amp * e * Math.abs(Math.sin(i * 1.3 + 0.5)), r = 2 + amp * e * Math.abs(Math.cos(i * 0.9)); return `<rect x="${x + i * 6}" width="3" rx="1.5" y="${n(166 - q)}" height="${n(q * 2)}" fill="${col}">${anim("height", 1.1, `${n(q * 2)};${n(r * 2)};${n(q * 2)}`)}${anim("y", 1.1, `${n(166 - q)};${n(166 - r)};${n(166 - q)}`)}</rect>`; }).join("");
    const say = (x, y, w, t, mine) => box(x, y, w, 30, mine ? c.accent : c.card, 15, mine ? "" : `stroke="${c.line}"`) + label(x + w / 2, y + 20, t, mine ? c.card : c.ink, 12.5);
    save("voice", 400, 200, "The agent asks when the customer can visit, the customer says tomorrow at 11, and the slot is booked",
      show(0.3, say(18, 18, 142, "When can you visit?")) + show(2.6, say(98, 56, 132, "Tomorrow at 11", 1)) + show(5.6, say(18, 94, 142, "Done, see you at 11")) +
      `<circle cx="38" cy="166" r="16" fill="none" stroke="${c.accent}">${anim("r", 2, "16;25")}${anim("opacity", 2, "0.7;0")}</circle><circle cx="38" cy="166" r="16" fill="${c.accent}"/><rect x="34.500" y="157" width="7" height="12" rx="3.500" fill="${c.card}"/><path d="M31 165a7 7 0 0 0 14 0M38 172v3" stroke="${c.card}" stroke-width="1.800" fill="none" stroke-linecap="round"/>` +
      during(0.2, 2.4, wave(72, 26, c.accent, 17)) + during(2.4, 5.2, wave(72, 26, c.ink, 13)) + during(5.4, 8.4, wave(72, 26, c.accent, 17)) +
      box(256, 28, 126, 144, c.card, 10, `stroke="${c.line}"`) + `<path d="M256 58H382M284 22v12M354 22v12" stroke="${c.line}" stroke-width="2" stroke-linecap="round"/>` + label(319, 51, "Tomorrow", c.ink) +
      ["10", "11", "12", "2", "3", "4"].map((h, i) => { const x = 266 + (i % 3) * 36, y = 70 + (i > 2 ? 46 : 0); return box(x, y, 32, 36, c.soft, 5) + label(x + 16, y + 23, h, c.ink, 13); }).join("") +
      `<g opacity="0">${anim("opacity", D, "0;0;1;1;0", `0;${k(5)};${k(5.3)};0.95;1`)}${box(302, 70, 32, 36, c.accent, 5)}<path d="M310 88l6 6 11-13" stroke="${c.card}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="28">${anim("stroke-dashoffset", D, "28;28;0;0", `0;${k(5.2)};${k(5.7)};1`)}</path></g>`);
  }

  // Chatbot: one model, five tools
  // eSign: documents move to the backup when the first provider fails
  const doc = `<rect x="-8" y="-11" width="16" height="22" rx="2" fill="${c.card}" stroke="${c.accent}" stroke-width="1.5"/><path d="M-4-4h8M-4 1h8" stroke="${c.line}" stroke-width="1.5"/>`;
  const send = (y, t) => { const k = (s) => n((t + s) / 9); return `<g transform="translate(-20 100)">${go(9, `-20 100;-20 100;140 100;200 ${y};420 ${y};420 ${y}`, `0;${k(0)};${k(0.8)};${k(1.2)};${k(2.2)};1`)}${doc}</g>`; };
  save("esign", 400, 200, "Documents switch to a backup provider when the first one fails",
    `<path d="M0 100H140L200 56H400M140 100L200 144H400" stroke="${c.line}" stroke-width="2" fill="none"/>` +
    [[0.05, 56], [1, 56], [3.4, 144], [4.4, 144], [6.4, 56]].map(([t, y]) => send(y, t)).join("") +
    `<circle cx="140" cy="100" r="9" fill="${c.accent}"/>` + label(110, 134, "Circuit breaker", c.ink, 12) +
    [["Primary", 56, "1;1;0.35;0.35;1;1"], ["Backup", 144, "0.45;0.45;1;1;0.45;0.45"]].map(([t, y, v]) => `<g>${anim("opacity", 9, v, "0;0.34;0.38;0.66;0.70;1")}${box(262, y - 19, 88, 38, c.card, 6, `stroke="${c.line}"`)}${label(306, y + 5, t, c.ink)}</g>`).join(""));


  // Experience: each role with what I did, the stack and one highlight; a dot walks the timeline
  {
    const jobs = [
      ["Software Engineer (SDE-1)", "Rupeek Fintech, Bengaluru", "Sep 2025 to now", "Renewals: 2 to 3 days down to 2 to 3 hours", [
        "Built the document service: a template engine that fills loan agreements and letters with loan data",
        "Render the filled templates to PDF with Puppeteer (headless Chrome), ready to send for eSign",
        "Designed circuit-breaker failover for the eSign platform, with shared state in Redis",
        "Built the instant loan renewal workflow that closes the old loan and opens the new one",
        "Built the voice agent for release calls; leading the renewal voice bot integration",
        "Mentor interns through onboarding, knowledge transfer and code review"],
        ["Node.js", "Puppeteer", "Python", "LangGraph", "LiveKit", "Kafka", "Camunda", "Redis", "MongoDB"]],
      ["Software Engineering Intern", "Rupeek Fintech, Bengaluru", "Apr to Aug 2025", "Joined full time as SDE-1", [
        "Built a LangGraph chatbot from scratch, with custom API tools",
        "Built the eSign service teams use to request signatures, track status and get signing links"],
        ["Python", "LangGraph", "Node.js", "Express", "MongoDB", "Redis"]],
      ["DSA and ML Mentor", "Coding Ninjas, remote", "Jan to May 2024", "Rated 4.73 of 5", [
        "Resolved about 600 student doubts in data structures, algorithms and machine learning",
        "Reviewed students' machine learning projects"],
        ["C++", "Python", "DSA", "Machine learning"]],
      ["Machine Learning Intern", "The Sparks Foundation, remote", "Nov 2023 to Jan 2024", "", [
        "Built regression and NLP models, from data cleaning to evaluation"],
        ["Python", "scikit-learn", "pandas", "NLP"]],
    ];
    const D = 12, LH = 23, tops = []; let y = 14;
    jobs.forEach(([, , , , pts]) => { const h = 66 + pts.length * LH + 46; tops.push([y, h]); y += h + 16; });
    const H = y - 2, mid = (i) => tops[i][0] + 30, at = (i) => 0.05 + i * 0.2;
    const lineLen = mid(3) - mid(0);
    save("experience", 880, H, jobs.map(([r, f, w, hi, pts, st]) => `${r}, ${f}, ${w}. ${pts.join(". ")}. ${hi ? hi + ". " : ""}Stack: ${st.join(", ")}`).join(" "),
      `<defs><linearGradient id="tl" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${mid(0)}" y2="${mid(3)}">${[0, 1, 2, 3].map((k) => `<stop offset="${k / 3}" stop-color="${c.hues[k]}"/>`).join("")}</linearGradient></defs><path d="M40 ${mid(0)}V${mid(3)}" stroke="${c.line}" stroke-width="3"/><path d="M40 ${mid(0)}V${mid(3)}" stroke="url(#tl)" stroke-width="3" stroke-dasharray="${lineLen}">${anim("stroke-dashoffset", D, `${lineLen};${lineLen};0;0;${lineLen}`, "0;0.05;0.65;0.95;1")}</path>` +
      jobs.map(([role, firm, when, hi, pts, stack], i) => {
        const [top, h] = tops[i], t = n(at(i)), hu = c.hues[i];
        let out = box(72, top, 780, h, c.card, 10, `stroke="${c.line}"`) +
          `<rect x="72" y="${top}" width="780" height="${h}" rx="10" fill="none" stroke="${hu}" stroke-width="2" opacity="0">${anim("opacity", D, "0;0;1;1;0;0", `0;${t};${n(t + 0.03)};${n(t + 0.17)};${n(t + 0.2)};1`)}</rect>` +
          `<circle cx="40" cy="${mid(i)}" r="9" fill="${c.bg}" stroke="${hu}" stroke-width="3"/><circle cx="40" cy="${mid(i)}" r="4" fill="${hu}" opacity="0">${anim("opacity", D, "0;0;1;1;0", `0;${t};${n(t + 0.02)};0.95;1`)}</circle>` +
          `<rect x="73" y="${top + 14}" width="4" height="${h - 28}" rx="2" fill="${hu}"/>` + left(94, top + 30, role, c.ink, 19, bold) + left(832, top + 30, when, hu, 15.5, `${bold} text-anchor="end"`) + left(94, top + 50, firm, c.ink, 14.5, 'opacity="0.75"');
        pts.forEach((pt, k) => { const yy = top + 86 + k * LH; out += `<circle cx="100" cy="${yy - 5}" r="2.6" fill="${hu}"/>` + left(112, yy, pt, c.ink, 14.5); });
        let x = 94; const cy = top + 66 + pts.length * LH + 12, by = top + 40;
        stack.forEach((s) => { const w = Math.round(s.length * 7 + 22); out += box(x, cy, w, 24, hu, 12, 'fill-opacity="0.13"') + label(x + w / 2, cy + 16.5, s, c.ink, 12); x += w + 8; });
        if (hi) { const w = Math.round(hi.length * 7.1 + 40), hx = 832 - w; out += `<g>${box(hx, by, w, 26, "none", 13, `stroke="${hu}" stroke-width="1.5"`)}<rect x="${hx}" y="${by}" width="${w}" height="26" rx="13" fill="${hu}" opacity="0.12">${anim("opacity", 3, "0.08;0.28;0.08")}</rect>${icon(I.star, hx + 9, by + 5, 0.65)}${left(hx + 28, by + 17.5, hi, hu, 12.5, bold)}</g>`; }
        return out;
      }).join("") +
      `<circle cx="40" cy="${mid(0)}" r="9" fill="none" stroke="${c.accent}" stroke-width="2">${anim("r", 2.4, "9;20")}${anim("opacity", 2.4, "0.9;0")}</circle>`);
  }

  // Movie recommender: pick a film, similar ones slide in with their match score
  {
    const D = 9, picks = [["Interstellar", 92], ["The Prestige", 87], ["Tenet", 81], ["Shutter Island", 74]];
    save("movies", 400, 210, "You pick Inception and the app ranks Interstellar, The Prestige, Tenet and Shutter Island by how closely they match",
      box(16, 22, 110, 166, c.card, 10, `stroke="${c.accent}" stroke-width="2"`) + `<rect x="28" y="34" width="86" height="96" rx="6" fill="${c.soft}"/>` +
      `<path d="M58 66l26 16-26 16z" fill="${c.accent}" opacity="0.9"/>` + label(71, 152, "Inception", c.ink, 13).replace("<text ", '<text font-weight="600" ') + label(71, 171, "You liked", c.accent, 11) +
      `<path d="M134 105h22" stroke="${c.line}" stroke-width="2"/><path d="M150 99l7 6-7 6" stroke="${c.line}" stroke-width="2" fill="none"/>` +
      picks.map(([t, m], i) => { const y = 22 + i * 43, s = n(0.08 + i * 0.1), bw = Math.round(m * 1.1);
        return `<g opacity="0">${anim("opacity", D, "0;0;1;1;0", `0;${s};${n(s + 0.05)};0.93;1`)}<g>${go(D, "16 0;16 0;0 0;0 0", `0;${s};${n(s + 0.06)};1`)}${box(166, y, 218, 36, c.card, 8, `stroke="${c.line}"`)}${left(178, y + 15, t, c.ink, 12.5, bold)}${box(178, y + 21, 110, 6, c.soft, 3)}<rect x="178" y="${y + 21}" height="6" rx="3" fill="${c.accent}" width="${bw}">${anim("width", D, `0;0;${bw};${bw};0`, `0;${n(s + 0.04)};${n(s + 0.14)};0.93;1`)}</rect>${left(372, y + 23, `${m}%`, c.accent, 13, `${bold} text-anchor="end"`)}</g></g>`; }).join(""));
  }

  // Tools: a soft highlight moves from row to row
  {
    const rows = [["Languages", I.code, ["JavaScript", "Python", "Java", "C++", "SQL"]], ["Backend", I.server, ["Node.js", "Express", "FastAPI", "Kafka", "Camunda", "Socket.IO"]], ["AI and voice", I.mic, ["LangGraph", "LiveKit", "Groq", "Sarvam", "scikit-learn"]], ["Data", I.data, ["PostgreSQL", "MongoDB", "Redis", "MySQL"]], ["Cloud", I.cloud, ["AWS", "Docker", "Jenkins", "Grafana", "Render"]], ["Frontend", I.screen, ["React", "Vite", "Tailwind CSS", "Zustand", "Recharts"]]];
    const D = 12;
    save("tools", 880, 20 + rows.length * 54, rows.map((r) => `${r[0]}: ${r[2].join(", ")}`).join(". "), rows.map(([name, d, list], r) => {
      const y = 18 + r * 54, hu = c.hues[r]; let x = 232;
      const lit = (v) => anim("opacity", D, r ? `0;0;${v};${v};0;0` : `${v};${v};0;0`, r ? `0;${n(r / 6)};${n(r / 6 + 0.03)};${n(r / 6 + 0.13)};${n(Math.min(0.99, r / 6 + 0.165))};1` : "0;0.13;0.16;1");
      return icon(d, 28, y + 6, 1.1, hu) + left(68, y + 25, name, c.ink, 17, bold) + list.map((t, i) => { const w = Math.round(t.length * 8.6 + 34), o = box(x, y, w, 38, c.card, 19, `stroke="${hu}" stroke-opacity="0.45"`) + box(x, y, w, 38, hu, 19, 'fill-opacity="0.07"') + `<rect x="${x}" y="${y}" width="${w}" height="38" rx="19" fill="${hu}" opacity="0">${lit(0.22)}</rect><rect x="${x}" y="${y}" width="${w}" height="38" rx="19" fill="none" stroke="${hu}" stroke-width="2" opacity="0">${lit(1)}</rect>` + label(x + w / 2, y + 25, t, c.ink, 16); x += w + 12; return o; }).join("");
    }).join(""));
  }

  // Achievements: icon tiles whose rings draw themselves in turn
  {
    const list = [["Winner", "GIH Hackathon", I.cup], ["Runner-up", "Nest Hackathon", I.medal], ["Rank 3520", "TCS CodeVita, global", I.globe], ["4th place", "Intercollege Coding", I.flag], ["1000+", "LeetCode problems", I.code], ["850+", "Code Studio problems", I.screen], ["3rd in dept.", "B.Tech IT, CGPA 8.6", I.cap], ["4.73 of 5", "Coding Ninjas mentor", I.star]];
    const D = 10;
    save("achievements", 880, 372, list.map((l) => `${l[0]}, ${l[1]}`).join(". "), list.map(([big, small, d], i) => {
      const x = 16 + (i % 4) * 214, y = 16 + (i >> 2) * 174, cx = x + 103, cy = y + 52, t = n(0.03 + i * 0.05), hu = c.hues[[0, 1, 2, 3, 4, 5, 2, 1][i]];
      return box(x, y, 206, 166, c.card, 10, `stroke="${c.line}"`) + `<circle cx="${cx}" cy="${cy}" r="32" fill="${hu}" fill-opacity="0.13"/><circle cx="${cx}" cy="${cy}" r="32" fill="none" stroke="${hu}" stroke-width="3" stroke-linecap="round" stroke-dasharray="202" transform="rotate(-90 ${cx} ${cy})">${anim("stroke-dashoffset", D, "202;202;0;0;202", `0;${t};${n(t + 0.12)};0.94;1`)}</circle>` + icon(d, cx - 16.8, cy - 16.8, 1.4, hu) + label(cx, y + 118, `<tspan ${bold}>${big}</tspan>`, c.ink, 20) + label(cx, y + 143, small, c.ink, 14.5);
    }).join(""));
  }
}
console.log("Built");
