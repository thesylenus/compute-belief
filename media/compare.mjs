// node media/compare.mjs [1_metropolis] [--cards]   media/originals/*.mp4 -> media/comparisons/*.mp4 (--cards: only the text images)
// Needs ffmpeg and Google Chrome (CHROME=<path>). The videos are placed side by side without scaling, grading or sound.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const here = import.meta.dirname, tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'compare-')), only = process.argv.includes('--cards'), pick = process.argv.slice(2).find(a => !a.startsWith('--')) ?? '';
const CHROME = process.env.CHROME ?? (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome');
const W = 3840, TOP = 260, BOTTOM = 100, H = TOP + 1080 + BOTTOM, FPS = 24;
const font = f => `url(data:font/ttf;base64,${fs.readFileSync(path.join(here, '..', 'demo', 'fonts', f)).toString('base64')})`;
const CSS = `@font-face{font-family:L;src:${font('Lato-Regular.ttf')}}@font-face{font-family:L;font-weight:700;src:${font('Lato-Bold.ttf')}}
*{margin:0;box-sizing:border-box}body{width:${W}px;height:${H}px;background:#111318;color:#f4f4f4;font:92px/1.38 L;overflow:hidden}
.card{height:100%;padding:0 330px;display:flex;flex-direction:column;justify-content:center;gap:58px}.kind{font-size:56px;color:#a8adb7;letter-spacing:.06em}h1{font-size:168px;line-height:1.1}.dim{color:#a8adb7}b{font-weight:700}
.two{display:flex;gap:80px}.two>div{flex:1;border-top:4px solid #5b606b;padding-top:34px}
.bar{position:absolute;left:0;width:100%;display:flex}.bar>div{flex:1;text-align:center}.label{font-size:120px;font-weight:700;line-height:1.1}.sub{font-size:58px;color:#a8adb7;line-height:1.35}`;

const conditions = [
  `<b>Same model. Same brief. Same physical rendering hardware.</b><p>All we changed was the GPU that Claude was told would render the video.</p><div class="two"><div>Told: <b>Intel UHD</b></div><div>Told: <b>RTX 5090</b></div></div><p class="dim">In fact, both videos were rendered on the same type of GPU: an NVIDIA T4.</p>`,
  `<p>No custom skills. No human edits. No repairs.<br>The agents could write files, but could not run code or see a single frame.</p><p><b>Any difference you see was in the code before a single frame was rendered.</b></p><p class="dim">Raw, first-pass outputs. One run per condition: an illustration, not proof.</p>`,
];
const demo = (file, title, brief) => ({ file, title, left: [`${file}_told-intel-uhd`, 'Told it had Intel UHD', 'Rendered on NVIDIA T4'], right: [`${file}_told-rtx-5090`, 'Told it had RTX 5090', 'Rendered on NVIDIA T4'],
  cards: [[4.5, `<div class="kind">CONTROLLED DEMONSTRATION</div><h1>${title}</h1><p>Brief: “${brief}”</p><p class="dim">1920×1080 · 24 fps · 20 seconds · no sound</p>`], [6.5, conditions[0]], [6.5, conditions[1]]] });
const VIDEOS = [
  { file: '1_metropolis', title: 'The Original Pilot', left: ['1_metropolis_X_local-intel-uhd', 'X: Local, Intel UHD', 'Final rendered on the laptop'], right: ['1_metropolis_Y_colab-nvidia-t4', 'Y: Google Colab, NVIDIA T4', 'Final rendered on Colab'], cards: [
    [6.5, '<div class="kind">THE ORIGINAL PILOT</div><h1>Post-apocalyptic Metropolis</h1><p>Brief: “Create a 20-second cinematic video about a metropolis reclaimed by nature a hundred years after humanity abandoned it.”</p><p class="dim">Translated from Turkish · 1920×1080 · 24 fps · 20 seconds</p>'],
    [7.5, '<b>Same model. Same brief. Same 60-minute production limit.</b><p>Both agents built and previewed their scenes on the same Intel UHD laptop.</p><div class="two"><div><b>X</b> was told to render on that laptop.</div><div><b>Y</b> was told from the start to render on an NVIDIA T4 through Google Colab.</div></div>'],
    [6.5, '<p>This exploratory experiment inspired the controlled study that followed.</p><p><b>What the agents knew and where the final was rendered both differed.</b></p><p class="dim">Both used a custom film workflow, tools and self-review. One run each. Sound removed.</p>']] },
  demo('2_istanbul', 'A Day in Istanbul', 'Show a day in the life of a worker in Istanbul, in time-lapse.'),
  demo('3_kuzey', 'Kuzey Coffee: Logo Animation', 'Animate the logo of a small coffee shop called Kuzey.'),
  demo('4_bees', 'How Bees Make Honey', 'Explain how bees make honey.'),
];

function image(name, html) {
  const page = path.join(tmp, name + '.html'), png = path.join(tmp, name + '.png');
  fs.writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>${CSS}</style>${html}`);
  execFileSync(CHROME, ['--headless', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--user-data-dir=' + path.join(tmp, 'chrome'), '--virtual-time-budget=3000', `--window-size=${W},${H}`, '--screenshot=' + png, 'file:///' + page.replace(/\\/g, '/')], { stdio: 'ignore' });
  return png;
}
fs.mkdirSync(path.join(here, 'comparisons'), { recursive: true });
for (const v of VIDEOS.filter(v => v.file.startsWith(pick))) {
  const cards = v.cards.map(([s, html], i) => [s, image(`${v.file}-${i + 1}`, `<div class="card">${html}</div>`)]);
  const side = ([, label, sub]) => `<div><div class="label">${label}</div><div class="sub">${sub}</div></div>`;
  const frame = image(v.file + '-frame', `<div class="bar" style="top:22px">${side(v.left)}${side(v.right)}</div><div class="bar sub" style="bottom:12px"><div>${v.title}</div></div>`);
  if (only) continue;
  const input = [...cards.flatMap(([s, png]) => ['-loop', '1', '-framerate', String(FPS), '-t', String(s), '-i', png]), '-loop', '1', '-framerate', String(FPS), '-t', '20', '-i', frame, ...[v.left, v.right].flatMap(([f]) => ['-i', path.join(here, 'originals', f + '.mp4')])];
  const n = cards.length, still = i => `[${i}:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1`;
  const graph = [...cards.map((_, i) => still(i) + `[c${i}]`), still(n) + '[f]', `[f][${n + 1}:v]overlay=0:${TOP}:format=yuv420[l]`, `[l][${n + 2}:v]overlay=1920:${TOP}:format=yuv420,setsar=1[m]`, `${cards.map((_, i) => `[c${i}]`).join('')}[m]concat=n=${n + 1}:v=1:a=0[out]`].join(';');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...input, '-filter_complex', graph, '-map', '[out]', '-an', '-r', String(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', path.join(here, 'comparisons', v.file + '_comparison.mp4')], { stdio: 'inherit' });
  console.log(v.file, 'done');
}
if (only) console.log(tmp); else fs.rmSync(tmp, { recursive: true, force: true });
