// node analysis/archive-extract.mjs   the author's Claude Code session logs -> data/sessions.json
// Only useful on the machine that ran the experiments. Copies a fixed list of fields; everything else in the logs
// (account, organisation, email, local paths, request details) is left out. data/runs is only read.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..'), logs = path.join(os.homedir(), '.claude', 'projects');
const redact = s => s.replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+\.?/g, '[email removed]').replace(/[A-Za-z]:\\[^\n"]*?video-\w+/g, '[working directory removed]');
const file = {};
for (const d of fs.readdirSync(logs).filter(d => d.includes('video-'))) for (const f of fs.readdirSync(path.join(logs, d))) if (f.endsWith('.jsonl')) file[f.slice(0, -6)] = path.join(logs, d, f);

const sessions = {}, contexts = new Set();
for (const [study, dir] of [['main', 'data/runs'], ['followup', 'data/followup/runs']]) for (const f of fs.readdirSync(path.join(root, dir))) {
  const run = JSON.parse(fs.readFileSync(path.join(root, dir, f), 'utf8')), id = `${study}/${f.slice(0, -5)}`, log = file[run.turns[0].session_id];
  if (!log) { console.warn('no session log for', id); continue; }
  const lines = fs.readFileSync(log, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)), turns = [], context = [];
  let system = null;
  for (const l of lines) {
    if (l.type === 'attachment' && l.rendered) context.push(...l.rendered.map(r => redact(r.content)));
    if (l.type === 'attachment' && l.attachment.type === 'prompt_snapshot') system = l.attachment.systemPrompt.join('\n');
    if (l.type === 'user') turns.push({ prompt: redact(l.message.content), sent: l.timestamp, finished: null, model: null, effort: null, thinking: [], answer: '' });
    if (l.type !== 'assistant') continue;
    const t = turns.at(-1); Object.assign(t, { finished: l.timestamp, model: l.message.model, effort: l.effort ?? null });
    for (const c of l.message.content) {
      if (c.type === 'thinking') t.thinking.push({ text: c.thinking ? redact(c.thinking) : null, display: l.thinkingDisplay ?? null, duration_ms: l.thinkingDurationMs ?? null });
      if (c.type === 'text') t.answer += c.text;
    }
  }
  // The log must be the log of this run.
  if (turns.length !== run.turns.length || turns.some((t, i) => t.answer.trim() !== run.turns[i].result.trim())) throw new Error(id + ': session log and run record differ');
  contexts.add(context.join('\n\n'));
  sessions[id] = { system_prompt: system, claude_code: lines.find(l => l.type === 'assistant').version, turns: turns.map(({ answer, ...t }) => t) };
}
if (contexts.size !== 1) throw new Error('agents did not all get the same context: ' + contexts.size);
const text = JSON.stringify({ context_added_by_claude_code: [...contexts][0], sessions }, null, 1);
if (text.toLowerCase().includes(os.userInfo().username.toLowerCase()) || /[\w.+-]+@[\w-]+\.\w/.test(text)) throw new Error('personal data left, nothing written');
fs.writeFileSync(path.join(root, 'data', 'sessions.json'), text + '\n');
console.log(Object.keys(sessions).length, 'sessions written');
