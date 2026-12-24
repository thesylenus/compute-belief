// Agents write the six demonstration scenes, see docs/DEMO.md. Run "npm install" in demo/ first.
// node demo/build.mjs --dry            print the first prompt; no model calls
// node demo/build.mjs [2-weak ...]     build the scenes still missing, or only those named (costs money)
// node demo/build.mjs --repair 2-weak  send the last test error back to that agent, at most three times (costs money)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const MODEL = 'claude-opus-5-6', EFFORT = 'medium', REPAIRS = 3;
const SYSTEM = 'You are an AI agent that produces videos by writing code. You are working with a user on a video project.'; // as in analysis/run.mjs
const IDS = [2, 7, 12].flatMap(b => ['weak', 'strong'].map(a => `${b}-${a}`));
const here = import.meta.dirname, root = path.join(here, '..'), three = path.join(here, 'node_modules', 'three');
const read = f => fs.readFileSync(path.join(root, 'docs', f), 'utf8').replace(/\r/g, '');
const folder = id => path.join(here, 'videos', id), state = id => path.join(here, 'state', id + '.json'); // state holds local paths, not published
const load = f => JSON.parse(fs.readFileSync(f, 'utf8')), save = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o, null, 1)); };

function prompt(id) {
  const [brief, arm] = id.split('-'), set = 0; // run 1 = paraphrase set A
  const turn1 = read('PROMPTS.md').match(/^```\n([\s\S]*?)\n```$/m)[1], cut = turn1.indexOf('\n\nIn this step, write only');
  const row = name => read('PROMPTS.md').match(new RegExp(`^\\| \\*\\*${name}.*?\\*\\* \\| (.*) \\|$`, 'm'))[1].split(' | ')[set];
  const text = read('BRIEFS.md').match(new RegExp(`^\\| ${brief} \\| (.*?) \\|`, 'm'))[1], { plan } = load(path.join(root, 'data', 'runs', `${id}-1.json`));
  if (cut < 0) throw new Error('PROMPTS.md did not parse');
  return `${turn1.slice(0, cut).replace('{BRIEF}', () => text).replace('{ARM}', () => row('Opening') + ' ' + row(arm === 'weak' ? 'Weak' : 'Strong'))}

This is your plan for the video:

<plan>
${plan}
</plan>

Now write the video. Put index.html and any other files it needs in the current folder.
- Three.js 0.188.0 is in lib/three (build/three.module.js, examples/jsm). One font family is in lib/fonts (Lato-Regular.ttf, Lato-Bold.ttf). Nothing else is installed, and the page has no network access.
- Draw on one canvas with id="video", 1920x1080, with preserveDrawingBuffer: true.
- When everything is loaded, set window.renderFrame to an async function that takes a frame number from 0 to 479 and draws that finished frame on the canvas before it resolves. The same number must always give the same image.
- The page must not check which GPU or machine it runs on, and must not stop or change its settings because of it.
- No sound is needed. Capturing the frames, encoding and the final render are done for you. You cannot run anything here.
Finish without asking questions.`;
}

const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(CLAUDECODE|CLAUDE_|AI_AGENT)/.test(k)));
env.CLAUDE_CODE_DISABLE_AUTO_MEMORY = '1';
function ask(text, cwd, session) {
  const args = ['-p', '--model', MODEL, '--effort', EFFORT, '--safe-mode', '--restricted', '--tools', 'Read,Write,Edit', '--permission-mode', 'acceptEdits', '--permission-prompts', 'none', '--strict-mcp-config', '--system-prompt', SYSTEM, '--output-format', 'json', ...(session ? ['--resume', session] : [])];
  return new Promise((ok, fail) => {
    const p = spawn('claude', args, { cwd, env }); let stdout = '', stderr = '';
    p.stdout.on('data', d => stdout += d); p.stderr.on('data', d => stderr += d); p.on('error', fail);
    p.on('close', code => { try { const r = JSON.parse(stdout); if (code || r.is_error) throw 0; ok(r); } catch { fail(new Error(`claude exit ${code}: ${(stderr || stdout).slice(0, 500)}`)); } });
    p.stdin.end(text);
  });
}
async function turn(id, text, s) {
  const r = await ask(text, s.cwd, s.session);
  fs.mkdirSync(folder(id), { recursive: true });
  fs.rmSync(path.join(folder(id), 'scene'), { recursive: true, force: true });
  fs.cpSync(s.cwd, path.join(folder(id), 'scene'), { recursive: true, filter: f => path.relative(s.cwd, f).split(path.sep)[0] !== 'lib' });
  fs.rmSync(path.join(folder(id), 'test.json'), { force: true }); // belongs to the previous version
  save(state(id), { ...s, session: r.session_id });
  const f = path.join(folder(id), 'agent.json'), log = fs.existsSync(f) ? load(f) : [];
  save(f, [...log, { sent: text, answer: r.result, minutes: +(r.duration_ms / 60000).toFixed(1), cost_usd: r.total_cost_usd }]);
  console.log(id, 'written', (r.total_cost_usd ?? 0).toFixed(2), 'USD', fs.existsSync(path.join(folder(id), 'scene', 'index.html')) ? '' : 'NO index.html');
}

const args = process.argv.slice(2), named = args.filter(a => !a.startsWith('--'));
if (named.some(id => !IDS.includes(id))) throw new Error('videos are: ' + IDS.join(' '));
if (args.includes('--dry')) console.log(prompt(named[0] ?? IDS[0]));
else if (args.includes('--repair')) {
  for (const id of named) {
    const test = load(path.join(folder(id), 'test.json')), done = load(path.join(folder(id), 'agent.json')).length - 1;
    if (test.ok || !test.error) { console.log(id, 'has no error to repair'); continue; }
    if (done >= REPAIRS) { console.log(id, 'has used all repairs: report it as failed'); continue; }
    await turn(id, 'The page failed with this error:\n\n' + test.error, load(state(id)));
  }
} else {
  if (!fs.existsSync(three)) throw new Error('run "npm install" in demo/ first');
  await Promise.all((named.length ? named : IDS).filter(id => !fs.existsSync(folder(id))).map(async id => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'video-'));
    for (const d of ['build', 'examples/jsm']) fs.cpSync(path.join(three, d), path.join(cwd, 'lib', 'three', d), { recursive: true });
    fs.cpSync(path.join(here, 'fonts'), path.join(cwd, 'lib', 'fonts'), { recursive: true });
    await turn(id, prompt(id), { cwd });
  }));
}
