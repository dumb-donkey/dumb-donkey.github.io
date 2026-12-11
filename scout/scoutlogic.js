// Scout's pure rules (no screen, no network): how a new scan merges with what is on the phone, and how the end-of-day email is written.
(function (g) {
  'use strict';
  const slug = (t, n) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, n || 32).replace(/-+$/, '');
  const clock = (ts) => new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const dayLabel = (ts) => new Date(ts).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  // a new scan REPLACES the list: new tickets come in, changed ones are updated, ones Sidekick no longer lists are removed,
  // unless you already wrote something on them: then they stay, marked "off your list", until you tap Done.
  function merge(local, incoming, now) {
    const have = {}; (local || []).forEach((t) => { have[t.n] = t; });
    const seen = {}, out = [], added = [], closed = [], removed = [];
    (incoming || []).forEach((x) => {
      seen[x.n] = 1; const old = have[x.n];
      if (old) out.push(Object.assign({}, old, { f: x.f, i: x.i, w: old.ew ? old.w : x.w, c: old.ew ? old.c : x.c, p: x.p, d: x.d, s: x.s || '', closed: false }));
      else { added.push(x.n); out.push({ n: x.n, f: x.f, i: x.i, w: x.w, c: x.c, p: x.p, d: x.d, s: x.s || '', entries: [], closed: false, done: false, addedAt: now }); }
    });
    (local || []).forEach((t) => {
      if (seen[t.n]) return;
      if (t.practice) { out.push(t); return; }
      if ((t.entries && t.entries.length) || t.done) { out.push(Object.assign({}, t, { closed: true })); closed.push(t.n); } else removed.push(t.n);
    });
    return { tickets: out, added, closed, removed };
  }
  // photo file names carry the ticket number and the caption, so attaching them in Freshservice is obvious
  function photoNames(t) {
    const names = {}, used = {}; let n = 0;
    (t.entries || []).forEach((e) => {
      if (e.k !== 'photo' || !e.ph) return; n++;
      let base = t.n + '_' + (slug(e.cap, 32) || 'photo-' + n), name = base; let j = 1;
      while (used[name]) { j++; name = base + '-' + j; }
      used[name] = 1; names[e.ph] = name + '.jpg';
    });
    return names;
  }
  // scanned parts: one line per part, "3x Cat6 patch 3ft  [CAT6-3-BL]" (just the code when it has no name yet)
  const partsLines = (items) => (items || []).filter((i) => i && i.c && i.q > 0).map((i) => i.q + 'x ' + (i.n ? i.n + '  [' + i.c + ']' : i.c) + (i.m ? '  - ' + i.m : ''));
  const csvCell = (v) => { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  const partsCsv = (items) => { const ok = (items || []).filter((i) => i && i.c && i.q > 0), nt = ok.some((i) => i.m); return [nt ? 'code,name,qty,note' : 'code,name,qty'].concat(ok.map((i) => [csvCell(i.c), csvCell(i.n), i.q].concat(nt ? [csvCell(i.m)] : []).join(','))).join('\r\n') + '\r\n'; };
  const partsBlock = (t) => { const L = []; (t.entries || []).filter((e) => e.k === 'parts').forEach((e) => { const ls = partsLines(e.items); if (ls.length) { if (L.length) L.push(''); L.push('PARTS USED'); ls.forEach((x) => L.push(x)); } }); return L; };
  // the text for one ticket, ready to paste into the Freshservice note
  function pasteBlock(t, o) {
    o = o || {}; const nm = photoNames(t), fmt = o.clock || clock, L = [];
    if (t.final && t.final.x) { const pb = partsBlock(t); return String(t.final.x).trim() + (pb.length ? '\n\n' + pb.join('\n') : ''); } // the polished note from A.I. (the tech's own words stay in the timeline); scanned parts always ride along
    (t.entries || []).slice().sort((a, b) => a.t - b.t).forEach((e) => {
      const tm = fmt(e.t);
      if (e.k === 'check') { const its = e.items || []; L.push('', 'CHECKLIST · ' + e.x + ' (' + its.filter((i) => i.d).length + ' of ' + its.length + ' done)'); its.forEach((i) => L.push((i.d ? '✓ ' : '○ ') + i.x)); L.push(''); }
      else if (e.k === 'parts') { const ls = partsLines(e.items); if (ls.length) { L.push('', 'PARTS USED'); ls.forEach((x) => L.push(x)); L.push(''); } }
      else if (e.k === 'step') L.push(e.x + ' ' + tm + (e.x === 'Arrived' && t.w ? ' (' + t.w + ')' : '') + '.');
      else if (e.k === 'photo') L.push(tm + '  Photo' + (e.cap ? ': ' + e.cap : ''));
      else if (e.x) L.push(tm + '  ' + e.x.trim());
    });
    return L.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  // the whole day: one email, one section per ticket, all in the same order
  function email(tickets, o) {
    o = o || {}; const now = o.now || Date.now(), list = (tickets || []).filter((t) => !t.practice && ((t.entries && t.entries.length) || t.done || t.final));
    const files = [], sep = '· '.repeat(10).trim(), day = dayLabel(now) + ' · ' + list.length + (list.length === 1 ? ' ticket' : ' tickets');
    const out = ['SCOUT NOTES', day, ''];
    list.forEach((t, k) => {
      const nm = photoNames(t);
      out.push('📍 ' + t.n + ' · ' + (t.f || ''));
      if (t.i) out.push(t.i);
      if (t.w) out.push('Where: ' + t.w);
      if (o.withNumbers && t.c) out.push('Contact: ' + t.c);
      out.push('', 'COPY INTO THE TICKET ▼', pasteBlock(t, o) || '(nothing written)', '▲ END');
      const ph = (t.entries || []).filter((e) => e.k === 'photo' && e.ph);
      if (ph.length) { out.push(''); ph.forEach((e) => { out.push('📎 ' + nm[e.ph]); files.push({ photoId: e.ph, name: nm[e.ph], n: t.n }); }); }
      if (k < list.length - 1) out.push('', sep, ''); else out.push('');
    });
    out.push('Sent from Scout, part of Sidekick.');
    return { subject: 'Scout notes: ' + dayLabel(now) + ' · ' + list.length + (list.length === 1 ? ' ticket' : ' tickets'), body: out.join('\n'), files, count: list.length };
  }
  const age = (ts, now) => { const m = Math.max(0, Math.floor(((now || Date.now()) - ts) / 60000)); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.floor(m / 60) + ' h ago' : Math.floor(m / 1440) + ' d ago'; };
  const stale = (ts, now) => !ts || (now || Date.now()) - ts > 6 * 3600000;
  g.SCOUTLOGIC = { partsLines, partsCsv, slug, merge, photoNames, pasteBlock, email, clock, dayLabel, age, stale };
})(typeof self !== 'undefined' ? self : globalThis);
