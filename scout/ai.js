// Scout A.I.: a chat inside each ticket, using the tech's OWN OpenAI key.
// The key lives only in this phone's storage. Scout talks straight to OpenAI from the phone: no server of ours is involved.
// Only the ticket you are chatting about is sent, with names, e-mail addresses and phone numbers taken out first.
(function (g) {
  'use strict';
  const URL_ = 'https://api.openai.com/v1/chat/completions';
  const DEFAULT_MODEL = 'gpt-5.4-mini';
  const SYSTEM = [
    'You are A.I., a friendly, quick helper inside Scout, a phone app that IT help-desk technicians use while fixing computers on site.',
    'Keep replies SHORT (1 to 4 sentences) unless asked for more. Plain words, a little warmth, no lecture.',
    'When asked to write a ticket note, write it in the past tense, 1 to 3 sentences, ready to paste into the ticket. Put the note itself in quotation marks.',
    'Use only what is in the ticket context and what the tech says. If you do not know something, say so. Never invent facts, names or numbers.',
    'You cannot change anything in Freshservice or in Scout. You can only talk. If asked to, say the tech can copy your answer.',
    'Never ask for patient or personal information. If the tech shares some, remind them kindly not to.'
  ].join(' ');
  const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // names, e-mail addresses and phone numbers never leave the phone
  function redact(text, names) {
    let t = String(text == null ? '' : text);
    t = t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]');
    t = t.replace(/\+?\d[\d\s().-]{7,}\d/g, '[phone]');
    (names || []).filter((n) => n && n.length > 2).forEach((n) => { t = t.replace(new RegExp('\\b' + esc(n) + '\\b', 'gi'), 'the user'); });
    return t;
  }
  const namesOf = (t) => String((t && t.f) || '').split(/[\s,]+/).map((x) => x.replace(/\.$/, '')).filter((x) => x.length > 2);
  function context(t) {
    const nm = namesOf(t), clock = (ts) => new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), L = [];
    L.push('Ticket ' + t.n + ': ' + redact(t.i || '', nm));
    if (t.w) L.push('Location: ' + redact(t.w, nm));
    const ev = (t.entries || []).slice().sort((a, b) => a.t - b.t);
    if (ev.length) L.push('Timeline so far:');
    ev.forEach((e) => {
      if (e.k === 'step') L.push('- ' + clock(e.t) + ' step: ' + e.x);
      else if (e.k === 'photo') L.push('- ' + clock(e.t) + ' photo' + (e.cap ? ': ' + redact(e.cap, nm) : ''));
      else if (e.x) L.push('- ' + clock(e.t) + ' ' + (e.k === 'voice' ? 'voice note' : 'typed note') + ': ' + redact(e.x, nm));
    });
    return L.join('\n');
  }
  function messages(t, chat) {
    const nm = namesOf(t), out = [{ role: 'system', content: SYSTEM + '\n\nTICKET CONTEXT (names removed):\n' + context(t) }];
    (chat || []).filter((m) => !m.err).slice(-14).forEach((m) => out.push({ role: m.r === 'u' ? 'user' : 'assistant', content: redact(m.x, nm) }));
    return out;
  }
  // one question, one answer. Throws {kind, msg} on trouble.
  async function ask(o) {
    const model = (o.model || DEFAULT_MODEL).trim() || DEFAULT_MODEL, ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 45000);
    let r;
    try {
      r = await (o.fetch || fetch)(URL_, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + o.key }, body: JSON.stringify({ model, messages: messages(o.ticket, o.chat), max_completion_tokens: 1500 }) });
    } catch (e) { clearTimeout(timer); throw { kind: e && e.name === 'AbortError' ? 'slow' : 'net' }; }
    clearTimeout(timer);
    let j = null; try { j = await r.json(); } catch (e) { /* not json */ }
    if (!r.ok) throw { kind: r.status === 401 ? 'key' : r.status === 429 ? 'limit' : r.status === 404 ? 'model' : 'api', msg: j && j.error && j.error.message ? String(j.error.message).slice(0, 140) : 'HTTP ' + r.status };
    const txt = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!txt || !String(txt).trim()) throw { kind: 'empty' };
    return String(txt).trim();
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
  g.SCOUTAI = { ask, check, explain, redact, context, messages, trails, DEFAULT_MODEL, SYSTEM };
})(typeof self !== 'undefined' ? self : globalThis);
