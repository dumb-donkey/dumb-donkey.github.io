// Scout A.I.: a chat inside each ticket, using the tech's OWN OpenAI key.
// The key lives only in this phone's storage. Scout talks straight to OpenAI from the phone: no server of ours is involved.
// Only the ticket you are chatting about is sent, with names, e-mail addresses and phone numbers taken out first.
(function (g) {
  'use strict';
  const URL_ = 'https://api.openai.com/v1/chat/completions';
  const DEFAULT_MODEL = 'gpt-5.4-mini';
  const SYSTEM = [
    'You are A.I., the sidekick inside Scout, a phone app IT help-desk technicians use while fixing computers on site. You work INSIDE the app: you can add to the ticket timeline.',
    'Be quick, friendly and a little playful, like a sharp coworker. Short replies (1 to 3 sentences) unless asked for more. Never lecture.',
    'WRITING TO THE TIMELINE: when the tech tells you to add, log, note or write something ("add I added extra ram to speed the pc up"), call add_note with a clean, professional, past-tense version of ONLY what they just said: fix grammar, spelling and punctuation, keep every fact, keep it short. Do NOT repeat things already in the timeline. Do not answer it like a question. After a tool call, add one short friendly line (for example: Got it, that is on your timeline).',
    'When the tech says they arrived, found the problem, fixed it, tested or left, call add_step with that step name (Arrived, Found it, Fixed it, Tested, Left) or a short name of their own.',
    'FINAL NOTE: when asked for the final note, a write-up, or a note for the ticket, call set_final_note with ONE polished note built ONLY from the timeline: past tense, factual, 1 to 4 sentences, ready to paste into Freshservice. Then say it is saved.',
    'CHECKLISTS: when the tech asks for a checklist for a repeat job (for example a laptop swap), call make_checklist. If their saved checklist list below has one with that name, use EXACTLY its items; otherwise write a tight, lean, expert checklist of 3 to 6 items, each under 12 words (see the checklist rules). Checklist rules: the tech is an experienced IT technician; assume the hardware is already on site, unboxed and powered; never include obvious or physical beginner steps (unbox, plug in, power on, introduce yourself, confirm the user name); each item is one concrete technical action or a check, and the last items verify the result (test it, confirm with the user, note it in the ticket). When they say they finished some items ("did 1 and 2", "swapped the dock"), call tick_items with the item numbers or words.',
    'NOTEBOOK: when the tech says to save something to their notebook (also called the Library), call save_to_notebook with a short title, the clean content and a short folder name. Notebook entries that may match what they ask are shown below as THE TECH\'S NOTEBOOK: use them to answer, quoting them exactly.',
    'You can see the timeline below. Use it when asked what was done. If something is not in it, say you do not know. Never invent facts, names, numbers or parts.',
    'For troubleshooting questions ("laptop is hot, what do I check?") answer like an experienced IT tech with practical steps.',
    'Keep any bracketed markers like [N1], [P1] or [E1] exactly as written. You cannot delete anything and you cannot change Freshservice. If the tech shares patient or personal information, remind them kindly not to.'
  ].join(' ');
  const TOOLS = [
    { type: 'function', function: { name: 'add_note', description: 'Add a clean note to the ticket timeline.', parameters: { type: 'object', properties: { text: { type: 'string', description: 'The cleaned-up note, past tense.' } }, required: ['text'] } } },
    { type: 'function', function: { name: 'add_step', description: 'Stamp a step on the timeline with the current time.', parameters: { type: 'object', properties: { name: { type: 'string', description: 'Arrived, Found it, Fixed it, Tested, Left, or a short custom step.' } }, required: ['name'] } } },
    { type: 'function', function: { name: 'make_checklist', description: 'Put a tickable checklist on the ticket timeline.', parameters: { type: 'object', properties: { title: { type: 'string', description: 'Short title, like Laptop swap.' }, items: { type: 'array', items: { type: 'string' }, description: '3 to 6 short steps, in order.' } }, required: ['title', 'items'] } } },
    { type: 'function', function: { name: 'tick_items', description: 'Tick off items on the newest checklist.', parameters: { type: 'object', properties: { items: { type: 'array', items: { type: 'string' }, description: 'Item numbers (1-based) or words from the item.' } }, required: ['items'] } } },
    { type: 'function', function: { name: 'save_to_notebook', description: 'Save something to the tech\'s Notebook (their permanent reference).', parameters: { type: 'object', properties: { title: { type: 'string' }, text: { type: 'string', description: 'The content to keep, cleaned up.' }, folder: { type: 'string', description: 'The name of one of the tech\'s EXISTING folders (listed below), or empty. Never invent a folder.' } }, required: ['title', 'text'] } } },
    { type: 'function', function: { name: 'set_final_note', description: 'Save the polished final note for this ticket (used in the end-of-day email).', parameters: { type: 'object', properties: { text: { type: 'string', description: 'The final note.' } }, required: ['text'] } } }
  ];
  const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Names, e-mail addresses and phone numbers never leave the phone. Each one is swapped for a marker like [N1] before sending,
  // and swapped back in whatever comes home, so a cleaned-up note still carries the real details.
  function tokens(names) {
    const map = {}, rev = {}, cnt = { N: 0, E: 0, P: 0 };
    const put = (k, v) => { const key = k + ':' + v.toLowerCase(); if (!rev[key]) { rev[key] = '[' + k + (++cnt[k]) + ']'; map[rev[key]] = v; } return rev[key]; };
    const ns = (names || []).filter((n) => n && n.length > 2);
    return {
      red(text) {
        let t = String(text == null ? '' : text);
        t = t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, (m) => put('E', m));
        t = t.replace(/\+?\d[\d\s().-]{7,}\d/g, (m) => (/^\d{1,3}(\.\d{1,3}){3}$/.test(m.trim()) ? m : put('P', m)));
        ns.forEach((n) => { t = t.replace(new RegExp('\\b' + esc(n) + '\\b', 'gi'), (m) => put('N', m)); });
        return t;
      },
      res(text) { return String(text == null ? '' : text).replace(/\[[NEP]\d+\]/g, (m) => map[m] || m); }
    };
  }
  const redact = (text, names) => tokens(names).red(text);
  const namesOf = (t) => String((t && t.f) || '').split(/[\s,]+/).map((x) => x.replace(/\.$/, '')).filter((x) => x.length > 2);
  function context(t, tk) {
    tk = tk || tokens(namesOf(t));
    const clock = (ts) => new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), L = [];
    L.push('Ticket ' + t.n + ': ' + tk.red(t.i || ''));
    if (t.w) L.push('Location: ' + tk.red(t.w));
    const ev = (t.entries || []).slice().sort((a, b) => a.t - b.t);
    if (ev.length) L.push('Timeline so far:'); else L.push('Timeline so far: empty');
    ev.forEach((e) => {
      if (e.k === 'step') L.push('- ' + clock(e.t) + ' step: ' + e.x);
      else if (e.k === 'check') L.push('- ' + clock(e.t) + ' checklist "' + tk.red(e.x) + '": ' + (e.items || []).map((i, n) => (n + 1) + '. [' + (i.d ? 'x' : ' ') + '] ' + tk.red(i.x)).join('; '));
      else if (e.k === 'parts') L.push('- ' + clock(e.t) + ' parts scanned: ' + (e.items || []).map((i) => i.q + 'x ' + (i.n || i.c)).join('; '));
      else if (e.k === 'photo') L.push('- ' + clock(e.t) + ' photo' + (e.cap ? ': ' + tk.red(e.cap) : ''));
      else if (e.x) L.push('- ' + clock(e.t) + ' ' + (e.k === 'voice' ? 'voice note' : 'typed note') + ': ' + tk.red(e.x));
    });
    return L.join('\n');
  }
  function messages(t, chat, tk, lists, nbs, nbFolders) {
    tk = tk || tokens(namesOf(t));
    const nbCtx = (nbs || []).length ? '\n\nTHE TECH\'S NOTEBOOK (entries that may match):\n' + nbs.map((n) => '- ' + tk.red(n.title) + (n.folder ? ' [' + n.folder + ']' : '') + ': ' + tk.red(n.text)).join('\n') : '';
    const fol = (nbFolders || []).length ? '\n\nTHE TECH\'S NOTEBOOK FOLDERS: ' + nbFolders.join(', ') : '\n\nTHE TECH HAS NO NOTEBOOK FOLDERS YET (leave folder empty).';
    const saved = (lists || []).length ? '\n\nTHE TECH\'S SAVED CHECKLISTS:\n' + lists.map((l) => '- ' + l.name + ': ' + l.items.join('; ')).join('\n') : '';
    const out = [{ role: 'system', content: SYSTEM + saved + fol + nbCtx + '\n\nTICKET CONTEXT (names, e-mails and numbers are markers):\n' + context(t, tk) }];
    (chat || []).filter((m) => !m.err).slice(-14).forEach((m) => out.push({ role: m.r === 'u' ? 'user' : 'assistant', content: tk.red(m.x) }));
    return out;
  }
  async function post(o, body) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 45000);
    let r;
    try { r = await (o.fetch || fetch)(URL_, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + o.key }, body: JSON.stringify(body) }); }
    catch (e) { clearTimeout(timer); throw { kind: e && e.name === 'AbortError' ? 'slow' : 'net' }; }
    clearTimeout(timer);
    let j = null; try { j = await r.json(); } catch (e) { /* not json */ }
    if (!r.ok) throw { kind: r.status === 401 ? 'key' : r.status === 429 ? 'limit' : r.status === 404 ? 'model' : 'api', msg: j && j.error && j.error.message ? String(j.error.message).slice(0, 140) : 'HTTP ' + r.status };
    return j && j.choices && j.choices[0] && j.choices[0].message || {};
  }
  const modelOf = (o) => ((o.model || DEFAULT_MODEL).trim() || DEFAULT_MODEL);
  // one turn of the chat. Returns { text, calls: [{ name, args }] } with the real details put back. Throws { kind, msg } on trouble.
  async function askFull(o) {
    const tk = tokens(namesOf(o.ticket)), msg = await post(o, { model: modelOf(o), messages: messages(o.ticket, o.chat, tk, o.lists, o.nb, o.nbFolders), tools: TOOLS, tool_choice: 'auto', max_completion_tokens: 1500 });
    const calls = (msg.tool_calls || []).map((c) => { let a = {}; try { a = JSON.parse(c.function.arguments || '{}'); } catch (e) { /* bad json */ } Object.keys(a).forEach((k) => { if (typeof a[k] === 'string') a[k] = tk.res(a[k]).trim(); }); return { name: c.function && c.function.name, args: a }; }).filter((c) => c.name);
    const text = msg.content ? tk.res(String(msg.content)).trim() : '';
    if (!text && !calls.length) throw { kind: 'empty' };
    return { text, calls };
  }
  const ask = (o) => askFull(o).then((r) => r.text || (r.calls.length ? 'Done.' : ''));
  // a checklist for a named job, in one call (used by the CHECKLIST button)
  async function checklist(o) {
    const tk = tokens(namesOf(o.ticket)), tool = TOOLS.find((t) => t.function.name === 'make_checklist');
    const msg = await post(o, { model: modelOf(o), max_completion_tokens: 900, tools: [tool], tool_choice: { type: 'function', function: { name: 'make_checklist' } }, messages: [
      { role: 'system', content: 'You write tight, lean, expert checklists for experienced IT help-desk technicians (tier 1 to 3 and engineers) doing a job on site. 3 to 6 short items, each under 12 words, in order. Assume the hardware is already on site, unboxed and powered. NEVER include obvious or physical beginner steps (unbox, plug in, power on, introduce yourself, confirm the user name). Each item is one concrete technical action or a check; the last items verify the result (test it, confirm with the user, note it in the ticket). Use the ticket context if it helps.' },
      { role: 'user', content: 'Checklist for this job: ' + tk.red(o.title) + (o.ticket && o.ticket.i ? '\nTicket: ' + tk.red(o.ticket.i) : '') }] });
    const c = (msg.tool_calls || [])[0]; let a = {}; try { a = JSON.parse((c && c.function.arguments) || '{}'); } catch (e) { /* bad json */ }
    const items = (a.items || []).map((x) => tk.res(String(x)).trim()).filter(Boolean).slice(0, 12);
    if (!items.length) throw { kind: 'empty' };
    return { title: tk.res(String(a.title || o.title)).trim().slice(0, 40), items };
  }
  // fix grammar, spelling and punctuation of ONE note; nothing else changes
  async function rewrite(o) {
    const tk = tokens(namesOf(o.ticket)), msg = await post(o, { model: modelOf(o), max_completion_tokens: 800, messages: [
      { role: 'system', content: 'You fix grammar, spelling and punctuation in IT help-desk notes. Keep the meaning, every fact and the writer\'s plain voice. Write it as a clear professional note in the past tense, short. Do not add anything new. Keep markers like [N1] exactly. Return ONLY the corrected note, no quotes, no comments.' },
      { role: 'user', content: tk.red(o.text) }] });
    const out = tk.res(String(msg.content || '')).trim().replace(/^["“]|["”]$/g, '');
    if (!out) throw { kind: 'empty' };
    return out;
  }
  // a quick, free check that the key is accepted (listing models costs nothing)
  async function check(key, f) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
    try { const r = await (f || fetch)('https://api.openai.com/v1/models', { signal: ctl.signal, headers: { Authorization: 'Bearer ' + key } }); clearTimeout(timer); return r.ok ? 'ok' : r.status === 401 ? 'key' : 'api'; }
    catch (e) { clearTimeout(timer); return 'net'; }
  }
  const explain = (e) => ({
    key: 'OpenAI did not accept your key. Open Settings and check it.',
    limit: 'OpenAI says you are out of credit or asking too fast. Check your OpenAI account, then try again.',
    model: 'OpenAI does not know that model name. Open Settings and check the model.',
    net: 'I could not get an answer from OpenAI. Check your signal and your key (Settings has TEST MY KEY). Some company networks block it.',
    slow: 'That took too long. Try again.',
    empty: 'I came back empty. Try asking another way.',
    api: 'OpenAI sent back an error' + (e && e.msg ? ': ' + e.msg : '') + '.'
  })[e && e.kind] || 'Something went wrong. Try again.';
  // the slow light trails behind the chat: thin lines gliding along the grid, turning at right angles
  function trails(W, H, variant) {
    const G = 26, cols = Math.max(6, Math.floor(W / G)), rows = Math.max(10, Math.floor(H / G));
    const cfg = [['L', 11, '#14d3c0', 22, 0], ['R', 23, '#b9a8ff', 28, -9], ['B', 37, '#ffcf6a', 25, -15], ['L', 51, '#14d3c0', 19, -4], ['R', 67, '#b9a8ff', 24, -12]];
    let svg = '<svg class="trails" aria-hidden="true" width="' + W + '" height="' + H + '">';
    cfg.forEach(([side, seed, color, dur, begin]) => {
      let s = seed + (variant || 0) * 29; const r = (n) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s % n; };
      let x, y, dir;
      if (side === 'L') { x = 0; y = (2 + r(rows - 4)) * G; dir = 0; } else if (side === 'R') { x = cols * G; y = (2 + r(rows - 4)) * G; dir = 2; } else { x = (2 + r(cols - 4)) * G; y = rows * G; dir = 3; }
      let d = 'M' + (x + 0.5) + ' ' + (y + 0.5);
      for (let i = 0; i < 8; i++) {
        const len = (2 + r(6)) * G; if (dir === 0) x += len; else if (dir === 2) x -= len; else if (dir === 1) y += len; else y -= len;
        x = Math.max(-G, Math.min(cols * G + G, x)); y = Math.max(-G, Math.min(rows * G + G, y));
        d += (dir % 2 === 0 ? 'H' : 'V') + ((dir % 2 === 0 ? x : y) + 0.5); dir = (dir + (r(2) ? 1 : 3)) % 4;
      }
      svg += '<g style="color:' + color + '">';
      [[300, 0.22, 1.4], [140, 0.5, 1.8], [40, 1, 2.6]].forEach(([len, op, w]) => { svg += '<path d="' + d + '" pathLength="1000" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-opacity="' + op + '" stroke-linecap="round" stroke-dasharray="' + len + ' ' + (1000 - len) + '" style="--a:' + len + ';--b:' + (len - 1000) + ';animation:aitr ' + dur + 's linear ' + begin + 's infinite"/>'; });
      svg += '</g>';
    });
    return svg + '</svg>';
  }
  g.SCOUTAI = { ask, askFull, rewrite, checklist, check, explain, TOOLS, redact, context, messages, trails, DEFAULT_MODEL, SYSTEM };
})(typeof self !== 'undefined' ? self : globalThis);
