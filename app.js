// IQMe · núcleo: acceso, menú, temas, informes del psicólogo
import { makeReport, DOC_SVG } from './psy.js';
import { ICONS } from './icons.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* ---------- TEMAS (también colorean el 3D) ---------- */
export const SKINS = {
  kraft: { name: 'Papel y lápiz', desc: 'Cálido, limpio, como las cartas', ui: ['#eadbc1', '#064456', '#e8833a', '#f2b81c', '#2a7f8d'],
    s3: { bg: 0xeadbc1, ground: 0x5d5650, line: 0xf3e6cc, curb: 0xc9a77c, road: 0x4d4843, target: 0xe8452c, cars: [0x5b7fa6, 0xf0a830, 0x2a7f8d, 0xeae0cf, 0x7a9bb8, 0x9cb36b], trucks: [0x064456, 0xe8833a, 0x5b7fa6], deco: 0x6b8f5a, light: 1.05, clear: true } },
  fiesta: { name: 'Fiesta pastel', desc: 'Confeti, caramelos y alegría', ui: ['#fff4f8', '#ff5f9e', '#7fdcc4', '#ffe27a', '#b9a6ff'],
    s3: { bg: 0xfff4f8, ground: 0xd8cfe6, line: 0xffffff, curb: 0xffb3d1, road: 0xc7bddb, target: 0xff3f6c, cars: [0x8fe3c8, 0xffe27a, 0x9fd3ff, 0xffb38a, 0xc3b1ff, 0xff9cc7, 0xa8e6a1], trucks: [0x7fb8ff, 0xffc36b, 0xb18cff], deco: 0x9fe3c0, light: 1.0 } },
  neon: { name: 'Noche neón', desc: 'Ciudad de noche y luces', ui: ['#0e0b1f', '#ff3ea5', '#2de2e6', '#f9f871', '#8c5bff'],
    s3: { bg: 0x0e0b1f, ground: 0x1d1838, line: 0x2de2e6, curb: 0xff3ea5, road: 0x151129, target: 0xff2d55, cars: [0x2de2e6, 0xf9f871, 0x8c5bff, 0x00ff9c, 0xff8a00, 0x3d7bff], trucks: [0x8c5bff, 0x00c2ff, 0xffd400], deco: 0x8c5bff, light: .7, glow: true } },
  tropical: { name: 'Tropical', desc: 'Sol, palmeras y mango', ui: ['#fdf1d8', '#ff6b35', '#1f8a5b', '#ffb627', '#2ec4b6'],
    s3: { bg: 0xfdf1d8, ground: 0x5c6457, line: 0xfdf1d8, curb: 0xff6b35, road: 0x4b5247, target: 0xff3b1f, cars: [0x1f8a5b, 0xffb627, 0x2ec4b6, 0xf7f3e3, 0x3a86ff, 0xa7c957], trucks: [0x2ec4b6, 0xffb627, 0x6a994e], deco: 0x1f8a5b, light: 1.1 } },
  arcade: { name: 'Arcade 8-bit', desc: 'Recreativa de los 80', ui: ['#1d2b53', '#ff004d', '#00e436', '#ffec27', '#29adff'],
    s3: { bg: 0x1d2b53, ground: 0x29366f, line: 0xffec27, curb: 0xff004d, road: 0x222b52, target: 0xff004d, cars: [0x00e436, 0xffec27, 0x29adff, 0xffa300, 0xff77a8, 0xc2c3c7], trucks: [0x83769c, 0x29adff, 0xffa300], deco: 0x00e436, light: .95, flat: true } },
  tinta: { name: 'Tinta y papel', desc: 'Sereno, elegante, zen', ui: ['#f4f0e6', '#1b1b1b', '#c0392b', '#d9a441', '#4d6b74'],
    s3: { bg: 0xf4f0e6, ground: 0xe6e0d2, line: 0x2a2a2a, curb: 0xbfb6a3, road: 0xd8d1c0, target: 0xc0392b, cars: [0xf7f5ef, 0x2b2b2b, 0x8d8a83, 0x4d6b74, 0xd9a441, 0xbcb6a8], trucks: [0x4d6b74, 0x6b665c, 0xf7f5ef], deco: 0x7a8f6a, light: 1.05 } },
};
/* ---------- MI TEMA (lo crea cada jugador) ---------- */
const FONTS = { redonda: ["Redondeada y alegre", "'Fredoka','Baloo 2',system-ui,sans-serif"], baloo: ['Divertida', "'Baloo 2',system-ui,sans-serif"], elegante: ['Elegante', "'Shippori Mincho',Georgia,serif"], futuro: ['Futurista', "'Orbitron',system-ui,sans-serif"], arcade: ['Pixel arcade', "'Press Start 2P',monospace"] };
const DEF_CUSTOM = { bg: '#f3fbff', card: '#ffffff', ink: '#1f2d3d', acc: '#3d7bff', acc2: '#ff8fb8', acc3: '#ffd23f', acc4: '#7fdcc4', font: 'redonda', r: 22 };
const hx = c => parseInt(c.slice(1), 16);
const lum = c => { const n = hx(c), f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); };
const mix = (a, b, t) => { const A = hx(a), B = hx(b), m = s => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t); return (m(16) << 16) | (m(8) << 8) | m(0); };
function applyCustom(c) {
  c = Object.assign({}, DEF_CUSTOM, c); const dark = lum(c.bg) < .2;
  let el = document.getElementById('customSkin'); if (!el) { el = document.createElement('style'); el.id = 'customSkin'; document.head.appendChild(el); }
  el.textContent = `html[data-skin=custom]{--bg:${c.bg};--bg2:color-mix(in srgb,${c.acc} 14%,${c.bg});--ink:${c.ink};--soft:color-mix(in srgb,${c.ink} 62%,${c.bg});--card:${c.card};--line:color-mix(in srgb,${c.ink} 14%,${c.card});--acc:${c.acc};--acc2:${c.acc2};--acc3:${c.acc3};--acc4:${c.acc4};--onacc:${lum(c.acc) > .45 ? '#1b1b1b' : '#fff'};--r:${c.r}px;--sh:0 6px 0 #00000014,0 14px 28px #0000001a;--fh:${FONTS[c.font][1]};--pat:radial-gradient(circle at 15% 20%,color-mix(in srgb,${c.acc2} 22%,transparent) 0 5px,transparent 6px),radial-gradient(circle at 75% 65%,color-mix(in srgb,${c.acc3} 25%,transparent) 0 6px,transparent 7px);--pats:200px 200px}`;
  SKINS.custom = { name: 'Mi tema', desc: 'Hecho por ti', ui: [c.bg, c.acc, c.acc2, c.acc3, c.acc4],
    s3: { bg: hx(c.bg), ground: mix(c.bg, dark ? '#ffffff' : '#3a3a4a', dark ? .12 : .32), line: dark ? hx(c.acc3) : 0xffffff, curb: hx(c.acc2), road: mix(c.bg, dark ? '#ffffff' : '#3a3a4a', dark ? .08 : .42), target: hx(c.acc), cars: [hx(c.acc4), hx(c.acc3), hx(c.acc2), mix(c.acc4, '#ffffff', .4), mix(c.acc3, '#ffffff', .4), mix(c.acc2, c.acc4, .5)], trucks: [hx(c.acc4), hx(c.acc2), hx(c.acc3)], deco: hx(c.acc4), light: dark ? .8 : 1, glow: dark } };
  return c;
}
const setSkin = id => { if (id === 'custom') applyCustom(state.custom); if (!SKINS[id]) id = 'kraft'; document.documentElement.dataset.skin = id; state.skin = id; ls.set('iqme.skin', id); window.dispatchEvent(new Event('skin')); };

/* ---------- SONIDO ---------- */
let actx; const tones = { tap: [[520, .05]], pop: [[180, .05], [90, .12]], slide: [[300, .06], [380, .05]], bump: [[140, .09]], win: [[523, .1], [659, .1], [784, .12], [1046, .25]], drop: [[700, .04], [420, .08]], lose: [[392, .15], [330, .15], [262, .3]], star: [[880, .08], [1175, .14]], press: [[190, .035], [95, .06]] };
function blip(t, f, d, type = 'sine', vol = .16, f2) { const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .02); }
export function sound(name) {
  if (!state.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (name === 'pick') { const t = actx.currentTime; blip(t, 380, .09, 'sine', .14, 820); blip(t + .02, 1600, .05, 'sine', .05); return; } // coger una pelota
    if (name === 'card' || name === 'cards') { // carta que se desliza y se posa
      const t = actx.currentTime, n = name === 'cards' ? 3 : 1;
      for (let j = 0; j < n; j++) { const len = .085, b = actx.createBuffer(1, actx.sampleRate * len | 0, actx.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.6);
        const src = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain(); src.buffer = b; f.type = 'bandpass'; f.frequency.value = 1900 + Math.random() * 900; f.Q.value = .9; g.gain.value = .55;
        src.connect(f).connect(g).connect(actx.destination); src.start(t + j * .06); blip(t + j * .06 + .06, 210, .035, 'sine', .07); }
      return;
    }
    if (name === 'click') { const t = actx.currentTime; blip(t, 2400, .025, 'square', .05); blip(t, 700, .06, 'triangle', .16, 420); return; } // letra encajada
    if (name === 'tilin' || name === 'tilin2') { const t = actx.currentTime, h = name === 'tilin2' ? 1.26 : 1; [[1568, 0, .5, .11], [2093, .07, .6, .09], [3136, .07, .35, .035], [4186, .12, .3, .025]].forEach(([f, d, l, v]) => blip(t + d, f * h, l, 'sine', v)); if (name === 'tilin2') blip(t + .16, 2637 * h, .55, 'sine', .07); return; } // tilín de caramelos
    if (name === 'fall') { const t = actx.currentTime; [2100, 1750, 1500, 1320].forEach((f, i) => blip(t + i * .055, f, .07, 'sine', .07 - i * .012)); blip(t + .24, 140, .16, 'sine', .3, 70); blip(t + .24, 900, .06, 'triangle', .06); return; } // cae por el tubo de cristal
    let t = actx.currentTime;
    for (const [f, d] of tones[name] || tones.tap) {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = name === 'press' ? 'square' : state.skin === 'arcade' ? 'square' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(name === 'press' ? .09 : .18, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
    }
  } catch {}
}

/* ---------- AVISOS, MODAL, CONFETI ---------- */
let tt; /* el aviso del psicólogo: se puede tocar y abre el informe directamente (en todos los juegos) */
const openPsy = () => { if (state.report) showReport(state.report); else toast('⏳ El psicólogo está terminando tu informe…'); };
const PSY_HTML = '<span class="pb">💡</span><span class="pt">El psicólogo ya tiene tu informe<b>Toca aquí para leerlo</b></span>';
function psyLinks(root) { root.querySelectorAll('.note').forEach(n => { if (!/bombilla/i.test(n.textContent) || !/psic[oó]logo/i.test(n.textContent)) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'psyGo'; b.innerHTML = PSY_HTML; b.onclick = e => { e.stopPropagation(); sound('tap'); openPsy(); }; n.replaceWith(b); }); }
export function toast(m) {
  const t = $('#toast'), psy = /pulsa la bombilla/i.test(m); clearTimeout(tt);
  if (psy) { t.innerHTML = PSY_HTML; t.className = 'psyT'; t.onclick = () => { t.classList.add('hide'); openPsy(); }; }
  else { t.textContent = m; t.className = ''; t.onclick = null; }
  t.classList.remove('hide'); tt = setTimeout(() => t.classList.add('hide'), psy ? 6000 : 2600);
}
export function modal(html, onclose) {
  $('#sheet').innerHTML = html; psyLinks($('#sheet')); $('#modal').classList.remove('hide');
  const close = () => { $('#modal').classList.add('hide'); onclose && onclose(); };
  $('#modal').onclick = e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) close(); };
  return close;
}
export function fireworks(ms = 4500) {
  const c = $('#confetti'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight; c.style.zIndex = 60;
  const cols = ['#ff4d4d', '#ffd23f', '#3ec1ff', '#7cff6b', '#ff7ae0', '#ffffff', '#ff9f1c', '#b388ff'];
  const R = [], P = []; let t = 0; const end = Date.now() + ms;
  const launch = () => R.push({ x: W * (.15 + Math.random() * .7), y: H, vx: (Math.random() - .5) * 2, vy: -(H * .016 + Math.random() * H * .006), c: cols[Math.random() * cols.length | 0] });
  (function step() {
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    if (Date.now() < end && t++ % 16 === 0) { launch(); if (Math.random() < .5) launch(); }
    for (let i = R.length - 1; i >= 0; i--) { const r = R[i]; r.x += r.vx; r.y += r.vy; r.vy += .18; x.fillStyle = '#ffe9b0'; x.beginPath(); x.arc(r.x, r.y, 2.4, 0, 7); x.fill();
      if (r.vy >= -1) { R.splice(i, 1); sound('pop'); const n = 70, c2 = Math.random() < .4 ? cols[Math.random() * cols.length | 0] : r.c; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, v = 2 + Math.random() * 4.5; P.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 60 + Math.random() * 30, c: k % 3 ? r.c : c2 }); } } }
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + .07; if (--p.l <= 0) { P.splice(i, 1); continue; } x.globalAlpha = Math.min(1, p.l / 40); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 2.2, 0, 7); x.fill(); }
    x.globalAlpha = 1;
    if (Date.now() < end || R.length || P.length) requestAnimationFrame(step); else { x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); c.style.zIndex = ''; }
  })();
}
export function cheer(kind, sub = '') {
  const M = { win: ['🎉', '¡Enhorabuena!', 'w'], lose: ['💪', 'Otra vez será', 'l'], quit: ['💪', 'Otra vez será', 'l'], draw: ['🤝', '¡Empate!', 'd'] }[kind] || ['🎉', '¡Enhorabuena!', 'w'];
  document.querySelector('.cheer')?.remove();
  const el = document.createElement('div'); el.className = 'cheer ' + M[2];
  el.innerHTML = `<div class="cc"><div class="ce">${M[0]}</div><h2>${M[1]}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
  document.body.appendChild(el); const bye = () => { el.classList.add('out'); setTimeout(() => el.remove(), 300); };
  el.onclick = bye; setTimeout(bye, kind === 'win' ? 2800 : 2400);
  if (kind === 'win') fireworks(4200); else if (kind === 'quit') sound('lose');
}
export function confetti() {
  const c = $('#confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const cols = SKINS[state.skin].ui.slice(1); const P = Array.from({ length: 140 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .45, vx: (Math.random() - .5) * 14, vy: -Math.random() * 16 - 4, r: Math.random() * 6 + 4, c: cols[Math.random() * cols.length | 0], a: Math.random() * 6, s: (Math.random() - .5) * .4 }));
  let f = 0; (function step() { x.clearRect(0, 0, c.width, c.height); for (const p of P) { p.vy += .45; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += p.s; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); } if (++f < 150) requestAnimationFrame(step); else x.clearRect(0, 0, c.width, c.height); })();
}

/* ---------- ALMACÉN: nube (db de Claude o Firebase) o este dispositivo ---------- */
async function fbAdapter(cfg) {
  const V = '10.12.2', A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`), F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const fs = F.getFirestore((A.getApps().find(x => x.name === 'iqme') || A.initializeApp(cfg, 'iqme')));
  const snap = s => ({ id: s.id, exists: s.exists(), data: () => s.data() });
  const doc = p => { const r = F.doc(fs, p); return { get: async () => snap(await F.getDoc(r)), set: d => F.setDoc(r, d), delete: () => F.deleteDoc(r), onSnapshot: (n, e) => F.onSnapshot(r, s => n(snap(s)), e) }; };
  const collection = (p, cons = []) => ({ doc: id => doc(p + '/' + id), orderBy: (f, d) => collection(p, [...cons, F.orderBy(f, d)]), limit: n => collection(p, [...cons, F.limit(n)]),
    get: async () => ({ docs: (await F.getDocs(F.query(F.collection(fs, p), ...cons))).docs.map(snap) }) });
  let auth = null;
  try {
    const U = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`), au = U.getAuth(fs.app);
    await new Promise(r => { const off = U.onAuthStateChanged(au, () => { off(); r(); }); setTimeout(r, 4000); });
    try { await U.getRedirectResult(au); } catch {}
    auth = { email: () => au.currentUser?.email || '', verified: () => !!au.currentUser?.emailVerified,
      async signIn() { const pr = new U.GoogleAuthProvider(); pr.setCustomParameters({ prompt: 'select_account' }); try { await U.signInWithPopup(au, pr); } catch (e) { if (/popup/.test(e.code || '')) return U.signInWithRedirect(au, pr); throw e; } },
      signOut: () => U.signOut(au),
      // la administradora entra en Firebase con su correo y su contraseña de administradora (sin Google)
      async adminPw(email, pw) {
        if (au.currentUser?.email === email && au.currentUser.emailVerified) return 'ok';
        try { await U.signInWithEmailAndPassword(au, email, pw); }
        catch (e) {
          if (!/user-not-found|invalid-credential|invalid-login/.test(e.code || '')) throw e;
          try { const c = await U.createUserWithEmailAndPassword(au, email, pw); await U.sendEmailVerification(c.user); return 'sent'; }
          catch (e2) { if (/email-already-in-use/.test(e2.code || '')) return 'other-pw'; throw e2; }
        }
        await au.currentUser.reload(); if (au.currentUser.emailVerified) return 'ok';
        await U.sendEmailVerification(au.currentUser).catch(() => {}); return 'sent';
      },
      async setPw(pw) { if (au.currentUser) await U.updatePassword(au.currentUser, pw); },
      resetMail: email => U.sendPasswordResetEmail(au, email),
    };
  } catch (e) { console.warn('Sin Firebase Auth', e); }
  return { doc, collection, auth };
}
const store = {
  db: null, cloud: false,
  async init() {
    if (!navigator.onLine) { this.db = null; this.cloud = false; this.offline = ls.get('iqme.wasCloud', false); return; }
    const wait = (p, ms) => Promise.race([p, new Promise((_, j) => setTimeout(() => j(new Error('tiempo')), ms))]);
    try { // 1) dentro de Claude: base de datos del artifact
      const api = window.claude?.use ? await wait(window.claude.use('db'), 9000).catch(() => null) : null;
      if (api) { await wait(api.doc('meta/ping').get(), 8000); this.db = api; this.cloud = true; this.where = 'claude'; return this.online(); }
    } catch {}
    try { // 2) en GitHub Pages: Firebase, si firebase-config.js tiene datos
      const cfg = (await import('./firebase-config.js')).default;
      if (cfg && cfg.projectId) { const api = await wait(fbAdapter(cfg), 9000); await wait(api.doc('meta/ping').get(), 5000); this.db = api; this.cloud = true; this.where = 'firebase'; return this.online(); }
    } catch (e) { console.warn('IQMe sin nube:', e); }
    this.db = null; this.cloud = false; this.offline = ls.get('iqme.wasCloud', false); // 3) solo este dispositivo (o sin conexión de momento)
  },
  /* sin conexión: lo jugado se guarda en el móvil y se sube a la nube cuando vuelve internet */
  async online() {
    this.offline = false; ls.set('iqme.wasCloud', true);
    const pend = ls.get('iqme.pend', null); if (!pend) return;
    let n = 0;
    try {
      for (const [k, gs] of Object.entries(pend.prog || {})) for (const [g, v] of Object.entries(gs)) { await this.db.doc('players/' + k + '/progress/' + g).set(v); n++; }
      for (const [k, rs] of Object.entries(pend.reps || {})) for (const r of rs) { await this.db.collection('players/' + k + '/reports').doc(r.id).set(r); n++; }
      for (const [k, p] of Object.entries(pend.players || {})) { await this.db.doc('players/' + k).set(p); }
      ls.set('iqme.pend', null); if (n) setTimeout(() => toast('☁️ Ya he subido a la nube lo que jugaste sin conexión'), 1500);
    } catch (e) { console.warn('IQMe: no se ha podido subir lo pendiente', e); }
  },
  pend(type, k, f) { const p = ls.get('iqme.pend', null) || {}; p[type] = p[type] || {}; f(p[type]); ls.set('iqme.pend', p); },
  key(n) { return n.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'x'; },
  async hash(s) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(v => v.toString(16).padStart(2, '0')).join(''); } catch { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return 'h' + h; } },
  async getP(k) { if (this.cloud) { const s = await this.db.doc('players/' + k).get(); const d = s.exists ? s.data() : null; if (d) ls.set('iqme.p.' + k, d); return d; } return ls.get('iqme.p.' + k, null); },
  async setP(k, v) { ls.set('iqme.p.' + k, v); if (this.cloud) return this.db.doc('players/' + k).set(v); if (this.offline) this.pend('players', k, o => { o[k] = v; }); },
  // contraseñas legibles: solo en secrets/{k}, que las reglas de Firebase solo dejan leer a la administradora
  async getSecret(k) { if (this.cloud) { const s = await this.db.doc('secrets/' + k).get(); return s.exists ? s.data() : null; } return ls.get('iqme.s.' + k, null); },
  async setSecret(k, v) { if (this.cloud) return this.db.doc('secrets/' + k).set(v); ls.set('iqme.s.' + k, v); },
  async getSettings() { if (this.cloud) { const s = await this.db.doc('meta/settings').get(); return s.exists ? s.data() : {}; } return ls.get('iqme.settings', {}); },
  async setSettings(v) { if (this.cloud) return this.db.doc('meta/settings').set(v); ls.set('iqme.settings', v); },
  adminAuthed() { return this.where === 'firebase' ? (ADMIN.googles.includes(this.db.auth?.email()) && this.db.auth.verified()) : true; },
  async delP(k) { if (this.cloud) { try { const q = await this.db.collection('players/' + k + '/reports').get(); for (const d of q.docs) await this.db.doc('players/' + k + '/reports/' + d.id).delete(); } catch {} try { await this.db.doc('secrets/' + k).delete(); } catch {} return this.db.doc('players/' + k).delete(); } localStorage.removeItem('iqme.s.' + k); localStorage.removeItem('iqme.p.' + k); localStorage.removeItem('iqme.r.' + k); },
  async allP() { if (this.cloud) { const q = await this.db.collection('players').get(); return q.docs.map(d => ({ k: d.id, ...d.data() })); } return Object.keys(localStorage).filter(x => x.startsWith('iqme.p.')).map(x => ({ k: x.slice(7), ...ls.get(x, {}) })); },
  async addReport(k, r) { if (this.cloud) return this.db.collection('players/' + k + '/reports').doc(r.id).set(r); const a = ls.get('iqme.r.' + k, []); a.push(r); ls.set('iqme.r.' + k, a.slice(-300)); if (this.offline) this.pend('reps', k, o => { (o[k] = o[k] || []).push(r); }); },
  async clearReports(k) {
    ls.set('iqme.r.' + k, []); const p = ls.get('iqme.pend', null); if (p && p.reps && p.reps[k]) { delete p.reps[k]; ls.set('iqme.pend', p); }
    if (this.cloud) { const q = await this.db.collection('players/' + k + '/reports').get(); await Promise.all(q.docs.map(d => this.db.doc('players/' + k + '/reports/' + d.id).delete())); }
  },
  async reports(k) { if (this.cloud) { const q = await this.db.collection('players/' + k + '/reports').orderBy('at', 'desc').limit(300).get(); const L = q.docs.map(d => d.data()); ls.set('iqme.r.' + k, L.slice(0, 300)); return L; } return ls.get('iqme.r.' + k, []).sort((a, b) => b.at - a.at); },
  async getProg(k, g) { if (this.cloud) { const s = await this.db.doc('players/' + k + '/progress/' + g).get(); const d = s.exists ? s.data() : {}; ls.set('iqme.g.' + k + '.' + g, d); return d; } return ls.get('iqme.g.' + k + '.' + g, {}); },
  async setProg(k, g, v) { ls.set('iqme.g.' + k + '.' + g, v); if (this.cloud) return this.db.doc('players/' + k + '/progress/' + g).set(v); if (this.offline) this.pend('prog', k, o => { (o[k] = o[k] || {})[g] = v; }); },
};

const state = { me: null, custom: ls.get('iqme.custom', null) || { ...DEF_CUSTOM }, skin: ls.get('iqme.skinv', 0) === 2 ? ls.get('iqme.skin', 'kraft') : (ls.set('iqme.skinv', 2), 'kraft'), sound: ls.get('iqme.sound', true), game: null, report: null };
setSkin(state.skin);

/* ---------- JUEGOS ---------- */
const VERSION = 'V7'; // versión de la app: se ve en el inicio
const GAMES = [
  { id: 'park', short: 'Saca el coche rojo', name: 'Atasco', sub: 'Saca tu coche rojo del parking', tag: 'Pensar', c: '#2ec4b6', mod: './park.js' },
  { id: 'c4', short: 'Máquina, móvil u online', name: '4 en raya', sub: 'Contra la máquina, en el móvil o online', tag: 'Divertirse', c: '#2a5bd7', mod: './c4.js' },
  { id: 'oca', short: 'Con IQMe o amigos', name: 'La Oca de fiesta', sub: 'Contra IQMe o online con amigos', tag: 'Divertirse', c: '#ffb627', mod: './oca.js' },
  { id: 'parejas', short: 'Memoria con cartas', name: 'Parejas', sub: 'Memoria con cartas: sola, contra IQMe u online', tag: 'Memorizar', c: '#7c5cff', mod: './parejas.js' },
  { id: 'stroop', short: 'La tinta engaña', name: 'Colores locos', sub: 'Toca el color de la tinta, no lo que pone', tag: 'Espabilarte', c: '#ff8a3d', mod: './stroop.js' },
  { id: 'sudoku', short: 'Tres niveles y notas', name: 'Sudoku', sub: 'Del 1 al 9 sin repetir', tag: 'Pensar', c: '#e8833a', mod: './sudoku.js' },
  { id: 'pelotas', short: 'Ordena cada deporte', name: 'Pelotas', sub: 'Cada pelota a su tubo', tag: 'Pensar', c: '#2f63c9', mod: './pelotas.js' },
  { id: 'solitario', short: 'Tú sola, con o sin reloj', name: 'Solitario', sub: 'Del As al Rey, con o sin reloj', tag: 'Pensar', c: '#1b5e4a', mod: './solitario.js' },
  { id: 'parchis', short: 'IQMe, móvil u online', name: 'Parchís', sub: 'Contra IQMe, en el móvil u online', tag: 'Divertirse', c: '#d6453d', mod: './parchis.js' },
  { id: 'tetris', short: '¿Cuánto aguantas?', name: 'Tetris', sub: 'Encaja las piezas y aguanta', tag: 'Espabilarte', c: '#7c5cff', mod: './tetris.js' },
  { id: 'candy', short: 'Caramelos contra el reloj', name: 'Candy Crash', sub: 'Junta caramelos y suma puntos', tag: 'Divertirse', c: '#e63977', mod: './candy.js' },
  { id: 'ingenio', short: 'Patrones, lógica y giros', name: 'Reto de ingenio', sub: 'Practica o haz la evaluación piloto', tag: 'Pensar', c: '#1d6b73', mod: './ingenio.js' },
  { id: 'crucigrama', short: 'Arrastra las letras', name: 'Crucigrama', sub: 'Tres niveles, contra el reloj', tag: 'Memorizar', c: '#1d5f63', mod: './crucigrama.js' },
  { id: 'reflex', short: '¿Cuántos milisegundos?', name: 'Reflejos', sub: '¿Cuántos milisegundos tardas hoy?', tag: 'Evaluar', c: '#e63946', mod: './reflex.js' },
];


/* ---------- LOGO DE INICIO: un toque lo gira (sale el correo), dos toques lo agranda ---------- */
(() => { const L = document.getElementById('lgo'); if (!L) return; let t = 0;
  L.addEventListener('click', e => {
    const mail = e.target.closest('.lm') && L.classList.contains('fl'); e.preventDefault(); // el correo solo se abre cuando se ve
    if (t) { clearTimeout(t); t = 0; L.classList.toggle('big'); sound('pop'); return; }
    t = setTimeout(() => { t = 0; if (mail) { location.href = 'mailto:' + ADMIN.email + '?subject=IQMe'; return; } L.classList.toggle('fl'); sound('slide'); }, 260);
  });
})();

/* ---------- DICHOS ---------- */
const SAYINGS = ['Pensar también es una fiesta.', 'La risa es el gimnasio del alma.', 'Un cerebro curioso nunca se aburre.', 'No hay atasco que dure cien años.', 'Al mal tiempo, buena partida.', 'La memoria se entrena como las piernas: un poquito cada día.', 'Equivocarse es la forma que tiene el cerebro de aprender.', 'Sonríe: tu cabeza funciona mejor de buen humor.', 'La paciencia es el superpoder de quien gana a la Oca.', 'El cerebro no tiene edad, tiene ganas.', 'Juega, ríe y repite.', 'Mente despierta, corazón contento.', 'Quien tiene curiosidad, tiene un tesoro.', 'Hoy es un buen día para ganarle a una máquina.', 'Más vale una partida con amigos que mil victorias a solas.', 'Cada día es una ficha nueva.', 'Lo importante no es ganar… pero ganar a IQMe sienta de maravilla.', 'Una sonrisa al día mantiene al psicólogo en la lejanía.', 'Las neuronas también quieren salir de fiesta.', 'Despacito y con buena cabeza, que hay prisa.', 'El mejor juego es el que se juega con quien quieres.', 'A cerebro despierto, no le ganan ni los dados.'];
let sayI = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5) % SAYINGS.length;
function showSaying(next) { if (next) sayI = (sayI + 1 + Math.floor(Math.random() * (SAYINGS.length - 1))) % SAYINGS.length; const b = $('#saying'); if (!b) return; $('#sayT').textContent = SAYINGS[sayI]; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); }

/* ---------- PANTALLAS ---------- */
function show(id) { for (const s of document.querySelectorAll('.scr')) s.classList.toggle('hide', s.id !== id); scrollTo(0, 0); }
async function loadTheme() { const t = await within(api.getProg('theme'), 2500, null); if (t && t.skin) { if (t.custom) { state.custom = Object.assign({}, DEF_CUSTOM, t.custom); ls.set('iqme.custom', state.custom); } if (t.skin !== state.skin || t.skin === 'custom') setSkin(t.skin); } }
const within = (p, ms, d) => Promise.race([Promise.resolve(p).catch(() => d), new Promise(r => setTimeout(() => r(d), ms))]); // si la nube tarda, seguimos sin esperar
async function goHome() {
  if (state.game?.unmount) state.game.unmount(); state.game = null; state.report = null;
  offBadge(); $('#hello').textContent = '¡Hola, ' + state.me.name + '!'; $('#ver').textContent = VERSION; showSaying(false); show('home');
  const n = ls.get('iqme.r.' + state.me.k, []).length; // número rápido; luego se actualiza desde la nube
  const img = { park: IQI('icono-atasco.webp'), c4: IQI('icono-4enraya.webp'), oca: IQI('icono-oca.webp'), parejas: IQI('icono-parejas.webp'), stroop: IQI('icono-colores.webp'), reflex: IQI('icono-reflejos.webp'), sudoku: IQI('icono-sudoku.webp'), pelotas: IQI('icono-pelotas.webp'), solitario: IQI('icono-solitario.webp'), parchis: IQI('icono-parchis.webp'), tetris: IQI('icono-tetris.webp'), candy: IQI('icono-candy.webp'), ingenio: IQI('icono-ingenio.webp'), crucigrama: IQI('icono-crucigrama.webp') };
  const order = ls.get('iqme.order.' + state.me.k, null) || [];
  if (!ls.get('iqme.order.' + state.me.k, null) && !goHome.fetched) { goHome.fetched = 1; within(api.getProg('home'), 4000, {}).then(p => { if (p?.order?.length && state.me && !$('#home').classList.contains('hide')) { ls.set('iqme.order.' + state.me.k, p.order); goHome(); } }); }
  within(store.reports(state.me.k), 5000, null).then(L => { if (!L) return; const b = $('[data-go=reports] .badge'); if (L.length && !b) $('[data-go=reports] span:last-of-type')?.insertAdjacentHTML('afterend', `<em class="badge">${L.length}</em>`); else if (b) b.textContent = L.length; });
  const games = [...GAMES].sort((x, y) => { const i = order.indexOf(x.id), j = order.indexOf(y.id); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); });
  const grip = '<span class="grip" aria-label="Arrastrar para ordenar"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="18" r="1.8"/><circle cx="15" cy="18" r="1.8"/></svg></span>';
  $('#glist').innerHTML = `<div class="sep">Juegos <small style="font-family:var(--fb);font-weight:700;font-size:12px">· arrastra los puntitos para ordenarlos</small></div><div id="gl">` + games.map(g => `<button class="k3 row" data-g="${g.id}"><img src="${img[g.id]}" alt=""><span class="tx"><b>${g.name}</b><span>${g.short}</span><em>${g.tag}</em></span>${grip}</button>`).join('') + '</div>' +
    `<div class="sep">Tú</div><button class="k3 wide" data-go="reports"><span class="ic">${ICONS.rep}</span><span><b>Mi diván</b><span>Lo que el psicólogo opina de ti</span></span>${n ? `<em class="badge">${n}</em>` : ''}</button>` +
    (state.me.admin ? `<button class="k3 wide gold" data-go="admin"><span class="ic">👑</span><span><b>Administración</b><span>Jugadores, PIN y accesos</span></span></button>` : '') +
    `<button class="k3 wide" data-go="config"><span class="ic">${ICONS.cfg}</span><span><b>Configuración</b><span>Temas, sonido y salir</span></span></button>`;
  sortable($('#gl'));
  if (!goHome.pre) { goHome.pre = 1; setTimeout(() => Object.keys(IMGPACK).reduce((p, id) => p.then(() => loadImgs(id)), Promise.resolve()), 2500); } // después, en segundo plano, el resto de imágenes
}
/* ---------- ORDENAR JUEGOS ARRASTRANDO ---------- */
let dragged = 0;
function sortable(list) {
  let D = null;
  const start = (el, e) => {
    const items = [...list.children], r = items.map(x => x.getBoundingClientRect());
    D = { el, items, r, from: items.indexOf(el), to: items.indexOf(el), y0: e.clientY, id: e.pointerId };
    el.classList.add('drag'); items.forEach(x => x !== el && x.classList.add('shift')); sound('press'); try { navigator.vibrate && navigator.vibrate(15); } catch {}
  };
  list.addEventListener('pointerdown', e => { const g = e.target.closest('.grip'); if (!g) return; e.preventDefault(); const el = g.closest('.k3'); el.setPointerCapture(e.pointerId); start(el, e); });
  list.addEventListener('pointermove', e => {
    if (!D || e.pointerId !== D.id) return; const dy = e.clientY - D.y0, { r, items, from } = D;
    D.el.style.transform = `translateY(${dy}px) scale(1.02)`;
    const c = r[from].top + r[from].height / 2 + dy; let to = from;
    for (let i = 0; i < r.length; i++) { const m = r[i].top + r[i].height / 2; if (i < from && c < m) { to = i; break; } if (i > from && c > m) to = i; }
    D.to = to; const h = r[from].height + 12;
    items.forEach((x, i) => { if (x === D.el) return; x.style.transform = (from < to && i > from && i <= to) ? `translateY(${-h}px)` : (from > to && i >= to && i < from) ? `translateY(${h}px)` : ''; });
  });
  const end = () => {
    if (!D) return; const { el, items, from, to } = D; D = null;
    items.forEach(x => { x.style.transform = ''; x.classList.remove('shift', 'drag'); });
    if (from !== to) { const ref = items[to]; if (to > from) ref.after(el); else ref.before(el); dragged = Date.now();
      const ord = [...list.children].map(x => x.dataset.g); ls.set('iqme.order.' + state.me.k, ord); api.setProg('home', { order: ord }); sound('star'); }
  };
  list.addEventListener('pointerup', end); list.addEventListener('pointercancel', end);
  list.addEventListener('click', e => { if (e.target.closest('.grip') || Date.now() - dragged < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
}
let hgN = 0; // reloj de arena: sale si algo tarda más de medio segundo
function waitFor(p, text = 'Cargando…', delay = 450) {
  hgN++; const t = setTimeout(() => { $('#hgwT').textContent = text; $('#hgw').classList.remove('hide'); }, delay);
  return Promise.resolve(p).finally(() => { clearTimeout(t); if (--hgN <= 0) { hgN = 0; $('#hgw').classList.add('hide'); } });
}
const IMGPACK = { park: 1, solitario: 1, pelotas: 1, parejas: 1, oca: 1, parchis: 1, tetris: 1, candy: 1 }, imgDone = {};
function loadImgs(id) { // las imágenes de cada juego solo se descargan al abrirlo
  if (!IMGPACK[id]) return Promise.resolve();
  return imgDone[id] = imgDone[id] || new Promise(r => { const sc = document.createElement('script'); sc.src = `imagenes-${id}.js`; sc.onload = r; sc.onerror = () => { delete imgDone[id]; r(); }; document.head.appendChild(sc); });
}
async function openGame(id) {
  active();
  const g = GAMES.find(x => x.id === id);
  show('game'); $('#gtitle').textContent = g.name; $('#gbody').innerHTML = '<div class="empty">Abriendo el juego…</div>';
  setReady(null);
  try {
    const mod = await waitFor(loadImgs(id).then(() => import(g.mod)), 'Abriendo ' + g.name + '…'); // primero las imágenes, luego el juego
    $('#gbody').innerHTML = '';
    state.game = mod.mount($('#gbody'), api);
    state.help = mod.HELP;
    if (!ls.get('iqme.seen.' + id, false)) { ls.set('iqme.seen.' + id, true); showHelp(); }
  } catch (e) { $('#gbody').innerHTML = '<div class="empty">No he podido abrir el juego. Vuelve a intentarlo.<br><small>' + esc(e.message) + '</small></div>'; }
}
function showHelp() {
  const h = state.help; if (!h) return;
  modal(`<h2>📖 Instrucciones · ${esc(h.title)}</h2><div class="howto">${h.steps.map((s, i) => `<div class="hs"><div class="pic">${s.pic ? `<img src="${IQI(s.pic)}" alt="">` : s.img}</div><div class="tx"><b><i>${i + 1}</i>${s.t}</b><p>${s.d}</p></div></div>`).join('')}</div><div class="howto-end"><span style="font-size:22px">💡</span>Al terminar, la bombilla de arriba se ilumina: púlsala y el psicólogo te dirá cómo lo has hecho.</div><div class="acts"><button class="btn" data-close>¡A jugar!</button></div>`);
}
function setReady(r) { state.report = r; const b = $('#grep'); b.disabled = !r; b.classList.toggle('glow', !!r); }
function showReport(r) {
  $('#toast').classList.add('hide');
  sound('star');
  modal(`${DOC_SVG}<h2 style="text-align:center">${esc(r.title)}</h2><div class="verdict">${esc(r.verdict)}</div><p>${esc(r.text)}</p><div class="smile">${esc(r.smile)}</div><div class="chips">${r.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div><div class="acts"><button class="btn" data-close>Gracias, doctor</button></div><p class="note">Guardado en «Mi diván».</p>`,
    () => { const b = $('#grep'); b.classList.remove('glow'); });
}
const ICOF = { park: 'icono-atasco.webp', c4: 'icono-4enraya.webp', oca: 'icono-oca.webp', parejas: 'icono-parejas.webp', stroop: 'icono-colores.webp', reflex: 'icono-reflejos.webp', sudoku: 'icono-sudoku.webp', pelotas: 'icono-pelotas.webp', solitario: 'icono-solitario.webp', parchis: 'icono-parchis.webp', tetris: 'icono-tetris.webp', candy: 'icono-candy.webp', ingenio: 'icono-ingenio.webp', crucigrama: 'icono-crucigrama.webp' };
const gameIc = id => ICOF[id] ? `<img src="${IQI(ICOF[id])}" alt="">` : (ICONS[id] || '🎲');
const RF = { game: '', month: '', day: '' }; // filtros de «Mi diván»
async function showReports() {
  show('reports'); $('#rlist').innerHTML = '<div class="empty">Abriendo tu expediente…</div>';
  let a = []; try { a = await waitFor(store.reports(state.me.k), 'Abriendo tu diván…'); } catch {}
  if (!a.length) { $('#rlist').innerHTML = `<div class="empty">${DOC_SVG}<p>Aún no hay informes.<br>Juega una partida y pulsa la bombilla cuando se ilumine.</p></div>`; return; }
  const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const mf = new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' });
  const pad = n => String(n).padStart(2, '0'), dkey = t => { const d = new Date(t); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  const months = [...new Set(a.map(r => dkey(r.at).slice(0, 7)))].sort().reverse();
  const games = GAMES.filter(g => a.some(r => r.game === g.id));
  if (RF.game && !games.some(g => g.id === RF.game)) RF.game = '';
  if (RF.month && !months.includes(RF.month)) RF.month = '';
  $('#rlist').innerHTML = `<div class="rfil"><div class="rfrow">
      <label>🎮 Juego<select id="rfG"><option value="">Todos</option>${games.map(g => `<option value="${g.id}" ${RF.game === g.id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></label>
      <label>🗓️ Mes<select id="rfM"><option value="">Todos</option>${months.map(m => `<option value="${m}" ${RF.month === m ? 'selected' : ''}>${esc(mf.format(new Date(m + '-15T12:00')))}</option>`).join('')}</select></label>
      <label>📅 Día<input type="date" id="rfD" value="${RF.day}"></label></div>
      <div class="rfrow2"><span id="rfN"></span><button class="btn sm ghost" id="rfX">Quitar filtros</button><button class="btn sm ghost rdel" id="rfDel">🗑️ Borrarlo todo</button></div></div><div id="rcards"></div>`;
  const draw = () => {
    const L = a.filter(r => (!RF.game || r.game === RF.game) && (!RF.month || dkey(r.at).startsWith(RF.month)) && (!RF.day || dkey(r.at) === RF.day));
    const on = RF.game || RF.month || RF.day;
    $('#rfN').textContent = on ? `${L.length} de ${a.length} informe${a.length === 1 ? '' : 's'}` : `${a.length} informe${a.length === 1 ? '' : 's'}`;
    $('#rfX').classList.toggle('hide', !on);
    $('#rcards').innerHTML = L.length ? L.map(r => { const g = GAMES.find(x => x.id === r.game) || { id: r.game, name: r.game || 'Juego', c: '#888' };
      return `<article class="rcard"><header><span class="ic" style="--c:${g.c}">${gameIc(g.id)}</span><div><h3>${esc(r.title)} · ${esc(r.verdict)}</h3><time>${esc(g.name)} · ${esc(df.format(new Date(r.at)))}</time></div></header><p>${esc(r.text)}</p><p class="smile">${esc(r.smile)}</p><div class="chips">${(r.chips || []).map(c => `<span>${esc(c)}</span>`).join('')}</div></article>`; }).join('')
      : '<div class="empty"><p>No hay informes con estos filtros.</p></div>';
  };
  $('#rfG').onchange = e => { RF.game = e.target.value; draw(); };
  $('#rfM').onchange = e => { RF.month = e.target.value; if (RF.month && RF.day && !RF.day.startsWith(RF.month)) { RF.day = ''; $('#rfD').value = ''; } draw(); };
  $('#rfD').onchange = e => { RF.day = e.target.value; if (RF.day) { RF.month = ''; $('#rfM').value = ''; } draw(); };
  $('#rfX').onclick = () => { RF.game = RF.month = RF.day = ''; $('#rfG').value = $('#rfM').value = $('#rfD').value = ''; draw(); };
  $('#rfDel').onclick = () => {
    const close = modal(`<div style="text-align:center"><div style="font-size:46px">🗑️</div><h2>¿Borrar todos los informes?</h2><p class="note">Se borrarán los <b>${a.length}</b> informes de «Mi diván» y empezarás de cero. <b>No se puede deshacer.</b><br>Tus partidas, niveles y récords no se tocan.</p><div class="acts"><button class="btn danger" id="rdY">Sí, borrarlo todo</button><button class="btn ghost" data-close>Cancelar</button></div></div>`);
    $('#rdY').onclick = async () => { $('#rdY').disabled = true; $('#rdY').textContent = 'Borrando…'; try { await store.clearReports(state.me.k); } catch {} close(); RF.game = RF.month = RF.day = ''; const b = $('[data-go=reports] .badge'); if (b) b.remove(); toast('🗑️ Mi diván está vacío: ¡a empezar de nuevo!'); showReports(); };
  };
  draw();
}
function showConfig() {
  show('config'); $('#who').textContent = state.me.name + (state.me.admin ? ' · 👑 administradora' : '');
  $('#store2').textContent = store.cloud ? 'Tus partidas e informes se guardan en la nube de IQMe: los verás desde cualquier dispositivo.' : 'Ahora mismo se guarda solo en este dispositivo.';
  $('#snd').classList.toggle('on', state.sound);
  $('#skins').innerHTML = Object.entries(SKINS).filter(([id]) => id !== 'custom').map(([id, s]) => `<button class="skin ${id === state.skin ? 'on' : ''}" data-skin="${id}" style="background:${s.ui[0]};color:${id === 'neon' || id === 'arcade' ? '#fff' : '#222'}"><div class="pv">${s.ui.slice(1).map(c => `<i style="background:${c}"></i>`).join('')}</div><b>${s.name}</b><small>${s.desc}</small></button>`).join('') + `<button class="skin mine ${state.skin === 'custom' ? 'on' : ''}" data-skin="custom" style="background:${state.custom.bg};color:${state.custom.ink}"><div class="pv"><b>✏️ Crear</b></div><b>Mi tema</b><small>Elige tú cada color</small></button>`;
  editor();
}
function editor() {
  const E = $('#editor'); if (state.skin !== 'custom') { E.innerHTML = ''; return; } const c = state.custom;
  const F = [['bg', 'Fondo'], ['card', 'Tarjetas'], ['ink', 'Letras'], ['acc', 'Principal'], ['acc2', 'Color 2'], ['acc3', 'Color 3'], ['acc4', 'Color 4']];
  const P = [['Chuche', { bg: '#fff5fb', card: '#ffffff', ink: '#3a2340', acc: '#ff5f9e', acc2: '#7fdcc4', acc3: '#ffe27a', acc4: '#b9a6ff' }], ['Mar', { bg: '#eef8ff', card: '#ffffff', ink: '#12324a', acc: '#1e88e5', acc2: '#26c6da', acc3: '#ffca28', acc4: '#80cbc4' }], ['Bosque', { bg: '#f1f6ec', card: '#fffdf6', ink: '#21381f', acc: '#2e7d32', acc2: '#a1887f', acc3: '#ffb74d', acc4: '#81c784' }], ['Lavanda', { bg: '#f6f2ff', card: '#ffffff', ink: '#2e2346', acc: '#7e57c2', acc2: '#f48fb1', acc3: '#ffe082', acc4: '#80deea' }], ['Medianoche', { bg: '#101624', card: '#1b2438', ink: '#eef2ff', acc: '#ffb703', acc2: '#fb8500', acc3: '#8ecae6', acc4: '#219ebc' }], ['Café', { bg: '#f7efe5', card: '#fffaf3', ink: '#3b2a20', acc: '#a0522d', acc2: '#d4a373', acc3: '#e9c46a', acc4: '#6b8f71' }]];
  E.innerHTML = `<div class="ed"><h3>✏️ Diseña tu tema</h3><p class="note" style="text-align:left;margin:0">Toca cada cuadradito para elegir su color. Los cambios se ven al momento, también en el parking 3D.</p>
    <div class="presets">${P.map(([n, p], i) => `<button data-pre="${i}" title="${n}" aria-label="Empezar con ${n}" style="background:linear-gradient(135deg,${p.bg} 0 35%,${p.acc} 35% 65%,${p.acc3} 65%)"></button>`).join('')}</div>
    <div class="cl">${F.map(([k, n]) => `<label><input type="color" data-k="${k}" value="${c[k]}">${n}</label>`).join('')}</div>
    <label>Letra de títulos <select data-k="font">${Object.entries(FONTS).map(([k, [n]]) => `<option value="${k}" ${c.font === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label>Esquinas <input type="range" min="0" max="30" data-k="r" value="${c.r}"></label>
    <div class="acts"><button class="btn sm ghost" data-reset>Volver a empezar</button></div></div>`;
  const save = () => { ls.set('iqme.custom', state.custom); applyCustom(state.custom); window.dispatchEvent(new Event('skin')); clearTimeout(save.t); save.t = setTimeout(() => api.setProg('theme', { skin: state.skin, custom: state.custom }), 800); const sk = document.querySelector('.skin.mine'); if (sk) { sk.style.background = state.custom.bg; sk.style.color = state.custom.ink; } };
  E.oninput = e => { const k = e.target.dataset.k; if (!k) return; state.custom[k] = k === 'r' ? +e.target.value : e.target.value; save(); };
  E.onclick = e => { const p = e.target.closest('[data-pre]'), r = e.target.closest('[data-reset]'); if (!p && !r) return; state.custom = Object.assign({}, state.custom, p ? P[+p.dataset.pre][1] : DEF_CUSTOM); save(); editor(); sound('star'); };
}

/* ---------- API para los juegos ---------- */
const api = {
  sound, toast, confetti, fireworks, cheer, modal, esc, wait: waitFor,
  soundOn: () => state.sound, setSound(v) { state.sound = v; ls.set('iqme.sound', v); $('#snd')?.classList.toggle('on', v); },
  get me() { return state.me; },
  skin() { return SKINS[state.skin]; },
  store, getProg: g => store.getProg(state.me.k, g).catch(() => ({})), setProg: (g, v) => store.setProg(state.me.k, g, v).catch(() => {}),
  async finish(result) {
    const r = makeReport(result, state.me.name); r.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); r.at = Date.now(); r.game = result.game;
    setReady(r);
    try { await store.addReport(state.me.k, r); } catch { toast('No he podido guardar el informe'); }
  },
  clearReport() { setReady(null); },
};

/* ---------- PANTALLA DE ESPERA ---------- */
async function building(name, isNew, work) {
  const steps = isNew ? ['Creando tu ficha de jugador', 'Afilando los lápices de colores', 'Preparando tus juegos', 'Abriendo tu diván del psicólogo', 'Buscando tu dicho del día'] : ['Comprobando que eres tú', 'Recogiendo tus partidas', 'Despertando a IQMe', 'Buscando tu dicho del día'];
  $('#wT').textContent = isNew ? 'Espera, se está construyendo tu usuario' : 'Espera, estamos preparando tu IQMe';
  $('#wS').textContent = isNew ? `¡Bienvenida/o, ${name}! Esto solo pasa la primera vez.` : `¡Hola otra vez, ${name}!`;
  $('#wL').innerHTML = steps.map(s => `<li><b>✓</b>${esc(s)}</li>`).join(''); $('#wB').style.width = '0';
  show('wait'); const li = [...document.querySelectorAll('#wL li')], per = isNew ? 520 : 380;
  const job = Promise.resolve().then(work).catch(() => {});
  for (let i = 0; i < li.length; i++) { li[i].className = 'on'; await new Promise(r => setTimeout(r, per)); li[i].className = 'ok'; $('#wB').style.width = ((i + 1) / li.length * 100) + '%'; sound('tap'); }
  await job; await new Promise(r => setTimeout(r, 250));
}

/* ---------- ADMINISTRACIÓN ---------- */
const ADMIN = { k: 'elisabeth', email: 'elialtarriba@gmail.com', googles: ['elialtarriba@gmail.com', 'lisaltarriba@gmail.com'] };
const df2 = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
async function showAdmin() {
  if (store.offline && !store.cloud) return toast('📴 La administración necesita conexión a internet');
  if (!state.me?.admin) return goHome();
  show('admin'); const L = $('#alist'); L.innerHTML = '<div class="empty">Cargando jugadores…</div>';
  let us = [], sets = {}; try { [us, sets] = await waitFor(Promise.all([store.allP(), store.getSettings().catch(() => ({}))]), 'Cargando jugadores…'); } catch (e) { L.innerHTML = '<div class="empty">No he podido leer los jugadores.</div>'; return; }
  const sec = {}, fb = store.where === 'firebase'; let key = null, invWord = sets.inviteWord || '';
  if (store.cloud) { if (state.adminPw) { if (!sets.pubKey) sets = await ensureKeys(state.adminPw).catch(() => sets); if (sets.privEnc) key = await adminKey(state.adminPw, sets).catch(() => null); } }
  const authed = !store.cloud || !!key;
  await Promise.all(us.map(async u => { const s = await store.getSecret(u.k).catch(() => null); if (!s) return; if (s.pw) sec[u.k] = { pw: s.pw }; else if (s.pin && key) sec[u.k] = { pw: await openPin(key, s.pin).catch(() => '') }; }));
  us = us.filter(u => u.k !== '_invitacion').sort((a, b) => (b.lastSeen || b.created || 0) - (a.lastSeen || a.created || 0));
  const act = us.filter(u => !u.blocked).length;
  L.innerHTML = `${authed ? '' : `<div class="rcard"><h3>🔐 Ver los PIN</h3><p class="note" style="text-align:left">Escribe tu contraseña de administradora para ver los PIN de los jugadores.</p><div class="acts" style="justify-content:flex-start;flex-wrap:nowrap"><input class="in" id="admPw" type="password" placeholder="Tu contraseña"><button class="btn sm" data-pw-open>Ver</button></div></div>`}<div class="rcard" style="display:none"><h3>🔐 Seguridad</h3>${fb ? (authed ? `<p class="note" style="text-align:left">Conectada con Google como <b>${esc(store.db.auth.email())}</b>. Solo tú puedes ver los PIN y la palabra secreta.</p><div class="acts" style="justify-content:flex-start"><button class="btn sm ghost" data-g-out>Desconectar Google</button></div>`
      : `<p class="note" style="text-align:left">Solo para ver los PIN de los jugadores, confirma que eres tú con tu cuenta de Google (<b>elialtarriba@gmail.com</b> o <b>lisaltarriba@gmail.com</b>).${store.db.auth ? '' : ' (Falta activar Google en Firebase → Authentication.)'}</p><div class="acts" style="justify-content:flex-start"><button class="btn sm" data-g-in ${store.db.auth ? '' : 'disabled'}>Entrar con Google</button></div>`) : '<p class="note" style="text-align:left">En esta versión de prueba las contraseñas se ven directamente.</p>'}</div>
    <div class="rcard"><h3>🎟️ Palabra secreta</h3><p class="note" style="text-align:left">Se la das tú a quien quieras invitar. Solo la necesitan la primera vez, para crear su cuenta; después entran con su nombre y su PIN.</p>
      <div class="acts" style="justify-content:flex-start;flex-wrap:nowrap"><input class="in" id="invW" maxlength="40" placeholder="Escribe la palabra" value="${esc(sets.inviteWord || invWord)}"><button class="btn sm" data-inv>Guardar</button></div>${sets.inviteHash ? '<p class="note" style="text-align:left;margin:0">✅ Activada</p>' : '<p class="msg" style="text-align:left">Todavía no hay palabra: ahora mismo nadie nuevo puede registrarse.</p>'}</div>
    <div class="rcard"><h3>➕ Añadir jugador</h3><p class="note" style="text-align:left">Créale tú la cuenta con su nombre y un PIN de 4 números, y díselo.</p><div class="acts" style="justify-content:flex-start;flex-wrap:wrap"><input class="in" id="newN" maxlength="24" placeholder="Nombre" style="flex:1 1 140px"><input class="in" id="newP" maxlength="40" placeholder="PIN" inputmode="numeric" maxlength="4" style="flex:1 1 100px"><button class="btn sm" data-add>Crear</button></div></div>
    <div class="rcard"><h3>${us.length} jugador${us.length === 1 ? '' : 'es'} · ${act} con acceso</h3>${us.map(u => { const boss = u.k === ADMIN.k, pw = sec[u.k]?.pw; return `<div class="urow" data-u="${esc(u.k)}"><div><h4>${esc(u.name || u.k)}${boss ? '<span class="tagx boss">Administradora</span>' : u.blocked ? '<span class="tagx no">Sin acceso</span>' : '<span class="tagx ok">Activo</span>'}</h4>
      <small>PIN: <span class="pw">${authed ? (pw ? esc(pw) : '— (la verás cuando vuelva a entrar)') : '🔒 escribe tu contraseña arriba'}</span></small>${boss ? `<small>${esc(ADMIN.email)}</small>` : ''}
      <small>Alta: ${u.created ? df2.format(new Date(u.created)) : '—'} · Última vez: ${u.lastSeen ? df2.format(new Date(u.lastSeen)) : '—'}</small></div><div></div>
      <div class="acts"><button class="btn sm ghost" data-a="pw">Cambiar PIN</button>${boss ? '' : `<button class="btn sm ${u.blocked ? '' : 'ghost'}" data-a="block">${u.blocked ? 'Devolver acceso' : 'Quitar acceso'}</button><button class="btn sm ghost" data-a="rep">Ver informes</button><button class="btn sm ghost" data-a="del" style="color:#a3122c">Borrar</button>`}</div></div>`; }).join('') || '<div class="empty">Aún no hay jugadores.</div>'}</div>`;
  L.onclick = async e => {
    if (e.target.closest('[data-g-in]')) { try { await store.db.auth.signIn(); if (store.db.auth.email() && !ADMIN.googles.includes(store.db.auth.email())) { toast('Esa cuenta de Google no es la de la administradora'); await store.db.auth.signOut(); } showAdmin(); } catch (err) { toast('No se pudo entrar con Google: ' + (err.code || err.message)); } return; }
    if (e.target.closest('[data-pw-open]')) { const pw = $('#admPw').value; const p = await store.getP(ADMIN.k).catch(() => null); if (!p || p.hash2 !== await store.hash('iqme2|' + ADMIN.k + '|' + pw)) return oops('🔑', 'La contraseña no es correcta', 'Esa no es tu contraseña de administradora.', '#admPw'); state.adminPw = pw; if (store.where === 'firebase') store.db.auth?.adminPw?.(ADMIN.email, pw).catch(() => {}); showAdmin(); return; }
    if (e.target.closest('[data-g-out]')) { await store.db.auth.signOut(); showAdmin(); return; }
    if (e.target.closest('[data-inv]')) { const w = $('#invW').value.trim().toLowerCase(); if (!w) return toast('Escribe una palabra'); try { await store.setSettings({ ...sets, inviteHash: await store.hash('iqme-inv|' + w), inviteWord: w }); toast('🎟️ Palabra secreta guardada: «' + w + '»'); showAdmin(); } catch { oops('📶', 'No se ha guardado', 'Comprueba internet. Si sigue sin guardar, revisa que has pegado las reglas nuevas de Firebase.'); } return; }
    if (e.target.closest('[data-add]')) { const n = $('#newN').value.trim(), pw = $('#newP').value.trim(); if (!n || !pw) return toast('Pon nombre y PIN'); if (!/^\d{4}$/.test(pw)) return toast('El PIN tiene que ser de 4 números'); const k = store.key(n); if (await store.getP(k).catch(() => null)) return toast('Ya existe alguien con ese nombre'); await store.setP(k, { name: n, hash: await store.hash('iqme|' + k + '|' + pw), created: Date.now() }); await saveSecret(k, n, pw).catch(() => {}); toast(n + ' ya puede entrar'); showAdmin(); return; }
    const b = e.target.closest('[data-a]'); if (!b) return; const k = b.closest('[data-u]').dataset.u, u = us.find(x => x.k === k); if (!u) return;
    const docOf = x => { const { k: _, ...d } = x; return d; };
    if (b.dataset.a === 'block') { u.blocked = !u.blocked; try { await store.setP(k, docOf(u)); toast(u.blocked ? `${u.name} ya no puede entrar` : `${u.name} vuelve a tener acceso`); } catch { oops('📧', 'Falta confirmar tu correo', 'Para quitar o devolver el acceso, abre el email de confirmación que te envié a ' + ADMIN.email + ' y vuelve a entrar con tu PIN y contraseña.'); } showAdmin(); }
    else if (b.dataset.a === 'pw') {
      modal(`<h2>Nuevo PIN</h2><p>Para <b>${esc(u.name)}</b></p><label class="f">PIN de 4 números<input class="in pin" id="npw" inputmode="numeric" maxlength="4" value="${esc(sec[k]?.pw || '')}"></label><div class="acts"><button class="btn" id="npwOk">Guardar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
      $('#npwOk').onclick = async () => { const v = $('#npw').value.trim(); if (!/^\d{4}$/.test(v)) return toast('El PIN tiene que ser de 4 números'); const d = docOf(u); d.hash = await store.hash('iqme|' + k + '|' + v); await store.setP(k, d); await saveSecret(k, u.name, v).catch(() => {}); $('#modal').classList.add('hide'); toast('PIN cambiado'); showAdmin(); };
    }
    else if (b.dataset.a === 'del') {
      modal(`<h2>¿Borrar a ${esc(u.name)}?</h2><p>Se borran su cuenta y todos sus informes. No se puede deshacer.</p><div class="acts"><button class="btn" id="delOk" style="background:#c0392b">Sí, borrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
      $('#delOk').onclick = async () => { try { await store.delP(k); toast(u.name + ' borrado'); } catch { $('#modal').classList.add('hide'); return oops('📧', 'Falta confirmar tu correo', 'Para borrar jugadores, abre el email de confirmación que te envié a ' + ADMIN.email + ' y vuelve a entrar con tu PIN y contraseña.'); } $('#modal').classList.add('hide'); showAdmin(); };
    }
    else if (b.dataset.a === 'rep') {
      const rs = await store.reports(k).catch(() => []);
      modal(`<h2>Informes de ${esc(u.name)}</h2>${rs.length ? rs.slice(0, 30).map(r => `<div class="rcard" style="margin:8px 0;padding:12px"><b>${esc(r.title)} · ${esc(r.verdict)}</b><br><small class="note">${esc(df2.format(new Date(r.at)))}</small><p style="margin:6px 0 0;font-size:14.5px">${esc(r.text)}</p></div>`).join('') : '<p>Todavía no tiene informes.</p>'}<div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
    }
  };
}

/* ---------- PIN cifrados: cualquiera los guarda con la clave pública; solo la contraseña de la administradora los abre ---------- */
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))), ub64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function pwKey(pw, salt) { const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
async function ensureKeys(pw, force) {
  const st = await store.getSettings().catch(() => ({})); if (st.pubKey && !force) return st;
  const kp = await crypto.subtle.generateKey({ name: 'RSA-OAEP', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']);
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await pwKey(pw, salt), await crypto.subtle.exportKey('pkcs8', kp.privateKey));
  const ns = { ...st, pubKey: b64(await crypto.subtle.exportKey('spki', kp.publicKey)), privEnc: b64(enc), privIv: b64(iv), privSalt: b64(salt) }; await store.setSettings(ns); return ns;
}
async function sealPin(pin) { const st = await store.getSettings().catch(() => ({})); if (!st.pubKey) return null; const key = await crypto.subtle.importKey('spki', ub64(st.pubKey), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']); return b64(await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, key, new TextEncoder().encode(pin))); }
async function saveSecret(k, name, pin) { if (!store.cloud) return store.setSecret(k, { name, pw: pin }); const c = await sealPin(pin).catch(() => null); if (c) return store.setSecret(k, { name, pin: c }); }
async function adminKey(pw, st) { const raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub64(st.privIv) }, await pwKey(pw, ub64(st.privSalt)), ub64(st.privEnc)); return crypto.subtle.importKey('pkcs8', raw, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']); }
async function openPin(key, c) { return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, key, ub64(c))); }

/* ---------- EVENTOS ---------- */
function oops(icon, title, text, focus) { // popup de error al entrar, diciendo qué ha pasado
  $('#lmsg').textContent = text; sound('bump');
  modal(`<div style="text-align:center"><div style="font-size:48px">${icon}</div><h2>${title}</h2><p style="font-size:16px">${text}</p><div class="acts"><button class="btn" data-close id="oopsOk">Volver a intentarlo</button></div></div>`);
  $('#oopsOk').onclick = () => { if (focus) { const f = $(focus); f.value = ''; setTimeout(() => f.focus(), 80); } };
}
/* la administradora no puede quedarse fuera: si olvida el PIN o la contraseña, entra con su Google y pone otros nuevos */
$('#lrescue').onclick = () => {
  if (store.where !== 'firebase' || !store.db?.auth) return oops('📶', 'Hace falta internet', 'Para recuperar el acceso de administradora tienes que estar conectada a internet.');
  modal(`<div style="text-align:center"><div style="font-size:44px">🛟</div><h2>Recuperar el acceso</h2><p>Solo para la administradora. Entra con tu cuenta de Google (${ADMIN.googles.join(' o ')}) y pon un PIN y una contraseña nuevos.</p><div class="acts"><button class="btn" id="resG">Entrar con Google</button><button class="btn ghost" data-close>Cancelar</button></div></div>`);
  $('#resG').onclick = async () => {
    try { await store.db.auth.signIn(); } catch { return oops('🔐', 'No se ha podido entrar con Google', 'Prueba otra vez.'); }
    if (!ADMIN.googles.includes(store.db.auth.email())) { await store.db.auth.signOut?.(); return oops('🚫', 'Esa no es tu cuenta', 'Esa cuenta de Google no es la de la administradora.'); }
    modal(`<h2>🛟 PIN y contraseña nuevos</h2><label class="f">PIN nuevo (4 números)<input class="in pin" id="resP" type="password" inputmode="numeric" maxlength="4"></label><label class="f">Contraseña nueva (mínimo 9 caracteres)<input class="in" id="resW" type="password" maxlength="60"></label><div class="msg" id="resM"></div><div class="acts"><button class="btn" id="resOk">Guardar y entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    $('#resOk').onclick = async () => {
      const pin = $('#resP').value, pw = $('#resW').value, k = ADMIN.k;
      if (!/^\d{4}$/.test(pin)) return $('#resM').textContent = 'El PIN tiene que ser de 4 números.';
      if (pw.length < 9) return $('#resM').textContent = 'La contraseña tiene que tener al menos 9 caracteres.';
      try {
        const p = (await store.getP(k)) || { name: 'Elisabeth', created: Date.now(), email: ADMIN.email };
        p.hash = await store.hash('iqme|' + k + '|' + pin); p.hash2 = await store.hash('iqme2|' + k + '|' + pw); p.blocked = false; p.lastSeen = Date.now();
        await store.setP(k, p); await store.db.auth.setPw?.(pw).catch(() => {}); await ensureKeys(pw, true).catch(() => {}); state.adminPw = pw; await saveSecret(k, p.name, pin).catch(() => {});
        $('#modal').classList.add('hide'); state.me = { name: p.name, k, admin: true }; ls.set('iqme.last', { name: p.name, k }); active(); await loadTheme(); goHome(); toast('🛟 ¡Listo! Ya tienes PIN y contraseña nuevos');
      } catch (e) { $('#resM').textContent = 'No se ha podido guardar: ' + (e.message || e.code || 'error'); }
    };
  };
};
$('#lform').addEventListener('submit', async e => {
  e.preventDefault(); const name = $('#lname').value.trim(), pass = $('#lpass').value, inv = $('#linv').value.trim();
  if (!name || !pass) return; $('#lmsg').textContent = 'Un momento…';
  const k = store.key(name), h = await store.hash('iqme|' + k + '|' + pass);
  try {
    let p = await waitFor(store.getP(k), 'Se está cargando tu usuario…');
    if (p && p.hash !== h) return oops('🔢', 'El PIN no es correcto', 'Ese PIN no es el de ' + esc(name) + '. Revisa los 4 números y prueba otra vez.', '#lpass');
    if (k === ADMIN.k) { // la administradora necesita además su contraseña (mínimo 9 caracteres)
      const L = $('#lpw2L'), pw2 = $('#lpw2').value;
      if (L.classList.contains('hide') || !pw2) { L.classList.remove('hide'); $('#lpw2H').textContent = p?.hash2 ? 'Escribe tu contraseña de administradora.' : 'Primera vez: invéntate una de mínimo 9 caracteres y guárdala bien.'; $('#lpw2').focus(); $('#lmsg').textContent = 'PIN correcto. Ahora tu contraseña de administradora.'; return; }
      if (pw2.length < 9) return oops('🔑', 'Contraseña demasiado corta', 'La contraseña de administradora tiene que tener al menos 9 caracteres.', '#lpw2');
      const h2 = await store.hash('iqme2|' + k + '|' + pw2);
      if (p?.hash2 && p.hash2 !== h2) return oops('🔑', 'La contraseña no es correcta', 'El PIN está bien, pero la contraseña de administradora no. Fíjate en mayúsculas y minúsculas.', '#lpw2');
      if (p && !p.hash2) p.hash2 = h2; else if (!p) state.newHash2 = h2;
      state.adminPw = pw2; // en memoria, para poder abrir los PIN en Administración
      if (store.where === 'firebase' && store.db.auth?.adminPw) store.db.auth.adminPw(ADMIN.email, pw2).then(r => { if (r === 'sent') setTimeout(() => modal(`<div style="text-align:center"><div style="font-size:44px">📧</div><h2>Mira tu correo</h2><p>Te he enviado un email a <b>${ADMIN.email}</b>. Ábrelo y pulsa el enlace <b>una sola vez</b> para confirmar que eres tú.</p><p class="note">Después, quitar acceso, devolverlo y borrar jugadores funcionará sin Google.</p><div class="acts"><button class="btn" data-close>Entendido</button></div></div>`), 1500); }).catch(e => console.warn('IQMe admin', e));
    }
    if (p && p.blocked && k !== ADMIN.k) return oops('⏸️', 'Acceso pausado', 'Tu acceso a IQMe está pausado. Habla con la administradora.');
    if (!p && store.offline) { $('#lmsg').textContent = 'Ahora no hay internet. Para crear un usuario nuevo hace falta conexión; los que ya han entrado alguna vez en este móvil pueden jugar sin ella.'; return; }
    if (!p) { // cuenta nueva: hace falta la palabra de invitación (menos la administradora la primera vez)
      if (k !== ADMIN.k) {
        const st = await store.getSettings().catch(() => ({}));
        if (!st.inviteHash) { $('#lmsg').textContent = 'IQMe todavía no admite jugadores nuevos. Pídele a la administradora que active la palabra secreta.'; return; }
        if ($('#linvL').classList.contains('hide')) { $('#linvL').classList.remove('hide'); $('#lfirst').classList.remove('hide'); $('#linv').focus(); $('#lmsg').textContent = '¡Eres nueva/o! Escribe la palabra secreta que te ha dado la administradora.'; return; }
        if (await store.hash('iqme-inv|' + inv.toLowerCase()) !== st.inviteHash) return oops('🤫', 'La palabra secreta no es correcta', 'Esa no es la palabra secreta. Pregúntasela a la administradora.', '#linv');
      }
      if (!/^\d{4}$/.test(pass)) { $('#lfirst').classList.remove('hide'); return oops('🔢', 'El PIN tiene que ser de 4 números', 'Invéntate un PIN de 4 números, por ejemplo 2580, y apréndetelo bien.', '#lpass'); }
      p = { name, hash: h, created: Date.now(), isNew: true }; if (k === ADMIN.k) { p.email = ADMIN.email; p.hash2 = state.newHash2; }
    }
    const isNew = !!p.isNew; delete p.isNew; delete p.pw; p.lastSeen = Date.now();
    $('#linvL').classList.add('hide'); $('#lfirst').classList.add('hide'); $('#linv').value = ''; $('#lpw2L').classList.add('hide'); $('#lpw2').value = ''; $('#lmsg').textContent = '';
    state.me = { name: p.name, k, admin: k === ADMIN.k }; ls.set('iqme.last', { name: p.name, k }); active();
    await building(p.name, isNew, async () => { await store.setP(k, p); if (k === ADMIN.k && state.adminPw) await ensureKeys(state.adminPw).catch(() => {}); await saveSecret(k, p.name, pass).catch(() => {}); await loadTheme(); });
    sound('win'); goHome(); if (isNew) toast(k === ADMIN.k ? '👑 ¡Bienvenida, administradora!' : '¡Ya está! Bienvenida/o a IQMe, ' + p.name);
  } catch (err) { oops('📶', 'No he podido entrar', 'Algo ha fallado al conectar (' + esc(err.message || err.code || 'error') + '). Comprueba internet y prueba otra vez.'); }
});
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.g) openGame(t.dataset.g);
  else if (t.id === 'netB') showNet();
  else if (t.dataset.go === 'reports') showReports();
  else if (t.dataset.go === 'config') showConfig();
  else if (t.dataset.go === 'admin') showAdmin();
  else if ('home' in t.dataset) goHome();
  else if (t.dataset.skin && t.classList.contains('skin')) { setSkin(t.dataset.skin); api.setProg('theme', { skin: state.skin, custom: state.custom }); showConfig(); sound('star'); if (t.dataset.skin === 'custom') setTimeout(() => $('#editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); }
  else if (t.id === 'saying' || t.closest('#saying')) { showSaying(true); sound('tap'); }
});
document.addEventListener('pointerdown', e => { const b = e.target.closest('.k3,.btn,.ib,.skin,.saying'); if (!b || b.disabled) return; sound('press'); try { navigator.vibrate && navigator.vibrate(8); } catch {} });
$('#gback').onclick = () => {
  if (!state.game?.busy?.()) return goHome();
  modal(`<div style="text-align:center"><div style="font-size:46px">🏳️</div><h2>¿Abandonas la partida?</h2><p class="note">Si sales ahora, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir jugando</button><button class="btn ghost" id="quitG">Abandonar</button></div></div>`);
  $('#quitG').onclick = () => { $('#modal').classList.add('hide'); goHome(); cheer('quit', 'Has abandonado la partida. ¡La próxima la terminas!'); };
};
$('#ghelp').onclick = showHelp;
$('#grep').onclick = () => state.report && showReport(state.report);
$('#snd').onclick = () => { state.sound = !state.sound; ls.set('iqme.sound', state.sound); $('#snd').classList.toggle('on', state.sound); sound('tap'); };
const DOS_DIAS = 2 * 24 * 3600 * 1000; // sin jugar 2 días seguidos: se cierra la sesión sola
const active = () => ls.set('iqme.act', Date.now());
function logout() { ls.set('iqme.last', null); state.me = null; $('#lpass').value = ''; $('#lpw2L').classList.add('hide'); $('#lpw2').value = ''; show('login'); }
$('#logout').onclick = logout;
$('#outB').onclick = () => { modal(`<div style="text-align:center"><div style="font-size:42px">👋</div><h2>¿Cerrar sesión?</h2><p class="note">Para volver a entrar necesitarás tu PIN${state.me?.admin ? ' y tu contraseña' : ''}.</p><div class="acts"><button class="btn" data-close id="outY">Sí, salir</button><button class="btn ghost" data-close>Cancelar</button></div></div>`); $('#outY').onclick = logout; };

function netIcon(off) { return `<svg viewBox="0 0 24 24"><g fill="currentColor"><rect x="3" y="15" width="3.4" height="5" rx="1"/><rect x="8" y="11.5" width="3.4" height="8.5" rx="1"/><rect x="13" y="8" width="3.4" height="12" rx="1"/><rect x="18" y="4" width="3.4" height="16" rx="1"/></g>${off ? '<path d="M3 3l18 18" stroke="#d6453d" stroke-width="2.6" stroke-linecap="round"/>' : ''}</svg>`; }
function pendCount() { const p = ls.get('iqme.pend', null) || {}; let n = 0; for (const o of Object.values(p.prog || {})) n += Object.keys(o).length; for (const o of Object.values(p.reps || {})) n += o.length; return n; }
function offBadge() {
  const b = $('#netB'); if (!b) return; const off = !navigator.onLine || (store.offline && !store.cloud), ready = !!navigator.serviceWorker?.controller;
  b.className = 'netb ' + (off ? 'off' : ready ? 'ok' : 'wait'); b.innerHTML = netIcon(off) + '<i></i>';
  b.setAttribute('aria-label', off ? 'Sin conexión' : ready ? 'Conectada · se puede jugar sin internet' : 'Conectada');
}
function showNet() {
  const off = !navigator.onLine || (store.offline && !store.cloud), ready = !!navigator.serviceWorker?.controller, n = pendCount();
  const ok = ['icono-atasco.webp|Atasco', 'icono-sudoku.webp|Sudoku', 'icono-pelotas.webp|Pelotas', 'icono-colores.webp|Colores locos', 'icono-reflejos.webp|Reflejos', 'icono-4enraya.webp|4 en raya contra IQMe', 'icono-oca.webp|La Oca contra IQMe', 'icono-parejas.webp|Parejas sola o contra IQMe', 'icono-solitario.webp|Solitario', 'icono-parchis.webp|Parchís con IQMe o en el móvil', 'icono-tetris.webp|Tetris', 'icono-candy.webp|Candy Crash', 'icono-ingenio.webp|Reto de ingenio', 'icono-crucigrama.webp|Crucigrama'];
  modal(`<div class="netm"><div class="nh ${off ? 'off' : 'ok'}">${netIcon(off)}<div><h2>${off ? 'Estás sin conexión' : 'Estás conectada'}</h2><p>${off ? 'No pasa nada: puedes seguir jugando.' : ready ? '✅ IQMe ya está guardada en este móvil: también funciona sin internet.' : '⏳ Abre IQMe desde su web con internet y se guardará sola en el móvil para jugar sin conexión.'}</p></div></div>
    <h3>✅ Funcionan sin internet</h3><div class="ng">${ok.map(x => { const [i, t] = x.split('|'); return `<span><img src="${IQI(i)}" alt="">${t}</span>`; }).join('')}</div>
    <h3>📶 Necesitan internet</h3><p class="note" style="text-align:left;margin:0">Partidas online con amigos, crear un usuario nuevo y la administración.</p>
    <h3>☁️ Tus partidas</h3><p class="note" style="text-align:left;margin:0">${n ? `Tienes <b>${n}</b> cosa${n === 1 ? '' : 's'} jugada${n === 1 ? '' : 's'} sin conexión. Se subirá${n === 1 ? '' : 'n'} a la nube sola${n === 1 ? '' : 's'} cuando vuelva internet.` : off ? 'Lo que juegues se guarda en el móvil y se sube a la nube cuando vuelva internet.' : store.cloud ? 'Todo está guardado en la nube.' : 'Se guarda en este dispositivo.'}</p>
    <p class="note" style="text-align:left">📲 Consejo: en Safari pulsa Compartir → «Añadir a pantalla de inicio» y tendrás IQMe como una app.</p>
    <div class="acts"><button class="btn" data-close>Entendido</button></div></div>`);
}
addEventListener('online', async () => { if (store.cloud) return; await store.init(); offBadge(); if (store.cloud) toast('📶 Vuelve a haber conexión'); });
addEventListener('offline', () => { if (store.where === 'firebase' || store.cloud) { store.cloud = false; store.offline = true; offBadge(); toast('📴 Sin conexión: sigue jugando, lo subiré después'); } });
navigator.serviceWorker?.addEventListener('controllerchange', offBadge);
addEventListener('offline', offBadge); addEventListener('online', () => setTimeout(offBadge, 50));
if ('serviceWorker' in navigator && /github\.io$|^localhost$|^127\./.test(location.hostname)) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => r.update()).catch(() => {});
(async () => {
  $('#verL').textContent = VERSION; $('#ver').textContent = VERSION;
  const last = ls.get('iqme.last', null); if (last) $('#lname').value = last.name;
  $('#lname').addEventListener('input', () => { $('#lpw2L').classList.add('hide'); $('#lpw2').value = ''; }); // la contraseña de administradora solo aparece tras un PIN correcto
  await store.init();
  $('#lstore').textContent = store.cloud ? 'Tus partidas se guardarán en la nube de IQMe.' : store.offline ? '📴 Sin conexión: puedes jugar igual. Se guardará en el móvil y se subirá a la nube cuando vuelva internet.' : 'Modo sin conexión: se guardará solo en este dispositivo.';
  offBadge();
  const idle = Date.now() - ls.get('iqme.act', Date.now());
  if (last && idle > DOS_DIAS) { ls.set('iqme.last', null); $('#lmsg').textContent = 'Han pasado 2 días sin jugar: vuelve a entrar con tu PIN.'; }
  else if (last) { const p = (await within(store.getP(last.k), 4000, null)) || ls.get('iqme.p.' + last.k, null); if (p && !p.blocked) { state.me = { ...last, admin: last.k === ADMIN.k }; p.lastSeen = Date.now(); store.setP(last.k, p).catch(() => {}); await loadTheme(); return goHome(); } }
  show('login');
})();
