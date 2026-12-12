// ---------------------------------------------------------------------------
// Library sync: ONE shared set of rules for Sidekick (PC) and Scout (phone).
// A file made by one side is merged into the other. It only ADDS: nothing is ever deleted.
//   - same folder name = one folder
//   - same file (same id, or same name and text) = skipped
//   - same name, different text = both kept, the older one is tagged OLDER COPY
//   - the same file edited on only one side = the edit simply arrives; edited on both = newer wins, the other is kept as OLDER COPY
// Pure functions only: nothing here touches storage, the network or the page.
// Normal shape of a file: { id, t (name), x (text), ty (FIX MSG HOW URL NOTE), fid (folder id or ''), tags[], link, code, pin, at, upd, bh, al[], oc }
// ---------------------------------------------------------------------------
(function (root) {
  const TYPES = ['FIX', 'MSG', 'HOW', 'URL', 'NOTE'];
  const fold = (s) => String(s == null ? '' : s).toLowerCase().replace(/\s+/g, ' ').trim();
  const sq = (s) => String(s == null ? '' : s).replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').trim();
  const h8 = (s) => { let h = 5381; s = String(s); for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const hashOf = (e, folderName) => [fold(e.t), sq(e.x), e.ty, fold(e.link), fold(e.code), fold(folderName), (e.tags || []).map(fold).sort().join(',')].join('\u0001');
  const num = (n) => (typeof n === 'number' && isFinite(n) ? n : 0);
  const str = (s, max) => String(s == null ? '' : s).slice(0, max);

  // read one file made by either app (or an older Scout notebook file); returns { folders, entries } or { error }
  function parse(j) {
    if (!j || typeof j !== 'object' || !Array.isArray(j.entries)) return { error: 'That file is not a Library file.' };
    if (j.app !== 'dd-library' && j.app !== 'scout-notebook') return { error: 'That file is not a Library file.' };
    const folders = [], seen = new Set();
    (Array.isArray(j.folders) ? j.folders : []).forEach((f) => { if (f && f.id && f.name && !seen.has(String(f.id))) { seen.add(String(f.id)); folders.push({ id: str(f.id, 80), name: str(f.name, 40).trim() }); } });
    const entries = [];
    j.entries.forEach((o) => {
      if (!o || !o.id) return;
      const ty = TYPES.includes(o.ty) ? o.ty : 'FIX';
      entries.push({ id: str(o.id, 100), t: str(o.t, 120), x: str(o.x, 20000), ty, fid: o.fid && seen.has(String(o.fid)) ? String(o.fid) : '', tags: Array.isArray(o.tags) ? o.tags.map((x) => str(x, 30)).slice(0, 12) : [], link: str(o.link, 2000), code: str(o.code, 80), pin: !!o.pin, at: num(o.at), upd: num(o.upd) || num(o.at), bh: str(o.bh, 600), from: str(o.from, 80), photo: typeof o.photo === 'string' && o.photo.indexOf('data:image/') === 0 ? o.photo : '' });
    });
    return { folders, entries };
  }

  // make a file from one side's folders and files (already in the normal shape)
  function make(from, folders, entries, now) {
    return { app: 'dd-library', v: 1, from, exported: new Date(now || Date.now()).toISOString(), folders: folders.map((f) => ({ id: f.id, name: f.name })),
      entries: entries.map((e) => { const o = { id: e.id, t: e.t, x: e.x, ty: e.ty, fid: e.fid || '', tags: e.tags || [], link: e.link || '', code: e.code || '', pin: !!e.pin, at: e.at || 0, upd: e.upd || e.at || 0, bh: e.bh || '', from: e.from || '' }; if (e.photo) o.photo = e.photo; return o; }) };
  }

  // merge: L = what this side has, I = what the file has. Returns the new folders and files plus a plain count of what happened.
  function merge(L, I) {
    const folders = clone(L.folders), entries = clone(L.entries);
    const rep = { added: 0, joined: 0, skipped: 0, copies: 0, updated: 0, deleted: 0, newFolders: 0, addedIds: [] };
    const fById = new Map(folders.map((f) => [f.id, f])), fByName = new Map(folders.map((f) => [fold(f.name), f]));
    const fmap = {};
    (I.folders || []).forEach((f) => {
      const local = fById.get(f.id) || fByName.get(fold(f.name));
      if (local) { fmap[f.id] = local.id; if (local.id !== f.id) rep.joined++; }
      else { const nf = { id: f.id, name: f.name }; folders.push(nf); fById.set(nf.id, nf); fByName.set(fold(nf.name), nf); fmap[f.id] = nf.id; rep.newFolders++; }
    });
    const fname = (id) => (fById.get(id) || { name: '' }).name;
    const stamp = (e) => e.upd || e.at || 0;
    const copyOf = (e, baseId) => { const c = clone(e); c.id = baseId + '~c' + h8(hashOf(e, fname(e.fid))); c.al = []; c.bh = ''; c.oc = true; return c; };
    const addNew = (e) => { if (entries.some((x) => x.id === e.id)) return false; entries.push(e); rep.addedIds.push(e.id); return true; };
    (I.entries || []).forEach((src) => {
      const i = clone(src); i.fid = fmap[src.fid] || ''; i.al = []; i.oc = false;
      const hi = hashOf(i, fname(i.fid));
      const same = entries.find((e) => e.id === i.id || (e.al || []).indexOf(i.id) >= 0);
      if (same) {
        const hl = hashOf(same, fname(same.fid));
        if (hl === hi) { rep.skipped++; same.bh = hl; if (i.photo && !same.photo) same.photo = i.photo; return; }
        const localChanged = !same.bh || same.bh !== hl, incChanged = !i.bh || i.bh !== hi;
        if (!localChanged) { Object.assign(same, { t: i.t, x: i.x, ty: i.ty, fid: i.fid, tags: i.tags, link: i.link, code: i.code, pin: i.pin, upd: stamp(i) }); if (i.photo) same.photo = i.photo; same.oc = false; same.bh = hi; rep.updated++; return; }
        if (!incChanged) { rep.skipped++; return; }
        if (stamp(i) > stamp(same)) { const c = copyOf(same, same.id); if (addNew(c)) rep.copies++; Object.assign(same, { t: i.t, x: i.x, ty: i.ty, fid: i.fid, tags: i.tags, link: i.link, code: i.code, pin: i.pin, upd: stamp(i) }); if (i.photo) same.photo = i.photo; same.oc = false; same.bh = hi; rep.updated++; }
        else { const c = copyOf(i, i.id); c.upd = stamp(i); if (addNew(c)) rep.copies++; else rep.skipped++; }
        return;
      }
      const twin = entries.find((e) => hashOf(e, fname(e.fid)) === hi);
      if (twin) { twin.al = (twin.al || []).concat(i.id); twin.bh = hi; if (i.photo && !twin.photo) twin.photo = i.photo; rep.skipped++; return; }
      const mate = entries.find((e) => (e.fid || '') === i.fid && fold(e.t) === fold(i.t) && !e.oc);
      i.bh = hi;
      if (mate) { if (stamp(i) >= stamp(mate)) mate.oc = true; else i.oc = true; addNew(i); rep.copies++; return; }
      if (addNew(i)) rep.added++;
    });
    return { folders, entries, report: rep };
  }

  // after a merge or a send, every file remembers what it looked like (so the next sync can tell who edited what)
  function stampBase(folders, entries) {
    const fn = (id) => (folders.find((f) => f.id === id) || { name: '' }).name;
    entries.forEach((e) => { e.bh = hashOf(e, fn(e.fid)); });
    return entries;
  }

  root.SKSYNC = { TYPES, fold, hashOf, parse, make, merge, stampBase };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.SKSYNC;
})(typeof window !== 'undefined' ? window : globalThis);
