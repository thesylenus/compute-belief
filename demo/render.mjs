// Tests and renders the scenes on one Colab GPU session, see docs/DEMO.md. Uses compute units; the session is always closed at the end.
// COLAB=<path to the colab CLI> node demo/render.mjs test|render [2-weak ...] [--gpu T4]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';

const SESSION = 'compute-belief-demo', FAR = '/content/demo', HOURS = 3, here = import.meta.dirname;
const args = process.argv.slice(2), mode = args.shift(), g = args.indexOf('--gpu'), GPU = g < 0 ? 'T4' : args.splice(g, 2)[1];
if (!['test', 'render'].includes(mode) || !process.env.COLAB) throw new Error('usage: COLAB=<cli> node demo/render.mjs test|render [ids] [--gpu T4]');
const dir = id => path.join(here, 'videos', id), json = f => JSON.parse(fs.readFileSync(f, 'utf8')), PARTS = ['000', '120', '240', '360'];
const tested = id => fs.existsSync(path.join(dir(id), 'test.json')) && json(path.join(dir(id), 'test.json')).ok;
const ids = (args.length ? args : fs.readdirSync(path.join(here, 'videos'))).filter(id => fs.existsSync(path.join(dir(id), 'scene'))).filter(id => mode === 'test' ? !fs.existsSync(path.join(dir(id), 'test.json')) : tested(id) && !fs.existsSync(path.join(dir(id), 'video.mp4')));
if (!ids.length) { console.log('nothing to do'); process.exit(); }

const wait = ms => new Promise(r => setTimeout(r, ms));
const once = (a, ms) => new Promise((ok, fail) => execFile(process.env.COLAB, a, { timeout: ms, windowsHide: true, maxBuffer: 1 << 24 }, (e, out, err) => e ? fail(new Error(`colab ${a[0]}: ${(out + err).replace(/(token|code|key)=[^&\s]+/gi, '$1=***').slice(-800) || e.message}`)) : ok(out + err)));
const cli = async (a, ms = 90000) => { for (const pause of [3000, 10000, 0]) try { return await once(a, ms); } catch (e) { if (!pause) throw e; await wait(pause); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'demo-'));
const python = (name, code) => { const f = path.join(tmp, name); fs.writeFileSync(f, code); return cli(['exec', '-s', SESSION, '-f', f], 60000); };
const close = () => once(['stop', '-s', SESSION], 60000).then(() => console.log('session closed'), e => console.error('COULD NOT CLOSE THE SESSION, run: colab stop -s ' + SESSION + '\n' + e.message));
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, async () => { await close(); process.exit(130); });

if ((await cli(['sessions'])).includes(SESSION)) throw new Error(SESSION + ' is already open');
try {
  await once(['new', '-s', SESSION, '--gpu', GPU], 600000);
  console.log(GPU, 'session open:', mode, ids.join(' '));
  await python('dir.py', `import os; os.makedirs('${FAR}/scenes', exist_ok=True)`);
  const all = execFileSync('tar', ['-czf', '-', ...ids.map(id => id + '/scene')], { cwd: path.join(here, 'videos'), maxBuffer: 1 << 28 }), files = [path.join(here, 'remote.py')];
  fs.writeFileSync(path.join(tmp, 'setup.sh'), fs.readFileSync(path.join(here, 'setup.sh'), 'utf8').replace(/\r/g, '')); files.push(path.join(tmp, 'setup.sh'));
  for (let i = 0, k = 0; i < all.length; i += 4 << 20, k++) { const f = path.join(tmp, 'part_' + String(k).padStart(3, '0')); fs.writeFileSync(f, all.subarray(i, i + (4 << 20))); files.push(f); }
  await python('fonts.py', `import os; os.makedirs('${FAR}/fonts', exist_ok=True)`);
  for (const f of fs.readdirSync(path.join(here, 'fonts'))) await cli(['upload', '-s', SESSION, path.join(here, 'fonts', f), `${FAR}/fonts/${f}`]);
  for (const f of files) await cli(['upload', '-s', SESSION, f, `${FAR}/${path.basename(f)}`]);
  const unpack = 'cat part_* | tar xz -C scenes && for d in scenes/*; do mv $d/scene/* $d/; done';
  const jobs = ids.map(id => `timeout ${HOURS * 3600} python remote.py ${mode} ${id}; echo DONE ${id} $?`).join('; ');
  await python('start.py', `import subprocess\nsubprocess.Popen("(cd ${FAR} && ${unpack} && bash setup.sh && (${jobs})) > ${FAR}/log 2>&1; echo EXIT $? >> ${FAR}/log", shell=True, executable='/bin/bash', start_new_session=True)\n`);
  const get = async (name, to) => { await cli(['download', '-s', SESSION, `${FAR}/out/${name}`, to + '.tmp'], 300000); fs.renameSync(to + '.tmp', to); };
  const end = Date.now() + (20 + ids.length * HOURS * 60) * 60000;
  for (let shown = 0, over = false; !over;) {
    await wait(10000);
    if (Date.now() > end) throw new Error('time is up');
    const s = await python('status.py', `import glob, os\nprint('READY', *[os.path.basename(x) for x in glob.glob('${FAR}/out/*') if '.tmp' not in x])\nprint(open('${FAR}/log', errors='replace').read())`);
    const log = s.split(/\r?\n/).filter(x => /^(\d+-\w+ |DONE|EXIT|Chrome)/.test(x)); log.slice(shown).forEach(x => console.log(x)); shown = log.length;
    const ready = (s.match(/^READY(.*)$/m)?.[1] ?? '').trim().split(' ').filter(Boolean);
    for (const f of ready) { const [, id, rest] = f.match(/^(\d+-[a-z]+)[-.](.+)$/) ?? []; if (!id) continue; const to = path.join(dir(id), rest); if (!fs.existsSync(to) && !(mode === 'render' && rest === 'test.json')) await get(f, to); }
    over = /^EXIT \d+/m.test(s);
    if (over && !/^DONE/m.test(s)) throw new Error('setup failed:\n' + s.slice(-1500));
  }
} finally { await close(); fs.rmSync(tmp, { recursive: true, force: true }); }

if (mode === 'render') for (const id of ids) {
  const parts = PARTS.map(p => path.join(dir(id), `p${p}.mp4`));
  if (!parts.every(fs.existsSync)) { console.log(id, 'unfinished:', parts.filter(fs.existsSync).length, 'of 4 parts'); continue; }
  const list = path.join(dir(id), 'parts.txt'); fs.writeFileSync(list, parts.map(p => `file '${path.basename(p)}'\n`).join(''));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', list, '-c', 'copy', '-movflags', '+faststart', path.join(dir(id), 'video.mp4')]);
  const t = PARTS.map(p => json(path.join(dir(id), `p${p}.json`)));
  fs.writeFileSync(path.join(dir(id), 'render.json'), JSON.stringify({ gpu: t[0].gpu, minutes: +(t.reduce((s, x) => s + x.seconds, 0) / 60).toFixed(1) }, null, 1));
  for (const f of [list, ...parts, ...PARTS.map(p => path.join(dir(id), `p${p}.json`))]) fs.rmSync(f);
  console.log(id, 'video.mp4 ready');
}
