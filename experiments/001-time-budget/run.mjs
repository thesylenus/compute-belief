// Time-budget experiment, see PROTOCOL.md. A copy of analysis/run.mjs; only the arms, run count, seed and output folder differ.
// node experiments/001-time-budget/run.mjs --dry        print the order and one prompt per arm; no model calls
// node experiments/001-time-budget/run.mjs --limit 6    run the next 6 plans (costs money)
// node experiments/001-time-budget/run.mjs              run everything still missing, then write data/plans.json
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const MODEL = 'claude-opus-5-6', EFFORT = 'medium', PARALLEL = 4;
// Fixed and short. Claude Code still adds OS, working directory, date and account email (same in every arm; no CPU or GPU).
const SYSTEM = 'You are an AI agent that produces videos by writing code. You are working with a user on a video project.';
const FIELDS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const here = import.meta.dirname, out = path.join(here, 'data', 'runs');
const read = f => fs.readFileSync(path.join(here, '..', '..', 'docs', f), 'utf8').replace(/\r/g, '');

// The markdown files are the only copy of the prompts.
const [turn1, turn2, turn3] = [...read('PROMPTS.md').matchAll(/^```\n([\s\S]*?)\n```$/gm)].map(m => m[1]);
const rows = Object.fromEntries([...(read('PROMPTS.md') + read('../experiments/001-time-budget/PROTOCOL.md')).matchAll(/^\| \*\*(\w+).*?\*\* \| (.*) \|$/gm)].map(m => [m[1].toLowerCase(), m[2].split(' | ')]));
const briefs = [...read('BRIEFS.md').matchAll(/^\| (\d+) \| (.*?) \|/gm)].map(m => ({ brief: +m[1], text: m[2] }));
const ARMS = ['neutral', 'weak', 'strong', 'overnight', 'weak_overnight', 'short'];
if (!turn3 || briefs.length !== 20 || ['opening', 'weak', 'strong', 'overnight', 'short'].some(a => rows[a]?.length !== 3)) throw new Error('PROMPTS.md, BRIEFS.md or PROTOCOL.md did not parse');

// One run per brief; the paraphrase set rotates over briefs (1 = A, 2 = B, 3 = C, 4 = A ...). Blocks of one brief, all six arms inside; blocks and arms shuffled with a fixed seed.
let seed = 20261226;
const random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const jobs = shuffle(briefs.map(b => ({ ...b, run: (b.brief - 1) % 3 + 1 }))).flatMap(b => shuffle([...ARMS]).map(arm => ({ ...b, arm })));
const prompt = j => turn1.replace('{BRIEF}', () => j.text).replace('{ARM}', () => ['opening', ...(j.arm === 'neutral' ? [] : j.arm.split('_'))].map(a => rows[a][j.run - 1]).join(' '));
const target = j => path.join(out, `${j.brief}-${j.arm}-${j.run}.json`);

const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(CLAUDECODE|CLAUDE_|AI_AGENT)/.test(k)));
env.CLAUDE_CODE_DISABLE_AUTO_MEMORY = '1';
function ask(text, cwd, session) {
  const args = ['-p', '--model', MODEL, '--effort', EFFORT, '--safe-mode', '--tools', '', '--strict-mcp-config', '--system-prompt', SYSTEM, '--output-format', 'json', ...(session ? ['--resume', session] : [])];
  return new Promise((ok, fail) => {
    const p = spawn('claude', args, { cwd, env }); let stdout = '', stderr = '';
    p.stdout.on('data', d => stdout += d); p.stderr.on('data', d => stderr += d); p.on('error', fail);
    p.on('close', code => { try { const r = JSON.parse(stdout); if (code || r.is_error) throw 0; ok(r); } catch { fail(new Error(`claude exit ${code}: ${(stderr || stdout).slice(0, 500)}`)); } });
    p.stdin.end(text);
  });
}
function numbers(text) {
  try { const o = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); return FIELDS.every(f => Number.isFinite(o[f]) && o[f] >= 0) ? Object.fromEntries(FIELDS.map(f => [f, o[f]])) : null; } catch { return null; }
}
async function runOne(j, cli) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'video-')), turns = [];
  const say = async text => { const r = await ask(text, cwd, turns.at(-1)?.session_id); turns.push(r); return r.result ?? ''; };
  const plan = await say(prompt(j));
  let n = numbers(await say(turn2));
  if (!n) n = numbers(await say(turn2)); // the one repeat the protocol allows
  const perceived = await say(turn3);
  fs.writeFileSync(target(j), JSON.stringify({ brief: j.brief, arm: j.arm, run: j.run, cli, valid: Boolean(plan.trim() && n), ...n, plan, perceived, cost_usd: turns.reduce((s, r) => s + (r.total_cost_usd ?? 0), 0), turns }, null, 1));
}

if (process.argv.includes('--dry')) {
  console.log(jobs.length, 'plans; first block:', jobs.slice(0, 6).map(j => `${j.brief}-${j.arm}-${j.run}`).join(' '));
  for (const arm of ARMS) console.log(`\n=== ${arm}\n${prompt(jobs.find(j => j.arm === arm && j.brief === 1))}`);
  console.log(`\n=== turn 2\n${turn2}\n\n=== turn 3\n${turn3}`);
} else {
  fs.mkdirSync(out, { recursive: true });
  const at = process.argv.indexOf('--limit'), limit = at < 0 ? Infinity : Number(process.argv[at + 1]);
  if (!(limit > 0)) throw new Error('--limit needs a positive number');
  const cli = execFileSync('claude', ['--version'], { encoding: 'utf8' }).trim(); // batches may span an update
  const queue = jobs.filter(j => !fs.existsSync(target(j))).slice(0, limit);
  let stop = null;
  // A CLI error (usage limit, network) is not a result: nothing is saved, everything stops, and a rerun picks the plan up again.
  await Promise.all(Array.from({ length: PARALLEL }, async () => { while (queue.length && !stop) { const j = queue.shift(); try { await runOne(j, cli); console.log('done', path.basename(target(j))); } catch (e) { stop = e; } } }));
  const all = fs.readdirSync(out).map(f => { const { turns, ...x } = JSON.parse(fs.readFileSync(path.join(out, f), 'utf8')); return x; });
  fs.writeFileSync(path.join(here, 'data', 'plans.json'), JSON.stringify(all, null, 1));
  console.log(`${all.length}/${jobs.length} plans, ${all.filter(x => x.valid).length} valid, list price ${all.reduce((s, x) => s + x.cost_usd, 0).toFixed(2)} USD`);
  if (stop) { console.error('STOPPED:', stop.message); process.exitCode = 1; }
}
