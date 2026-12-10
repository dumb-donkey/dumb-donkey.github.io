// Scout core: the part Sidekick and the Scout phone page share. Pure functions, no network.
// A Scout list travels inside a QR code: tickets -> short JSON -> deflate -> base64url -> a web address with the data after the # (never sent to any server).
(function (g) {
  'use strict';
  const VER = 1, BASE = 'https://dumbdonkey.fyi/scout/';
  const MAXPART = 480; // characters of data per code: keeps every code easy for a phone camera to read
  const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64 = (t) => { t = String(t).replace(/-/g, '+').replace(/_/g, '/'); while (t.length % 4) t += '='; const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  const pipe = async (u8, Stream) => { const s = new Blob([u8]).stream().pipeThrough(new Stream('deflate-raw')); return new Uint8Array(await new Response(s).arrayBuffer()); };
  const deflate = (u8) => pipe(u8, g.CompressionStream), inflate = (u8) => pipe(u8, g.DecompressionStream);
  const clean = (t, n) => String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  const first = (name) => { const p = clean(name, 60).split(/[\s,]+/).filter(Boolean); let f = p[0] || ''; if (/,/.test(String(name || '')) && p.length > 1) f = p[1]; return f ? f.charAt(0).toUpperCase() + f.slice(1) : ''; }; // "Maria Lopez" or "Lopez, Maria" -> Maria
  const last = (name) => { const t = String(name == null ? '' : name).trim(); if (!t) return ''; const p = clean(t, 60).split(/[\s,]+/).filter(Boolean); if (/,/.test(t) && p.length > 1) return p[0]; return p.length > 1 ? p[p.length - 1] : ''; }; // "Maria Lopez" or "Lopez, Maria" -> Lopez
  const issue = (s) => { s = clean(s, 200); if (s.length <= 60) return s; const cut = s.slice(0, 60), sp = cut.lastIndexOf(' '); return (sp > 35 ? cut.slice(0, sp) : cut).replace(/[ ,;:.-]+$/, '') + '…'; };
  const phone = (t) => { const m = String(t || '').match(/(?:\+?1[\s.\-]?)?\(?\b\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4}\b/); return m ? m[0].replace(/\D/g, '').replace(/^1(\d{10})$/, '$1') : ''; };
  const tidy = (x) => ({ n: clean(x.n, 20), f: first(x.f), i: issue(x.i), w: clean(x.w, 50), c: String(x.c || '').replace(/[^\d+]/g, '').slice(0, 16), p: Math.min(4, Math.max(1, +x.p || 2)), d: x.d ? Math.round(+x.d / 60000) : 0, s: ['r', 'y', 'g', 'p'].includes(x.s) ? x.s : '' }); // s: the colour Sidekick shows (r red, y yellow, g green, p waiting on others); '' = not told
  const rid = () => Math.random().toString(36).slice(2, 6);
  // tickets: [{n:'INC-48201', f:'Maria Lopez' (full or first), i:'subject', w:'where', c:'phone', p:1-4, d:dueTimestampMs}] -> { parts:[web addresses], chars, set }
  async function encode(tickets, o) {
    o = o || {}; const list = (tickets || []).map(tidy).filter((x) => x.n);
    // two people with the same first name get the start of their last name (Sara K., Sara M.), only when the list needs it
    const src = (tickets || []).filter((x) => x && tidy(x).n), groups = {};
    src.forEach((x, i) => { const k = first(x.f).toLowerCase(); if (k) (groups[k] = groups[k] || []).push({ i, ln: last(x.f) }); });
    Object.keys(groups).forEach((k) => {
      const g = groups[k], people = new Set(g.map((m) => m.ln.toLowerCase())); if (people.size < 2) return;
      let len = 1; while (len < 6 && new Set(g.map((m) => m.ln.slice(0, len).toLowerCase())).size < people.size) len++;
      g.forEach((m) => { if (m.ln) { const p = m.ln.slice(0, len); list[m.i].f = list[m.i].f + ' ' + p.charAt(0).toUpperCase() + p.slice(1).toLowerCase() + '.'; } });
    });
    const env = { v: VER, t: Math.round((o.now || Date.now()) / 60000), k: list.map((x) => (x.s ? [x.n, x.f, x.i, x.w, x.c, x.p, x.d, x.s] : [x.n, x.f, x.i, x.w, x.c, x.p, x.d])) };
    const raw = new TextEncoder().encode(JSON.stringify(env)), z = await deflate(raw), data = b64(z), set = o.set || rid();
    const n = Math.max(1, Math.ceil(data.length / MAXPART)), size = Math.ceil(data.length / n), parts = [];
    for (let i = 0; i < n; i++) parts.push(BASE + '#s' + VER + '.' + set + '.' + (i + 1) + 'of' + n + '.' + data.slice(i * size, (i + 1) * size));
    return { parts, chars: data.length, rawBytes: raw.length, set, count: list.length };
  }
  // reading side: feed it every scanned address, it tells you when it has them all
  const parsePart = (s) => { const m = /#s(\d+)\.([a-z0-9]{1,8})\.(\d+)of(\d+)\.([A-Za-z0-9_-]+)$/.exec(String(s || '').trim()); return m ? { v: +m[1], set: m[2], i: +m[3], n: +m[4], d: m[5] } : null; };
  function collector() {
    let st = null;
    return {
      async add(s) {
        const p = parsePart(s); if (!p) return { ok: false, why: 'This is not a Scout code.' };
        if (p.v > VER) return { ok: false, why: 'This code is from a newer Sidekick. Update Scout.' };
        if (!st || st.set !== p.set) st = { set: p.set, n: p.n, got: {} };
        st.got[p.i] = p.d; const have = Object.keys(st.got).length;
        if (have < st.n) return { ok: true, done: false, have, need: st.n };
        let all = ''; for (let i = 1; i <= st.n; i++) all += st.got[i];
        try { const env = JSON.parse(new TextDecoder().decode(await inflate(unb64(all)))); const out = { ok: true, done: true, v: env.v, sentAt: env.t * 60000, tickets: (env.k || []).map((a) => ({ n: a[0], f: a[1], i: a[2], w: a[3], c: a[4], p: a[5], d: a[6] ? a[6] * 60000 : 0, s: a[7] || '' })) }; st = null; return out; }
        catch (e) { st = null; return { ok: false, why: 'This code is damaged. Show it again and rescan.' }; }
      },
      reset() { st = null; }
    };
  }
  g.SKSCOUT = { VER, BASE, MAXPART, encode, collector, parsePart, tidy, first, last, issue, phone, clean };
})(typeof self !== 'undefined' ? self : globalThis);
