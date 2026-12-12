// Scout: the field kit for Sidekick. Everything stays on this phone (IndexedDB). No account, no server.
(() => {
  'use strict';
  const L = window.SCOUTLOGIC, C = window.SKSCOUT, AI = window.SCOUTAI, VERSION = '0.14.2';
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = $('#app');
  const IC = {
    scan: '<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M4 12h16"/></svg>',
    gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    type: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/></svg>',
    voice: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>',
    photo: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    step: '<svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/></svg>',
    opts: '<svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    tel: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>',
    bar: '<svg viewBox="0 0 24 24"><path d="M4 6v12M7 6v12M11 6v12M14 6v12M17 6v12M20 6v12" stroke-width="1.6"/><path d="M2 3h4M18 3h4M2 21h4M18 21h4"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11M9 8h6"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/></svg>',
    robot: '<svg viewBox="0 0 24 24"><rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V5M12 5h.01M2.5 12.5v3M21.5 12.5v3"/><path d="M9 13h.01M15 13h.01M9.5 16.5h5"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="M3.5 8L12 4l8.5 4v8L12 20l-8.5-4z"/><path d="M3.5 8L12 12l8.5-4M12 12v8"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };
  const PRI = { 4: '#ff6b78', 3: '#ffa24a', 2: '#ffcf6a', 1: '#14d3c0' };
  // the ticket's colour is the SAME as in Sidekick: it follows the time left (red = late or under 24 hours, yellow = under 3 days, green = later). Teal when the due time is not known.
  // Sidekick also tells us its colour (s): a ticket is never calmer here than it is there, and as time runs down it can only get redder.
  const statusCol = (t, now) => {
    if (t && t.s === 'p') return '#8fa4b8'; // waiting on someone else
    const d = t && t.d, left = d ? d - (now || Date.now()) : null;
    const byTime = left == null ? 0 : left < 864e5 ? 3 : left < 3 * 864e5 ? 2 : 1, told = { r: 3, y: 2, g: 1 }[t && t.s] || 0, k = Math.max(byTime, told);
    return k === 3 ? '#ff5d6c' : k === 2 ? '#f2c75a' : k === 1 ? '#6fe3a6' : '#14d3c0';
  };
  const STEPS = ['Arrived', 'Found it', 'Fixed it', 'Tested', 'Left'];

  // ---------- storage ----------
  const DB = (() => {
    let db = null;
    const open = () => (db ? Promise.resolve(db) : new Promise((res, rej) => { const r = indexedDB.open('scout', 1); r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('tickets', { keyPath: 'n' }); d.createObjectStore('photos', { keyPath: 'id' }); d.createObjectStore('meta', { keyPath: 'k' }); }; r.onsuccess = () => { db = r.result; res(db); }; r.onerror = () => rej(r.error); }));
    const run = (store, mode, fn) => open().then((d) => new Promise((res, rej) => { const t = d.transaction(store, mode), rq = fn(t.objectStore(store)); t.oncomplete = () => res(rq ? rq.result : undefined); t.onerror = () => rej(t.error); }));
    return { get: (s, k) => run(s, 'readonly', (o) => o.get(k)), put: (s, v) => run(s, 'readwrite', (o) => o.put(v)), del: (s, k) => run(s, 'readwrite', (o) => o.delete(k)), all: (s) => run(s, 'readonly', (o) => o.getAll()), clear: (s) => run(s, 'readwrite', (o) => o.clear()) };
  })();
  let nb = { entries: [], folders: [] }, nbOpen = false, nbFull = false, nbView = 'list', nbSel = null, nbQ = '', nbF = '', nbEdit = null, nbRec = null, nbCreating = false, nbRenaming = false;
  let tickets = [], sync = null, prefs = { email: '', withNumbers: false, onboarded: false };
  let screen = 'list', cur = null, openEv = null, composing = false, listening = false, liveText = '', toastT = 0, deferredInstall = null;
  const urls = new Map(); // photo id -> picture address on this phone
  const byN = (n) => tickets.find((t) => t.n === n);
  const saveT = (t) => { t.updatedAt = Date.now(); return DB.put('tickets', t); };
  const saveMeta = () => Promise.all([DB.put('meta', { k: 'sync', v: sync }), DB.put('meta', { k: 'prefs', v: prefs })]);
  async function load() {
    tickets = await DB.all('tickets'); tickets.forEach((t) => { t.entries = (t.entries || []).filter((e) => !(e.pending && !e.ph)); });
    const m = await DB.get('meta', 'sync'); sync = m ? m.v : null; const p = await DB.get('meta', 'prefs'); if (p) prefs = Object.assign(prefs, p.v);
    const n = await DB.get('meta', 'nb'); if (n && n.v && Array.isArray(n.v.entries)) nb = n.v;
    if (nbMigrate()) await saveNb();
  }

  // ---------- small helpers ----------
  const toast = (msg, btn, fn) => { let n = $('#toast'); if (!n) { n = document.createElement('div'); n.id = 'toast'; document.body.appendChild(n); } n.innerHTML = '<span>' + esc(msg) + '</span>' + (btn ? '<button type="button">' + esc(btn) + '</button>' : ''); n.hidden = false; if (btn) n.querySelector('button').onclick = () => { n.hidden = true; fn && fn(); }; clearTimeout(toastT); toastT = setTimeout(() => { n.hidden = true; }, 5000); };
  const sheet = (html) => { closeSheet(); const s = document.createElement('div'); s.className = 'sheet'; s.innerHTML = '<div>' + html + '</div>'; s.addEventListener('click', (e) => { if (e.target === s) closeSheet(); }); document.body.appendChild(s); return s; };
  const closeSheet = () => { const s = $('.sheet'); if (s) s.remove(); };
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
  function dueText(d, now) {
    if (!d) return ''; const m = Math.round((d - (now || Date.now())) / 60000), a = Math.abs(m);
    const f = a < 60 ? a + 'M' : a < 1440 ? Math.floor(a / 60) + 'H' + (a % 60 ? ' ' + (a % 60) + 'M' : '') : a < 2880 ? 'TOMORROW' : Math.floor(a / 1440) + 'D';
    return m < 0 ? 'OVERDUE ' + f : f === 'TOMORROW' ? 'DUE TOMORROW' : 'DUE ' + f;
  }
  const counts = (t) => { const e = t.entries || []; return { notes: e.filter((x) => x.k === 'type' || x.k === 'voice').length, photos: e.filter((x) => x.k === 'photo').length, steps: e.filter((x) => x.k === 'step').length }; };

  // ---------- screens ----------
  function head(chip, am, left, right, noBook) {
    return '<div class="top">' + (left || '<div class="logo">S</div><div class="wm">SCOUT<small>SIDEKICK FIELD KIT</small></div>') + (chip ? '<div class="chip' + (am ? ' am' : '') + '">' + (/^SYNCED/.test(chip) ? '<i class="lv' + (am ? ' am' : '') + '"></i>' : '') + chip + '</div>' : '') + (right || '') + (noBook ? '' : '<button type="button" class="bk" data-act="nbopen" aria-label="Open your Library">' + IC.book + '</button>') + '</div>';
  }
  function card(t) {
    const c = counts(t), prog = [c.notes ? '<span>' + c.notes + (c.notes === 1 ? ' NOTE' : ' NOTES') + '</span>' : '', c.photos ? '<span>' + c.photos + (c.photos === 1 ? ' PHOTO' : ' PHOTOS') + '</span>' : '', c.steps ? '<span>' + c.steps + (c.steps === 1 ? ' STEP' : ' STEPS') + '</span>' : ''].join('') || '<span>NOT STARTED</span>';
    const due = dueText(t.d);
    return `<button type="button" class="hud card${t.closed ? ' closed' : ''}" style="--c:${statusCol(t)}" data-open="${esc(t.n)}"><i class="pri"></i>
      <div class="nm">${esc((t.f || '').toUpperCase() || t.n)}${t.closed ? '<span class="tag">OFF YOUR LIST</span>' : ''}${t.done ? '<span class="tag dn">DONE</span>' : ''}</div><div class="iss">${esc(t.i)}</div>
      <div class="meta"><b>${esc(t.n)}</b>${t.w ? '<span>·</span><span>' + esc(t.w) + '</span>' : ''}${due ? '<span class="due">' + due + '</span>' : ''}</div>
      ${t.c ? `<div class="row2"><span>${esc(fmtPhone(t.c))}</span><div class="call"><a href="tel:${esc(t.c)}" data-stop aria-label="Call">✆</a><a href="sms:${esc(t.c)}" data-stop aria-label="Text">✉</a></div></div>` : ''}
      <div class="prog">${prog}</div></button>`;
  }
  const fmtPhone = (c) => { const d = String(c || '').replace(/\D/g, ''); return d.length === 10 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : c; };
  function listView() {
    const act = tickets.filter((t) => !t.done && !t.closed), cl = tickets.filter((t) => !t.done && t.closed), dn = tickets.filter((t) => t.done);
    const chip = sync ? 'SYNCED ' + L.clock(sync.at) + ' · ' + tickets.filter((t) => !t.practice).length : 'NOT SYNCED';
    const sendable = tickets.filter((t) => !t.practice && ((t.entries && t.entries.length) || t.done || t.final)).length;
    return head(chip, !sync || L.stale(sync.at), null, bkBtn() + '<button class="ib" data-act="gear" aria-label="Settings">' + IC.gear + '</button>', true) + // the home screen has the LIBRARY card, so no second way in up here
     
      '<div class="scroll">' + nbCard() + (tickets.length ? act.concat(cl, dn).map(card).join('') : `<div class="empty"><b>No tickets yet</b>In Sidekick, tap the scout icon on a ticket, then <b style="display:inline;font-size:14px">SHOW QR</b>. Then tap Scan here.</div>`) + '</div>' +
      `<div class="foot"><button class="btn fill" data-act="scan">${IC.scan.replace('<svg', '<svg width="20" height="20" stroke="currentColor" fill="none" stroke-width="2"')} SCAN SIDEKICK</button>${sendable ? `<div class="frow"><button class="btn" data-act="send">${IC.mail.replace('<svg', '<svg width="17" height="17" stroke="currentColor" fill="none" stroke-width="2"')} SEND NOTES</button></div>` : ''}<div class="ver">SCOUT ${VERSION}</div></div>`;
  }
  // screens that cover the whole app (notebook, photo markup) carry their own copy of the moving background
  const bgLayer = (variant) => (prefs.bg === false || !window.SCOUTBG ? '' : '<div class="nbbg" aria-hidden="true">' + window.SCOUTAI.trails(Math.min(window.innerWidth || 412, 560), window.innerHeight || 860, variant) + '</div>');
  // the moving background: one layer behind the app, a different style per screen
  let bgKey = '';
  function bgUpdate() {
    let host = $('#bg'); if (!host) { host = document.createElement('div'); host.id = 'bg'; host.setAttribute('aria-hidden', 'true'); document.body.insertBefore(host, document.body.firstChild); }
    let style = !prefs.onboarded ? 'glow' : screen === 'list' ? 'trails1' : screen === 'ai' ? 'trails2' : screen === 'bench' ? 'flow' : '';
    if (prefs.bg === false || !window.SCOUTBG) style = '';
    const tl = style === 'flow' ? $('#tl') : null, r = tl ? tl.getBoundingClientRect() : null;
    const key = style + (r ? Math.round(r.top) + 'x' + Math.round(r.height) : '');
    if (key === bgKey) return; bgKey = key;
    host.innerHTML = style ? window.SCOUTBG.html(style, { W: Math.min(window.innerWidth || 412, 560), H: window.innerHeight || 860, tl: r }) : '';
  }
  function render() { // every tap redraws the screen: keep the place you were scrolled to
    const box = () => (screen === 'bench' ? $('#tl') : screen === 'list' ? $('.scroll') : null), keep = box(), y = keep ? keep.scrollTop : null;
    renderInner(); bgUpdate();
    if (y != null) { const el = box(); if (el) el.scrollTop = y; }
  }
  function renderInner() {
    if (!prefs.onboarded) { app.innerHTML = onboard(); return; }
    if (screen === 'list') { app.innerHTML = listView(); return; }
    if (screen === 'ai') { if ($('.aiscreen')) aiPaint(); else { app.innerHTML = aiView(); aiPaint(); } return; }
    if (screen === 'bench') app.innerHTML = benchView();
  }
  // ---------- onboarding ----------
  const OB = [
    ['Meet Scout', 'The field kit for Sidekick. When a ticket needs a visit, Scout is where you capture what you do on site: notes, voice, photos.', '<img class="icon-hero" src="icons/icon-512.png" alt="">'],
    ['Send a ticket from Sidekick', 'On your PC, tap the scout icon next to the eye on a ticket. Add where it is, then tap SHOW QR.', '<svg viewBox="0 0 120 120"><rect x="14" y="20" width="92" height="64" rx="8" fill="none" stroke="#14d3c0" stroke-width="3"/><circle cx="60" cy="52" r="6" fill="none" stroke="#14d3c0" stroke-width="3"/><path d="M45 37a21 21 0 000 30M75 37a21 21 0 010 30" fill="none" stroke="#14d3c0" stroke-width="3" stroke-linecap="round"/><path d="M40 100h40" stroke="#14d3c0" stroke-width="3" stroke-linecap="round"/></svg>'],
    ['Scan it here', 'Open Scout on your phone and tap SCAN SIDEKICK. Point it at the code. Your tickets are on your phone. Scan again any time to bring them up to date.', '<svg viewBox="0 0 120 120"><path d="M20 44V26a6 6 0 016-6h18M76 20h18a6 6 0 016 6v18M100 76v18a6 6 0 01-6 6H76M44 100H26a6 6 0 01-6-6V76" fill="none" stroke="#14d3c0" stroke-width="4" stroke-linecap="round"/><rect x="40" y="40" width="16" height="16" fill="#14d3c0"/><rect x="64" y="40" width="16" height="16" fill="#14d3c0" opacity=".6"/><rect x="40" y="64" width="16" height="16" fill="#14d3c0" opacity=".6"/><rect x="64" y="64" width="16" height="16" fill="#14d3c0"/></svg>'],
    ['Capture as you work', 'Type, talk or take photos, with a caption on each. Tap STEP to stamp the time: Arrived, Found it, Fixed it. The LIBRARY card at the top of your list keeps commands, IPs and photos, and the book icon opens it from anywhere. SCAN in the bottom row reads a serial number or barcode (SCAN LISTS inside the LIBRARY count a pile of parts with no ticket). Tap STEP for steps and checklists. Tap A.I. to clean your notes and write the final note, and MARK UP on a photo to draw arrows. At the end of the day, one tap sends one tidy email with everything.', '<svg viewBox="0 0 120 120"><rect x="14" y="30" width="92" height="60" rx="8" fill="none" stroke="#14d3c0" stroke-width="3"/><path d="M28 50h64M28 62h44M28 74h30" stroke="#14d3c0" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg>'],
  ];
  let obI = 0;
  function onboard() {
    const [h, p, art] = OB[obI], last = obI === OB.length - 1;
    return `<div class="ob${last ? ' last' : ''}"><div class="bar">${OB.map((_, i) => `<i class="${i <= obI ? 'on' : ''}"></i>`).join('')}</div><h1>${esc(h)}</h1><p>${esc(p)}</p><div class="art">${art}</div>
      ${last && !standalone() ? `<p style="font-size:13px;margin-bottom:12px">${ios() ? 'To keep Scout on your home screen: tap Share, then Add to Home Screen.' : deferredInstall ? '' : 'Tip: use your browser menu, Install app, to keep Scout on your home screen.'}</p>${deferredInstall ? '<button class="btn g" data-act="install" style="margin-bottom:10px">INSTALL SCOUT</button>' : ''}` : ''}
      <button class="btn fill" data-act="${last ? 'obdone' : 'obnext'}">${last ? 'TRY THE PRACTICE TICKET' : 'NEXT'}</button>${last ? '<button class="btn" data-act="obskip" style="margin-top:8px">NO PRACTICE, TAKE ME TO MY LIST</button>' : ''}${obI > 0 ? '<button class="btn g" data-act="obback" style="margin-top:8px">BACK</button>' : '<button class="btn g" data-act="obdone" style="margin-top:8px;border-color:transparent;background:none;color:#7d8b99">Skip</button>'}</div>`;
  }
  async function practice() {
    if (byN('PRACTICE')) return;
    const t = { n: 'PRACTICE', f: 'Practice', i: 'Try me: add a note, a photo and a step', w: 'Right here', c: '', p: 2, d: 0, entries: [], closed: false, done: false, practice: true, addedAt: Date.now() };
    tickets.push(t); await saveT(t);
  }

  // ---------- workbench ----------
  const KC = { type: '#14d3c0', voice: '#b9a8ff', photo: '#14d3c0', step: '#ffcf6a' };
  // little signs of life: a light buzz, a one-off flash on a ticked item, new timeline entries sliding in
  const buzz = (n) => { try { if (navigator.vibrate) navigator.vibrate(n); } catch (e) { /* no vibration here */ } };
  let flashKey = '', flashT = 0, evSeen = {}, freshIds = new Set();
  const flashItem = (id, idx) => { flashKey = (Array.isArray(idx) ? idx : [idx]).map((i) => id + ':' + i).join(','); clearTimeout(flashT); flashT = setTimeout(() => { flashKey = ''; }, 900); };
  function evHtml(e) {
    const open = openEv === e.id, time = L.clock(e.t);
    const menu = `<div class="act"><button data-act="edit" data-id="${e.id}">EDIT</button><button class="rm" data-act="del" data-id="${e.id}">DELETE</button></div>`;
    if (e.k === 'step') return `<div class="hud ev step${open ? ' open' : ''}${freshIds.has(e.id) ? ' new' : ''}" style="--k:${KC.step}" data-ev="${e.id}"><b>▸ ${esc(e.x).toUpperCase()}</b><em>${time}</em>${open ? `<div class="act"><button class="rm" data-act="del" data-id="${e.id}">DELETE</button></div>` : ''}</div>`;
    if (e.k === 'photo' && e.pending) return `<div class="hud ev${freshIds.has(e.id) ? ' new' : ''}" style="--k:${KC.photo}" data-ev="${e.id}"><div class="t">PHOTO<em>${time}</em></div><div class="saving"><i></i>Saving photo…</div></div>`;
    if (e.k === 'photo') return `<div class="hud ev${open ? ' open' : ''}${freshIds.has(e.id) ? ' new' : ''}" style="--k:${KC.photo}" data-ev="${e.id}"><div class="t">PHOTO<em>${time}</em></div><div class="pw"><img src="${urls.get(e.ph) || ''}" alt="" data-ev="${e.id}"><button type="button" class="mkb" data-act="mark" data-id="${e.id}" aria-label="Mark up this photo">${IC.pen} MARK UP</button>${e.ph0 ? '<span class="mkd">MARKED</span>' : ''}</div><input class="cap" data-cap="${e.id}" value="${esc(e.cap || '')}" placeholder="Add a caption (optional)" maxlength="80" enterkeyhint="done">${e.dbg ? '<div class="dbg">' + esc(e.dbg) + '</div>' : ''}${open ? '<div class="act"><button data-act="nbsave" data-id="' + e.id + '" class="nbs2">TO LIBRARY</button>' + (e.ph0 ? '<button data-act="unmark" data-id="' + e.id + '">ORIGINAL</button>' : '') + '<button class="rm" data-act="del" data-id="' + e.id + '">DELETE PHOTO</button></div>' : ''}</div>`;
    if (e.k === 'check') { const its = e.items || [], dn = its.filter((i) => i.d).length;
      return `<div class="hud ev chk${open ? ' open' : ''}${its.length && dn === its.length && flashKey && flashKey.startsWith(e.id + ':') ? ' alldone' : ''}${freshIds.has(e.id) ? ' new' : ''}" style="--k:#ffcf6a" data-ev="${e.id}"><div class="t">CHECKLIST<i>· ${esc(e.x)}</i><em>${dn}/${its.length}</em></div><div class="cl">${its.map((i, n) => `<button type="button" class="ci${i.d ? ' on' : ''}${flashKey && flashKey.split(',').includes(e.id + ':' + n) ? ' just' : ''}" data-act="tick" data-id="${e.id}" data-i="${n}"><span class="bx"></span><span>${esc(i.x)}</span></button>`).join('')}</div>${open ? `<div class="act"><button data-act="nbsave" data-id="${e.id}" class="nbs2">TO LIBRARY</button><button data-act="savelist" data-id="${e.id}" class="ai">SAVE AS MY LIST</button><button class="rm" data-act="del" data-id="${e.id}">DELETE</button></div>` : ''}</div>`; }
    if (e.k === 'parts') { const its = e.items || []; return `<div class="hud ev prt${open ? ' open' : ''}${freshIds.has(e.id) ? ' new' : ''}" style="--k:#14d3c0" data-ev="${e.id}"><div class="t">PARTS<i>· ${its.length} ${its.length === 1 ? 'ITEM' : 'ITEMS'}</i><em>${time}</em></div><div class="prl">${L.partsLines(its).map((x) => '<div>' + esc(x) + '</div>').join('')}</div>${open ? `<div class="act"><button data-act="parts">SCAN MORE</button><button class="rm" data-act="del" data-id="${e.id}">DELETE</button></div>` : ''}</div>`; }
    const label = (e.ai ? 'A.I. NOTE' : e.k === 'voice' ? 'VOICE' : 'TYPED') + (e.cleaned ? ' <i>· cleaned</i>' : '');
    const menu2 = `<div class="act"><button data-act="nbsave" data-id="${e.id}" class="nbs2">TO LIBRARY</button><button data-act="clean" data-id="${e.id}" class="ai">${e.busy ? 'CLEANING…' : 'CLEAN UP'}</button>${e.orig != null ? `<button data-act="unclean" data-id="${e.id}">ORIGINAL</button>` : ''}<button data-act="edit" data-id="${e.id}">EDIT</button><button class="rm" data-act="del" data-id="${e.id}">DELETE</button></div>`;
    return `<div class="hud ev${open ? ' open' : ''}${e.busy ? ' busyn' : ''}${freshIds.has(e.id) ? ' new' : ''}" style="--k:${e.ai ? '#b9a8ff' : KC[e.k]}" data-ev="${e.id}"><div class="t">${label}<em>${time}</em></div>${e.editing ? `<textarea class="ed" data-ed="${e.id}">${esc(e.x)}</textarea><div class="act" style="display:flex"><button data-act="saveed" data-id="${e.id}">SAVE</button></div>` : `<p>${esc(e.x)}</p>${open ? menu2 : ''}`}</div>`;
  }
  // the ticket header: everything about the ticket, always visible (tap it to fold it down to one line)
  function ticketHeader(t) {
    const due = dueText(t.d), col = statusCol(t), fold = !!prefs.hdrFold;
    const opts = `<button class="go sm${showDet ? ' open' : ''}" data-act="det" aria-label="Ticket options" aria-expanded="${showDet}"><span>OPTIONS</span><i>${showDet ? '▴' : '▾'}</i></button>`; // the top of a ticket is the ticket: who, what, where, how to reach them. The tools live in the bottom row.
    let h;
    if (fold) h = `<div class="hud tkh strip fold" style="--c:${col}" data-act="hfold"><i class="pri"></i><div class="r1"><span class="n">${esc((t.f || '').toUpperCase() || t.n)}</span><span class="id">${esc(t.n)}</span>${due ? '<span class="due">' + due.replace(/^DUE /, '') + '</span>' : ''}<div class="mini">${t.c ? `<a class="mb" href="tel:${esc(t.c)}" data-stop aria-label="Call">${IC.tel}</a>` : ''}<button class="mb go${showDet ? ' open' : ''}" data-act="det" aria-label="Ticket options">${IC.opts}</button></div></div></div>`;
    else h = `<div class="hud tkh strip" style="--c:${col}"><i class="pri"></i><div class="r1" data-act="hfold"><span class="n">${esc((t.f || '').toUpperCase() || t.n)}</span><span class="id">${esc(t.n)}</span>${due ? '<span class="due">' + due + '</span>' : ''}<span class="fd2" aria-hidden="true">▴</span></div>${t.i ? `<div class="iss2" data-act="iss">${esc(t.i)}</div>` : ''}<div class="where wrow">${t.w ? IC.pin + '<span>' + esc(t.w) + '</span>' : ''}${opts}</div>${t.c ? `<div class="tel"><span class="num">${esc(fmtPhone(t.c))}</span><a href="tel:${esc(t.c)}" data-stop>CALL</a><a href="sms:${esc(t.c)}" data-stop>TEXT</a></div>` : ''}</div>`;
    if (showDet) h += `<div class="hud opts">${t.practice ? '' : `<button data-act="send">SEND NOTES</button>`}<button data-act="done">${t.done ? 'REOPEN' : 'MARK DONE ✓'}</button>${t.practice ? '' : '<button data-act="editwc">EDIT WHERE / NUMBER</button>'}${t.practice ? '<button class="dg" data-act="rmpractice">REMOVE PRACTICE</button>' : '<button class="dg" data-act="rmticket">REMOVE FROM PHONE</button>'}</div>`;
    return h;
  }
  function benchView() {
    const t = byN(cur); if (!t) return listView();
    { const seen = evSeen[t.n], ids = (t.entries || []).map((x) => x.id); freshIds = new Set(seen ? ids.filter((id) => !seen.has(id)) : []); evSeen[t.n] = new Set(ids); }
    const ev = (t.entries || []).slice().sort((a, b) => a.t - b.t).map(evHtml).join('');
    return head(sync ? 'SYNCED ' + L.clock(sync.at) : '', sync && L.stale(sync.at), '<button class="ib" data-act="home" aria-label="Back">' + IC.back + '</button><div class="wm" style="font-size:15px;letter-spacing:.16em">SCOUT</div>', '<button type="button" class="chip dn" data-act="kbdone">DONE ✓</button>') +
      ticketHeader(t) +
      `<div class="tl" id="tl">${ev || '<div class="empty"><b>Nothing captured yet</b>Use the buttons below: type, talk, take a photo, or stamp a step. For repeat jobs, tap <b style="display:inline;font-size:14px">STEP</b> for checklists.</div>'}</div>` +
      (listening ? `<div class="hud live"><div class="t">● LISTENING…  <button data-act="stopv" style="float:right;color:#e0d6ff;font:700 11px 'CP';letter-spacing:.1em">STOP</button></div><p id="livep">${esc(liveText)}</p></div>` : '') +
      (composing ? `<div class="comp"><textarea id="compx" placeholder="What did you do or see?" rows="2"></textarea><button data-act="addtext">ADD</button></div>` : '') +
      `<div class="hud dock d6"><button data-act="type" class="${composing ? 'on' : ''}">${IC.type}TYPE</button><button data-act="voice" class="${listening ? 'on' : ''}">${IC.voice}VOICE</button><button data-act="photo">${IC.photo}PHOTO</button><button data-act="tag" class="sc" aria-label="Scan a serial number or barcode">${IC.bar}SCAN</button><button data-act="step" class="${prefs.seenCl ? '' : 'nw'}">${IC.step}STEP</button><button data-act="ai" class="ai">${IC.robot}A.I.</button></div>`;
  }
  let showDet = false;
  const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  async function addEntry(k, x, extra) { const t = byN(cur); if (!t) return null; const e = Object.assign({ id: rid(), t: Date.now(), k, x: x || '' }, extra || {}); t.entries = t.entries || []; t.entries.push(e); await saveT(t); render(); scrollEnd(); return e; }
  const scrollEnd = () => { const tl = $('#tl'); if (tl) tl.scrollTop = tl.scrollHeight; };
  // voice: the phone's own speech engine (the keyboard microphone always works as a fallback)
  let rec = null, recFinal = '';
  function startVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast('Voice typing is not available in this browser. Tap TYPE and use your keyboard microphone.'); composing = true; render(); return; }
    recFinal = ''; liveText = ''; listening = true;
    try {
      rec = new SR(); rec.continuous = true; rec.interimResults = true; rec.lang = navigator.language || 'en-US';
      rec.onresult = (ev) => { let interim = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const r = ev.results[i]; if (r.isFinal) recFinal += r[0].transcript + ' '; else interim += r[0].transcript; } liveText = (recFinal + interim).trim(); const p = $('#livep'); if (p) p.textContent = liveText; };
      rec.onerror = (ev) => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { listening = false; toast('Scout needs the microphone. Allow it in your browser settings, or use the keyboard microphone under TYPE.'); render(); } };
      rec.onend = () => { if (listening) { try { rec.start(); } catch (e) { /* already running */ } } };
      rec.start();
    } catch (e) { listening = false; toast('Voice typing could not start. Use TYPE and your keyboard microphone.'); }
    render();
  }
  async function stopVoice() { listening = false; try { rec && rec.stop(); } catch (e) { /* stopped */ } const txt = (liveText || recFinal).trim(); liveText = ''; recFinal = ''; if (txt) await addEntry('voice', txt); else render(); }
  // photos: shrunk to a sensible size so the end-of-day email stays small
  // the picture size is read from the file's first bytes, so a big camera photo can be decoded straight down to a small one (much faster than opening all of it)
  async function imgSize(file) {
    try { const b = new DataView(await file.slice(0, 262144).arrayBuffer()); if (b.getUint16(0) !== 0xFFD8) return null; let o = 2;
      while (o < b.byteLength - 9) { if (b.getUint8(o) !== 0xFF) { o++; continue; } const m = b.getUint8(o + 1); if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: b.getUint16(o + 5), w: b.getUint16(o + 7) }; o += 2 + b.getUint16(o + 2); } } catch (e) { /* not a plain JPEG */ }
    return null;
  }
  let lastPhoto = null;
  async function shrink(file) {
    const t00 = performance.now(), sz = await imgSize(file), t0 = performance.now(); let bmp;
    try {
      const opt = { imageOrientation: 'from-image' }; if (sz && Math.min(sz.w, sz.h) >= 1700) { opt.resizeWidth = 1600; opt.resizeQuality = 'medium'; }
      bmp = await createImageBitmap(file, opt);
    } catch (e) { bmp = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(file); }); }
    const t1 = performance.now(), w = bmp.width || bmp.naturalWidth, h = bmp.height || bmp.naturalHeight, k = Math.min(1, 1600 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); if (bmp.close) bmp.close();
    const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.82)); const t2 = performance.now();
    lastPhoto = { from: file.size, to: blob.size, w: c.width, h: c.height, read: Math.round(t0 - t00), decode: Math.round(t1 - t0), encode: Math.round(t2 - t1) }; return blob;
  }
  async function takePhoto(file) {
    if (!file) return; const t = byN(cur); if (!t) return; const tIn = performance.now();
    const e = { id: rid(), t: Date.now(), k: 'photo', x: '', ph: null, cap: '', pending: true }; t.entries = t.entries || []; t.entries.push(e); render(); scrollEnd(); // the card shows at once, "Saving photo..."
    try {
      const blob = await shrink(file), id = rid(); await DB.put('photos', { id, blob }); urls.set(id, URL.createObjectURL(blob)); e.ph = id; delete e.pending; await saveT(t); lastPhoto.save = Math.round(performance.now() - tIn - lastPhoto.read - lastPhoto.decode - lastPhoto.encode); lastPhoto.total = Math.round(performance.now() - tIn); e.dbg = 'Saved in ' + (lastPhoto.total / 1000).toFixed(1) + 's: read ' + (lastPhoto.read / 1000).toFixed(1) + ', open ' + (lastPhoto.decode / 1000).toFixed(1) + ', shrink ' + (lastPhoto.encode / 1000).toFixed(1) + ', save ' + (lastPhoto.save / 1000).toFixed(1) + ' · was ' + Math.round(lastPhoto.from / 1024) + ' KB, now ' + Math.round(lastPhoto.to / 1024) + ' KB'; await saveT(t);
    } catch (err) { t.entries = t.entries.filter((x) => x !== e); toast('That photo could not be saved. Try again.'); render(); return; }
    render(); scrollEnd(); setTimeout(() => { const i = $('[data-cap="' + e.id + '"]'); if (i) { i.focus(); i.scrollIntoView({ block: 'center' }); } }, 80);
  }
  async function loadUrls(t) { for (const e of t.entries || []) if (e.k === 'photo' && e.ph && !urls.has(e.ph)) { const p = await DB.get('photos', e.ph); if (p) urls.set(e.ph, URL.createObjectURL(p.blob)); } }


  // ---------- A.I. (a chat inside each ticket, with the tech's own OpenAI key) ----------
  let aiBusy = false, aiPending = null, aiRec = null;
  const aiHas = () => !!(prefs.ai && prefs.ai.key);
  const aiText = (x) => esc(x).replace(/\n/g, '<br>');
  function aiView() {
    const t = byN(cur); if (!t) return listView();
    return '<div class="aiscreen">' +
      head('', false, '<button class="ib" data-act="aiback" aria-label="Back">' + IC.back + '</button><div class="aiav">' + IC.robot + '</div><div class="wm" style="font-size:15px;letter-spacing:.16em">A.I.<small>' + esc(t.n) + (t.f ? ' · ' + esc(String(t.f).toUpperCase()) : '') + '</small></div>', '<button type="button" class="chip fn" data-act="aifinal">FINAL NOTE</button>') +
      '<div class="aichat" id="aichat"></div>' +
      '<div class="inp"><input id="aix" type="text" enterkeyhint="send" autocomplete="off" placeholder="Talk to A.I." maxlength="1200"><button class="r" data-act="aimic" id="aimic" aria-label="Talk">' + IC.voice + '</button><button class="r s" data-act="aisend" aria-label="Send">' + IC.send + '</button></div>' +
      '<div class="priv">No patient info please. Only this ticket\'s notes are sent, with names and numbers removed.</div></div>';
  }
  let aiAnim = null, aiAnimT = 0;
  const calm = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  function aiTypeOut(i) { // the newest reply types out with a scanning cursor, then the full bubble (buttons, undo) appears
    clearInterval(aiAnimT); const t = byN(cur), m = t && t.chat && t.chat[i]; if (!m || calm() || m.err || !m.x || m.x.length > 700) { aiAnim = null; aiPaint(); return; }
    aiAnim = { i, n: 0 }; const step = Math.max(2, Math.round(m.x.length / 70));
    aiAnimT = setInterval(() => {
      const tt = byN(cur), mm = tt && tt.chat && tt.chat[i], el = $('[data-mi="' + i + '"] .tx');
      if (screen !== 'ai' || !mm || !el) { clearInterval(aiAnimT); aiAnim = null; return; }
      aiAnim.n = Math.min(mm.x.length, aiAnim.n + step);
      if (aiAnim.n >= mm.x.length) { clearInterval(aiAnimT); aiAnim = null; aiPaint(); return; }
      el.innerHTML = aiText(mm.x.slice(0, aiAnim.n)) + '<span class="cur"></span>'; const box = $('#aichat'); if (box) box.scrollTop = box.scrollHeight;
    }, 22);
  }
  function aiPaint() {
    const t = byN(cur), box = $('#aichat'); if (!t || !box) return;
    const chat = t.chat || [], hello = !aiHas()
      ? '<div class="b sc"><small>A.I.</small>Hi! To wake me up, add your OpenAI key in Settings. It stays on this phone.<div class="acts"><button data-act="aikey">ADD YOUR KEY</button></div></div>'
      : '<div class="b sc"><small>A.I.</small>Hey! I\'m here for ' + esc(t.n) + '. Tell me what\'s going on and I\'ll help.</div>';
    box.innerHTML = hello + chat.map((m, i) => m.r === 'u'
      ? '<div class="b me"><small>YOU</small>' + aiText(m.x) + '</div>'
      : '<div class="b sc' + (m.err ? ' er' : '') + '" data-mi="' + i + '"><small>A.I.</small><span class="tx">' + (aiAnim && aiAnim.i === i ? aiText(m.x.slice(0, aiAnim.n)) + '<span class="cur"></span>' : aiText(m.x)) + '</span>' + (aiAnim && aiAnim.i === i ? '' : (m.did || []).map((d, j) => '<div class="did' + (d.undone ? ' un' : '') + '">' + (d.undone ? 'Undone: ' : '✓ ') + (d.k === 'note' ? 'Added to the timeline' : d.k === 'step' ? 'Stamped step' : d.k === 'check' ? 'Put a checklist on the timeline' : d.k === 'nb' ? 'Saved to your Library' : d.k === 'tick' ? 'Ticked' : 'Saved as the final note') + ': <b>' + esc(d.x) + '</b>' + (d.undone ? '' : (d.k === 'final' ? ' <button data-act="aicopy" data-i="' + i + '" data-j="' + j + '">COPY</button>' : '') + ' <button data-act="aiundo" data-i="' + i + '" data-j="' + j + '">UNDO</button>') + '</div>').join('') + (m.err || !m.x || (m.did && m.did.length) ? '' : '<div class="acts"><button data-act="aicopy" data-i="' + i + '">COPY</button></div>')) + '</div>').join('') +
      (aiBusy ? '<div class="b sc"><small>A.I.</small><span class="dots"><i></i><i></i><i></i></span></div>' : '');
    box.scrollTop = box.scrollHeight;
  }
  async function aiSend(text) {
    const t = byN(cur); text = (text || '').trim(); if (!t || !text || aiBusy) return;
    if (!aiGate({ type: 'chat', text })) return;
    t.chat = t.chat || []; t.chat.push({ r: 'u', x: text, at: Date.now() }); aiBusy = true; await saveT(t); aiPaint();
    try {
      const out = await AI.askFull({ key: prefs.ai.key, model: prefs.ai.model, ticket: t, chat: t.chat, lists: prefs.lists || [], nb: nbRelevant(text), nbFolders: nb.folders.map((f) => f.name) }), did = [];
      for (const c of out.calls) {
        const x = String((c.args && (c.args.text || c.args.name)) || '').trim(); if (!x && !/^(make_checklist|tick_items)$/.test(c.name)) continue;
        if (c.name === 'add_note') { const e = { id: rid(), t: Date.now(), k: 'type', x, ai: true }; t.entries = t.entries || []; t.entries.push(e); did.push({ k: 'note', id: e.id, x }); }
        else if (c.name === 'add_step') { const e = { id: rid(), t: Date.now(), k: 'step', x: x.slice(0, 30) }; t.entries = t.entries || []; t.entries.push(e); did.push({ k: 'step', id: e.id, x: e.x }); }
        else if (c.name === 'make_checklist') { const its = (c.args.items || []).map((q) => String(q).trim()).filter(Boolean).slice(0, 12); const ttl = String(c.args.title || 'Checklist').trim().slice(0, 40); if (!its.length) continue; const e = { id: rid(), t: Date.now(), k: 'check', x: ttl, items: its.map((q) => ({ x: q, d: false })) }; t.entries = t.entries || []; t.entries.push(e); did.push({ k: 'check', id: e.id, x: ttl + ' (' + its.length + ' items)' }); }
        else if (c.name === 'tick_items') { const ck = (t.entries || []).filter((x) => x.k === 'check').pop(); if (!ck) continue; const hit = []; (c.args.items || []).forEach((q) => { const k = String(q).trim().toLowerCase(), n = /^\d+$/.test(k) ? +k - 1 : -1; (ck.items || []).forEach((it, i) => { if (!it.d && (i === n || (n < 0 && k.length > 2 && it.x.toLowerCase().includes(k)))) { it.d = true; hit.push(i); } }); }); if (hit.length) did.push({ k: 'tick', id: ck.id, idx: hit, x: hit.map((i) => ck.items[i].x).join(', ') }); flashItem(ck.id, hit); buzz(12); }
        else if (c.name === 'save_to_notebook') { const ti = String(c.args.title || '').trim().slice(0, 80), bx = String(c.args.text || '').trim(), fo = String(c.args.folder || '').trim().slice(0, 24); if (!ti && !bx) continue; const fd = nb.folders.find((f) => f.name.toLowerCase() === fo.toLowerCase()), e = { id: rid(), t: ti || bx.split('\n')[0].slice(0, 40), x: bx, fid: fd ? fd.id : '', ph: null, at: Date.now(), from: t.n }; nb.entries.push(e); await saveNb(); did.push({ k: 'nb', id: e.id, x: e.t + (fd ? ' (' + fd.name + ')' : ' (unfiled)') }); }
        else if (c.name === 'set_final_note') { did.push({ k: 'final', prev: t.final || null, x }); t.final = { x, at: Date.now() }; }
      }
      t.chat.push({ r: 'a', x: out.text || (did.length ? 'Got it.' : ''), did, at: Date.now() });
    } catch (e) { t.chat.push({ r: 'a', x: AI.explain(e), err: true, at: Date.now() }); }
    aiBusy = false; t.chat = t.chat.slice(-40); await saveT(t); if (screen === 'ai' && cur === t.n) { const li = t.chat.length - 1, lm = t.chat[li]; if (lm && lm.r === 'a' && !lm.err && lm.x) { aiAnim = { i: li, n: 0 }; aiPaint(); aiTypeOut(li); } else aiPaint(); }
  }
  // asks once for permission to send the ticket's notes to OpenAI; then carries on with what the tech was doing
  function aiGate(next) {
    if (!aiHas()) { toast('Add your OpenAI key in Settings first.', 'SETTINGS', () => settings()); return false; }
    if (!prefs.aiok) { aiPending = next; sheet(`<h3>Before we chat</h3><div class="sub">A.I. sends this ticket's notes to OpenAI, using your own key, so it can help. Names, e-mail addresses and phone numbers are swapped for markers first and put back when the answer comes home. Please do not type patient information.</div><button class="btn fill" data-act="aiok">I UNDERSTAND</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">NOT NOW</button>`); return false; }
    return true;
  }
  // CLEAN UP: fix one note's grammar, keep the original one tap away
  async function cleanNote(id) {
    const t = byN(cur), e = t && (t.entries || []).find((x) => x.id === id); if (!e || e.busy) return;
    if (!aiGate({ type: 'clean', id })) return;
    e.busy = true; render();
    try { const out = await AI.rewrite({ key: prefs.ai.key, model: prefs.ai.model, ticket: t, text: e.x }); if (out && out !== e.x) { e.orig = e.orig || e.x; e.x = out; e.cleaned = true; } else toast('That one already looks good.'); }
    catch (err) { toast(AI.explain(err)); }
    delete e.busy; openEv = id; await saveT(t); render();
  }
  function aiMic() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, b = $('#aimic'), x = $('#aix');
    if (aiRec) { try { aiRec.stop(); } catch (e) { /* stopped */ } return; }
    if (!SR) { toast('Voice typing is not available here. Use your keyboard microphone.'); if (x) x.focus(); return; }
    try {
      aiRec = new SR(); aiRec.continuous = false; aiRec.interimResults = true; aiRec.lang = navigator.language || 'en-US'; let fin = '';
      aiRec.onresult = (ev) => { let im = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const r = ev.results[i]; if (r.isFinal) fin += r[0].transcript + ' '; else im += r[0].transcript; } if (x) x.value = (fin + im).trim(); };
      aiRec.onerror = (ev) => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') toast('Scout needs the microphone. Allow it in your browser settings.'); };
      aiRec.onend = () => { aiRec = null; if (b) b.classList.remove('on'); if (x && x.value.trim()) aiSend(x.value).then(() => { if (x) x.value = ''; }); };
      aiRec.start(); if (b) b.classList.add('on');
    } catch (e) { aiRec = null; toast('Voice typing could not start.'); }
  }


  // ---------- photo markup: arrows and circles drawn right on the picture ----------
  async function openMark(id) {
    const t = byN(cur), e = t && (t.entries || []).find((x) => x.id === id); if (!e || !e.ph) return;
    const rec = await DB.get('photos', e.ph); if (!rec) return; let bmp; try { bmp = await createImageBitmap(rec.blob); } catch (err) { toast('That photo could not be opened.'); return; }
    const W = bmp.width, H = bmp.height, shapes = []; let tool = 'arrow', color = '#ff3b4a', cur2 = null;
    const ov = document.createElement('div'); ov.className = 'mk';
    ov.innerHTML = `<div class="mkt"><button data-mk="cancel" class="ib" aria-label="Cancel">${IC.x}</button><div class="wm" style="font-size:15px;letter-spacing:.16em">MARK UP</div><button data-mk="save" class="chip dn" style="display:block;margin-left:auto">SAVE</button></div><div class="mkc"><canvas id="mkc" width="${W}" height="${H}"></canvas></div>
      <div class="mkb2"><div class="mkr"><button data-mk="t:arrow" class="on">ARROW</button><button data-mk="t:circle">CIRCLE</button><button data-mk="t:pen">PEN</button><i class="sp"></i><button data-mk="c:#ff3b4a" class="sw on" style="--c:#ff3b4a"></button><button data-mk="c:#ffd23f" class="sw" style="--c:#ffd23f"></button><button data-mk="c:#ffffff" class="sw" style="--c:#ffffff"></button><button data-mk="c:#2de6d2" class="sw" style="--c:#2de6d2"></button></div><div class="mkr"><button data-mk="undo">UNDO</button><button data-mk="clear">CLEAR</button></div><div class="mkh">Drag on the picture. Arrow: from the tail to the point. Circle: drag across what to circle.</div></div>`;
    ov.insertAdjacentHTML('afterbegin', bgLayer(4));
    document.body.appendChild(ov);
    const cv = ov.querySelector('#mkc'), cx = cv.getContext('2d'), lw = Math.max(5, Math.round(Math.max(W, H) / 170));
    const drawShape = (o) => {
      cx.strokeStyle = o.c; cx.fillStyle = o.c; cx.lineWidth = lw; cx.lineCap = 'round'; cx.lineJoin = 'round'; cx.shadowColor = 'rgba(0,0,0,.55)'; cx.shadowBlur = lw * 1.2;
      if (o.k === 'pen') { const q = o.pts; if (q.length < 2) return; cx.beginPath(); cx.moveTo(q[0].x, q[0].y); for (let i = 1; i < q.length - 1; i++) cx.quadraticCurveTo(q[i].x, q[i].y, (q[i].x + q[i + 1].x) / 2, (q[i].y + q[i + 1].y) / 2); cx.lineTo(q[q.length - 1].x, q[q.length - 1].y); cx.stroke(); }
      else if (o.k === 'circle') { cx.beginPath(); cx.ellipse((o.x0 + o.x1) / 2, (o.y0 + o.y1) / 2, Math.max(2, Math.abs(o.x1 - o.x0) / 2), Math.max(2, Math.abs(o.y1 - o.y0) / 2), 0, 0, Math.PI * 2); cx.stroke(); }
      else { const dx = o.x1 - o.x0, dy = o.y1 - o.y0, len = Math.hypot(dx, dy); if (len < 4) return; const a = Math.atan2(dy, dx), hs = Math.min(len * 0.6, lw * 5); cx.beginPath(); cx.moveTo(o.x0, o.y0); cx.lineTo(o.x1 - Math.cos(a) * hs * 0.6, o.y1 - Math.sin(a) * hs * 0.6); cx.stroke(); cx.beginPath(); cx.moveTo(o.x1, o.y1); cx.lineTo(o.x1 - hs * Math.cos(a - 0.45), o.y1 - hs * Math.sin(a - 0.45)); cx.lineTo(o.x1 - hs * Math.cos(a + 0.45), o.y1 - hs * Math.sin(a + 0.45)); cx.closePath(); cx.fill(); }
      cx.shadowBlur = 0;
    };
    const paint = () => { cx.clearRect(0, 0, W, H); cx.drawImage(bmp, 0, 0, W, H); shapes.forEach(drawShape); if (cur2) drawShape(cur2); };
    const pt = (ev) => { const r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height }; };
    cv.addEventListener('pointerdown', (ev) => { ev.preventDefault(); cv.setPointerCapture(ev.pointerId); const q = pt(ev); cur2 = { k: tool, c: color, x0: q.x, y0: q.y, x1: q.x, y1: q.y }; if (tool === 'pen') cur2.pts = [q]; paint(); });
    cv.addEventListener('pointermove', (ev) => { if (!cur2) return; const q = pt(ev); cur2.x1 = q.x; cur2.y1 = q.y; if (cur2.pts) cur2.pts.push(q); paint(); });
    const end = () => { if (cur2) { if (cur2.pts ? cur2.pts.length > 2 : Math.hypot(cur2.x1 - cur2.x0, cur2.y1 - cur2.y0) > 8) shapes.push(cur2); cur2 = null; paint(); } };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    ov.addEventListener('click', async (ev) => {
      const b = ev.target.closest('[data-mk]'); if (!b) return; const [k, v] = b.dataset.mk.split(':');
      if (k === 't') { tool = v; ov.querySelectorAll('[data-mk^="t:"]').forEach((x) => x.classList.toggle('on', x === b)); }
      else if (k === 'c') { color = v; ov.querySelectorAll('[data-mk^="c:"]').forEach((x) => x.classList.toggle('on', x === b)); }
      else if (k === 'undo') { shapes.pop(); paint(); } else if (k === 'clear') { shapes.length = 0; paint(); }
      else if (k === 'cancel') { ov.remove(); }
      else if (k === 'save') {
        if (!shapes.length) { ov.remove(); return; }
        const blob = await new Promise((res) => cv.toBlob(res, 'image/jpeg', 0.86)), nid = rid(); await DB.put('photos', { id: nid, blob }); urls.set(nid, URL.createObjectURL(blob));
        if (!e.ph0) e.ph0 = e.ph; else await DB.del('photos', e.ph); e.ph = nid; await saveT(t); ov.remove(); render(); toast('Marked up. ORIGINAL is under the photo if you want it back.');
      }
    });
    paint();
  }
  async function unmark(id) { const t = byN(cur), e = t && (t.entries || []).find((x) => x.id === id); if (!e || !e.ph0) return; await DB.del('photos', e.ph); e.ph = e.ph0; delete e.ph0; await loadUrls(t); await saveT(t); render(); }


  // ---------- the CHECKLIST button: saved lists, build one with A.I., or write your own ----------
  async function addCheck(title, items) {
    const t = byN(cur); const its = (items || []).map((q) => String(q).trim()).filter(Boolean).slice(0, 12); if (!t || !its.length) return;
    const e = { id: rid(), t: Date.now(), k: 'check', x: String(title || 'Checklist').trim().slice(0, 40) || 'Checklist', items: its.map((q) => ({ x: q, d: false })) };
    t.entries = t.entries || []; t.entries.push(e); await saveT(t); closeSheet(); render(); scrollEnd();
  }
  function listSheet() {
    prefs.seenCl = true; saveMeta();
    const my = prefs.lists || [];
    sheet(`<h3>Checklists</h3><div class="sub">For repeat jobs. Tick items as you go. They go in your end-of-day note.</div>
      ${my.length ? '<label class="lab">MY CHECKLISTS</label><div class="chips" style="margin-bottom:6px">' + my.map((l, i) => `<button data-act="cladd" data-i="${i}">${esc(l.name)}<small style="opacity:.7"> · ${l.items.length}</small></button>`).join('') + '</div>' : ''}
      <label class="lab" for="cln">BUILD ONE WITH A.I.</label><div style="display:flex;gap:8px"><input id="cln" class="txt" type="text" placeholder="e.g. Laptop swap, new hire setup" maxlength="60" autocomplete="off"><button class="btn fill" style="width:auto;padding:0 16px;height:46px;font-size:12px" data-act="clai" id="clai">BUILD</button></div>
      <label class="lab" for="clt">OR WRITE YOUR OWN</label><input id="clt" class="txt" type="text" placeholder="Name" maxlength="40" autocomplete="off"><textarea id="cli" class="txt" rows="4" style="height:auto;padding:10px 12px;margin-top:8px" placeholder="One item per line"></textarea>
      <div style="height:10px"></div><button class="btn g" data-act="clown">ADD MY LIST</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">CLOSE</button>`);
  }


  // ---------- SCAN TAG: read a service tag / asset barcode with the phone's camera and add it to the notes ----------
  let tagStream = null, tagOn = false;
  function stopTag() { tagOn = false; if (tagStream) { tagStream.getTracks().forEach((x) => x.stop()); tagStream = null; } const w = $('.scan.tag'); if (w) w.remove(); }
  function tagSheet(code) {
    const t = byN(cur); if (!t) return;
    sheet(`<h3>${code ? 'Tag found' : 'Type the tag'}</h3>${code ? `<div class="tagv">${esc(code)}</div><div class="sub">Check it matches the sticker.</div>` : '<div class="sub">This phone cannot read barcodes. Type the tag from the sticker (a photo of it also works: tap PHOTO).</div><input id="tagx" class="txt" type="text" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="e.g. 7XK2P93" maxlength="40">'}
      <div style="height:12px"></div><button class="btn fill" data-act="tagadd"${code ? ` data-v="${esc(code)}"` : ''}>ADD TO NOTES</button><div style="height:8px"></div>${code ? '<button class="btn g" data-act="tag">SCAN AGAIN</button><div style="height:8px"></div>' : ''}<button class="btn g" data-act="closesheet">CANCEL</button>`);
    if (!code) setTimeout(() => { const x = $('#tagx'); if (x) x.focus(); }, 80);
  }
  async function startTag() {
    closeSheet(); if (!byN(cur)) return;
    if (!('BarcodeDetector' in window)) { tagSheet(''); return; }
    let det; try { const want = ['code_128', 'code_39', 'code_93', 'codabar', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'itf', 'qr_code', 'data_matrix', 'pdf417'], have = await window.BarcodeDetector.getSupportedFormats(); det = new window.BarcodeDetector({ formats: want.filter((f) => !have.length || have.includes(f)) }); } catch (e) { tagSheet(''); return; }
    const wrap = document.createElement('div'); wrap.className = 'scan tag'; wrap.innerHTML = '<video playsinline muted></video><div class="frame wide"><div class="sweep"></div></div><div class="msg">Point at the barcode on the sticker</div><button class="ib x" data-act="tagx" aria-label="Close">' + IC.x + '</button>'; document.body.appendChild(wrap);
    try { tagStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } }, audio: false }); } catch (e) { stopTag(); toast('Scout needs the camera to scan. Allow it in your browser settings.'); return; }
    const v = $('.scan.tag video'); v.srcObject = tagStream; await v.play().catch(() => {}); tagOn = true;
    const tick = async () => {
      if (!tagOn) return;
      try { if (v.videoWidth) { const r = await det.detect(v); if (r && r[0] && r[0].rawValue) { const code = String(r[0].rawValue).trim(); stopTag(); if (navigator.vibrate) navigator.vibrate(60); tagSheet(code); return; } } } catch (e) { /* try the next frame */ }
      if (tagOn) setTimeout(tick, 180);
    };
    tick();
  }


  // ---------- PARTS: scan parts and gear with the camera, keep counts. In a ticket (rides in the email) or as a stand-alone scan list ----------
  let ps = null, psStream = null, psOn = false, psLast = '', psNone = 0, psTyping = false, psAudio = null, psNoDet = false;
  const psName = (c) => (prefs.pn && prefs.pn[c]) || '';
  const psList = () => (ps && ps.mode === 'list' ? (prefs.scanLists || []).find((x) => x.id === ps.lid) : null);
  function psItems() {
    if (!ps) return [];
    if (ps.mode === 'ticket') { const t = byN(ps.tn), e = t && (t.entries || []).find((x) => x.k === 'parts'); return e ? e.items : []; }
    const l = psList(); return l ? l.items : [];
  }
  async function psPut(items) {
    if (ps.mode === 'ticket') {
      const t = byN(ps.tn); if (!t) return; t.entries = t.entries || []; const e = t.entries.find((x) => x.k === 'parts');
      if (!items.length) { if (e) t.entries = t.entries.filter((x) => x !== e); } else if (e) e.items = items; else t.entries.push({ id: rid(), t: Date.now(), k: 'parts', x: 'Parts', items });
      await saveT(t);
    } else { const l = psList(); if (l) { l.items = items; l.at = Date.now(); } await saveMeta(); }
  }
  function psBeep(dup) {
    if (prefs.psSnd === false) return;
    try { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; psAudio = psAudio || new A(); if (psAudio.state === 'suspended') psAudio.resume(); const o = psAudio.createOscillator(), g = psAudio.createGain(); o.type = 'square'; o.frequency.value = dup ? 700 : 1500; g.gain.value = 0.04; o.connect(g); g.connect(psAudio.destination); o.start(); o.stop(psAudio.currentTime + (dup ? 0.2 : 0.07)); } catch (e) { /* no sound here */ }
  }
  async function psAdd(code) {
    code = String(code || '').trim().slice(0, 80); if (!code || !ps) return;
    const items = psItems().slice(), i = items.findIndex((x) => x.c === code); let it;
    ps.prev = items.map((x) => Object.assign({}, x)); // one step back, for UNDO
    if (i >= 0) { it = Object.assign({}, items[i], { q: items[i].q + 1 }); items.splice(i, 1); } else it = { c: code, n: psName(code), q: 1 };
    ps.dup = it.q === 2; // the SECOND scan of a code gets an amber warning (3rd, 4th... are plain counting)
    items.unshift(it); ps.last = code; ps.flash = Date.now();
    await psPut(items); psBeep(ps.dup); buzz(ps.dup ? [60, 50, 60] : 25); psPaint();
  }
  const psTotals = () => { const its = psItems(); return { items: its.length, pcs: its.reduce((a, i) => a + i.q, 0) }; };
  function psRows() {
    const its = psItems();
    if (!its.length) return '<div class="psempty">Nothing scanned yet. Point the camera at a barcode, or tap TYPE IT.</div>';
    return its.map((it, i) => `<div class="psr${ps.flash && ps.last === it.c && Date.now() - ps.flash < 1200 ? ' new' : ''}"><button type="button" class="psn" data-act="psname" data-i="${i}"><b class="${it.n ? '' : 'un'}">${it.n ? esc(it.n) : 'NEW CODE · TAP TO NAME'}</b><small>${esc(it.c)}</small>${it.m ? '<small class="psm">▸ ' + esc(it.m) + '</small>' : ''}</button><div class="pspm"><button type="button" data-act="psdec" data-i="${i}" aria-label="One less">−</button><button type="button" data-act="psinc" data-i="${i}" aria-label="One more">+</button></div><span class="psq">×${it.q}</span></div>`).join('');
  }
  function psPaint() { // update the counts and the list without touching the camera
    const hit = $('#pshit'), box = $('#psl'), st = $('#psst'); if (!box) return;
    box.innerHTML = psRows(); const tt = psTotals(); if (st) st.innerHTML = (ps.mode === 'list' ? tt.pcs + (tt.pcs === 1 ? ' SCAN · ' : ' SCANS · ') : '') + tt.items + (tt.items === 1 ? ' ITEM' : ' ITEMS') + (ps.mode === 'ticket' ? ' · ' + tt.pcs + ' PCS' : '');
    if (hit && ps.last) { const q = (psItems()[0] || {}).q || 1; hit.hidden = false; hit.classList.toggle('dup', !!ps.dup); hit.classList.remove('pop'); void hit.offsetWidth; hit.classList.add('pop'); hit.innerHTML = (ps.dup ? '<b>⚠ AGAIN ×' + q + '</b>' : '<b>✓ ADDED</b>') + '<span>' + esc(ps.last) + '</span><button type="button" data-act="psname" data-i="0">NOTE</button><button type="button" data-act="psundo">UNDO</button>'; }
    else if (hit) hit.hidden = true;
  }
  function psStop() { psOn = false; if (psStream) { psStream.getTracks().forEach((x) => x.stop()); psStream = null; } }
  // a barcode only counts when the camera reads the SAME value on 3 frames in a row, and a UPC/EAN must pass its own check digit (stops flickering misreads)
  const psOkSum = (c, f) => { const n = { ean_13: 13, upc_a: 12, ean_8: 8 }[f]; if (!n) return true; if (!/^\d+$/.test(c) || c.length !== n) return false; const d = c.split('').map(Number), k = d.pop(); let t = 0; d.reverse().forEach((x, i) => { t += x * (i % 2 === 0 ? 3 : 1); }); return (10 - (t % 10)) % 10 === k; };
  async function psCam() {
    psStop(); if (!ps || ps.view !== 'scan' || psTyping) return;
    if (!('BarcodeDetector' in window)) { psNoDet = true; psTyping = true; psRender(); return; }
    let det; try { const want = ['code_128', 'code_39', 'code_93', 'codabar', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'itf', 'qr_code', 'data_matrix', 'pdf417'], have = await window.BarcodeDetector.getSupportedFormats(); det = new window.BarcodeDetector({ formats: want.filter((f) => !have.length || have.includes(f)) }); } catch (e) { psNoDet = true; psTyping = true; psRender(); return; }
    let s; try { s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } }, audio: false }); } catch (e) { toast('Scout needs the camera to scan. Allow it in your browser settings, or tap TYPE IT.'); psTyping = true; psRender(); return; }
    const v = $('#pso video'); if (!ps || !v || psTyping) { s.getTracks().forEach((x) => x.stop()); return; }
    psStream = s; v.srcObject = s; await v.play().catch(() => {}); psOn = true; psLast = ''; psNone = 0; let cand = '', candN = 0, rearm = false;
    const tick = async () => {
      if (!psOn) return; let found = '';
      try { if (v.videoWidth) { const r = await det.detect(v); if (r && r[0] && r[0].rawValue) { const c0 = String(r[0].rawValue).trim(); if (psOkSum(c0, r[0].format)) found = c0; } } } catch (e) { /* try the next frame */ }
      if (!psOn) return;
      if (found) {
        if (psNone && Date.now() - psNone > 600) rearm = true; psNone = 0; // the camera looked away long enough: the same code may count again
        if (found === cand) candN++; else { cand = found; candN = 1; }
        if (candN >= 3 && (found !== psLast || rearm)) { psLast = found; rearm = false; await psAdd(found); } // holding on one code counts once, and a one-frame misread never counts
      } else { cand = ''; candN = 0; if (!psNone) psNone = Date.now(); }
      if (psOn) setTimeout(tick, 120);
    };
    tick();
  }
  function psShow(o) {
    ps = Object.assign({ view: 'scan', last: '', flash: 0 }, o); psTyping = false; psNoDet = false;
    if (ps.mode === 'list' && !ps.lid) ps.view = 'index';
    try { const A = window.AudioContext || window.webkitAudioContext; if (A && !psAudio) psAudio = new A(); } catch (e) { /* no sound here */ }
    let o2 = $('#pso'); if (!o2) { o2 = document.createElement('div'); o2.id = 'pso'; document.body.appendChild(o2); }
    psRender();
  }
  function psRender() {
    const o = $('#pso'); if (!o || !ps) return; psStop();
    const t = ps.mode === 'ticket' ? byN(ps.tn) : null, l = psList(), snd = prefs.psSnd !== false;
    const title = ps.view === 'index' ? 'SCAN LISTS' : ps.mode === 'ticket' ? 'PARTS · ' + esc(ps.tn) : esc((l ? l.name : 'SCAN LIST').toUpperCase());
    const back = ps.mode === 'list' && ps.view === 'scan' ? `<button class="ib" data-act="psback" aria-label="Back to my lists">${IC.back}</button>` : `<div class="aiav">${IC.box}</div>`;
    const hd = `<div class="nbh">${back}<div class="wm" style="font-size:16px;letter-spacing:.2em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${title}</div>${ps.view === 'scan' ? `<button class="ib${snd ? '' : ' off'}" style="margin-left:auto" data-act="pssnd" aria-label="Beep on or off">${snd ? '🔔' : '🔕'}</button>` : '<span style="margin-left:auto"></span>'}<button class="ib" data-act="psx" aria-label="Close">${IC.x}</button></div>`;
    let body;
    if (ps.view === 'index') {
      const ls = (prefs.scanLists || []).slice().sort((a, b) => (b.at || 0) - (a.at || 0));
      body = `<div class="nbscroll"><div class="sub" style="margin:2px 0 12px">Scan a pile of parts or gear. Counts add up. Copy it as text or save a spreadsheet file. Lists stay on this phone.</div><div class="hud fo nw"><input id="psnn" class="fin" type="text" maxlength="30" autocomplete="off" placeholder="NAME: RECEIVING DOCK, CART 3…"><button class="lxb" data-act="psnew">START</button></div>${ls.map((x) => { const q = x.items.reduce((a, i) => a + i.q, 0); return `<div class="hud fo" data-act="psopen" data-id="${x.id}" role="button" tabindex="0"><div class="fi">${IC.box}</div><div class="fnm">${esc(x.name.toUpperCase())}</div><em>${x.items.length} ITEMS · ${q} SCANS</em><button type="button" class="psdl" data-act="psdel" data-id="${x.id}" aria-label="Delete list">${IC.x}</button></div>`; }).join('') || '<div class="psempty">No lists yet. Name one above and start scanning.</div>'}</div>`;
    } else {
      const cam = psTyping ? `<div class="pstype">${psNoDet ? '<div class="sub" style="margin-bottom:8px">This phone cannot read barcodes in the browser. Type the code from the sticker. One line per part.</div>' : ''}<div style="display:flex;gap:8px"><input id="psx" class="fin" style="text-transform:uppercase" type="text" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="TYPE A CODE, ENTER" maxlength="80" enterkeyhint="done"><button class="lxb" style="height:36px" data-act="psadd">ADD</button></div></div>`
        : '<div class="pscam"><video playsinline muted></video><i></i><i></i><i></i><i></i><div class="sweep"></div><b>KEEP SCANNING · BEEP + BUZZ PER HIT</b></div>';
      body = `${cam}<div id="pshit" class="pshit" hidden></div><div class="pssec"><span>${ps.mode === 'ticket' ? 'THIS VISIT' : 'SCANNED'}</span><em id="psst"></em></div><div class="nbscroll" id="psl"></div><div class="psb"><button type="button" data-act="pstype">${psTyping ? (psNoDet ? 'TYPE IT' : 'SCAN') : 'TYPE IT'}</button><button type="button" data-act="pscopy">COPY TEXT</button><button type="button" class="${ps.mode === 'list' ? 'on' : ''}" data-act="pscsv">SHARE FILE</button></div>`;
    }
    o.innerHTML = `<div class="psp">${bgLayer(5)}${hd}${body}</div>`;
    if (ps.view === 'scan') { psPaint(); if (!psTyping) psCam(); else setTimeout(() => { const x = $('#psx'); if (x && !psNoDet) x.focus(); }, 60); }
  }
  function psClose() { psStop(); const o = $('#pso'); if (o) o.remove(); const was = ps; ps = null; psTyping = false; if (was && was.mode === 'ticket') render(); if (was && was.fromNb) nbShow(nbFull); }
  async function psCopy() {
    const tx = L.partsLines(psItems()).join('\n'); if (!tx) { toast('Nothing to copy yet.'); return; }
    try { await navigator.clipboard.writeText(tx); toast('Copied ' + psItems().length + ' lines.'); } catch (e) { toast('Could not copy. Use SAVE .CSV instead.'); }
  }
  async function psCsv() {
    const its = psItems(); if (!its.length) { toast('Nothing to save yet.'); return; }
    const l = psList(), nm = (l ? L.slug(l.name, 24) : L.slug(ps.tn || 'parts', 24)) || 'parts', d = new Date(), stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const fn = 'scout-' + nm + '-' + stamp + '.csv', f = new File([L.partsCsv(its)], fn, { type: 'text/csv' });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: l ? l.name : 'Scout list' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    const url = URL.createObjectURL(f), a = document.createElement('a'); a.href = url; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast('Saved ' + a.download);
  }
  async function psAct(a, b) {
    const its = () => psItems().slice(), i = +b.dataset.i;
    if (a === 'parts') psShow({ mode: 'ticket', tn: cur });
    else if (a === 'plists') psShow({ mode: 'list' });
    else if (a === 'psx') psClose();
    else if (a === 'psback') { psStop(); ps.view = 'index'; ps.lid = ''; psRender(); }
    else if (a === 'pssnd') { prefs.psSnd = prefs.psSnd === false; await saveMeta(); psRender(); }
    else if (a === 'pstype') { psTyping = !psTyping; psNoDet = psNoDet && psTyping; psRender(); }
    else if (a === 'psadd') { const x = $('#psx'), v = x ? x.value.trim() : ''; if (!v) { toast('Type the code first.'); return; } x.value = ''; await psAdd(v.toUpperCase()); const y = $('#psx'); if (y) y.focus(); }
    else if (a === 'psinc' || a === 'psdec') { const l = its(), it = l[i]; if (!it) return; if (a === 'psinc') l[i] = Object.assign({}, it, { q: it.q + 1 }); else if (it.q > 1) l[i] = Object.assign({}, it, { q: it.q - 1 }); else l.splice(i, 1); ps.prev = null; ps.last = ''; ps.dup = false; await psPut(l); buzz(12); psPaint(); }
    else if (a === 'psname') { const it = psItems()[i]; if (!it) return; ps.nm = it.c; sheet(`<h3>Name and note</h3><div class="tagv">${esc(it.c)}</div><div class="sub">The name is remembered for this code. The note is only for this list.</div><input id="psnv" class="txt" type="text" maxlength="60" autocomplete="off" placeholder="Name, e.g. Dell 65W charger" value="${esc(it.n || '')}"><div style="height:8px"></div><input id="psnm" class="txt" type="text" maxlength="80" autocomplete="off" placeholder="Note (optional): damaged, box 3…" value="${esc(it.m || '')}"><div style="height:12px"></div><button class="btn fill" data-act="psnsave">SAVE</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">CANCEL</button>`); setTimeout(() => { const x = $(it.n ? '#psnm' : '#psnv'); if (x) { x.focus(); x.select(); } }, 80); }
    else if (a === 'psnsave') { const v = (($('#psnv') || {}).value || '').trim().slice(0, 60), c = ps && ps.nm; if (!c) return; prefs.pn = prefs.pn || {}; if (v) prefs.pn[c] = v; else delete prefs.pn[c]; const m = (($('#psnm') || {}).value || '').trim().slice(0, 80), l = its().map((x) => { if (x.c !== c) return x; const y = Object.assign({}, x, { n: v }); if (m) y.m = m; else delete y.m; return y; }); closeSheet(); ps.prev = null; ps.last = ''; ps.dup = false; await psPut(l); await saveMeta(); psPaint(); }
    else if (a === 'psundo') { if (ps.prev) { const back = ps.prev; ps.prev = null; ps.last = ''; ps.dup = false; psLast = ''; await psPut(back); psPaint(); toast('Last scan undone.'); } }
    else if (a === 'pscopy') await psCopy();
    else if (a === 'pscsv') psCsv();
    else if (a === 'psnew') { const x = $('#psnn'), d = new Date(), nm = ((x && x.value) || '').trim().slice(0, 30) || 'List ' + (d.getMonth() + 1) + '/' + d.getDate(); const l = { id: rid(), name: nm, at: Date.now(), items: [] }; prefs.scanLists = (prefs.scanLists || []).concat([l]); await saveMeta(); ps.lid = l.id; ps.view = 'scan'; ps.last = ''; psRender(); }
    else if (a === 'psopen') { ps.lid = b.dataset.id; ps.view = 'scan'; ps.last = ''; psRender(); }
    else if (a === 'psdel') { const l = (prefs.scanLists || []).find((x) => x.id === b.dataset.id); if (l && confirm('Delete the list "' + l.name + '"?')) { prefs.scanLists = prefs.scanLists.filter((x) => x !== l); await saveMeta(); psRender(); } }
  }


  // ---------- LIBRARY: your own folders and entries, kept for good (commands, IPs, steps, photos) ----------
  const saveNb = () => DB.put('meta', { k: 'nb', v: nb });
  const nbFolder = (id) => nb.folders.find((f) => f.id === id);
  const nbFName = (id) => { const f = nbFolder(id); return f ? f.name : ''; };
  const nbCount = (id) => nb.entries.filter((e) => (e.fid || '') === id).length;
  const nbSorted = () => nb.folders.slice().sort((a, b) => a.name.localeCompare(b.name));
  function nbMigrate() { // an older notebook kept folder names on the entries: make them real folders
    let ch = false;
    if (!Array.isArray(nb.folders)) { nb.folders = []; ch = true; const seen = {}; nb.entries.forEach((e) => { const n = String(e.f || '').trim(); if (n) { const k = n.toLowerCase(); if (!seen[k]) { seen[k] = { id: rid(), name: n.slice(0, 24) }; nb.folders.push(seen[k]); } e.fid = seen[k].id; } delete e.f; }); }
    nb.entries.forEach((e) => { if (e.fid && !nbFolder(e.fid)) { e.fid = ''; ch = true; } });
    return ch;
  }
  function nbMake(name) { const n = String(name || '').trim().slice(0, 24); if (!n) return null; let f = nb.folders.find((x) => x.name.toLowerCase() === n.toLowerCase()); if (!f) { f = { id: rid(), name: n }; nb.folders.push(f); } return f; }
  const canIns = () => (screen === 'bench' || screen === 'ai') && !!byN(cur);
  const isCode = (x) => /\n/.test(x || '') || /^(ipconfig|ping|nslookup|netsh|sudo|get-|set-|net |dsregcmd|gpupdate|reg |cmd|powershell|ssh |telnet|tracert|arp|route)/i.test((x || '').trim());
  async function nbUrls() { for (const e of nb.entries) if (e.ph && !urls.has(e.ph)) { const p = await DB.get('photos', e.ph); if (p) urls.set(e.ph, URL.createObjectURL(p.blob)); } }
  let nbShown = null;
  // ---------- BACKUP: everything on this phone in one file (tickets, notes, photos, scan lists, notebook, checklists, settings) ----------
  let bkPh = true;
  const bkDays = () => (prefs.lastBackup ? Math.floor((Date.now() - prefs.lastBackup) / 86400000) : null);
  const bkHas = () => tickets.some((t) => !t.practice) || nb.entries.length > 0 || (prefs.scanLists || []).length > 0 || (prefs.lists || []).length > 0;
  const bkMsg = () => { const d = bkDays(); return d === null ? 'NOT BACKED UP YET' : d === 0 ? 'SAFE · BACKED UP TODAY' : d < 3 ? 'SAFE · BACKED UP ' + d + (d === 1 ? ' DAY' : ' DAYS') + ' AGO' : 'BACKED UP ' + d + ' DAYS AGO'; };
  function bkBtn() { // ONE small floppy disk in the header, the same one Sidekick uses (next to settings): green = safe, amber = time to back up, red = a long time. Tap it for the backup sheet.
    if (!bkHas()) return '';
    const d = bkDays(), cl = d !== null && d < 3 ? '' : d !== null && d >= 14 ? ' old' : ' late', m = bkMsg();
    return `<button type="button" class="ib bki${cl}" data-act="bkopen" aria-label="Backup: ${m}" title="${m}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h12l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h8V3M7 21v-7h10v7"/></svg></button>`;
  }
  const bkRead = (blob) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => res(null); r.readAsDataURL(blob); });
  const bkMB = (n) => (n < 100000 ? Math.max(0.1, n / 1048576).toFixed(1) : (n / 1048576).toFixed(n < 10485760 ? 1 : 0)) + ' MB';
  async function bkOpen() {
    const tk = tickets.filter((t) => !t.practice), ev = tk.reduce((a, t) => a.concat(t.entries || []), []);
    const notes = ev.filter((e) => e.k === 'type' || e.k === 'voice').length, photos = ev.filter((e) => e.k === 'photo' && e.ph).length + nb.entries.filter((e) => e.ph).length;
    const sl = prefs.scanLists || [], items = sl.reduce((a, l) => a + (l.items || []).length, 0);
    let bytes = 0; try { (await DB.all('photos')).forEach((p) => { bytes += (p.blob && p.blob.size) || 0; }); } catch (e) { /* the size is only a hint */ }
    const row = (a, b) => `<div class="bkrow"><span>${a}</span><b>${b}</b></div>`, withSz = bkMB(bytes * 1.37 + 40000), noSz = bkMB(40000 + JSON.stringify(tk).length + JSON.stringify(nb).length);
    const d0 = bkDays(), cl0 = d0 !== null && d0 < 3 ? '' : d0 !== null && d0 >= 14 ? ' old' : ' late';
    sheet(`<h3>Back up everything</h3><div class="bkb${cl0}"><i></i><span>${bkMsg()}</span></div><div class="sub">One file with all of this. Save it to Drive, email it to yourself, or keep it on the phone.</div>
      ${row('Tickets, steps and times', '✓ ' + tk.length)}${row('Typed and voice notes', '✓ ' + notes)}${row('Photos and drawings', '✓ ' + photos)}${row('Scan lists and part names', '✓ ' + sl.length + ' · ' + items)}${row('Library and folders', '✓ ' + nb.entries.length)}${row('Checklists and settings', '✓')}
      <div class="sub" style="margin:8px 0 0">Your A.I. key is never saved in the file.</div>
      <div class="bktog"><button type="button" class="${bkPh ? 'on' : ''}" data-act="bkwith">WITH PHOTOS · ${withSz}</button><button type="button" class="${bkPh ? '' : 'on'}" data-act="bkwithout">NO PHOTOS · ${noSz}</button></div>
      <button class="btn fill" data-act="bksave">SAVE BACKUP FILE</button><div style="height:8px"></div><button class="btn g" data-act="bkrestore">RESTORE FROM A FILE</button>
      <div class="sub" style="margin:10px 0 0;text-align:center">Restore only ADDS to what is on this phone. It never deletes anything.</div>`);
  }
  async function bkSave() {
    toast('Packing your backup…');
    const out = { app: 'scout-backup', v: 1, exported: new Date().toISOString(), appVersion: VERSION, withPhotos: bkPh, tickets: [], photos: [], prefs: {}, nb: null };
    const p = Object.assign({}, prefs); ['ai', 'aiok', 'lastBackup'].forEach((k) => delete p[k]); out.prefs = p;
    const need = new Set();
    for (const t of tickets) {
      if (t.practice) continue; const c = JSON.parse(JSON.stringify(t));
      c.entries = (c.entries || []).map((e) => { if (e.k !== 'photo') return e; if (!bkPh) return { id: e.id, t: e.t, k: 'type', x: '[A photo was here, not included in this backup] ' + (e.cap || '') }; if (e.ph) need.add(e.ph); if (e.ph0) need.add(e.ph0); return e; });
      out.tickets.push(c);
    }
    for (const id of need) { const rec = await DB.get('photos', id); const d = rec && await bkRead(rec.blob); if (d) out.photos.push({ id, d }); }
    const nbo = { app: 'scout-notebook', v: 2, exported: out.exported, folders: nb.folders.map((f) => ({ id: f.id, name: f.name })), entries: [] };
    for (const e of nb.entries) { const o = nbNormOne(e); if (bkPh && e.ph) { const rec = await DB.get('photos', e.ph); const d = rec && await bkRead(rec.blob); if (d) o.photo = d; } nbo.entries.push(o); }
    out.nb = nbo;
    const f = new File([JSON.stringify(out)], 'scout-backup-' + new Date().toISOString().slice(0, 10) + '.json', { type: 'application/json' });
    let done = false;
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Scout backup' }); done = true; } } catch (e) { if (e && e.name === 'AbortError') { toast('Backup not saved.'); return; } }
    if (!done) { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); done = true; }
    prefs.lastBackup = Date.now(); await saveMeta(); render(); toast('Backup saved. Keep that file safe.');
  }
  async function bkRestore(file) {
    let j; try { j = JSON.parse(await file.text()); } catch (e) { toast('That file is not a Scout backup or a Library file.'); return; }
    if (j && (j.app === 'dd-library' || j.app === 'scout-notebook' || j.app === 'sidekick-backup')) { await nbImport(file); return; } // a Library file from the PC: one way in, same check-first screen
    if (!j || j.app !== 'scout-backup' || !Array.isArray(j.tickets)) { toast('That file is not a Scout backup or a Library file.'); return; }
    toast('Restoring…'); let nt = 0, ne = 0;
    for (const q of j.photos || []) { if (!q || !q.id || !q.d) continue; if (await DB.get('photos', q.id)) continue; try { await DB.put('photos', { id: q.id, blob: await (await fetch(q.d)).blob() }); } catch (e) { /* skip that picture */ } }
    for (const bt of j.tickets) {
      if (!bt || !bt.n) continue; const have = byN(bt.n);
      if (!have) { tickets.push(bt); await DB.put('tickets', bt); nt++; ne += (bt.entries || []).length; }
      else { const ids = new Set((have.entries || []).map((e) => e.id)), add = (bt.entries || []).filter((e) => e && e.id && !ids.has(e.id)); if (add.length) { have.entries = (have.entries || []).concat(add).sort((a, b) => (a.t || 0) - (b.t || 0)); await DB.put('tickets', have); ne += add.length; } }
    }
    const bp = j.prefs || {}, byId = (a, b) => { const h = new Set((a || []).map((x) => x.id)); return (a || []).concat((b || []).filter((x) => x && x.id && !h.has(x.id))); };
    prefs.scanLists = byId(prefs.scanLists, bp.scanLists); prefs.pn = Object.assign({}, bp.pn, prefs.pn);
    const hn = new Set((prefs.lists || []).map((l) => l.name)); prefs.lists = (prefs.lists || []).concat((bp.lists || []).filter((l) => l && l.name && !hn.has(l.name)));
    Object.keys(bp).forEach((k) => { if (['scanLists', 'pn', 'lists', 'onboarded', 'email'].includes(k)) return; if (prefs[k] === undefined) prefs[k] = bp[k]; });
    if (!prefs.email && bp.email) prefs.email = bp.email; prefs.onboarded = prefs.onboarded || !!bp.onboarded;
    await saveMeta();
    if (j.nb && Array.isArray(j.nb.entries)) { const pp = SKSYNC.parse(j.nb); if (pp && !pp.error) await nbMerge(pp); }
    await load(); render(); toast('Restored: ' + nt + (nt === 1 ? ' ticket' : ' tickets') + ', ' + ne + (ne === 1 ? ' item' : ' items') + ' added.');
  }
  function scanCard() { // the SCAN LIST card on the home screen: tap it for lists and scanning (no ticket needed)
    const ls = (prefs.scanLists || []).slice().sort((a, b) => (b.at || 0) - (a.at || 0)), n = ls.length;
    const line = n ? ls.slice(0, 2).map((l) => '<span>' + esc(l.name) + ' · ' + l.items.reduce((a, i) => a + i.q, 0) + ' scans</span>').join('') : '<span class="none">Scan parts and gear with counts. No ticket needed. Tap to open.</span>';
    return `<button type="button" class="hud nbk sck" data-act="plists"><div class="h"><div class="ic">${IC.box}</div><b>SCAN LIST</b><em>${String(n).padStart(2, '0')} ${n === 1 ? 'LIST' : 'LISTS'}</em></div><div class="recent">${line}</div></button>`;
  }
  function nbCard() { // the permanent LIBRARY card at the top of the ticket list
    const n = nb.entries.length, bump = nbShown !== null && nbShown !== n; nbShown = n; const bumpT = bump ? ' bump' : '';
    const fo = nb.folders.length, rec = nb.entries.slice().sort((a, b) => b.at - a.at).slice(0, 2);
    return `<button type="button" class="hud nbk" data-act="nbfull"><div class="h"><div class="ic">${IC.book}</div><b>LIBRARY</b><em class="${bumpT.trim()}">${String(n).padStart(2, '0')} ${n === 1 ? 'FILE' : 'FILES'}</em></div>` +
      (n ? `<div class="recent">${rec.map((e) => '<span>' + esc(e.t || 'Untitled') + '</span>').join('')}</div><div class="meta2"><span><b>${fo}</b> ${fo === 1 ? 'FOLDER' : 'FOLDERS'}</span>${(prefs.scanLists || []).length ? '<span>·</span><span><b>' + prefs.scanLists.length + '</b> ' + (prefs.scanLists.length === 1 ? 'SCAN LIST' : 'SCAN LISTS') + '</span>' : ''}<span>·</span><span>TAP TO OPEN</span></div>` : `<div class="recent"><span class="none">${fo ? fo + (fo === 1 ? ' folder' : ' folders') + ', no files yet.' : 'Fixes, commands, IPs, photos and SCAN LISTS for counting parts.'} Tap to open.</span></div>`) + '</button>';
  }
  function nbShow(full) {
    nbOpen = true; nbFull = !!full; nbView = 'list'; nbSel = null; nbF = ''; nbQ = ''; nbCreating = false; nbRenaming = false; let o = $('#nbo'); if (!o) { o = document.createElement('div'); o.id = 'nbo'; document.body.appendChild(o); }
    o.hidden = false; nbRender(); nbUrls().then(() => { if (nbOpen) nbRender(); });
  }
  function nbClose() { nbOpen = false; const o = $('#nbo'); if (o) { o.innerHTML = ''; o.hidden = true; } const em = $('.nbk em.bump'); if (em) { em.classList.remove('bump'); void em.offsetWidth; em.classList.add('bump'); } /* the count pulse plays now that the card is in view */ }
  function nbMatches() { const q = nbQ.trim().toLowerCase(); return nb.entries.filter((e) => (!nbF || (e.fid || '') === nbF) && (!q || ((e.t || '') + ' ' + nbFName(e.fid) + ' ' + (e.x || '')).toLowerCase().includes(q))).sort((a, b) => b.at - a.at); }
  function nbCardHTML(e, showFolder) {
    const ins = canIns(), fn = nbFName(e.fid), body = e.x ? (isCode(e.x) ? `<div class="code">${esc(e.x.split('\n').slice(0, 5).join('\n'))}</div>` : `<p>${esc(e.x)}</p>`) : '';
    return `<div class="hud nbc" data-act="nbentry" data-id="${e.id}"><div class="nt">${badge(e)}${esc(e.t || 'Untitled')}${e.oc ? '<span class="oc">OLDER COPY</span>' : ''}</div>${showFolder && fn ? `<span class="tag">${esc(fn.toUpperCase())}</span>` : ''}${body}${e.ph && urls.get(e.ph) ? `<img class="thumb" src="${urls.get(e.ph)}" alt="">` : ''}<div class="row"><button data-act="nbcopy" data-id="${e.id}">COPY</button>${ins ? `<button class="ins" data-act="nbins" data-id="${e.id}">INSERT INTO TICKET</button>` : ''}</div></div>`;
  }
  const NBT = ['FIX', 'MSG', 'HOW', 'URL', 'NOTE'], NBTC = { FIX: '#2de6d2', MSG: '#ffcf6a', HOW: '#9fb0bf', URL: '#7db8ff', NOTE: '#dfe7ef' };
  const nbType = (e) => (NBT.includes(e.ty) ? e.ty : (/^https?:\/\//i.test((e.x || '').trim()) ? 'URL' : 'FIX'));
  const badge = (e) => `<span class="bdg" style="--b:${NBTC[nbType(e)]}">.${nbType(e)}</span>`;
  const FOLD = '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>';
  function nbRoot() { // search results, or your folders and what is not filed yet
    const q = nbQ.trim(), fo = nbSorted();
    if (q) { const m = nbMatches(); return `<div class="lxs">${m.length} ${m.length === 1 ? 'MATCH' : 'MATCHES'}</div>` + (m.length ? m.map((e) => nbCardHTML(e, true)).join('') : '<div class="empty"><b>NO MATCH</b>Try another word.</div>'); }
    const loose = nb.entries.filter((e) => !e.fid).sort((a, b) => b.at - a.at);
    const nsl = (prefs.scanLists || []).length;
    let h = `<button type="button" class="hud fo sl" data-act="nbscan"><span class="fi">${IC.box}</span><span class="fnm">SCAN LISTS</span><em>${nsl ? String(nsl).padStart(2, '0') + (nsl === 1 ? ' LIST' : ' LISTS') : 'COUNT PARTS'}</em><i>›</i></button>`;
    h += `<div class="lxs"><span>FOLDERS · ${fo.length}</span><button class="lxb" data-act="nbfnew">+ FOLDER</button></div>`;
    if (nbCreating) h += `<div class="hud fo nw"><span class="fi">${FOLD}</span><input id="nbfn" class="fin" type="text" maxlength="24" placeholder="FOLDER NAME" autocomplete="off" enterkeyhint="done"><button class="lxb" data-act="nbfmake">CREATE</button></div>`;
    h += fo.map((f) => `<button type="button" class="hud fo" data-act="nbfopen" data-id="${f.id}"><span class="fi">${FOLD}</span><span class="fnm">${esc(f.name.toUpperCase())}</span><em>${String(nbCount(f.id)).padStart(2, '0')} ${nbCount(f.id) === 1 ? 'FILE' : 'FILES'}</em><i>›</i></button>`).join('');
    if (!fo.length && !nbCreating) h += '<div class="empty"><b>NO FOLDERS OF YOUR OWN YET</b>Tap <b style="display:inline;font-size:14px">+ FOLDER</b> to make one (PRINTERS, VPN, EPIC...), then add files to it.</div>';
    if (loose.length) h += `<div class="lxs"><span>UNFILED · ${loose.length}</span></div>` + loose.map((e) => nbCardHTML(e, false)).join('');
    return h;
  }
  function nbFolderView(f) {
    const m = nbMatches();
    let h = `<div class="lxs"><span>${String(m.length).padStart(2, '0')} ${m.length === 1 ? 'FILE' : 'FILES'}</span><span class="lxg">` + (nbRenaming ? '' : `<button class="lxb" data-act="nbfren">RENAME</button><button class="lxb dg" data-act="nbfdel">DELETE FOLDER</button>`) + '</span></div>';
    if (nbRenaming) h += `<div class="hud fo nw"><span class="fi">${FOLD}</span><input id="nbfr" class="fin" type="text" maxlength="24" value="${esc(f.name)}" autocomplete="off" enterkeyhint="done"><button class="lxb" data-act="nbfrensave">SAVE</button></div>`;
    return h + (m.length ? m.map((e) => nbCardHTML(e, false)).join('') : '<div class="empty"><b>EMPTY FOLDER</b>Tap <b style="display:inline;font-size:14px">+ FILE</b> to add the first one.</div>');
  }
  function nbListInner() { const f = nbF ? nbFolder(nbF) : null; return f ? nbFolderView(f) : nbRoot(); }
  function nbRender() {
    const o = $('#nbo'); if (!o || !nbOpen) return; o.hidden = false;
    const f = nbF ? nbFolder(nbF) : null; if (nbF && !f) nbF = '';
    const e = nbView === 'entry' ? nb.entries.find((x) => x.id === nbSel) : null, back = e ? 'nbback' : (f ? 'nbup' : '');
    const hd = `<div class="nbh">${back ? `<button class="ib" data-act="${back}" aria-label="Back">${IC.back}</button>` : `<div class="aiav">${IC.book}</div>`}<div class="wm" style="font-size:16px;letter-spacing:.2em">LIBRARY${f && !e ? `<small style="display:block;font-size:9px;letter-spacing:.16em;color:#ffcf6a">/ ${esc(f.name.toUpperCase())}</small>` : ''}</div><button class="synb ${syDot()}" style="margin-left:auto" data-act="nbmenu" aria-label="Sync your Library">⇅ SYNC<i></i></button><button class="ib" data-act="nbclose" aria-label="Close">${IC.x}</button></div>`;
    let body;
    if (e) { const ins = canIns(), fn = nbFName(e.fid);
      body = `<div class="nbscroll"><div class="hud nbc dtl"><div class="nt" style="font-size:20px">${badge(e)}${esc(e.t || 'Untitled')}${e.oc ? '<span class="oc">OLDER COPY</span>' : ''}</div>${fn ? `<span class="tag">${esc(fn.toUpperCase())}</span>` : ''}${e.x ? (isCode(e.x) ? `<div class="code big">${esc(e.x)}</div>` : `<p class="full">${esc(e.x)}</p>`) : ''}${e.l ? `<p class="full">${esc(e.l)}</p>` : ''}${e.c ? `<div class="src">CLOSE CODE · ${esc(e.c)}</div>` : ''}${e.ph && urls.get(e.ph) ? `<img class="thumb big" src="${urls.get(e.ph)}" alt="">` : ''}<div class="src">${e.from ? 'SAVED FROM ' + esc(e.from) + ' · ' : ''}${new Date(e.at).toLocaleDateString([], { month: 'short', day: 'numeric' }).toUpperCase()}</div></div>
        <div class="nbb"><button class="btn fill" data-act="nbcopy" data-id="${e.id}">COPY</button>${ins ? `<button class="btn" data-act="nbins" data-id="${e.id}">INSERT INTO TICKET NOTE</button>` : ''}<div style="display:flex;gap:8px"><button class="btn g" style="flex:1;height:44px;font-size:12px" data-act="nbedit" data-id="${e.id}">EDIT</button><button class="btn dg" style="flex:1;height:44px;font-size:12px" data-act="nbdel" data-id="${e.id}">DELETE</button></div></div></div>`;
    } else body = `<div class="srch">${IC.search}<input id="nbq" type="search" placeholder="${f ? 'search in ' + esc(f.name.toLowerCase()) + '…' : 'search all files…'}" value="${esc(nbQ)}" autocomplete="off" enterkeyhint="search"></div><div class="nbscroll" id="nblist">${nbListInner()}</div><button class="newb" data-act="nbnew">+ FILE</button>`;
    o.innerHTML = `<div class="nbs" data-act="nbclose"></div><div class="nbp${nbFull ? ' full' : ''}">${bgLayer(3)}<div class="grab"></div>${hd}${body}</div>`;
  }
  function nbEditor(o) {
    nbEdit = Object.assign({ id: '', t: '', x: '', fid: '', ph: null, from: '', ty: 'FIX' }, o || {});
    const chip = (id, name) => `<button data-act="nbfpick" data-v="${esc(id)}" class="fc${nbEdit.fid === id ? ' on' : ''}">${esc(name)}</button>`;
    sheet(`<h3>${nbEdit.id ? 'Edit file' : 'New file'}</h3>
      <label class="lab" for="nbt">TITLE</label><input id="nbt" class="txt" type="text" maxlength="80" placeholder="What is it? e.g. Flush DNS and renew IP" value="${esc(nbEdit.t)}" autocomplete="off">
      <label class="lab">TYPE</label><div class="chips tch">${NBT.map((k) => `<button data-act="nbtype" data-v="${k}" class="fc${nbEdit.ty === k ? ' on' : ''}" style="--b:${NBTC[k]}">.${k}</button>`).join('')}</div>
      <label class="lab">FOLDER</label><div class="chips fch">${chip('', 'UNFILED')}${nbSorted().map((f) => chip(f.id, f.name.toUpperCase())).join('')}<button data-act="nbfnewtog" class="fc add">+ NEW FOLDER</button></div><div class="fo nw" id="nbnfrow" hidden style="margin:8px 0 0"><input id="nbnf" class="fin" type="text" maxlength="24" placeholder="FOLDER NAME" autocomplete="off"><button class="lxb" data-act="nbfnewok">ADD</button></div>
      <label class="lab" for="nbx">NOTE</label><textarea id="nbx" class="txt mono" rows="6" placeholder="Type or paste it here">${esc(nbEdit.x)}</textarea>
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn g" style="height:42px;font-size:11px" data-act="nbphoto">${IC.photo.replace('<svg', '<svg width="18" height="18" stroke="currentColor" fill="none" stroke-width="2"')} <span id="nbphl">${nbEdit.ph ? 'PHOTO ADDED ✓' : 'ADD PHOTO'}</span></button><button class="btn g" style="height:42px;font-size:11px" data-act="nbmic" id="nbmicb">${IC.voice.replace('<svg', '<svg width="18" height="18" stroke="currentColor" fill="none" stroke-width="2"')} DICTATE</button></div>
      <div style="height:12px"></div><button class="btn fill" data-act="nbsaveentry">SAVE</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">CANCEL</button>`);
  }
  async function nbSaveEntry() {
    if (!nbEdit) return; const t = (($('#nbt') || {}).value || '').trim(), x = (($('#nbx') || {}).value || '').trim();
    if (!t && !x && !nbEdit.ph) { toast('Add a title or a note first.'); return; }
    let ph = nbEdit.ph; if (nbEdit.copyPh) { const rec = await DB.get('photos', nbEdit.copyPh); if (rec) { ph = rid(); await DB.put('photos', { id: ph, blob: rec.blob }); } }
    const title = t || x.split('\n')[0].slice(0, 40) || 'Photo', fid = nbFolder(nbEdit.fid) ? nbEdit.fid : '', ty = NBT.includes(nbEdit.ty) ? nbEdit.ty : 'FIX';
    if (nbEdit.id) { const e = nb.entries.find((y) => y.id === nbEdit.id); if (e) { e.t = title; e.x = x; e.fid = fid; e.ty = ty; e.ph = ph || e.ph; e.upd = Date.now(); e.oc = false; } }
    else nb.entries.push({ id: rid(), t: title, x, fid, ty, ph: ph || null, at: Date.now(), upd: Date.now(), from: nbEdit.from || '' });
    await saveNb(); nbEdit = null; closeSheet(); await nbUrls(); if (nbOpen) nbRender(); render(); toast('Saved to your Library.');
  }
  const NBBL = /\{([a-zA-Z][a-zA-Z0-9 _-]{0,24})\}/g;
  let nbLast = {};
  const nbBlanks = (e) => [...new Set([...String(e.x || '').matchAll(NBBL)].map((m) => m[1]))];
  const nbFilled = (e, vals) => String(nbType(e) === 'URL' && e.l ? e.l : (e.x || e.t || '')).replace(NBBL, (m, n) => (vals[n] != null && vals[n] !== '' ? vals[n] : m));
  function nbAsk(e, mode) { // a file with {blanks}: ask for the values first, then copy or insert (same as the Library)
    const bl = nbBlanks(e); sheet(`<h3>Fill in the blanks</h3><div class="sub">${esc(e.t || '')}</div>${bl.map((n, i) => `<label class="lab" for="nbb${i}">${esc(n.toUpperCase())}</label><input class="txt nbbi" id="nbb${i}" data-bl="${esc(n)}" type="text" value="${esc(nbLast[n] || '')}" autocomplete="off"${i === 0 ? ' data-first' : ''}>`).join('')}<div style="height:12px"></div><button class="btn fill" data-act="nbaskgo" data-id="${e.id}" data-mode="${mode}">${mode === 'ins' ? 'INSERT INTO TICKET' : 'COPY'}</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">CANCEL</button>`);
    setTimeout(() => { const f = $('.nbbi[data-first]'); if (f) f.focus(); }, 80);
  }
  const nbVals = () => { const v = {}; document.querySelectorAll('.nbbi').forEach((i) => { v[i.dataset.bl] = i.value.trim(); nbLast[i.dataset.bl] = i.value.trim(); }); return v; };
  async function nbCopy(id, vals) { const e = nb.entries.find((x) => x.id === id); if (!e) return; if (!vals && nbBlanks(e).length) { nbAsk(e, 'copy'); return; } try { await navigator.clipboard.writeText(vals ? nbFilled(e, vals) : (e.x || e.t || '')); toast('Copied.'); } catch (err) { toast('Could not copy. Press and hold the text to copy it.'); } }
  async function nbInsert(id, vals) {
    const e = nb.entries.find((x) => x.id === id), t = byN(cur); if (!e || !t || !canIns()) return;
    if (!vals && nbBlanks(e).length) { nbAsk(e, 'ins'); return; }
    if (e.x || e.t) await addEntry('type', vals ? nbFilled(e, vals) : (e.x || e.t));
    if (e.ph) { const rec = await DB.get('photos', e.ph); if (rec) { const nid = rid(); await DB.put('photos', { id: nid, blob: rec.blob }); urls.set(nid, URL.createObjectURL(rec.blob)); t.entries.push({ id: rid(), t: Date.now(), k: 'photo', x: '', ph: nid, cap: e.t || '' }); await saveT(t); render(); scrollEnd(); } }
    nbClose(); toast('Inserted into ' + t.n + '.');
  }
  function nbFromEntry(id) { // TO LIBRARY on a timeline entry
    const t = byN(cur), e = t && (t.entries || []).find((x) => x.id === id); if (!e) return;
    if (e.k === 'photo') nbEditor({ t: e.cap || 'Photo', copyPh: e.ph, ph: e.ph, from: t.n });
    else if (e.k === 'check') nbEditor({ t: e.x, x: (e.items || []).map((i) => (i.d ? '[x] ' : '[ ] ') + i.x).join('\n'), from: t.n });
    else nbEditor({ t: String(e.x || '').split(/\s+/).slice(0, 6).join(' '), x: e.x || '', from: t.n });
  }
  const nbRelevant = (q) => { // the few entries that match what the tech just asked (only these go to A.I.)
    const stop = new Set(['the', 'and', 'for', 'with', 'what', 'how', 'give', 'show', 'find', 'notes', 'notebook', 'save', 'that', 'this', 'from', 'please', 'are', 'was', 'put']);
    const w = String(q || '').toLowerCase().split(/[^a-z0-9.]+/).filter((x) => x.length > 2 && !stop.has(x)); if (!w.length || !nb.entries.length) return [];
    return nb.entries.map((e) => { const hay = ((e.t || '') + ' ' + nbFName(e.fid) + ' ' + (e.x || '')).toLowerCase(); let sc = 0; w.forEach((k) => { if (hay.includes(k)) sc++; }); return { e, sc }; }).filter((o) => o.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 4).map((o) => ({ title: o.e.t, folder: nbFName(o.e.fid), text: String(o.e.x || '').slice(0, 500) }));
  };
  // ---- LIBRARY SYNC: one file each way with Sidekick on the PC (the rules are in libsync.js). It only ADDS: nothing is ever deleted. ----
  const SYT = { resolution: 'FIX', reply: 'MSG', howto: 'HOW', kb: 'URL', note: 'NOTE' };
  const nbNormOne = (e) => ({ id: e.id, t: e.t || '', x: e.x || '', ty: nbType(e), fid: nbFolder(e.fid) ? e.fid : '', tags: e.tags || [], link: e.l || '', code: e.c || '', pin: !!e.pin, at: e.at || 0, upd: e.upd || e.at || 0, bh: e.bh || '', al: e.al || [], oc: !!e.oc, from: e.from || '' });
  const nbNorm = () => ({ folders: nb.folders.map((f) => ({ id: f.id, name: f.name })), entries: nb.entries.map(nbNormOne) });
  const syDot = () => { const d = prefs.lastSync ? (Date.now() - prefs.lastSync) / 864e5 : -1; return d < 0 ? 'none' : d < 3 ? 'ok' : d < 14 ? 'warn' : 'bad'; };
  const syAgo = () => { if (!prefs.lastSync) return 'NEVER SYNCED'; const m = Math.round((Date.now() - prefs.lastSync) / 6e4); return m < 2 ? 'LAST SYNC: JUST NOW' : m < 60 ? 'LAST SYNC: ' + m + ' MIN AGO' : m < 1440 ? 'LAST SYNC: ' + Math.round(m / 60) + ' H AGO' : 'LAST SYNC: ' + Math.round(m / 1440) + (Math.round(m / 1440) === 1 ? ' DAY AGO' : ' DAYS AGO'); };
  function nbToDD(j) { // any file that carries a Library: Scout, a Library file, or a Sidekick backup
    if (!j || typeof j !== 'object') return null;
    if (j.app === 'scout-backup') return j.nb || null;
    if (j.app === 'dd-library' || j.app === 'scout-notebook') return j;
    if (j.app === 'sidekick-backup' && j.library && Array.isArray(j.library.entries)) {
      const L = j.library, ents = L.entries.filter((e) => e && e.id && !e.starter && e.src !== 'shot'), fo = (Array.isArray(L.folders) ? L.folders : []).filter((f) => f && f.id && f.name).map((f) => ({ id: f.id, name: f.name }));
      if (ents.some((e) => e.folder === 'inbox')) fo.unshift({ id: 'inbox', name: 'Inbox' });
      return { app: 'dd-library', folders: fo, entries: ents.map((e) => ({ id: e.id, t: e.title, x: e.text, ty: SYT[e.type] || 'FIX', fid: e.folder || '', tags: e.tags, link: e.link, code: e.code, pin: e.pinned, at: e.created, upd: e.updated })) };
    }
    return null;
  }
  const nbSnap = () => JSON.stringify({ folders: nb.folders, entries: nb.entries });
  async function nbApplyRes(res) {
    const fids = new Set(nb.folders.map((f) => f.id)); res.folders.forEach((f) => { if (!fids.has(f.id)) { nb.folders.push({ id: f.id, name: String(f.name).slice(0, 30) }); fids.add(f.id); } });
    const by = new Map(nb.entries.map((e) => [e.id, e]));
    for (const n of res.entries) {
      const f = { t: n.t, x: n.x, ty: n.ty, fid: fids.has(n.fid) ? n.fid : '', tags: n.tags || [], l: n.link || '', c: n.code || '', pin: !!n.pin, upd: n.upd || Date.now(), bh: n.bh || '', al: n.al || [], oc: !!n.oc }, cur = by.get(n.id);
      let ph = cur ? cur.ph : null; if (n.photo && !ph) { try { const blob = await (await fetch(n.photo)).blob(); ph = rid(); await DB.put('photos', { id: ph, blob }); } catch (e) { /* skip the picture */ } }
      if (cur) Object.assign(cur, f, { ph: ph || null }); else nb.entries.push(Object.assign({ id: n.id, at: n.at || Date.now(), from: n.from || '', ph: ph || null }, f));
    }
  }
  async function nbMerge(p, opts) { // check, save a safety copy, then add. opts.silent: no sheet (a restore from a backup)
    const L = nbNorm(), res = SKSYNC.merge(L, p), r = res.report;
    if (opts && opts.dry) return r;
    await DB.put('meta', { k: 'libundo', v: { at: Date.now(), snap: nbSnap() } });
    await nbApplyRes(res); prefs.lastSync = Date.now(); await saveNb(); await saveMeta(); await nbUrls(); if (nbOpen) nbRender(); render(); return r;
  }
  async function nbExport() { // SEND MY LIBRARY: a file for the PC. Photos stay on the phone.
    const n = nbNorm(), file = SKSYNC.make('scout', n.folders, n.entries), f = new File([JSON.stringify(file)], 'library-phone-' + new Date().toISOString().slice(0, 10) + '.json', { type: 'application/json' });
    let sent = false;
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Scout library' }); sent = true; } } catch (e) { if (e && e.name === 'AbortError') return; }
    if (!sent) { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }
    nb.entries.forEach((e) => { e.bh = SKSYNC.hashOf(nbNormOne(e), nbFName(e.fid)); }); prefs.lastSync = Date.now(); await saveNb(); await saveMeta(); render(); toast('Library file ready: ' + n.entries.length + (n.entries.length === 1 ? ' file' : ' files') + '.');
  }
  let nbPend = null;
  async function nbImport(file) { // GET LIBRARY FROM A FILE: read it, show what it will add, change nothing until you tap ADD THEM
    let j; try { j = JSON.parse(await file.text()); } catch (e) { toast('That file is not a Library file.'); return; }
    const dd = nbToDD(j), p = dd && SKSYNC.parse(dd); if (!p || p.error) { toast('That file is not a Library file.'); return; }
    const r = await nbMerge(p, { dry: true }), none = !(r.added || r.copies || r.updated); nbPend = { p, name: file.name };
    const row = (a, b) => `<div class="bkrow"><span>${a}</span><b>${b}</b></div>`;
    sheet(`<h3>${none ? 'Nothing new in that file' : 'Ready to add'}</h3><div class="sub">From “${esc(file.name)}”. Nothing has changed yet.</div>${row('New files added', '+ ' + r.added)}${row('Folders joined (same name)', r.joined)}${row('New folders', r.newFolders)}${row('Updated (edited there)', r.updated)}${row('Already here, skipped', r.skipped)}${row('Same name, different text: both kept', r.copies)}${row('Anything deleted', 0)}
      <div class="okbar">✓ A SAFETY COPY IS SAVED FIRST · UNDO ANY TIME</div>${none ? '' : '<button class="btn fill" data-act="nbsyncgo">ADD THEM</button><div style="height:8px"></div>'}<button class="btn g" data-act="closesheet">${none ? 'CLOSE' : 'CANCEL'}</button>`);
  }
  async function nbSyncGo() {
    if (!nbPend) return; const p = nbPend.p; nbPend = null; const r = await nbMerge(p);
    sheet(`<h3>Library synced</h3><div class="okbar">✓ ADDED ${r.added} · ${r.copies} KEPT AS OLDER COPIES${r.updated ? ' · ' + r.updated + ' UPDATED' : ''}</div><div class="sub" style="margin-top:10px">Nothing was deleted. A safety copy was saved.</div><button class="btn g" data-act="nbundo">UNDO THIS SYNC</button><div style="height:8px"></div><button class="btn fill" data-act="closesheet">DONE</button>`);
  }
  async function nbUndo() { // puts the Library back exactly as it was before the last sync (and keeps what you have now, so it can be undone again)
    const m = await DB.get('meta', 'libundo'); if (!m || !m.v || !m.v.snap) { toast('Nothing to undo.'); return; }
    const was = nbSnap(), s = JSON.parse(m.v.snap); nb.folders = s.folders || []; nb.entries = s.entries || [];
    await DB.put('meta', { k: 'libundo', v: { at: Date.now(), snap: was } }); await saveNb(); await nbUrls(); closeSheet(); if (nbOpen) nbRender(); render(); toast('Undone. Your Library is back as it was.');
  }
  function nbMic() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition, x = $('#nbx'), b = $('#nbmicb');
    if (nbRec) { try { nbRec.stop(); } catch (e) { /* stopped */ } return; }
    if (!SR) { toast('Voice typing is not available here. Use your keyboard microphone.'); if (x) x.focus(); return; }
    try { nbRec = new SR(); nbRec.continuous = true; nbRec.interimResults = false; nbRec.lang = navigator.language || 'en-US'; nbRec.onresult = (ev) => { for (let i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal && x) x.value = (x.value ? x.value + ' ' : '') + ev.results[i][0].transcript.trim(); }; nbRec.onend = () => { nbRec = null; if (b) b.classList.remove('on'); }; nbRec.start(); if (b) b.classList.add('on'); } catch (e) { nbRec = null; toast('Voice typing could not start.'); }
  }

  // ---------- scan ----------
  let stream = null, scanOn = false, col = null;
  async function startScan() {
    col = C.collector(); const wrap = document.createElement('div'); wrap.className = 'scan'; wrap.innerHTML = '<video playsinline muted></video><div class="frame"><div class="sweep"></div></div><div class="msg" id="scmsg">Point at the code on your PC screen</div><button class="ib x" data-act="scanx" aria-label="Close">' + IC.x + '</button>'; document.body.appendChild(wrap);
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false }); } catch (e) { stopScan(); toast('Scout needs the camera to scan. Allow it in your browser settings.'); return; }
    const v = $('.scan video'); v.srcObject = stream; await v.play().catch(() => {}); scanOn = true; const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true }); let last = '';
    const tick = async () => {
      if (!scanOn) return;
      if (v.videoWidth) {
        const s = Math.min(1, 720 / v.videoWidth); cv.width = Math.round(v.videoWidth * s); cv.height = Math.round(v.videoHeight * s); cx.drawImage(v, 0, 0, cv.width, cv.height);
        const q = window.jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: 'dontInvert' });
        if (q && q.data !== last) { last = q.data; await gotCode(q.data); }
      }
      if (scanOn) setTimeout(tick, 110);
    };
    tick();
  }
  function stopScan() { scanOn = false; if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; } const w = $('.scan'); if (w) w.remove(); }
  async function gotCode(text) {
    const r = await col.add(text), m = $('#scmsg');
    if (!r.ok) { if (m) m.textContent = r.why; return; }
    if (!r.done) { if (m) m.textContent = 'Code ' + r.have + ' of ' + r.need + '. Keep scanning as it changes.'; if (navigator.vibrate) navigator.vibrate(30); return; }
    if (navigator.vibrate) navigator.vibrate([40, 40, 40]); stopScan(); await applyList(r);
  }
  async function applyList(r) {
    const res = L.merge(tickets, r.tickets, Date.now()); tickets = res.tickets;
    await DB.clear('tickets'); for (const t of tickets) await DB.put('tickets', t);
    sync = { at: Date.now(), sent: r.sentAt, count: r.tickets.length }; await saveMeta(); screen = 'list'; render();
    const bits = [res.added.length ? res.added.length + ' new' : '', res.closed.length ? res.closed.length + ' kept, off your list' : '', res.removed.length ? res.removed.length + ' removed' : ''].filter(Boolean).join(', ');
    toast('Synced ' + r.tickets.length + (r.tickets.length === 1 ? ' ticket' : ' tickets') + (bits ? ' (' + bits + ')' : '') + '.');
  }

  // ---------- send the day ----------
  async function send() {
    const em = L.email(tickets, { withNumbers: prefs.withNumbers });
    if (!em.count) { toast('Nothing to send yet. Add a note, a photo or a step to a ticket first.'); return; }
    const files = [];
    for (const f of em.files) { const p = await DB.get('photos', f.photoId); if (p) files.push(new File([p.blob], f.name, { type: 'image/jpeg' })); }
    try {
      if (navigator.canShare && navigator.canShare({ files: files.length ? files : undefined, text: em.body })) { await navigator.share({ title: em.subject, text: em.body, files: files.length ? files : undefined }); afterSend(); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    // no share sheet here: open the mail app with the text, and keep the pictures for saving
    const to = prefs.email ? encodeURIComponent(prefs.email) : '';
    location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(em.subject) + '&body=' + encodeURIComponent(em.body.slice(0, 1800));
    if (files.length) toast('Attach your photos from the gallery: ' + files.length + ' picture' + (files.length === 1 ? '' : 's') + ' (names are in the email).');
    afterSend();
  }
  function afterSend() {
    const dn = tickets.filter((t) => t.done && !t.practice).length; if (!dn) return;
    sheet(`<h3>Sent</h3><div class="sub">Remove the ${dn} ticket${dn === 1 ? '' : 's'} you marked Done from this phone?</div><button class="btn fill" data-act="clrdone">REMOVE DONE TICKETS</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">KEEP THEM</button>`);
  }

  // ---------- settings ----------
  function settings() {
    const s = sheet(`<h3>Scout</h3><div class="sub">Version ${VERSION}. Everything is stored on this phone only.</div>
      <label class="lab" for="myem">MY EMAIL (only used if your phone cannot open the share menu)</label><input id="myem" class="txt" type="email" inputmode="email" autocomplete="email" placeholder="you@company.com" value="${esc(prefs.email)}">
      ${lastPhoto ? `<div class="sub" style="margin:4px 0 0">Last photo: ${Math.round(lastPhoto.from / 1024)} KB, shrunk to ${lastPhoto.w}×${lastPhoto.h}. Read ${(lastPhoto.read / 1000).toFixed(1)}s, open ${(lastPhoto.decode / 1000).toFixed(1)}s, shrink ${(lastPhoto.encode / 1000).toFixed(1)}s, save ${((lastPhoto.save || 0) / 1000).toFixed(1)}s. Total ${((lastPhoto.total || 0) / 1000).toFixed(1)}s (not counting the camera).</div>` : ''}
      <label class="sw"><span>Moving backgrounds (slow light trails and glows behind the screens)</span><input type="checkbox" id="mybg" ${prefs.bg === false ? '' : 'checked'}></label>
      <label class="sw"><span>Include contact numbers in the end-of-day email</span><input type="checkbox" id="mynum" ${prefs.withNumbers ? 'checked' : ''}></label>
      ${deferredInstall ? '<div style="height:10px"></div><button class="btn g" data-act="install">INSTALL SCOUT</button>' : ''}
      ${(prefs.lists || []).length ? '<label class="lab">MY CHECKLISTS</label>' + prefs.lists.map((l, i) => '<div class="sw"><span><b>' + esc(l.name) + '</b><br>' + esc(l.items.join(', ')) + '</span><button type="button" class="btn dg" style="width:auto;height:34px;padding:0 12px;font-size:10px" data-act="dellist" data-i="' + i + '">DELETE</button></div>').join('') : ''}
      <label class="lab" for="aikey">A.I. (OPTIONAL): YOUR OWN OPENAI KEY</label><input id="aikey" class="txt" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sk-…" value="${esc((prefs.ai && prefs.ai.key) || '')}"><label class="lab" for="aimodel">MODEL</label><input id="aimodel" class="txt" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${AI.DEFAULT_MODEL}" value="${esc((prefs.ai && prefs.ai.model) || '')}"><button class="btn g" data-act="aitest" style="margin-top:8px;height:40px;font-size:11px">TEST MY KEY</button><div class="sub" id="aitestres" style="margin:6px 0 0"></div><div class="sub" style="margin:6px 0 0">The key stays on this phone and is never sent anywhere except to OpenAI when you chat. Leave it empty to turn A.I. off.</div>
      <div style="height:10px"></div><button class="btn g" data-act="upd">UPDATE SCOUT NOW</button><div style="height:8px"></div><button class="btn g" data-act="tour">SHOW THE TOUR AGAIN</button><div style="height:8px"></div><button class="btn dg" data-act="wipe">ERASE EVERYTHING ON THIS PHONE</button><div style="height:8px"></div><button class="btn fill" data-act="savesettings">DONE</button>`);
    return s;
  }

  // ---------- events ----------
  document.addEventListener('click', async (e) => {
    if (e.target.closest('[data-stop]')) { e.stopPropagation(); return; }
    const o = e.target.closest('[data-open]'); if (o) { cur = o.dataset.open; screen = 'bench'; showDet = false; const t = byN(cur); if (t) await loadUrls(t); render(); setTimeout(scrollEnd, 30); return; }
    const evc = e.target.closest('[data-ev]'); if (evc && !e.target.closest('[data-act],textarea,input')) { openEv = openEv === evc.dataset.ev ? null : evc.dataset.ev; render(); return; }
    const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, t = byN(cur);
    switch (a) {
      case 'obnext': obI++; render(); break;
      case 'obback': obI = Math.max(0, obI - 1); render(); break;
      case 'obskip': prefs.onboarded = true; await saveMeta(); render(); break; // straight to the list, no practice ticket
      case 'obdone': prefs.onboarded = true; await practice(); await saveMeta(); render(); break;
      case 'install': if (deferredInstall) { deferredInstall.prompt(); deferredInstall = null; } break;
      case 'bkopen': await bkOpen(); break;
      case 'bkwith': bkPh = true; await bkOpen(); break;
      case 'bkwithout': bkPh = false; await bkOpen(); break;
      case 'bksave': closeSheet(); await bkSave(); break;
      case 'bkrestore': { let i = $('#bkimp'); if (!i) { i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.id = 'bkimp'; i.hidden = true; i.addEventListener('change', async () => { const f = i.files && i.files[0]; i.value = ''; closeSheet(); if (f) await bkRestore(f); }); document.body.appendChild(i); } i.click(); break; }
      case 'scan': startScan(); break;
      case 'scanx': stopScan(); break;
      case 'gear': settings(); break;
      case 'savesettings': prefs.email = ($('#myem') || {}).value || ''; prefs.withNumbers = !!($('#mynum') || {}).checked; prefs.bg = !!($('#mybg') || {}).checked; bgUpdate(); { const k = (($('#aikey') || {}).value || '').trim(), m = (($('#aimodel') || {}).value || '').trim(); prefs.ai = k ? { key: k, model: m } : null; } await saveMeta(); closeSheet(); break;
      case 'upd': { toast('Updating Scout…'); try { const rs = await navigator.serviceWorker.getRegistrations(); await Promise.all(rs.map((r) => r.unregister())); const ks = await caches.keys(); await Promise.all(ks.map((k) => caches.delete(k))); } catch (err) { /* reload anyway */ } location.reload(); break; }
      case 'tour': closeSheet(); prefs.onboarded = false; obI = 0; render(); break;
      case 'wipe': if (confirm('Erase all tickets, notes and photos on this phone?')) { await Promise.all([DB.clear('tickets'), DB.clear('photos'), DB.clear('meta')]); nb = { entries: [], folders: [] }; nbClose(); tickets = []; sync = null; prefs = { email: '', withNumbers: false, onboarded: false }; urls.clear(); closeSheet(); screen = 'list'; obI = 0; render(); } break;
      case 'closesheet': closeSheet(); break;
      case 'clrdone': for (const x of tickets.filter((y) => y.done)) { for (const en of x.entries || []) { if (en.ph) await DB.del('photos', en.ph); if (en.ph0) await DB.del('photos', en.ph0); } await DB.del('tickets', x.n); } tickets = tickets.filter((y) => !y.done); closeSheet(); render(); break;
      case 'home': if (listening) await stopVoice(); composing = false; screen = 'list'; cur = null; render(); break;
      case 'det': showDet = !showDet; render(); break;
      case 'done': if (t) { t.done = !t.done; await saveT(t); render(); } break;
      case 'rmticket': { if (!t || t.practice) break; const has = (t.entries || []).length; if (!confirm(has ? 'Remove ' + t.n + ' from this phone? Its notes and photos will be deleted. Send today\'s notes first if you still need them.' : 'Remove ' + t.n + ' from this phone?')) break; for (const en of t.entries || []) { if (en.ph) await DB.del('photos', en.ph); if (en.ph0) await DB.del('photos', en.ph0); } await DB.del('tickets', t.n); tickets = tickets.filter((x) => x.n !== t.n); screen = 'list'; cur = null; showDet = false; render(); toast('Removed ' + t.n + ' from this phone.'); break; }
      case 'rmpractice': tickets = tickets.filter((x) => x.n !== 'PRACTICE'); await DB.del('tickets', 'PRACTICE'); screen = 'list'; cur = null; render(); break;
      case 'type': composing = !composing; if (composing && listening) await stopVoice(); render(); if (composing) setTimeout(() => { const x = $('#compx'); if (x) x.focus(); }, 60); break;
      case 'addtext': { const x = $('#compx'); const v = x ? x.value.trim() : ''; composing = false; if (v) await addEntry('type', v); else render(); break; }
      case 'voice': if (listening) await stopVoice(); else { composing = false; startVoice(); } break;
      case 'stopv': await stopVoice(); break;
      case 'photo': { let i = $('#cam'); if (!i) { i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.setAttribute('capture', 'environment'); i.id = 'cam'; i.hidden = true; i.addEventListener('change', async () => { const f = i.files && i.files[0]; i.value = ''; await takePhoto(f); }); document.body.appendChild(i); } i.click(); break; }
      case 'step': { if (!prefs.seenCl) { prefs.seenCl = true; saveMeta(); } const my = prefs.lists || []; sheet(`<h3>Steps and checklists</h3><div class="sub">A step adds the time to your timeline.</div><div class="chips">${STEPS.map((s) => `<button data-act="addstep" data-s="${s}">${s}</button>`).join('')}</div><label class="lab">CHECKLISTS</label><div class="chips cls">${my.map((l, i) => `<button data-act="cladd" data-i="${i}">${esc(l.name)}<small style="opacity:.7"> · ${l.items.length}</small></button>`).join('')}<button data-act="cl" class="mk2">BUILD WITH A.I. OR WRITE ONE</button></div><div style="height:8px"></div><button class="btn g" data-act="closesheet">CANCEL</button>`); break; }
      case 'addstep': closeSheet(); await addEntry('step', b.dataset.s); break;
      case 'edit': { const en = t && t.entries.find((x) => x.id === b.dataset.id); if (en) { en.editing = true; render(); } break; }
      case 'saveed': { const en = t && t.entries.find((x) => x.id === b.dataset.id), ta = $('[data-ed="' + b.dataset.id + '"]'); if (en && ta) { en.x = ta.value.trim(); delete en.editing; openEv = null; await saveT(t); render(); } break; }
      case 'del': { const en = t && t.entries.find((x) => x.id === b.dataset.id); if (en && confirm('Delete this?')) { if (en.ph) await DB.del('photos', en.ph); if (en.ph0) await DB.del('photos', en.ph0); t.entries = t.entries.filter((x) => x !== en); openEv = null; await saveT(t); render(); } break; }
      case 'kbdone': if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); break;
      case 'send': send(); break;
      case 'ai': if (listening) await stopVoice(); composing = false; screen = 'ai'; render(); break;
      case 'aiback': clearInterval(aiAnimT); aiAnim = null; if (aiRec) { try { aiRec.stop(); } catch (err) { /* stopped */ } } screen = 'bench'; render(); setTimeout(scrollEnd, 30); break;
      case 'aisend': { const x = $('#aix'); const v = x ? x.value : ''; if (aiBusy) { toast('One second, A.I. is still answering.'); break; } if (x) x.value = ''; aiSend(v); break; }
      case 'aimic': aiMic(); break;
      case 'mark': openMark(b.dataset.id); break;
      case 'cl': listSheet(); render(); break;
      case 'nbopen': nbShow(false); break;
      case 'nbfull': nbShow(true); break;
      case 'nbscan': nbClose(); psShow({ mode: 'list', fromNb: true }); break;
      case 'nbclose': nbClose(); break;
      case 'nbback': nbView = 'list'; nbSel = null; nbRender(); break;
      case 'nbup': nbF = ''; nbQ = ''; nbRenaming = false; nbCreating = false; nbRender(); break;
      case 'nbentry': nbView = 'entry'; nbSel = b.dataset.id; nbRender(); break;
      case 'nbfopen': nbF = b.dataset.id; nbQ = ''; nbRenaming = false; nbRender(); break;
      case 'nbfnew': nbCreating = true; nbRender(); setTimeout(() => { const x = $('#nbfn'); if (x) x.focus(); }, 60); break;
      case 'nbfmake': { const f = nbMake((($('#nbfn') || {}).value) || ''); if (!f) { toast('Type a folder name first.'); break; } await saveNb(); nbCreating = false; nbRender(); render(); break; }
      case 'nbfren': nbRenaming = true; nbRender(); setTimeout(() => { const x = $('#nbfr'); if (x) x.select(); }, 60); break;
      case 'nbfrensave': { const f = nbFolder(nbF), n = ((($('#nbfr') || {}).value) || '').trim().slice(0, 24); if (!f || !n) { toast('Type a folder name.'); break; } if (nb.folders.some((x) => x !== f && x.name.toLowerCase() === n.toLowerCase())) { toast('You already have a folder called ' + n + '.'); break; } f.name = n; await saveNb(); nbRenaming = false; nbRender(); break; }
      case 'nbfdel': { const f = nbFolder(nbF); if (!f) break; const k = nbCount(f.id); sheet(`<h3>Delete folder ${esc(f.name.toUpperCase())}?</h3><div class="sub">${k ? k + (k === 1 ? ' file is' : ' files are') + ' inside. Keep them (they move to Unfiled) or delete them with the folder?' : 'It is empty.'}</div>${k ? '<button class="btn fill" data-act="nbfdelkeep">DELETE FOLDER, KEEP FILES</button><div style="height:8px"></div>' : ''}<button class="btn dg" data-act="nbfdelall">${k ? 'DELETE FOLDER AND FILES' : 'DELETE FOLDER'}</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">CANCEL</button>`); break; }
      case 'nbfdelkeep': { nb.entries.forEach((e) => { if (e.fid === nbF) e.fid = ''; }); nb.folders = nb.folders.filter((f) => f.id !== nbF); await saveNb(); nbF = ''; closeSheet(); nbRender(); render(); break; }
      case 'nbfdelall': { for (const e of nb.entries.filter((x) => x.fid === nbF)) if (e.ph) await DB.del('photos', e.ph); nb.entries = nb.entries.filter((e) => e.fid !== nbF); nb.folders = nb.folders.filter((f) => f.id !== nbF); await saveNb(); nbF = ''; closeSheet(); nbRender(); render(); break; }
      case 'nbnew': nbEditor({ fid: nbF }); break;
      case 'nbedit': { const e = nb.entries.find((x) => x.id === b.dataset.id); if (e) nbEditor({ id: e.id, t: e.t, x: e.x, fid: e.fid || '', ty: nbType(e), ph: e.ph }); break; }
      case 'nbtype': { if (nbEdit) { nbEdit.ty = b.dataset.v; document.querySelectorAll('.tch .fc').forEach((x) => x.classList.toggle('on', x.dataset.v === nbEdit.ty)); } break; }
      case 'nbfpick': { if (nbEdit) { nbEdit.fid = b.dataset.v || ''; document.querySelectorAll('.fch .fc').forEach((x) => x.classList.toggle('on', !x.classList.contains('add') && (x.dataset.v || '') === nbEdit.fid)); } break; }
      case 'nbfnewtog': { const r = $('#nbnfrow'); if (r) { r.hidden = !r.hidden; if (!r.hidden) { const x = $('#nbnf'); if (x) x.focus(); } } break; }
      case 'nbfnewok': { const f = nbMake((($('#nbnf') || {}).value) || ''); if (!f) { toast('Type a folder name first.'); break; } await saveNb(); if (nbEdit) { nbEdit.fid = f.id; const row = document.querySelector('.fch'); if (row && !row.querySelector('[data-v="' + f.id + '"]')) { const bt = document.createElement('button'); bt.className = 'fc'; bt.dataset.act = 'nbfpick'; bt.dataset.v = f.id; bt.textContent = f.name.toUpperCase(); row.insertBefore(bt, row.querySelector('.add')); } document.querySelectorAll('.fch .fc').forEach((x) => x.classList.toggle('on', !x.classList.contains('add') && (x.dataset.v || '') === nbEdit.fid)); } const r = $('#nbnfrow'); if (r) r.hidden = true; render(); break; }
      case 'nbsaveentry': await nbSaveEntry(); break;
      case 'nbsave': nbFromEntry(b.dataset.id); break;
      case 'nbcopy': await nbCopy(b.dataset.id); break;
      case 'nbins': await nbInsert(b.dataset.id); break;
      case 'nbaskgo': { const vals = nbVals(); closeSheet(); if (b.dataset.mode === 'ins') await nbInsert(b.dataset.id, vals); else await nbCopy(b.dataset.id, vals); break; }
      case 'nbdel': { const e = nb.entries.find((x) => x.id === b.dataset.id); if (e && confirm('Delete "' + (e.t || 'this file') + '" from your Library?')) { if (e.ph) await DB.del('photos', e.ph); nb.entries = nb.entries.filter((x) => x !== e); await saveNb(); nbView = 'list'; nbSel = null; nbRender(); render(); } break; }
      case 'nbmenu': { const n = nb.entries.length, fo = nb.folders.length, u = await DB.get('meta', 'libundo'); sheet(`<h3>Sync your Library</h3><div class="sub">Move your whole Library between phone and PC. It only ADDS. It never deletes anything.</div>
        <button class="sybig" data-act="nbexport"><i>▲</i><span><b>SEND MY LIBRARY</b><small>${n} ${n === 1 ? 'file' : 'files'} · ${fo} ${fo === 1 ? 'folder' : 'folders'} → a file you send to the PC</small></span></button>
        <button class="sybig g" data-act="nbimportb"><i>▼</i><span><b>GET LIBRARY FROM A FILE</b><small>pick the file that came from the PC (or a Sidekick backup)</small></span></button>
        <div class="syst ${syDot()}"><i></i>${syAgo()}</div>${u && u.v && u.v.snap ? '<button class="btn g" style="height:40px;font-size:11px;margin-top:10px" data-act="nbundo">UNDO LAST SYNC</button>' : ''}
        <div class="sub" style="margin:10px 0 0;text-align:center">Send the file by Drive, email or Nearby Share. Then tap GET on the other side. Photos stay on the phone.</div>`); break; }
      case 'nbsyncgo': await nbSyncGo(); break;
      case 'nbundo': await nbUndo(); break;
      case 'nbexport': closeSheet(); await nbExport(); break;
      case 'nbimportb': { let i = $('#nbimp'); if (!i) { i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.id = 'nbimp'; i.hidden = true; i.addEventListener('change', async () => { const f = i.files && i.files[0]; i.value = ''; closeSheet(); if (f) await nbImport(f); }); document.body.appendChild(i); } i.click(); break; }
      case 'nbphoto': { let i = $('#nbcam'); if (!i) { i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.setAttribute('capture', 'environment'); i.id = 'nbcam'; i.hidden = true; i.addEventListener('change', async () => { const f = i.files && i.files[0]; i.value = ''; if (!f || !nbEdit) return; try { const blob = await shrink(f), id = rid(); await DB.put('photos', { id, blob }); urls.set(id, URL.createObjectURL(blob)); nbEdit.ph = id; nbEdit.copyPh = null; const l = $('#nbphl'); if (l) l.textContent = 'PHOTO ADDED ✓'; } catch (err) { toast('That photo could not be saved.'); } }); document.body.appendChild(i); } i.click(); break; }
      case 'nbmic': nbMic(); break;
      case 'parts': case 'plists': case 'psx': case 'psback': case 'pssnd': case 'pstype': case 'psadd': case 'psinc': case 'psdec': case 'psname': case 'psundo': case 'psnsave': case 'pscopy': case 'pscsv': case 'psnew': case 'psopen': case 'psdel': await psAct(a, b); break;
      case 'tag': startTag(); break;
      case 'tagx': stopTag(); break;
      case 'tagadd': { const v = (b.dataset.v || (($('#tagx') || {}).value) || '').trim().toUpperCase(); if (!v) { toast('Type the tag first.'); break; } closeSheet(); await addEntry('type', 'Service tag: ' + v); break; }
      case 'hfold': prefs.hdrFold = !prefs.hdrFold; await saveMeta(); render(); break;
      case 'iss': b.classList.toggle('all'); break;
      case 'editwc': { if (!t) break; sheet(`<h3>Where and number</h3><div class="sub">${esc(t.n)}. Stays on this phone and is kept when you scan again.</div><label class="lab" for="ewl">WHERE?</label><input id="ewl" class="txt" type="text" maxlength="50" value="${esc(t.w || '')}" placeholder="3rd floor, room 214"><label class="lab" for="ewc">CONTACT NUMBER</label><input id="ewc" class="txt" type="tel" maxlength="20" value="${esc(t.c ? fmtPhone(t.c) : '')}" placeholder="(619) 555-0142"><div style="height:12px"></div><button class="btn fill" data-act="savewc">SAVE</button><div style="height:8px"></div><button class="btn g" data-act="closesheet">CANCEL</button>`); break; }
      case 'savewc': { if (!t) break; t.w = ((($('#ewl') || {}).value) || '').trim().slice(0, 50); t.c = ((($('#ewc') || {}).value) || '').replace(/[^\d+]/g, '').slice(0, 16); t.ew = true; await saveT(t); closeSheet(); render(); break; }
      case 'cladd': { const l = (prefs.lists || [])[+b.dataset.i]; if (l) await addCheck(l.name, l.items); break; }
      case 'clown': { const ti = (($('#clt') || {}).value || '').trim(), its = ((($('#cli') || {}).value) || '').split('\n'); if (!its.join('').trim()) { toast('Type at least one item, one per line.'); break; } await addCheck(ti || 'Checklist', its); break; }
      case 'clai': { const ti = (($('#cln') || {}).value || '').trim(); if (!ti) { toast('Name the job first, like Laptop swap.'); break; } if (!aiGate({ type: 'cl', title: ti })) break; const bt = $('#clai'); if (bt) { bt.textContent = '…'; bt.disabled = true; } try { const r = await AI.checklist({ key: prefs.ai.key, model: prefs.ai.model, ticket: t, title: ti }); await addCheck(r.title, r.items); } catch (err) { toast(AI.explain(err)); if (bt) { bt.textContent = 'BUILD'; bt.disabled = false; } } break; }
      case 'tick': { const ck = t && (t.entries || []).find((x) => x.id === b.dataset.id), it = ck && ck.items[+b.dataset.i]; if (it) { it.d = !it.d; if (it.d) { flashItem(ck.id, +b.dataset.i); buzz(ck.items.every((x) => x.d) ? [18, 50, 18] : 12); } await saveT(t); render(); } break; }
      case 'savelist': { const ck = t && (t.entries || []).find((x) => x.id === b.dataset.id); if (!ck) break; prefs.lists = (prefs.lists || []).filter((l) => l.name.toLowerCase() !== ck.x.toLowerCase()); prefs.lists.push({ name: ck.x, items: ck.items.map((i) => i.x) }); prefs.lists = prefs.lists.slice(-12); await saveMeta(); toast('Saved. Ask A.I. for "' + ck.x + '" any time.'); break; }
      case 'dellist': { prefs.lists = (prefs.lists || []).filter((l, i) => i !== +b.dataset.i); await saveMeta(); closeSheet(); settings(); break; }
      case 'unmark': unmark(b.dataset.id); break;
      case 'aifinal': aiSend('Write the final note for this ticket from the timeline.'); break;
      case 'aiundo': { const m = t && t.chat && t.chat[+b.dataset.i], d = m && m.did && m.did[+b.dataset.j]; if (!d || d.undone) break; if (d.k === 'final') t.final = d.prev || null; else if (d.k === 'nb') { nb.entries = nb.entries.filter((x) => x.id !== d.id); await saveNb(); render(); } else if (d.k === 'tick') { const ck = (t.entries || []).find((x) => x.id === d.id); if (ck) (d.idx || []).forEach((i) => { if (ck.items[i]) ck.items[i].d = false; }); } else t.entries = (t.entries || []).filter((x) => x.id !== d.id); d.undone = true; await saveT(t); aiPaint(); break; }
      case 'clean': cleanNote(b.dataset.id); break;
      case 'unclean': { const en = t && t.entries.find((x) => x.id === b.dataset.id); if (en && en.orig != null) { en.x = en.orig; delete en.orig; delete en.cleaned; await saveT(t); render(); } break; }
      case 'aikey': settings(); break;
      case 'aitest': { const k = (($('#aikey') || {}).value || '').trim(), out = $('#aitestres'); if (!k) { if (out) out.textContent = 'Paste your key first.'; break; } if (out) out.textContent = 'Checking…'; const r = await AI.check(k); if (out) out.textContent = r === 'ok' ? 'Your key works.' : r === 'key' ? 'OpenAI did not accept this key.' : r === 'net' ? 'Could not reach OpenAI. Check your signal.' : 'OpenAI answered with an error.'; break; }
      case 'aiok': { prefs.aiok = true; await saveMeta(); closeSheet(); const v = aiPending; aiPending = null; if (v && v.type === 'chat') aiSend(v.text); else if (v && v.type === 'clean') cleanNote(v.id); else if (v && v.type === 'cl') { const tt = byN(cur); try { const r = await AI.checklist({ key: prefs.ai.key, model: prefs.ai.model, ticket: tt, title: v.title }); await addCheck(r.title, r.items); } catch (err) { toast(AI.explain(err)); } } break; }
      case 'aicopy': { const m = t && t.chat && t.chat[+b.dataset.i]; if (m) { let x = b.dataset.j != null && m.did && m.did[+b.dataset.j] ? m.did[+b.dataset.j].x : m.x; const q = /"([^"]{8,})"/.exec(x); if (q) x = q[1]; try { await navigator.clipboard.writeText(x); toast('Copied. Paste it into the ticket.'); } catch (err) { toast('Could not copy. Press and hold the text to copy it.'); } } break; }
    }
  });

  // ---------- BACK / SWIPE-BACK: closes the top thing first, never the whole app (except from the home list) ----------
  // While anything can be backed out of (a sheet, the scanner, the notebook, a ticket...), the browser history holds one extra step.
  // The back gesture then lands on the step before it and Scout closes the top layer instead of leaving. On the home list there is no extra step, so back leaves as usual.
  let bkGuard = false, bkIgnore = 0, bkT = 0;
  const backable = () => !!($('.sheet') || $('#pso') || $('.scan') || $('.mk') || nbOpen || screen === 'ai' || screen === 'bench' || (!prefs.onboarded && obI > 0));
  async function goHome() { if (listening) await stopVoice(); composing = false; screen = 'list'; cur = null; render(); }
  async function backTop() { // returns true if it closed or stepped back out of something
    if ($('.sheet')) { closeSheet(); return true; }
    if ($('.scan')) { stopScan(); stopTag(); return true; }
    if ($('#pso')) { if (ps && ps.mode === 'list' && ps.view === 'scan') { psStop(); ps.view = 'index'; ps.lid = ''; psRender(); } else psClose(); return true; }
    if ($('.mk')) { $('.mk').remove(); return true; }
    if (nbOpen) { if (nbView === 'entry') { nbView = 'list'; nbSel = null; } else if (nbF || nbCreating || nbRenaming) { nbF = ''; nbCreating = false; nbRenaming = false; nbQ = ''; } else { nbClose(); return true; } nbRender(); return true; }
    if (screen === 'ai') { if (aiRec) { try { aiRec.stop(); } catch (err) { /* stopped */ } } screen = 'bench'; render(); setTimeout(scrollEnd, 30); return true; }
    if (screen === 'bench') { await goHome(); return true; }
    if (!prefs.onboarded && obI > 0) { obI--; render(); return true; }
    return false;
  }
  function syncGuard() {
    clearTimeout(bkT); bkT = setTimeout(() => {
      const need = backable();
      if (need && !bkGuard) { try { history.pushState({ sg: 1 }, ''); bkGuard = true; } catch (e) { /* no history here */ } }
      else if (!need && bkGuard) { bkGuard = false; bkIgnore++; history.back(); }
    }, 0);
  }
  try { history.replaceState({ sg: 0 }, ''); } catch (e) { /* no history here */ }
  window.addEventListener('popstate', async () => {
    if (bkIgnore > 0) { bkIgnore--; return; }
    if (!bkGuard) return;
    bkGuard = false; await backTop(); syncGuard();
  });
  new MutationObserver(syncGuard).observe(document.body, { childList: true, subtree: true });
  window.SCOUTBACK = { backTop, backable, guard: () => bkGuard };

  document.addEventListener('focusin', (e) => { if (e.target.matches && e.target.matches('input,textarea')) document.body.classList.add('kb');
   if (e.target.matches && e.target.matches('input,textarea') && $('.dock')) document.body.classList.add('typing'); });
  document.addEventListener('focusout', () => { setTimeout(() => { if (!(document.activeElement && document.activeElement.matches && document.activeElement.matches('input,textarea'))) document.body.classList.remove('kb'); }, 60);
   setTimeout(() => { if (!(document.activeElement && document.activeElement.matches && document.activeElement.matches('input,textarea'))) document.body.classList.remove('typing'); }, 60); });
  document.addEventListener('input', (e) => { if (e.target && e.target.id === 'nbq') { nbQ = e.target.value; const l = $('#nblist'); if (l) l.innerHTML = nbListInner(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.target.id === 'psx' || e.target.id === 'psnn')) { e.preventDefault(); const bt = document.querySelector(e.target.id === 'psx' ? '[data-act="psadd"]' : '[data-act="psnew"]'); if (bt) bt.click(); return; }
  if (e.key === 'Enter' && (e.target.id === 'nbfn' || e.target.id === 'nbfr' || e.target.id === 'nbnf')) { e.preventDefault(); const bt = document.querySelector(e.target.id === 'nbfn' ? '[data-act="nbfmake"]' : e.target.id === 'nbfr' ? '[data-act="nbfrensave"]' : '[data-act="nbfnewok"]'); if (bt) bt.click(); return; } if (e.key === 'Enter' && e.target.id === 'aix') { e.preventDefault(); if (aiBusy) { toast('One second, A.I. is still answering.'); return; } const v = e.target.value; e.target.value = ''; aiSend(v); return; } if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-cap]')) { e.preventDefault(); e.target.blur(); } });
  document.addEventListener('change', async (e) => { const c = e.target.closest && e.target.closest('[data-cap]'); if (!c) return; const t = byN(cur), en = t && t.entries.find((x) => x.id === c.dataset.cap); if (en) { en.cap = c.value.trim(); await saveT(t); } });
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; });
  async function fromAddress() { // a code scanned with the phone's camera app opens this page with the list after the #
    if (!/#s\d+\./.test(location.hash)) return; const c = C.collector(), r = await c.add(location.href); history.replaceState(null, '', location.pathname + location.search);
    if (r && r.ok && r.done) { await applyList(r); return; }
    if (r && r.ok && !r.done) { toast('This list has ' + r.need + ' codes. Tap SCAN SIDEKICK and keep scanning.'); return; }
    if (r && !r.ok) toast(r.why);
  }
  const fit = () => { const v = window.visualViewport; document.documentElement.style.setProperty('--vh', v ? Math.round(v.height) + 'px' : '100%'); if (v && document.activeElement && document.activeElement.scrollIntoView && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) setTimeout(() => document.activeElement.scrollIntoView({ block: 'center' }), 60); };
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', fit); window.visualViewport.addEventListener('scroll', fit); } fit();
  window.SCOUTAPP = { openParts: (n) => psShow({ mode: 'ticket', tn: n }), fit, lastPhoto: () => lastPhoto, applyList, state: () => ({ tickets, sync, prefs }), send, VERSION };
  (async () => {
    await load(); render(); await fromAddress();
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
      const had = !!navigator.serviceWorker.controller; let again = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !again) { again = true; location.reload(); } });
      navigator.serviceWorker.register('sw.js').then((r) => r.update && r.update()).catch(() => {});
    }
  })();
})();
