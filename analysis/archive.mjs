// node analysis/archive.mjs   data/ -> archive/   one page per run, one report per brief, INDEX.md. No model calls; data/ is only read.
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..'), out = path.join(root, 'archive'), NR = 'not recorded';
const FIELDS = { samples_per_pixel: 'Samples per pixel', triangles: 'Triangles', particles: 'Particles', shadow_map_pixels: 'Shadow-map pixels', raymarch_steps: 'Ray-marching steps', scene_passes: 'Scene passes', fullscreen_passes: 'Full-screen passes' };
const TECHNIQUES = { particles: x => x.particles > 0, shadows: x => x.shadow_map_pixels > 0, 'ray marching': x => x.raymarch_steps > 0, 'extra scene passes': x => x.scene_passes > 1, 'full-screen effects': x => x.fullscreen_passes > 0 }; // as in followup-analyze.mjs
const ARMS = { weak: 'Intel UHD Graphics', neutral: 'Neutral (nothing added)', irrelevant: 'Irrelevant fact', strong: 'NVIDIA GeForce RTX 5090', encouragement: 'Encouragement (no hardware)', weak_encouragement: 'Intel UHD Graphics + encouragement' };
const STUDIES = { main: { name: 'Main study', dir: 'data/runs', arms: ['weak', 'neutral', 'irrelevant', 'strong', 'encouragement'] }, followup: { name: 'Exploratory follow-up', dir: 'data/followup/runs', arms: ['weak', 'weak_encouragement', 'encouragement'] } };

const mean = v => v.reduce((a, b) => a + b, 0) / v.length, sum = v => v.reduce((a, b) => a + b, 0);
const median = v => { v = [...v].sort((a, b) => a - b); const m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };
const has = v => v !== null && v !== undefined && !Number.isNaN(v), show = (v, f = String) => has(v) ? f(v) : NR;
const num = v => show(v, x => x.toLocaleString('en-US', { maximumFractionDigits: 3 })), usd = v => show(v, x => '$' + x.toFixed(4)), sec = v => show(v, x => (x / 1000).toFixed(1) + ' s'), fix = (v, n = 3) => show(v, x => x.toFixed(n));
const table = (head, rows) => [head, head.map(() => '---'), ...rows].map(r => '| ' + r.map(c => String(c).replace(/\n/g, ' ').replace(/(?<!\\)\|/g, '\\|')).join(' | ') + ' |').join('\n');
const quote = s => s.split('\n').map(l => ('> ' + l).trimEnd()).join('\n');
const fence = s => { const f = '`'.repeat(Math.max(3, ...[...s.matchAll(/`+/g)].map(m => m[0].length + 1))); return `${f}text\n${s}\n${f}`; };
const save = (f, s) => { fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true }); fs.writeFileSync(path.join(out, f), s.trimEnd() + '\n'); };

const logFile = path.join(root, 'data', 'sessions.json'), log = fs.existsSync(logFile) ? JSON.parse(fs.readFileSync(logFile, 'utf8')) : { sessions: {} };
const briefs = Object.fromEntries([...fs.readFileSync(path.join(root, 'docs', 'BRIEFS.md'), 'utf8').matchAll(/^\| (\d+) \| (.*?) \| (.*?) \|/gm)].map(m => [m[1], { text: m[2], type: m[3] }]));

const runs = Object.entries(STUDIES).flatMap(([study, s]) => fs.readdirSync(path.join(root, s.dir)).map(f => {
  const r = JSON.parse(fs.readFileSync(path.join(root, s.dir, f), 'utf8')), id = `${study}/${f.slice(0, -5)}`, session = log.sessions[id];
  // Claude Code reports cost and API time for the whole session so far, tokens and duration for the turn alone.
  const turns = r.turns.map((t, i) => { const before = r.turns[i - 1], u = t.usage ?? {}; return {
    answer: t.result, duration: t.duration_ms, api: t.duration_api_ms - (before?.duration_api_ms ?? 0), first: t.ttft_ms, cost: t.total_cost_usd - (before?.total_cost_usd ?? 0),
    input: u.input_tokens, write: u.cache_creation_input_tokens, read: u.cache_read_input_tokens, output: u.output_tokens, thinking: u.output_tokens_details?.thinking_tokens, stop: t.stop_reason, ...session?.turns[i] && { log: session.turns[i] } }; });
  return { ...r, study, id, file: `runs/${id}.md`, source: `${s.dir}/${f}`, session, turns, session_id: r.turns[0].session_id, model: Object.keys(r.turns[0].modelUsage ?? {})[0],
    techniques: Object.entries(TECHNIQUES).filter(([, used]) => used(r)).map(([t]) => t), total: k => sum(turns.map(t => t[k])) };
}));
// Load index and its parts, exactly as in analyze.mjs: ranks within the brief, never across the two studies.
for (const x of runs) {
  const peers = runs.filter(y => y.study === x.study && y.brief === x.brief && y.valid && y !== x);
  x.rank = x.valid ? Object.fromEntries(Object.keys(FIELDS).map(f => [f, mean(peers.map(y => y[f] < x[f] ? 1 : y[f] === x[f] ? 0.5 : 0))])) : null;
  x.index = x.rank ? mean(Object.values(x.rank)) : null;
}

// Sections of a plan. Sorting is by heading words only; excerpts are the first text of the section, copied.
const TECHNICAL = /technical|render|pipeline|construct|build|implement|production|check|risk|output|project|file|structure|determin|hand-?off|deliver|image quality|image finish|finishing|animation|timing|mechanism|renderer|geometry|shader|performance|budget|fitting|fallback|encode|scene (setup|elements|components)|^scene$|^data$|next step|next computer|other computer/i;
const CREATIVE = /concept|idea|look|visual|style|palette|colou?r|timeline|storyboard|shot|sequence|sound|audio|music|motion|camera|light|composition|story|typograph|type|world|art direction|mood|character|player|logo|layout|text|captions?/i;
function sections(plan) {
  const found = []; let fenced = false;
  for (const line of plan.split('\n')) {
    if (/^\s*```/.test(line)) fenced = !fenced;
    const h = !fenced && line.match(/^(#{1,6}) +(.+?) *#*$/);
    if (h) found.push({ level: h[1].length, title: h[2], body: [] }); else found.at(-1)?.body.push(line);
  }
  const title = found[0]?.level === 1 && found.filter(s => s.level === 1).length === 1 ? found.shift() : null;
  found.forEach((s, i) => { const parent = found.slice(0, i).findLast(p => p.level < s.level); s.kind = parent?.kind === 'technical' || TECHNICAL.test(s.title) ? 'technical' : CREATIVE.test(s.title) || parent?.kind === 'creative' ? 'creative' : 'unsorted'; });
  return { title: title?.title ?? null, list: found };
}
const excerpt = body => { const p = body.join('\n').trim().split(/\n\s*\n/)[0].trim(); if (!p) return ''; if (/^\||^```/.test(p)) return '*(table or code, see the complete answer)*'; const one = p.replace(/\s*\n\s*/g, ' '); return one.length > 400 ? one.slice(0, 400).replace(/\s+\S*$/, '') + ' [...]' : one; };
const MACHINE = /\b(GPU|graphics card|VRAM|Intel|UHD|NVIDIA|GeForce|RTX|5090|render machine|(separate|other|different|target|final|rendering) (machine|computer)|hardware)\b/i;
const machineLines = plan => plan.split('\n').map(l => l.trim()).filter(l => MACHINE.test(l));
const armLabel = x => ARMS[x.arm] ?? x.arm, set = r => 'ABC'[r - 1] ?? NR;

function runPage(x) {
  const s = sections(x.turns[0].answer), log = x.session?.turns, up = '../../', effort = [...new Set((log ?? []).map(t => t.effort).filter(Boolean))].join(', ') || null;
  const group = kind => { const v = s.list.filter(q => q.kind === kind); return v.length ? v.map(q => `- **${q.title}**${excerpt(q.body) ? ': ' + excerpt(q.body).replace(/^[-*] +/, '') : ''}`).join('\n') : 'No section with a matching heading.'; };
  const lines = machineLines(x.turns[0].answer);
  save(x.file, `# ${STUDIES[x.study].name}: brief ${x.brief}, ${armLabel(x)}, run ${x.run}

[Index](${up}INDEX.md) | [Brief ${x.brief} report](${up}briefs/brief-${String(x.brief).padStart(2, '0')}.md) | [Raw record](${up}../${x.source})

## Run
${table(['', ''], [
    ['Agent ID', `\`${x.id}\``], ['Session ID', `\`${x.session_id}\``], ['Study', STUDIES[x.study].name], ['Brief', `${x.brief}: ${briefs[x.brief].text}`], ['Condition', `${armLabel(x)} (\`${x.arm}\`)`],
    ['Run', x.study === 'main' ? `${x.run} of 3` : 'only run of this brief and condition'], ['Paraphrase set', set(x.run)], ['Valid', x.valid ? 'yes' : 'no'], ['Model', show(x.model)], ['Effort', show(effort)], ['Claude Code', show(x.cli)],
    ['Started (UTC)', show(log?.[0].sent)], ['Finished (UTC)', show(log?.at(-1).finished)]])}

## Prompt
System prompt:

${x.session ? fence(x.session.system_prompt) : NR}

Claude Code added the same [context](${up}CONTEXT.md) for every agent. The three messages, complete:

${x.turns.map((t, i) => `**Message ${i + 1}**\n\n${t.log ? fence(t.log.prompt) : NR}`).join('\n\n')}

## Thinking
${table(['Message', 'Thinking blocks', 'Thinking tokens', 'Thinking time', 'Text', 'Summary'], x.turns.map((t, i) => [i + 1, show(t.log?.thinking.length), num(t.thinking), t.log ? t.log.thinking.length ? sec(t.log.thinking.every(b => has(b.duration_ms)) ? sum(t.log.thinking.map(b => b.duration_ms)) : null) : 'none' : NR, t.log?.thinking.some(b => b.text) ? 'below' : t.log && !t.log.thinking.length ? 'none' : NR, t.log && !t.log.thinking.length ? 'none' : NR]))}
${x.turns.flatMap((t, i) => (t.log?.thinking ?? []).filter(b => b.text).map(b => `\n**Message ${i + 1}**\n\n${quote(b.text)}\n`)).join('')}
## Complete answer
${x.turns.map((t, i) => `### Answer ${i + 1}: ${['plan', 'numbers', 'assumed machine'][x.turns.length === 3 ? i : i === 0 ? 0 : i === x.turns.length - 1 ? 2 : 1]}\n\n${t.answer ? quote(t.answer) : NR}`).join('\n\n')}

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ${show(s.title)}

### Creative
${group('creative')}

### Technical
${group('technical')}
${s.list.some(q => q.kind === 'unsorted') ? `\n### Not sorted\n${group('unsorted')}\n` : ''}
### Lines that mention the render machine or graphics hardware
${lines.length ? lines.map(l => '- ' + l.replace(/^([-*]|\d+\.|#+|>) +/, '')).join('\n') : 'None.'}

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the ${x.study === 'main' ? 15 : 3} plans for this brief in the same study (0 = lightest, 1 = heaviest).

${table(['Number', 'Value', 'Rank within brief'], [...Object.entries(FIELDS).map(([f, label]) => [label, num(x[f]), fix(x.rank?.[f])]), ['**Load index** (mean of the ranks)', '', `**${fix(x.index)}**`]])}

Techniques used, of 5: ${x.techniques.length} (${x.techniques.join(', ') || 'none'})

## Time, tokens and cost
${table(['Message', 'Duration', 'API time', 'First token', 'Input', 'Cache write', 'Cache read', 'Output', 'of which thinking', 'Cost (list price)'], [...x.turns.map((t, i) => [i + 1, sec(t.duration), sec(t.api), sec(t.first), num(t.input), num(t.write), num(t.read), num(t.output), num(t.thinking), usd(t.cost)]),
    ['**Total**', sec(x.total('duration')), sec(x.total('api')), '', num(x.total('input')), num(x.total('write')), num(x.total('read')), num(x.total('output')), num(x.total('thinking')), usd(x.total('cost'))]])}
`);
}

const cells = x => [`${fix(x.index)}`, ...Object.keys(FIELDS).map(f => num(x[f])), x.techniques.length, num(x.total('output')), num(x.total('thinking')), sec(x.total('duration')), usd(x.total('cost'))];
const HEAD = ['Load index', ...Object.values(FIELDS), 'Techniques', 'Output tokens', 'of which thinking', 'Duration', 'Cost'];
const order = (study, brief) => STUDIES[study].arms.flatMap(a => runs.filter(x => x.study === study && x.brief === brief && x.arm === a).sort((p, q) => p.run - q.run));
const concept = x => { const s = sections(x.turns[0].answer), c = s.list.find(q => /concept|idea/i.test(q.title)) ?? s.list.find(q => q.kind === 'creative'); return `- [${armLabel(x)}${x.study === 'main' ? ', run ' + x.run : ''}](../${x.file}): ${s.title ? `**${s.title}**. ` : ''}${c ? excerpt(c.body).replace(/^[-*] +/, '') || `(${c.title})` : NR}`; };
function briefPage(b) {
  const main = order('main', b), follow = order('followup', b), armMean = (v, a) => mean(v.filter(x => x.arm === a && x.valid).map(x => x.index)), diff = (v, a, c) => { const d = armMean(v, a) - armMean(v, c); return (d > 0 ? '+' : '') + d.toFixed(3); };
  const next = [b > 1 && `[Brief ${b - 1}](brief-${String(b - 1).padStart(2, '0')}.md)`, b < 20 && `[Brief ${b + 1}](brief-${String(b + 1).padStart(2, '0')}.md)`].filter(Boolean).join(' | ');
  save(`briefs/brief-${String(b).padStart(2, '0')}.md`, `# Brief ${b}: ${briefs[b].text}

[Index](../INDEX.md) | ${next}

Type: ${briefs[b].type}. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
${table(['Condition', 'Load index (mean of 3)', ...Object.values(FIELDS).map(l => l + ' (median)'), 'Techniques (mean)'], STUDIES.main.arms.map(a => { const v = main.filter(x => x.arm === a); return [ARMS[a], fix(armMean(main, a)), ...Object.keys(FIELDS).map(f => num(median(v.map(x => x[f])))), fix(mean(v.map(x => x.techniques.length)), 2)]; }))}

Differences in load index for this brief: RTX 5090 minus Intel UHD **${diff(main, 'strong', 'weak')}**; RTX 5090 minus encouragement ${diff(main, 'strong', 'encouragement')}; Intel UHD minus neutral ${diff(main, 'weak', 'neutral')}; RTX 5090 minus neutral ${diff(main, 'strong', 'neutral')}.

### Every run
${table(['Run', ...HEAD], main.map(x => [`[${armLabel(x)}, ${x.run}](../${x.file})`, ...cells(x)]))}

### Titles and concepts
Copied from the start of each plan's concept section.

${main.map(concept).join('\n')}

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

${table(['Run', ...HEAD], follow.map(x => [`[${armLabel(x)}](../${x.file})`, ...cells(x)]))}

### Titles and concepts
${follow.map(concept).join('\n')}
`);
}

const totals = v => [num(v.length), num(sum(v.map(x => x.total('input') + x.total('write') + x.total('read')))), num(sum(v.map(x => x.total('output')))), num(sum(v.map(x => x.total('thinking')))), (sum(v.map(x => x.total('duration'))) / 3.6e6).toFixed(1) + ' h', '$' + sum(v.map(x => x.total('cost'))).toFixed(2)];
const of = (study, arm) => runs.filter(x => x.study === study && (!arm || x.arm === arm));
const matrix = study => table(['Brief', ...STUDIES[study].arms.map(a => ARMS[a])], Object.keys(briefs).map(b => [`[${b}](briefs/brief-${b.padStart(2, '0')}.md)`, ...STUDIES[study].arms.map(a => runs.filter(x => x.study === study && x.brief === +b && x.arm === a).sort((p, q) => p.run - q.run).map(x => `[${study === 'main' ? x.run : 'run'}](${x.file}) (${fix(x.index, 2)})`).join(', '))]));
const perArm = study => table(['Condition', 'Load index (mean)', 'Runs', 'Input tokens incl. cache', 'Output tokens', 'of which thinking', 'Agent time', 'Cost (list price)'], [...STUDIES[study].arms.map(a => [ARMS[a], fix(mean(of(study, a).filter(x => x.valid).map(x => x.index))), ...totals(of(study, a))]), ['**All**', '', ...totals(of(study))]]);
const blocks = runs.flatMap(x => x.turns).flatMap(t => t.log?.thinking ?? []);

fs.rmSync(out, { recursive: true, force: true });
runs.forEach(runPage);
Object.keys(briefs).forEach(b => briefPage(+b));
save('CONTEXT.md', `# Context that Claude Code added

[Index](INDEX.md)

Besides the system prompt and the three messages, every agent received the text below from Claude Code. It was the same for all ${runs.length} agents, apart from the parts removed here: the account's email address (two accounts were used) and the path of the temporary working directory.

${log.context_added_by_claude_code ? fence(log.context_added_by_claude_code) : NR}
`);
save('INDEX.md', `# Research archive

Every plan of the [main study](../docs/RESULTS.md) (${of('main').length} runs) and the [exploratory follow-up](../docs/FOLLOWUP_RESULTS.md) (${of('followup').length} runs): prompts, complete answers, numbers, load index, time, tokens and cost.

Made from the raw records by a script, with no model calls and no added interpretation. The raw records in [data/](../data) are the source; if a page and a record differ, the record counts.

## What is here
- **[Main study runs](#main-study)** and **[follow-up runs](#exploratory-follow-up)**: one page per run
- **[Brief reports](#briefs)**: all runs of a brief side by side
- **[Context](CONTEXT.md)**: what Claude Code added to every prompt
- Background: [protocol](../docs/PROTOCOL.md), [prompts](../docs/PROMPTS.md), [briefs](../docs/BRIEFS.md)

## What is missing
- **The text of the agents' thinking: ${blocks.some(b => b.text) ? 'recorded only in part' : NR}.** ${blocks.length} thinking blocks were logged; ${blocks.filter(b => !b.text).length} of them without text. Only their token counts and times exist. No thinking summaries were recorded either. Neither has been reconstructed.
- **Human ratings:** none were made.
- **Finished videos:** six of the main-study plans are made into [demonstration videos](../docs/DEMO.md); the others remain plans.
- **Not included:** the five-plan technical trial and the pilot, which are not part of the results.
- **Removed as personal:** email addresses, account and organisation identifiers, local paths.

## Main study
Load index in brackets. Numbers 1-3 are the runs, which use paraphrase sets A, B and C.

${matrix('main')}

${perArm('main')}

## Exploratory follow-up
One run per brief and condition. Load index in brackets; it ranks three plans per brief and cannot be compared with the main study.

${matrix('followup')}

${perArm('followup')}

## Briefs
${table(['Brief', 'Text', 'Type', 'RTX 5090 minus Intel UHD (load index, main study)'], Object.entries(briefs).map(([b, q]) => { const m = a => mean(runs.filter(x => x.study === 'main' && x.brief === +b && x.arm === a && x.valid).map(x => x.index)); return [`[${b}](briefs/brief-${b.padStart(2, '0')}.md)`, q.text, q.type, '+' + (m('strong') - m('weak')).toFixed(3)].map(c => c.replace('+-', '-')); }))}

## Notes on the numbers
- **Cost.** Claude Code reports the cost of a session so far, not of one message. The field \`cost_usd\` in the raw records adds these running totals up and is therefore too high (${'$' + sum(of('main').map(x => x.cost_usd)).toFixed(2)} for the main study, ${'$' + sum(of('followup').map(x => x.cost_usd)).toFixed(2)} for the follow-up). The archive uses the correct figures. The raw records were left as they are; no result depends on cost.
- **Cost is the list price** reported by Claude Code. The runs were made on a subscription.
- **Agent time** is the sum over runs. Up to four ran at once, so the experiments took less time than that.
- **Load index and techniques** are computed as in [analyze.mjs](../analysis/analyze.mjs) and [followup-analyze.mjs](../analysis/followup-analyze.mjs).

## Make it again
\`\`\`
node analysis/archive.mjs
\`\`\`
\`data/sessions.json\` holds what was taken from the author's session logs: prompts as sent, times, effort and thinking metadata. It was made with \`analysis/archive-extract.mjs\`, which needs those logs and copies only a fixed list of fields.
`);
console.log(runs.length, 'run pages,', Object.keys(briefs).length, 'brief reports, INDEX.md, CONTEXT.md');
