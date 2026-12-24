// node analysis/combined-figure.mjs   docs/load-index.svg + docs/followup.svg -> docs/combined.svg (two panels, separate axes)
import fs from 'node:fs';
const W = 994, read = f => fs.readFileSync(new URL('../docs/' + f, import.meta.url), 'utf8');
const place = (svg, y) => { const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number), height = Math.round(h * W / w); return { height, svg: svg.replace('<svg ', `<svg x="0" y="${y}" width="${W}" height="${height}" `) }; };
const band = (y, text) => `<text x="26" y="${y + 24}" font-size="13" font-weight="600" fill="#666666">${text}</text>\n`;
const a = place(read('load-index.svg'), 34), y2 = 34 + a.height + 18, b = place(read('followup.svg'), y2 + 34), H = y2 + 34 + b.height + 34;
fs.writeFileSync(new URL('../docs/combined.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="system-ui, -apple-system, Segoe UI, sans-serif">
<rect width="${W}" height="${H}" fill="#ffffff"/>
${band(0, '1. MAIN STUDY: preregistered, 300 plans')}${a.svg}<line x1="24" x2="${W - 24}" y1="${y2}" y2="${y2}" stroke="#cccccc"/>
${band(y2, '2. EXPLORATORY FOLLOW-UP: 60 new plans, separate from the main study')}${b.svg}<text x="26" y="${H - 14}" font-size="12" fill="#666666">Plans by one model (Claude Opus 5.6). Numbers are the agents' own estimates; no finished videos were rated.</text>
</svg>
`);
console.log(W, H);
