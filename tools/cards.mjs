// Run: node tools/cards.mjs   (writes the link buttons and the achievements card)
import { writeFileSync } from "node:fs";
const B = "#1f4a3a", G = "#f2c14e", T = "#fbf5e3", S = "#b9cfc2", F = "Verdana, 'DejaVu Sans', Geneva, sans-serif";
const I = { // 24 by 24 line icons
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>',
  people: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-9 14-9 14 0M16 4.500a4 4 0 0 1 0 7M18 14.500c3 1 4 3 4 6.500"/>',
  mail: '<rect x="2.500" y="5" width="19" height="14" rx="1.500"/><path d="M3 6l9 7 9-7"/>',
  code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
  page: '<path d="M5 2.500h9l5 5v14H5zM14 2.500v5h5M8.500 12h7M8.500 16h7"/>',
  cup: '<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H3c0 4 1 6 4 6M17 5h4c0 4-1 6-4 6M12 15v4M8 21h8"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8.500 10L5 2.500M15.500 10L19 2.500M12 12.500v5"/>',
  cap: '<path d="M1.500 9L12 4l10.500 5L12 14zM6 11.500V17c3 3 9 3 12 0v-5.500"/>',
  swords: '<path d="M4 3l13 13M20 3L7 16M14 19l6-6M10 19l-6-6M17 16l4 4M7 16l-4 4"/>',
};
const icon = (k, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${G}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${I[k]}</g>`;
for (const [file, k, label, w] of [["portfolio", "globe", "Portfolio", 134], ["linkedin", "people", "LinkedIn", 128], ["email", "mail", "Email", 106], ["leetcode", "code", "LeetCode 1000+", 184], ["resume", "page", "Resume", 122]])
  writeFileSync(`assets/btn-${file}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="38" viewBox="0 0 ${w} 38" role="img" aria-label="${label}"><rect width="${w}" height="38" rx="4" fill="${B}"/>${icon(k, 11, 9, 0.84)}<text x="40" y="24" font-family="${F}" font-size="14" font-weight="700" fill="${T}">${label}</text></svg>`);
const items = [
  ["cup", "Winner", "GIH Hackathon"], ["medal", "Runner-up", "Nest Hackathon, regional"],
  ["globe", "Global rank 3520", "TCS CodeVita Season 11"], ["swords", "Rank 4", "Intercollege Coding Competition"],
  ["code", "1000+ problems", "LeetCode"], ["code", "1500+ problems", "Code Studio"],
  ["cap", "Department rank 3", "B.Tech IT, CGPA 8.6"], ["people", "600 doubts resolved", "Coding Ninjas, rated 4.73 of 5"],
];
const cells = items.map(([k, a, b], i) => { const x = 40 + (i % 2) * 420, y = 30 + (i >> 1) * 78;
  return `${icon(k, x, y, 1.7)}<text x="${x + 62}" y="${y + 18}" font-size="19" font-weight="700" fill="${T}">${a}</text><text x="${x + 62}" y="${y + 41}" font-size="14.500" fill="${S}">${b}</text>`; }).join("\n");
writeFileSync("assets/achievements.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 334" role="img" aria-label="${items.map((i) => i[1] + ", " + i[2]).join(". ")}" font-family="${F}"><rect width="880" height="334" rx="6" fill="${B}"/>${cells}</svg>`);
