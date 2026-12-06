// IQMe · núcleo: acceso, menú, temas, informes del psicólogo
import { makeReport, DOC_SVG } from './psy.js';
// la cara del psicólogo (señor de la rebeca marrón); si no está la imagen, el dibujo de siempre
const docPic = () => window.IQIMG?.['icono-psicologo.webp'] ? `<div class="doc docp"><img src="${IQI('icono-psicologo.webp')}" alt="El psicólogo"></div>` : DOC_SVG;
import { ICONS } from './icons.js';
// iconos de los juegos nuevos (van aquí para verse en el inicio sin esperar a otras imágenes)
window.IQIMG = window.IQIMG || {}; window.IQI = window.IQI || (n => window.IQIMG[n] || n);
Object.assign(window.IQIMG, {"icono-puzle.webp": "data:image/webp;base64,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", "icono-marcianos.webp": "data:image/webp;base64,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"});

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* ---------- TEMAS (también colorean el 3D) ---------- */
export const SKINS = {
  kraft: { name: 'Papel y lápiz', desc: 'Cálido, limpio, como las cartas', ui: ['#eadbc1', '#064456', '#e8833a', '#f2b81c', '#2a7f8d'],
    s3: { bg: 0xeadbc1, ground: 0x5d5650, line: 0xf3e6cc, curb: 0xc9a77c, road: 0x4d4843, target: 0xe8452c, cars: [0x5b7fa6, 0xf0a830, 0x2a7f8d, 0xeae0cf, 0x7a9bb8, 0x9cb36b], trucks: [0x064456, 0xe8833a, 0x5b7fa6], deco: 0x6b8f5a, light: 1.05, clear: true } },
  fiesta: { name: 'Fiesta pastel', desc: 'Confeti, caramelos y alegría', ui: ['#fff4f8', '#ff5f9e', '#7fdcc4', '#ffe27a', '#b9a6ff'],
    s3: { bg: 0xfff4f8, ground: 0xd8cfe6, line: 0xffffff, curb: 0xffb3d1, road: 0xc7bddb, target: 0xff3f6c, cars: [0x8fe3c8, 0xffe27a, 0x9fd3ff, 0xffb38a, 0xc3b1ff, 0xff9cc7, 0xa8e6a1], trucks: [0x7fb8ff, 0xffc36b, 0xb18cff], deco: 0x9fe3c0, light: 1.0 } },
  neon: { dark: true, name: 'Noche neón', desc: 'Ciudad de noche y luces', ui: ['#0e0b1f', '#ff3ea5', '#2de2e6', '#f9f871', '#8c5bff'],
    s3: { bg: 0x0e0b1f, ground: 0x1d1838, line: 0x2de2e6, curb: 0xff3ea5, road: 0x151129, target: 0xff2d55, cars: [0x2de2e6, 0xf9f871, 0x8c5bff, 0x00ff9c, 0xff8a00, 0x3d7bff], trucks: [0x8c5bff, 0x00c2ff, 0xffd400], deco: 0x8c5bff, light: .7, glow: true } },
  tropical: { name: 'Tropical', desc: 'Sol, palmeras y mango', ui: ['#fdf1d8', '#ff6b35', '#1f8a5b', '#ffb627', '#2ec4b6'],
    s3: { bg: 0xfdf1d8, ground: 0x5c6457, line: 0xfdf1d8, curb: 0xff6b35, road: 0x4b5247, target: 0xff3b1f, cars: [0x1f8a5b, 0xffb627, 0x2ec4b6, 0xf7f3e3, 0x3a86ff, 0xa7c957], trucks: [0x2ec4b6, 0xffb627, 0x6a994e], deco: 0x1f8a5b, light: 1.1 } },
  arcade: { dark: true, name: 'Arcade 8-bit', desc: 'Recreativa de los 80', ui: ['#1d2b53', '#ff004d', '#00e436', '#ffec27', '#29adff'],
    s3: { bg: 0x1d2b53, ground: 0x29366f, line: 0xffec27, curb: 0xff004d, road: 0x222b52, target: 0xff004d, cars: [0x00e436, 0xffec27, 0x29adff, 0xffa300, 0xff77a8, 0xc2c3c7], trucks: [0x83769c, 0x29adff, 0xffa300], deco: 0x00e436, light: .95, flat: true } },
  choco: { name: 'Chocolate', desc: 'Marrones cálidos con blanco', ui: ['#f3ebe2', '#6f4428', '#b07a4f', '#d9a066', '#8c6a4f'], s3: { bg: 0xf3ebe2, ground: 0x6a5444, line: 0xfffaf5, curb: 0xc9a27c, road: 0x5a4638, target: 0xd9472b, cars: [0xb07a4f, 0xd9a066, 0xfffaf5, 0x8c6a4f, 0xe8c9a3, 0x6f4428], trucks: [0x6f4428, 0xb07a4f, 0x8c6a4f], deco: 0x7d8f5a, light: 1.05, clear: true } },
  nube: { name: 'Nube', desc: 'Blanco y grises tranquilos', ui: ['#f2f3f5', '#4a4f57', '#8a9099', '#c3c7ce', '#6d7480'], s3: { bg: 0xf2f3f5, ground: 0x8a9099, line: 0xffffff, curb: 0xc3c7ce, road: 0x6d7480, target: 0xe0453a, cars: [0xffffff, 0xc3c7ce, 0x4a4f57, 0x8a9099, 0xe4e6ea, 0x6d7480], trucks: [0x4a4f57, 0x8a9099, 0x26292e], deco: 0x9aa39a, light: 1.05, clear: true } },
  rosa: { name: 'Rosas', desc: 'Rosa chicle y blanco', ui: ['#fdf0f4', '#d6457a', '#f28cb1', '#ffc2d6', '#b0567f'], s3: { bg: 0xfdf0f4, ground: 0xd9b3c3, line: 0xffffff, curb: 0xf28cb1, road: 0xc79aae, target: 0xd6457a, cars: [0xffffff, 0xf28cb1, 0xffc2d6, 0xb0567f, 0xf7d6e2, 0xe7a1bd], trucks: [0xb0567f, 0xf28cb1, 0xd6457a], deco: 0x9fd1b0, light: 1.05, clear: true } },
  jardin: { name: 'Jardín', desc: 'Verdes frescos y blanco', ui: ['#eef6ee', '#2e7d4f', '#7cbf8e', '#c7e3a0', '#4f9d69'], s3: { bg: 0xeef6ee, ground: 0x5f7a62, line: 0xffffff, curb: 0x9cc9a4, road: 0x4e6651, target: 0xe0533a, cars: [0xffffff, 0x7cbf8e, 0xc7e3a0, 0x2e7d4f, 0xe2f0d8, 0x4f9d69], trucks: [0x2e7d4f, 0x4f9d69, 0x7cbf8e], deco: 0x2e7d4f, light: 1.05, clear: true } },
  mar: { name: 'Mar', desc: 'Azules de mar y blanco', ui: ['#edf4fb', '#1f5fa8', '#5ea3e0', '#a9d1f5', '#2f7fc1'], s3: { bg: 0xedf4fb, ground: 0x56708c, line: 0xffffff, curb: 0x8fbbe3, road: 0x475d75, target: 0xe8452c, cars: [0xffffff, 0x5ea3e0, 0xa9d1f5, 0x1f5fa8, 0xd9e7f6, 0x2f7fc1], trucks: [0x1f5fa8, 0x2f7fc1, 0x5ea3e0], deco: 0x5fae8a, light: 1.05, clear: true } },
  mandarina: { name: 'Mandarina', desc: 'Naranjas alegres y blanco', ui: ['#fff3e8', '#e8681c', '#f59a45', '#ffc27a', '#c9541a'], s3: { bg: 0xfff3e8, ground: 0x7a6150, line: 0xffffff, curb: 0xf6b77d, road: 0x684f40, target: 0xd6332a, cars: [0xffffff, 0xf59a45, 0xffc27a, 0xc9541a, 0xffe2c8, 0xe8681c], trucks: [0xc9541a, 0xe8681c, 0xf59a45], deco: 0x6fa55a, light: 1.05, clear: true } },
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
    if (name === 'alarm') { // despertador de campanas + cu-cú + coro de pájaros
      const t = actx.currentTime;
      for (let i = 0; i < 26; i++) { blip(t + i * .055, i % 2 ? 1480 : 1860, .05, 'square', .16); blip(t + i * .055, i % 2 ? 2960 : 3720, .03, 'sine', .05); }
      blip(t + 1.6, 784, .28, 'sine', .45, 760); blip(t + 1.95, 622, .42, 'sine', .45, 600); // cu… cú
      blip(t + 2.5, 784, .22, 'sine', .4, 760); blip(t + 2.78, 622, .36, 'sine', .4, 600);
      for (let i = 0; i < 10; i++) { const b = 2400 + Math.random() * 2200, d = 3.2 + i * .09; blip(d + t, b, .06, 'sine', .09, b + 1200); }
      blip(t + 4.2, 220, .12, 'sawtooth', .12, 180); blip(t + 4.34, 196, .3, 'sawtooth', .12, 120); // ¡meeec!
      return; }
    if (name === 'tweet') { const t = actx.currentTime, b = 2600 + Math.random() * 1400; for (let i = 0; i < 3; i++) blip(t + i * .07, b + i * 300, .05, 'sine', .035, b + 900); return; } // pío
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
const VERSION = 'V18'; // versión de la app: se ve en el inicio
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
  { id: 'puzle', short: 'Sola, a dos u online', name: 'Puzle deslizante', sub: 'Recompón la foto contra el reloj', tag: 'Pensar', c: '#1d5f63', mod: './puzle.js' },
  { id: 'marcianos', short: 'Sola o a dos', name: 'Marcianitos', sub: 'Defiende la Tierra y llega a la meta', tag: 'Divertirse', c: '#3a2a8a', mod: './marcianos.js' },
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
  const img = { park: IQI('icono-atasco.webp'), c4: IQI('icono-4enraya.webp'), oca: IQI('icono-oca.webp'), parejas: IQI('icono-parejas.webp'), stroop: IQI('icono-colores.webp'), reflex: IQI('icono-reflejos.webp'), sudoku: IQI('icono-sudoku.webp'), pelotas: IQI('icono-pelotas.webp'), solitario: IQI('icono-solitario.webp'), parchis: IQI('icono-parchis.webp'), tetris: IQI('icono-tetris.webp'), candy: IQI('icono-candy.webp'), ingenio: IQI('icono-ingenio.webp'), crucigrama: IQI('icono-crucigrama.webp'), puzle: IQI('icono-puzle.webp'), marcianos: IQI('icono-marcianos.webp') };
  const order = ls.get('iqme.order.' + state.me.k, null) || [];
  if (!ls.get('iqme.order.' + state.me.k, null) && !goHome.fetched) { goHome.fetched = 1; within(api.getProg('home'), 4000, {}).then(p => { if ((p?.order?.length || p?.hidden) && state.me && !$('#home').classList.contains('hide')) { if (p.order?.length) ls.set('iqme.order.' + state.me.k, p.order); if (p.hidden) ls.set('iqme.hidden.' + state.me.k, p.hidden); goHome(); } }); }
  within(store.reports(state.me.k), 5000, null).then(L => { if (!L) return; const b = $('#hrepB'); if (b) { b.textContent = L.length || ''; b.classList.toggle('hide', !L.length); } });
  const games = [...GAMES].sort((x, y) => { const i = order.indexOf(x.id), j = order.indexOf(y.id); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); });
  const grip = '<span class="grip" aria-label="Arrastrar para ordenar"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="9" cy="12" r="1.8"/><circle cx="15" cy="12" r="1.8"/><circle cx="9" cy="18" r="1.8"/><circle cx="15" cy="18" r="1.8"/></svg></span>';
  const { hidden } = homePrefs(), re = !!ls.get('iqme.reorder', false);
  $('#glist').innerHTML = `<div class="sep">Juegos <small style="font-family:var(--fb);font-weight:700;font-size:12px">${re ? '· arrastra los puntitos ⠿ para ordenarlos' : '· escóndelos u ordénalos en Configuración'}</small>${re ? '<button class="btn sm reDone" id="reDone">✓ Listo</button>' : ''}</div><div id="gl" class="${re ? 'reorder' : ''}">` + games.filter(g => !hidden.includes(g.id)).map(g => `<button class="k3 row" data-g="${g.id}"><img src="${img[g.id]}" alt=""><span class="tx"><b>${g.name}</b><span>${g.short}</span><em>${g.tag}</em></span>${re ? grip : '<span class="go">›</span>'}</button>`).join('') + '</div>' +
    (state.me.admin ? `<div class="sep">Administradora</div><button class="k3 wide gold" data-go="admin"><span class="ic adm">${window.IQIMG?.['icono-admin.webp'] ? `<img src="${IQI('icono-admin.webp')}" alt="">` : '👑'}</span><span><b>Administración</b><span>Jugadores, PIN y accesos</span></span></button>` : '');
  $('#hrepI').innerHTML = window.IQIMG?.['icono-psicologo.webp'] ? `<img src="${IQI('icono-psicologo.webp')}" alt="">` : ICONS.rep; $('#hcfgI').innerHTML = window.IQIMG?.['icono-config.webp'] ? `<img src="${IQI('icono-config.webp')}" alt="">` : ICONS.cfg; $('#hrepB').textContent = n || ''; $('#hrepB').classList.toggle('hide', !n);
  setTimeout(updMsgBadge, 1500);
  if ($('#reDone')) $('#reDone').onclick = () => { ls.set('iqme.reorder', false); sound('star'); toast('✓ Orden guardado'); goHome(); };
  sortable($('#gl'));
  if (!goHome.pre) { goHome.pre = 1; setTimeout(() => Object.keys(IMGPACK).reduce((p, id) => p.then(() => loadImgs(id)), Promise.resolve()), 2500); } // después, en segundo plano, el resto de imágenes
}
/* ---------- TEMPORIZADOR: cuando se acaba, salen pájaros volando ---------- */
// pájaros de peluche estresados (dibujo propio): pelusa fina, plumas suaves con rizos y ojos saltones
const PELUCHE = (() => {
  const PAL = {
    azul: { g: ['#a9c3e6', '#6f8fbf', '#3e5684'], fur: ['#5b7299', '#8fa8cf', '#c3d3ea', '#3e5684'], fea: ['#6f8fbf', '#9fb7dc', '#45608f', '#c7a3d9'], belly: '#e9d9c9' },
    malva: { g: ['#e2c9d6', '#b393a6', '#7a5f70'], fur: ['#a88f9e', '#d4bfcb', '#8a7381', '#f2d9e5'], fea: ['#c79bb4', '#f0a3c0', '#a07a91', '#e8c3d4'], belly: '#f6e8ee' },
    loro: { g: ['#8fdbe4', '#2fa3b4', '#13606f'], fur: ['#2fa3b4', '#5fc3d0', '#1f8a9a', '#a5e3ea'], fea: ['#2fa3b4', '#8a63c2', '#e0874a', '#4fb07a', '#2c6fb5'], belly: '#d6f0f2' },
  };
  const make = (k, seed) => {
    const c = PAL[k]; let sd = seed; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647, pick = a => a[Math.floor(R() * a.length)];
    const hair = (cx, cy, rx, ry, m, len, cols, w) => { let o = ''; for (let i = 0; i < m; i++) { const a = R() * Math.PI * 2, d = .55 + R() * .5, x0 = cx + Math.cos(a) * rx * d, y0 = cy + Math.sin(a) * ry * d, an = a + (R() - .5) * .9, l = len * (.4 + R() * .9); o += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} q${(Math.cos(an) * l * .6 + (R() - .5) * 3).toFixed(1)} ${(Math.sin(an) * l * .6 + (R() - .5) * 3).toFixed(1)} ${(Math.cos(an) * l).toFixed(1)} ${(Math.sin(an) * l).toFixed(1)}" stroke="${pick(cols)}" stroke-width="${(w * (.5 + R() * .8)).toFixed(2)}" stroke-linecap="round" fill="none"/>`; } return o; };
    const feather = (x, y, ang, len, wd, col) => { const ca = Math.cos(ang), sa = Math.sin(ang), px = -sa, py = ca, tx = x + ca * len, ty = y + sa * len, bend = (R() - .5) * len * .35;
      const m1x = x + ca * len * .5 + px * (wd + bend), m1y = y + sa * len * .5 + py * (wd + bend), m2x = x + ca * len * .5 - px * (wd - bend), m2y = y + sa * len * .5 - py * (wd - bend);
      let o = `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${m1x.toFixed(1)} ${m1y.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${m2x.toFixed(1)} ${m2y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="${col}" opacity=".92"/><path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${(x + ca * len * .5 + px * bend).toFixed(1)} ${(y + sa * len * .5 + py * bend).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="#0003" stroke-width=".5" fill="none"/>`;
      for (let i = 1; i < 5; i++) { const f = i / 5, bx = x + ca * len * f + px * bend * f * (1 - f) * 2, by = y + sa * len * f + py * bend * f * (1 - f) * 2; o += `<path d="M${bx.toFixed(1)} ${by.toFixed(1)} l${(px * wd * .7 + ca * 2).toFixed(1)} ${(py * wd * .7 + sa * 2).toFixed(1)} M${bx.toFixed(1)} ${by.toFixed(1)} l${(-px * wd * .7 + ca * 2).toFixed(1)} ${(-py * wd * .7 + sa * 2).toFixed(1)}" stroke="#fff3" stroke-width=".5"/>`; }
      if (R() < .55) { const r = 1.5 + R() * 2; o += `<path d="M${tx.toFixed(1)} ${ty.toFixed(1)} q${(ca * 5).toFixed(1)} ${(sa * 5).toFixed(1)} ${(ca * 4 + px * r * 2).toFixed(1)} ${(sa * 4 + py * r * 2).toFixed(1)} a${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(-px * r).toFixed(1)} ${(-py * r).toFixed(1)}" stroke="${col}" stroke-width=".7" fill="none"/>`; }
      return o; };
    const defs = `<defs><radialGradient id="g" cx=".4" cy=".32" r=".75"><stop offset="0" stop-color="${c.g[0]}"/><stop offset=".6" stop-color="${c.g[1]}"/><stop offset="1" stop-color="${c.g[2]}"/></radialGradient><radialGradient id="e" cx=".42" cy=".36" r=".66"><stop offset="0" stop-color="#fff"/><stop offset=".78" stop-color="#f4f1f1"/><stop offset="1" stop-color="#cfc6cc"/></radialGradient>
      <filter id="fz" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="${seed % 97}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3.2"/><feGaussianBlur stdDeviation=".35"/></filter></defs>`;
    let crest = ''; for (let i = 0; i < 26; i++) { const ang = -Math.PI * (.98 - .78 * i / 26) + (R() - .5) * .25; crest += feather(86 + (R() - .5) * 10, 34 + R() * 6, ang, 20 + R() * 24, 2.4 + R() * 1.8, pick(c.fea)); }
    let tail = ''; for (let i = 0; i < 9; i++) tail += feather(40, 70, Math.PI * (.9 + (i - 4) * .06) + (R() - .5) * .15, 22 + R() * 18, 2.6, pick(c.fea));
    const body = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 120">${defs}
      ${tail}
      <g stroke="#2a2a2a" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M58 86 q-2 8 -4 14 l-5 3 m5 -3 l0 5 m0 -5 l5 3"/><path d="M70 86 q2 8 3 14 l-4 4 m4 -4 l1 5 m-1 -5 l5 2"/></g>
      <g filter="url(#fz)"><ellipse cx="64" cy="68" rx="27" ry="21" fill="url(#g)"/>${hair(64, 68, 27, 21, 130, 7, c.fur, 1.1)}<ellipse cx="74" cy="77" rx="14" ry="10" fill="${c.belly}" opacity=".55"/>${hair(74, 77, 13, 9, 60, 4, [c.belly, '#fff'], .7)}
      <ellipse cx="86" cy="46" rx="23" ry="19" fill="url(#g)"/>${hair(86, 46, 23, 19, 120, 7, c.fur, 1.1)}</g>
      ${crest}
      <ellipse cx="68" cy="62" rx="8" ry="5" fill="#fff" opacity=".18"/>
      <circle cx="80" cy="42" r="13.5" fill="url(#e)" stroke="#3a3036" stroke-width="1"/><circle cx="101" cy="45" r="11" fill="url(#e)" stroke="#3a3036" stroke-width="1"/>
      <path d="M69 40 q3 2 5 0 M71 49 q3 -1 4 2" stroke="#e08a8a" stroke-width=".6" fill="none"/>
      <circle cx="83" cy="40" r="4.2" fill="#3fb2bd"/><circle cx="83.4" cy="39.6" r="2.3" fill="#111"/><circle cx="84.5" cy="38.6" r="1" fill="#fff"/>
      <circle cx="98.5" cy="48" r="3.4" fill="#3fb2bd"/><circle cx="98.2" cy="48.3" r="1.9" fill="#111"/><circle cx="99.1" cy="47.4" r=".8" fill="#fff"/>
      <path d="M101 55 C 110 53, 120 56, 126 62 C 118 63, 110 62, 103 61 Z" fill="#f4a03c" stroke="#c0682a" stroke-width=".8"/><path d="M102 62 C 110 63, 118 65, 122 69 C 114 69, 107 67, 101 65 Z" fill="#e3822e" stroke="#c0682a" stroke-width=".8"/><path d="M104 56.5 q6 -1 10 1" stroke="#fff8" stroke-width="1" fill="none"/>
      <path class="sw" d="M64 28 c-2.6 4.4 -2.6 7 0 7 c2.6 0 2.6 -2.6 0 -7z" fill="#bfe6ff" stroke="#6fb2df" stroke-width=".6"/></svg>`;
    let wf = ''; for (let i = 0; i < 9; i++) wf += feather(58, 60, -2.35 + i * .13 + (R() - .5) * .05, 30 + R() * 10 - i * 1.2, 3.2, pick(c.fea));
    const wing = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 120">${defs}<g filter="url(#fz)">${hair(56, 54, 7, 6, 60, 5, c.fur, .8)}</g>${wf}</svg>`;
    const uri = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    return { body: uri(body), wing: uri(wing) };
  };
  let cache = null;
  return () => cache = cache || ['azul', 'malva', 'loro', 'loro', 'azul', 'malva'].map((k, i) => make(k, 17 + i * 31));
})();

const PLUMA = c => `<svg viewBox="0 0 20 40"><path d="M10 3 C 19 10, 17 25, 11 34 C 9 36, 8 37, 10 39 C 6 36, 5 33, 7 31 C 2 24, 2 10, 10 3 Z" fill="${c}" opacity=".9"/><path d="M10 5 Q 9 22 10 39" stroke="#fff9" stroke-width=".8" fill="none"/><path d="M10 12 l5 -3 M10 18 l6 -3 M10 24 l5 -2 M10 12 l-5 -3 M10 18 l-6 -3 M10 24 l-5 -2" stroke="#fff5" stroke-width=".6"/></svg>`;

// Pío: azul petróleo como el logo, redondo y con volumen, pero despeinado
const PIO = (() => {
  let sd = 11; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const tuft = (cx, cy, rx, ry, n, len, cols, w, a0 = 0, a1 = Math.PI * 2) => { let o = ''; for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * (i + R() * .6) / n, l = len * (.45 + R() * 1.1), x0 = cx + Math.cos(a) * rx * .9, y0 = cy + Math.sin(a) * ry * .9, b = (R() - .5) * 1.1, x1 = cx + Math.cos(a + b * .2) * (rx + l), y1 = cy + Math.sin(a + b * .2) * (ry + l), mx = (x0 + x1) / 2 + Math.cos(a + 1.57) * l * b * .5, my = (y0 + y1) / 2 + Math.sin(a + 1.57) * l * b * .5, ww = w * (.6 + R() * .9);
    o += `<path d="M${(x0 - Math.sin(a) * ww).toFixed(1)} ${(y0 + Math.cos(a) * ww).toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${(x0 + Math.sin(a) * ww).toFixed(1)} ${(y0 - Math.cos(a) * ww).toFixed(1)} Z" fill="${cols[Math.floor(R() * cols.length)]}"/>`; } return o; };
  const fluff = (cx, cy, rx, ry, n, cols, w) => { let o = ''; for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, d = Math.sqrt(R()), x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d, an = Math.PI / 2 + (R() - .5) * 1.4, l = 4 + R() * 8; o += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${(Math.cos(an) * l * .5 + 2).toFixed(1)} ${(Math.sin(an) * l * .5).toFixed(1)} ${(Math.cos(an) * l).toFixed(1)} ${(Math.sin(an) * l).toFixed(1)}" stroke="${cols[Math.floor(R() * cols.length)]}" stroke-width="${(w * (.6 + R() * .8)).toFixed(1)}" stroke-linecap="round" fill="none"/>`; } return o; };
  const T = ['#0a3f4c', '#14586a', '#1d6b78', '#2f8798', '#5fa9b8'], TD = ['#062f39', '#0a3f4c', '#14586a'], BL = ['#cfd9d6', '#e9efe9', '#b8c7c4', '#fff'];
  return `<svg viewBox="0 0 240 240" class="pio pio3"><defs>
  <radialGradient id="ptB" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#7fc3cf"/><stop offset=".35" stop-color="#2f8798"/><stop offset=".75" stop-color="#14586a"/><stop offset="1" stop-color="#062f39"/></radialGradient>
  <radialGradient id="ptS" cx=".5" cy=".5" r=".5"><stop offset=".62" stop-color="#021a20" stop-opacity="0"/><stop offset="1" stop-color="#021a20" stop-opacity=".5"/></radialGradient>
  <radialGradient id="ptL" cx=".45" cy=".25" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e3ebe8"/><stop offset="1" stop-color="#a9bcb8"/></radialGradient>
  <radialGradient id="ptE" cx=".42" cy=".38" r=".65"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#f1f1ec"/><stop offset="1" stop-color="#c9cfca"/></radialGradient>
  <radialGradient id="ptI" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#e0b070"/><stop offset=".55" stop-color="#a8641e"/><stop offset="1" stop-color="#5a3410"/></radialGradient>
  <linearGradient id="ptK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#f6a23a"/><stop offset="1" stop-color="#d86f1a"/></linearGradient>
  <linearGradient id="ptW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f9fb0"/><stop offset=".6" stop-color="#14586a"/><stop offset="1" stop-color="#062f39"/></linearGradient>
  <filter id="ptBl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
  <filter id="ptSh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#021a20" flood-opacity=".35"/></filter>
  </defs>
  <ellipse cx="120" cy="228" rx="72" ry="8" fill="#0003" filter="url(#ptBl)"/>
  <g class="pioB" filter="url(#ptSh)">
    ${tuft(120, 128, 70, 76, 60, 26, T, 3, -Math.PI * .95, -Math.PI * .05)}
    ${tuft(120, 128, 72, 78, 70, 12, T, 2.6)}
    <g fill="url(#ptW)" stroke="#062f39" stroke-width="1.3"><path d="M50 176 C 22 182, 12 200, 16 212 C 32 204, 46 196, 60 190 Z"/><path d="M56 184 C 34 198, 32 216, 40 226 C 50 212, 60 202, 68 194 Z"/></g>
    <ellipse cx="120" cy="134" rx="76" ry="80" fill="url(#ptB)"/>
    ${fluff(120, 130, 70, 74, 220, TD, 2)}${fluff(110, 110, 50, 50, 70, ['#7fc3cf', '#5fa9b8'], 1.6)}
    ${tuft(124, 172, 44, 40, 40, 7, BL, 2.4, Math.PI * .1, Math.PI * .9)}
    <ellipse cx="124" cy="168" rx="48" ry="44" fill="url(#ptL)"/>${fluff(124, 168, 44, 40, 140, ['#b8c7c4', '#9fb3af', '#fff'], 1.8)}
    <ellipse cx="120" cy="134" rx="76" ry="80" fill="url(#ptS)"/>
    <ellipse cx="88" cy="78" rx="24" ry="12" fill="#fff" opacity=".28" transform="rotate(-30 88 78)" filter="url(#ptBl)"/>
    <ellipse cx="68" cy="132" rx="13" ry="8" fill="#ff8f9e" opacity=".4" filter="url(#ptBl)"/><ellipse cx="174" cy="132" rx="13" ry="8" fill="#ff8f9e" opacity=".4" filter="url(#ptBl)"/>
    <ellipse cx="92" cy="108" rx="28" ry="30" fill="url(#ptE)" stroke="#132a2e" stroke-width="2"/><ellipse cx="150" cy="108" rx="28" ry="30" fill="url(#ptE)" stroke="#132a2e" stroke-width="2"/>
    <circle cx="99" cy="114" r="12" fill="url(#ptI)"/><circle cx="143" cy="114" r="12" fill="url(#ptI)"/><circle cx="100" cy="115" r="6.5" fill="#0d0d0d"/><circle cx="142" cy="115" r="6.5" fill="#0d0d0d"/>
    <circle cx="104" cy="109" r="3.6" fill="#fff"/><circle cx="147" cy="109" r="3.6" fill="#fff"/><circle cx="96" cy="120" r="1.5" fill="#fff" opacity=".8"/><circle cx="138" cy="120" r="1.5" fill="#fff" opacity=".8"/>
    <path d="M62 102 C 64 76, 118 74, 122 104 C 104 96, 82 96, 62 106 Z" fill="url(#ptB)" stroke="#132a2e" stroke-width="2"/><path d="M62 106 C 82 96, 104 96, 122 104" stroke="#0d0d0d" stroke-width="3" fill="none"/>
    <path d="M60 80 C 80 70, 106 84, 122 98 C 104 92, 82 88, 62 92 C 56 88, 56 82, 60 80 Z" fill="#062f39"/>${tuft(70, 82, 4, 3, 7, 7, TD, 1.5, Math.PI * .9, Math.PI * 1.4)}
    <path d="M128 92 C 140 70, 172 66, 184 80 C 172 76, 146 80, 130 96 Z" fill="#062f39"/>
    <path d="M104 134 C 112 126, 132 126, 140 134 C 134 146, 126 152, 122 154 C 118 152, 110 146, 104 134 Z" fill="url(#ptK)" stroke="#a9551a" stroke-width="1.6"/>
    <path d="M110 146 C 116 152, 128 152, 134 146 C 130 154, 126 160, 122 160 C 118 160, 114 154, 110 146 Z" fill="#e07b22" stroke="#a9551a" stroke-width="1.4"/><ellipse cx="116" cy="133" rx="6" ry="2.4" fill="#fff" opacity=".6"/>
    <path d="M46 138 C 28 156, 32 184, 52 192 C 60 176, 62 156, 58 142 Z" fill="url(#ptW)" stroke="#062f39" stroke-width="1.5"/>${tuft(48, 166, 6, 14, 10, 8, TD, 2, Math.PI * .6, Math.PI * 1.4)}
    <g fill="url(#ptK)" stroke="#a9551a" stroke-width="1.5"><path d="M94 212 c-6 4 -10 10 -8 14 c4 0 6 -4 8 -6 c0 4 2 8 6 8 c2-4 0-8 -2-10 c4 2 8 2 10-2 c-4-4-10-4-14-4z"/><path d="M146 212 c6 4 10 10 8 14 c-4 0 -6 -4 -8 -6 c0 4 -2 8 -6 8 c-2-4 0-8 2-10 c-4 2 -8 2 -10-2 c4-4 10-4 14-4z"/></g>
  </g>
  <g class="pioC" filter="url(#ptSh)"><path d="M176 158 L166 142 M202 158 L212 142" stroke="#3b2a1e" stroke-width="5" stroke-linecap="round"/>
    <circle cx="189" cy="174" r="26" fill="#d6453d" stroke="#7a1f1a" stroke-width="3"/><circle cx="189" cy="174" r="26" fill="url(#ptS)"/><circle cx="189" cy="174" r="19" fill="#fffaf0"/><path d="M189 174 V160 M189 174 l10 5" stroke="#3b2a1e" stroke-width="3" stroke-linecap="round"/><ellipse cx="180" cy="160" rx="7" ry="3" fill="#fff" opacity=".7"/>
    <circle cx="171" cy="149" r="8" fill="url(#ptK)" stroke="#7a4a10" stroke-width="2"/><circle cx="207" cy="149" r="8" fill="url(#ptK)" stroke="#7a4a10" stroke-width="2"/>
    <path d="M220 160 q8 -6 4 -16 M226 170 q12 -8 6 -24 M158 162 q-8 -6 -4 -16" stroke="#d6453d" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  <path d="M190 140 C 206 150, 202 176, 184 186 C 176 172, 176 156, 182 142 Z" fill="url(#ptW)" stroke="#062f39" stroke-width="1.5" transform="translate(-14 10)"/>
  </svg>`;
})();

/* ---------- DESCANSO (después de pulsar «Parar»): imagen y textos aparte para cambiarlos fácilmente ---------- */
const DESCANSO = {
  imagen: 'pajaro-hamaca.webp',
  titulo: '¡Bien hecho!',
  boton: '¡Hasta luego!',
  frases: [
    '¡Por fin! ¡Creía que no ibas a parar nunca!',
    'Mis neuronas y mis plumas te lo agradecen.',
    '¡Hasta mis ojeras están sonriendo!',
    '¡Menos pantalla y más hamaca!',
    'Tu cerebro está de vacaciones. No molestar.',
    'Por unanimidad, las neuronas han aprobado el descanso.',
    '¡Se acabaron las horas extra! Atentamente, tu cerebro.',
    'Has ganado la partida más importante: saber parar.',
    'Desconecta un rato. ¡Prometo no tocar tu puntuación!',
    'Me voy a echar una siestecita. Tú sabrás lo que haces.',
  ],
};
const ALARMA_IMG = 'pajaro-alarma.webp'; // el pájaro del despertador en el aviso de «¡Tiempo!»
function descanso() {
  const F = DESCANSO.frases, prev = ls.get('iqme.descanso', -1); let i = Math.floor(Math.random() * F.length); if (F.length > 1 && i === prev) i = (i + 1 + Math.floor(Math.random() * (F.length - 1))) % F.length; ls.set('iqme.descanso', i);
  const img = window.IQIMG?.[DESCANSO.imagen] ? `<img class="hamaca" src="${IQI(DESCANSO.imagen)}" alt="Pájaro feliz descansando en su hamaca">` : PIO;
  const P = document.createElement('div'); P.id = 'tup'; P.className = 'rest';
  P.innerHTML = `<div class="tupc"><div class="hamw">${img}</div><h2>${esc(DESCANSO.titulo)}</h2><p>${esc(F[i])}</p><button class="btn tbye" id="tBye">${esc(DESCANSO.boton)}</button></div>`;
  document.body.appendChild(P); sound('star');
  $('#tBye').onclick = () => { P.remove(); sound('pop'); if (state.game || $('#home').classList.contains('hide')) goHome(); }; // los progresos ya están guardados
}
const TIMEUP = [
  n => `¡Pío, pío, ${n}! Se acabó el tiempo. Hay vida ahí fuera… y una lavadora esperándote.`,
  n => `Los pájaros han votado por unanimidad: ¡a descansar! Tu cerebro lleva un rato haciendo horas extra.`,
  n => `Alarma pajaril activada. Estira las patas, bebe agua y vuelve cuando quieras, ${n}.`,
  n => `Ni el Atasco ni el Sudoku se van a escapar. Tú sí: ¡a por todo lo que tenías pendiente!`,
  n => `Mira cómo han acabado estos pájaros de tanto jugar: despeinados y sudando. ¡No acabes como ellos!`,
  n => `Estos pájaros llevan tres horas con el Sudoku y ya ven doble. Tú todavía estás a tiempo: ¡para!`,
  n => `Pío informa: el cerebro también necesita recreo. Diez minutos de sofá y vuelves como nueva.`,
  n => `¡Alto ahí, ${n}! Tenemos mucho que hacer. Tu esfuerzo cuenta… esta partida, no.`,
  n => `Hoy ganas tú… a la pantalla. Cierra, respira y mira por la ventana: allí los pájaros van peinados.`,
];
const timer = { get: () => ls.get('iqme.timer', null), set: v => ls.set('iqme.timer', v) };
// el temporizador solo vale mientras la app está abierta y a la vista: si sales, cierras sesión o la mandas a segundo plano, se anula
function timerCancel() { timer.set(null); if (typeof birdsStop === 'function') birdsStop(); try { tmrPaint(); } catch {} }
timer.set(null); // al abrir la app no queda ningún temporizador de antes
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') timerCancel(); });
addEventListener('pagehide', timerCancel);
let birdRun = null;
let pajOk = null; // los pájaros dibujados por Elisabeth se cargan solo cuando hacen falta
const loadPajaros = () => pajOk = pajOk || new Promise(r => { if (window.IQIMG?.['pajaro1.webp']) return r(true); const s = document.createElement('script'); s.src = 'imagenes-pajaros.js'; s.onload = () => r(true); s.onerror = () => { pajOk = null; r(false); }; document.head.appendChild(s); });
function birdsFly() { // muchos pájaros estresados revoloteando sin parar y perdiendo plumas
  birdsStop(); const L = document.createElement('div'); L.id = 'birds'; document.body.appendChild(L);
  const W = () => innerWidth, H = () => innerHeight, list = [], plumas = [];
  const fotos = window.IQIMG?.['pajaro1.webp'] ? [1, 2, 3, 4, 5, 6, 7].map(n => 'pajaro' + n + '.webp') : null;
  const SV = fotos ? null : PELUCHE().map(v => `<img class="w far" src="${v.wing}" alt=""><img class="bd" src="${v.body}" alt=""><img class="w" src="${v.wing}" alt="">`);
  const COLS = ['#a06ab8', '#e22c80', '#1d8b93', '#e18c67', '#c781ae', '#40e1da', '#dcb891'];
  const N = Math.min(26, Math.max(12, Math.round(W() * H() / 13000)));
  const spawn = (b, first) => { b.dir = Math.random() < .5 ? 1 : -1; b.z = .6 + Math.random() * .4; b.vx = (80 + Math.random() * 150) * b.z * b.dir;
    b.x = first ? Math.random() * (W() - 80) : (b.dir > 0 ? -80 : W()); b.y0 = 10 + Math.random() * (H() - 100);
    b.f = 2 + Math.random() * 4; b.A = 15 + Math.random() * 60; b.ph = Math.random() * 6; b.spin = 0; b.el.style.zIndex = Math.round(b.z * 10); };
  for (let i = 0; i < N; i++) { const el = document.createElement('div'), b = { el };
    if (fotos) { const f = fotos[i % fotos.length]; el.className = 'bird ph'; el.innerHTML = `<img src="${IQI(f)}" alt="">`; b.cols = window.PAJ_COLS?.[f] || COLS; }
    else { el.className = 'bird st'; el.innerHTML = SV[i % SV.length]; b.cols = COLS; }
    el.style.setProperty('--fl', (.08 + Math.random() * .07).toFixed(3) + 's'); L.appendChild(el); spawn(b, true); list.push(b); }
  let last = performance.now(), t0 = last, tw = 0, ta = last;
  const step = now => { const dt = Math.min(.05, (now - last) / 1000), t = (now - t0) / 1000; last = now;
    for (const b of list) {
      if (Math.random() < dt * .7) b.vx *= -1, b.dir *= -1; // ¡media vuelta de los nervios!
      if (!b.spin && Math.random() < dt * .1) b.spin = 1; // voltereta
      b.x += b.vx * dt * (1 + .5 * Math.sin(t * 7 + b.ph));
      if (b.x > W() - 70 && b.vx > 0) { b.vx = -Math.abs(b.vx); b.dir = -1; } else if (b.x < -20 && b.vx < 0) { b.vx = Math.abs(b.vx); b.dir = 1; } // rebotan en los bordes: no se van nunca
      if (Math.random() < dt * .3) b.y0 = Math.max(10, Math.min(H() - 100, b.y0 + (Math.random() - .5) * 220));
      const y = b.y0 + Math.sin(t * b.f + b.ph) * b.A + Math.sin(t * 23 + b.ph * 3) * 4;
      let rot = Math.sin(t * 14 + b.ph) * 14; if (b.spin) { b.spin += dt * 2; rot += (b.spin - 1) * 360; if (b.spin >= 2) b.spin = 0; }
      b.y = y; b.el.style.transform = `translate(${b.x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(b.z * b.dir).toFixed(2)},${b.z.toFixed(2)}) rotate(${(rot * b.dir).toFixed(1)}deg)`;
      if (plumas.length < 90 && Math.random() < dt * 2.2) { const p = document.createElement('div'), c = b.cols[Math.floor(Math.random() * b.cols.length)]; p.className = 'pluma'; p.innerHTML = PLUMA(c); L.appendChild(p);
        const bw = b.el.offsetWidth || 60, bh = b.el.offsetHeight || 60; // la pluma sale del cuerpo del pájaro
        plumas.push({ el: p, x: b.x + bw / 2 - 6 + (Math.random() - .5) * bw * b.z * .5, y: y + bh / 2 - 13 + (Math.random() - .3) * bh * b.z * .4, vx: (Math.random() - .5) * 70 - b.vx * .15, vy: 15 + Math.random() * 40, r: Math.random() * 360, vr: (Math.random() - .5) * 300, s: .45 + Math.random() * .5, life: 0 }); }
    }
    for (let i = plumas.length - 1; i >= 0; i--) { const p = plumas[i]; p.life += dt; p.x += (p.vx + Math.sin(p.life * 3 + i) * 40) * dt; p.y += p.vy * dt; p.r += p.vr * dt * Math.cos(p.life * 2);
      p.el.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.r.toFixed(0)}deg) scale(${p.s.toFixed(2)})`; p.el.style.opacity = Math.max(0, 1 - p.life / 5).toFixed(2);
      if (p.life > 5 || p.y > H()) { p.el.remove(); plumas.splice(i, 1); } }
    if (now - tw > 600) { tw = now; sound('tweet'); }
    if (now - ta > 5200) { ta = now; sound('alarm'); }
    birdRun = requestAnimationFrame(step); };
  sound('alarm'); birdRun = requestAnimationFrame(step);
}
function birdsStop() { if (birdRun) cancelAnimationFrame(birdRun); birdRun = null; document.getElementById('birds')?.remove(); document.getElementById('tup')?.remove(); }
async function timesUp() {
  timer.set(null); tmrPaint(); const inGame = !!state.game && !$('#game').classList.contains('hide');
  $('#modal').classList.add('hide'); await within(loadPajaros(), 2500, false); try { navigator.vibrate && navigator.vibrate([300, 120, 300, 120, 600]); } catch {} birdsFly();
  const msg = TIMEUP[Math.floor(Math.random() * TIMEUP.length)](esc(state.me?.name || ''));
  setTimeout(() => {
    if (!document.getElementById('birds')) return; // se anuló mientras tanto
    const pic = window.IQIMG?.[ALARMA_IMG] ? `<img class="alarma" src="${IQI(ALARMA_IMG)}" alt="Pájaro estresado con su despertador">` : PIO;
    const P = document.createElement('div'); P.id = 'tup'; P.innerHTML = `<div class="tupc">${pic}<h2>⏰ ¡Tiempo!</h2><p>${msg}</p>${inGame ? '<p class="tnc">🚫 Esta partida no cuenta</p>' : ''}<button class="btn tstop" id="tStop">🛑 Parar${inGame ? ' y salir' : ''}</button><button class="tmore" id="tMore">Vale, 5 minutitos más 🙏</button></div>`;
    document.body.appendChild(P);
    $('#tStop').onclick = () => { birdsStop(); sound('pop'); if (state.game?.unmount) state.game.unmount(); state.game = null; $('#modal').classList.add('hide'); if (inGame) $('#gbody').innerHTML = ''; descanso(); };
    $('#tMore').onclick = () => { birdsStop(); timer.set({ end: Date.now() + 5 * 60000, mins: 5 }); tmrPaint(); toast('⏰ Vale… 5 minutos. ¡Los pájaros vuelven después!'); };
  }, 1800);
}
function fmtLeft(ms) { const s = Math.max(0, Math.ceil(ms / 1000)), h = s / 3600 | 0, m = (s % 3600) / 60 | 0, ss = s % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}` : `${m}:${String(ss).padStart(2, '0')}`; }
function tmrPaint() {
  const t = timer.get(), b = $('#tmrB'); if (b) { b.classList.toggle('on', !!t); b.querySelector('span').textContent = t ? fmtLeft(t.end - Date.now()) : ''; }
  const c = $('#cTimerS'); if (c) c.textContent = t ? `Suena en ${fmtLeft(t.end - Date.now())}` : 'Apagado';
}
setInterval(() => { const t = timer.get(); if (t && state.me && Date.now() >= t.end && !document.getElementById('tup') && !document.getElementById('birds')) timesUp(); tmrPaint(); }, 1000);
function timerModal() {
  const t = timer.get(), opts = [[1, '1 min'], [2, '2 min'], [3, '3 min'], [5, '5 min'], [10, '10 min'], [15, '15 min'], [20, '20 min'], [30, '30 min'], [45, '45 min'], [60, '1 hora'], [90, '1 h 30'], [120, '2 horas']];
  const close = modal(`<div class="tmrm"><div style="text-align:center">${PIO.replace('class="pio ', 'class="pio sm ')}</div><h2>⏰ Temporizador</h2>
    <p class="note" style="text-align:left">Elige cuánto rato quieres jugar. El reloj va contando (lo verás pequeñito arriba, en cada juego). Cuando se acabe sonará una alarma, saldrán pájaros volando por la pantalla y la partida se parará.</p>
    ${t ? `<div class="tnow">⏳ Ahora mismo suena en <b id="tmLeft">${fmtLeft(t.end - Date.now())}</b></div>` : ''}
    <div class="topts">${opts.map(([m, l]) => `<button class="btn sm ghost" data-min="${m}">${l}</button>`).join('')}</div>
    <label class="f" style="margin-top:8px">O escribe los minutos<div class="acts" style="justify-content:flex-start;flex-wrap:nowrap;margin:4px 0 0"><input class="in" id="tmMin" type="number" inputmode="numeric" min="1" max="600" placeholder="Ej. 25"><button class="btn sm" id="tmGo">Empezar</button></div></label>
    <div class="acts">${t ? '<button class="btn ghost" id="tmOff">Quitar temporizador</button>' : ''}<button class="btn ghost" data-close>Cerrar</button></div></div>`);
  const go = m => { m = Math.round(+m); if (!(m >= 1 && m <= 600)) return toast('Pon entre 1 y 600 minutos'); timer.set({ end: Date.now() + m * 60000, mins: m }); tmrPaint(); close(); sound('star'); loadPajaros(); toast(`⏰ Temporizador en marcha: ${m >= 60 ? (m / 60).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + ' h' : m + ' min'}`); };
  document.querySelectorAll('#sheet [data-min]').forEach(b => b.onclick = () => go(b.dataset.min));
  $('#tmGo').onclick = () => go($('#tmMin').value);
  if ($('#tmOff')) $('#tmOff').onclick = () => { timer.set(null); tmrPaint(); close(); toast('Temporizador quitado'); };
}

/* ---------- CONFIGURACIÓN: botones ---------- */
function renderSkins() {
  const S = $('#skins'); if (!S) return;
  S.innerHTML = Object.entries(SKINS).filter(([id]) => id !== 'custom').map(([id, s]) => `<button class="skin ${id === state.skin ? 'on' : ''}" data-skin="${id}" style="background:${s.ui[0]};color:${s.dark ? '#fff' : '#222'}"><div class="pv">${s.ui.slice(1).map(c => `<i style="background:${c}"></i>`).join('')}</div><b>${s.name}</b><small>${s.desc}</small></button>`).join('') + `<button class="skin mine ${state.skin === 'custom' ? 'on' : ''}" data-skin="custom" style="background:${state.custom.bg};color:${state.custom.ink}"><div class="pv"><b>✏️ Crear</b></div><b>Mi tema</b><small>Elige tú cada color</small></button>`;
  editor();
}
function themesModal() {
  modal(`<h2>🎨 Temas</h2><p class="note" style="text-align:left;margin-top:0">Toca un tema y toda la app cambia de colores al momento, juegos incluidos. Con «Mi tema» eliges tú cada color.</p><div class="skins" id="skins"></div><div id="editor"></div><div class="acts"><button class="btn" data-close>Listo</button></div>`, () => showConfig());
  renderSkins();
}
const dots = n => '•'.repeat(n);
async function pinModal() {
  const k = state.me.k, myPin = ls.get('iqme.mypin.' + k, null);
  const sets = await waitFor(store.getSettings().catch(() => ({})), 'Abriendo…'), word = sets.inviteWord || '';
  const close = modal(`<h2>🔑 Mi PIN y palabra secreta</h2>
    <div class="secb"><div class="sech"><b>Tu PIN</b><small>Con tu nombre y este PIN entras en IQMe desde cualquier móvil, tablet u ordenador.</small></div>
      ${myPin ? `<div class="secv"><span id="pinV" data-v="${esc(myPin)}">${dots(4)}</span><button class="eye" data-eye="pinV" aria-label="Ver el PIN">👁️</button></div>` : '<p class="note" style="text-align:left;margin:4px 0">Este aparato todavía no lo tiene guardado: aparecerá aquí la próxima vez que entres con tu PIN. Mientras, puedes cambiarlo abajo.</p>'}
      <button class="btn sm ghost" id="pinCh">✏️ Cambiar mi PIN</button><div id="pinF"></div></div>
    <div class="secb"><div class="sech"><b>Palabra secreta de IQMe</b><small>La pide IQMe la primera vez que alguien se crea un usuario. Para entrar tú en otro aparato basta con tu nombre y tu PIN.</small></div>
      ${word ? `<div class="secv"><span id="wordV" data-v="${esc(word)}">${dots(Math.max(6, word.length))}</span><button class="eye" data-eye="wordV" aria-label="Ver la palabra">👁️</button></div>` : '<p class="note" style="text-align:left;margin:4px 0">La administradora todavía no ha puesto ninguna palabra secreta.</p>'}</div>
    <p class="note">🔒 Todo sale con puntitos. Toca el ojo para verlo y otra vez para esconderlo.</p><div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
  document.querySelectorAll('#sheet [data-eye]').forEach(b => b.onclick = () => { const s = document.getElementById(b.dataset.eye), on = s.classList.toggle('shown'); s.textContent = on ? s.dataset.v : dots(Math.max(b.dataset.eye === 'pinV' ? 4 : 6, s.dataset.v.length)); b.textContent = on ? '🙈' : '👁️'; sound('tap'); });
  $('#pinCh').onclick = () => {
    $('#pinCh').classList.add('hide');
    $('#pinF').innerHTML = `<label class="f">PIN de ahora<input class="in pin" id="pinA" type="password" inputmode="numeric" maxlength="4" placeholder="• • • •"></label><label class="f">PIN nuevo (4 números)<input class="in pin" id="pinN" type="password" inputmode="numeric" maxlength="4" placeholder="• • • •"></label><label class="f">Repite el PIN nuevo<input class="in pin" id="pinN2" type="password" inputmode="numeric" maxlength="4" placeholder="• • • •"></label><div class="msg" id="pinM"></div><div class="acts" style="justify-content:flex-start"><button class="btn sm" id="pinOk">Guardar PIN nuevo</button></div>`;
    if (myPin) $('#pinA').value = myPin;
    $('#pinOk').onclick = async () => {
      const a = $('#pinA').value, n = $('#pinN').value, n2 = $('#pinN2').value, M = $('#pinM');
      if (!/^\d{4}$/.test(n)) return M.textContent = 'El PIN nuevo tiene que ser de 4 números.'; if (n !== n2) return M.textContent = 'Los dos PIN nuevos no son iguales.';
      if (store.offline && !store.cloud) return M.textContent = '📶 Para cambiar el PIN hace falta internet.';
      try { const p = await store.getP(k); if (!p || p.hash !== await store.hash('iqme|' + k + '|' + a)) return M.textContent = 'El PIN de ahora no es correcto.';
        p.hash = await store.hash('iqme|' + k + '|' + n); await store.setP(k, p); await saveSecret(k, p.name, n).catch(() => {}); ls.set('iqme.mypin.' + k, n);
        close(); sound('star'); toast('🔑 PIN cambiado. ¡Apréndetelo bien!');
      } catch (e) { M.textContent = 'No se ha podido guardar. Comprueba internet.'; }
    };
  };
}
const homePrefs = () => ({ order: ls.get('iqme.order.' + state.me.k, null) || [], hidden: ls.get('iqme.hidden.' + state.me.k, null) || [] });
const saveHome = () => api.setProg('home', homePrefs());
function gamesModal() {
  const draw = () => {
    const { hidden } = homePrefs(), order = homePrefs().order, re = !!ls.get('iqme.reorder', false);
    const games = [...GAMES].sort((x, y) => { const i = order.indexOf(x.id), j = order.indexOf(y.id); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j); });
    $('#sheet').innerHTML = `<h2>🎮 Mis juegos</h2>
      <div class="gm-box"><div class="row" style="border:0;padding:0"><span><b>↕️ Cambiar el orden</b><br><small class="note" style="text-align:left;display:block;margin:2px 0 0">Enciéndelo y en el inicio saldrán unos puntitos ⠿ a la derecha de cada juego. Mantén el dedo sobre los puntitos y arrastra el juego arriba o abajo. Cuando acabes, pulsa «Listo» o apágalo aquí.</small></span><button class="sw ${re ? 'on' : ''}" id="gmRe" aria-label="Cambiar el orden"></button></div></div>
      <div class="gm-box"><b>👁️ Qué juegos se ven</b><small class="note" style="text-align:left;display:block;margin:2px 0 8px">Apaga los que no quieras ver en el inicio. No se borra nada: tus niveles y récords se guardan, y puedes volver a encenderlos cuando quieras.</small>
        <div class="gm-list">${games.map(g => `<div class="gm-row ${hidden.includes(g.id) ? 'off' : ''}"><img src="${IQI(ICOF[g.id])}" alt=""><span><b>${esc(g.name)}</b><small>${esc(g.short)}</small></span><button class="sw ${hidden.includes(g.id) ? '' : 'on'}" data-hide="${g.id}" aria-label="Mostrar ${esc(g.name)}"></button></div>`).join('')}</div></div>
      <div class="acts"><button class="btn ghost" id="gmReset">Orden de fábrica</button><button class="btn" data-close>Listo</button></div>`;
    $('#gmRe').onclick = () => { ls.set('iqme.reorder', !re); sound('tap'); draw(); };
    document.querySelectorAll('#sheet [data-hide]').forEach(b => b.onclick = () => { const h = homePrefs().hidden, id = b.dataset.hide, vis = GAMES.length - h.length;
      if (!h.includes(id) && vis <= 1) return toast('Deja al menos un juego a la vista 😉');
      ls.set('iqme.hidden.' + state.me.k, h.includes(id) ? h.filter(x => x !== id) : [...h, id]); saveHome(); sound('tap'); draw(); });
    $('#gmReset').onclick = () => { ls.set('iqme.order.' + state.me.k, GAMES.map(g => g.id)); saveHome(); toast('Orden de fábrica'); draw(); };
  };
  modal('', () => { if (!$('#home').classList.contains('hide')) goHome(); else showConfig(); }); draw();
}

/* ---------- COMPARTIR UN INFORME: WhatsApp o guardarlo como imagen ---------- */
function wrapTxt(x, t, maxW) { const out = []; for (const para of String(t).split('\n')) { let line = ''; for (const w of para.split(' ')) { const tryL = line ? line + ' ' + w : w; if (x.measureText(tryL).width > maxW && line) { out.push(line); line = w; } else line = tryL; } out.push(line); } return out; }
async function reportPNG(r, g) {
  const W = 1080, P = 70, c = document.createElement('canvas'), x = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
  const v = n => cs.getPropertyValue(n).trim() || null, bg = v('--bg') || '#eadbc1', card = v('--card') || '#fbf1df', ink = v('--ink') || '#3b2a1e', acc = v('--acc') || '#064456', soft = v('--soft') || '#7a6450', bg2 = v('--bg2') || '#e0ccab';
  try { await document.fonts.ready; } catch {}
  const FH = "'Fredoka','Baloo 2',sans-serif", FB = "'Nunito',system-ui,sans-serif";
  x.font = `700 44px ${FH}`; const tl = wrapTxt(x, `${r.title} · ${r.verdict}`, W - 2 * P - 150);
  x.font = `500 38px ${FB}`; const bl = wrapTxt(x, r.text, W - 2 * P - 40);
  x.font = `700 36px ${FB}`; const sl = wrapTxt(x, r.smile || '', W - 2 * P - 80);
  const H = 120 + Math.max(140, tl.length * 54 + 50) + bl.length * 54 + 40 + (sl.length ? sl.length * 50 + 60 : 0) + 70 + 120;
  c.width = W; c.height = H; x.fillStyle = bg; x.fillRect(0, 0, W, H);
  const rr = (X, Y, w, h, rad) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, rad) : x.rect(X, Y, w, h); };
  x.fillStyle = '#0000001a'; rr(P - 30, 52, W - 2 * P + 60, H - 140, 40); x.fill(); x.fillStyle = card; rr(P - 30, 40, W - 2 * P + 60, H - 140, 40); x.fill();
  let y = 90;
  try { const im = new Image(); im.src = IQI(ICOF[g.id]); await im.decode(); x.save(); rr(P, y, 120, 120, 26); x.clip(); x.drawImage(im, P, y, 120, 120); x.restore(); } catch {}
  x.fillStyle = ink; x.font = `700 44px ${FH}`; tl.forEach((l, i) => x.fillText(l, P + 150, y + 44 + i * 54));
  x.fillStyle = soft; x.font = `700 30px ${FB}`; x.fillText(`${g.name} · ${new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(r.at))}`, P + 150, y + 44 + tl.length * 54 + 4);
  y += Math.max(140, tl.length * 54 + 50) + 40;
  x.fillStyle = ink; x.font = `500 38px ${FB}`; bl.forEach((l, i) => x.fillText(l, P + 10, y + i * 54)); y += bl.length * 54 + 10;
  if (sl.length) { x.fillStyle = bg2; rr(P, y, W - 2 * P, sl.length * 50 + 44, 28); x.fill(); x.fillStyle = ink; x.font = `700 36px ${FB}`; sl.forEach((l, i) => x.fillText(l, P + 34, y + 58 + i * 50)); y += sl.length * 50 + 64; }
  x.font = `800 28px ${FB}`; let cx = P; const cy = y + 20; for (const ch of (r.chips || [])) { const w = x.measureText(ch).width + 40; if (cx + w > W - P) break; x.fillStyle = bg; rr(cx, cy, w, 50, 25); x.fill(); x.fillStyle = ink; x.fillText(ch, cx + 20, cy + 35); cx += w + 12; }
  x.fillStyle = acc; x.font = `700 34px ${FH}`; x.textAlign = 'center'; x.fillText('🧠 IQMe · el psicólogo de los juegos', W / 2, H - 50);
  return new Promise(res => c.toBlob(res, 'image/png'));
}
async function reportPop(r) {
  const g = GAMES.find(x => x.id === r.game) || { id: r.game, name: r.game || 'Juego' };
  const txt = `🧠 *IQMe · ${r.title}*\n_${r.verdict}_\n\n${r.text}\n\n${r.smile || ''}\n\n${(r.chips || []).join(' · ')}\n\nhttps://elialtarriba.github.io/IQMe/`;
  const close = modal(`${docPic()}<h2 style="text-align:center">${esc(r.title)}</h2><div class="verdict">${esc(r.verdict)}</div><p class="note" style="margin:-6px 0 8px">${esc(g.name)} · ${esc(new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(r.at)))}</p><p>${esc(r.text)}</p><div class="smile">${esc(r.smile)}</div><div class="chips">${(r.chips || []).map(c => `<span>${esc(c)}</span>`).join('')}</div>
    <div class="shr"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>Enviar por WhatsApp</a>
      <button class="btn" id="rpImg">🖼️ Guardar como imagen</button><button class="btn ghost" id="rpCopy">📋 Copiar el texto</button></div>
    <div class="acts"><button class="btn ghost" data-close>Cerrar</button></div>`);
  $('#rpCopy').onclick = async () => { await copyTxt(txt.replace(/[*_]/g, '')); toast('📋 Informe copiado'); };
  $('#rpImg').onclick = async () => {
    const b = $('#rpImg'); b.disabled = true; b.textContent = '⏳ Preparando…';
    try { const blob = await reportPNG(r, g), name = `IQMe-${g.name}-${new Date(r.at).toISOString().slice(0, 10)}.png`.replace(/\s+/g, '-'), file = new File([blob], name, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: 'Mi informe de IQMe' }); } catch {} }
      else { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('🖼️ Imagen guardada'); }
    } catch { toast('No he podido crear la imagen'); }
    b.disabled = false; b.textContent = '🖼️ Guardar como imagen';
  };
}
async function copyTxt(t) { try { await navigator.clipboard.writeText(t); return true; } catch { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch {} a.remove(); return true; } }

/* ---------- SOLO ADMINISTRADORA: resultados del Reto de ingenio de todos ---------- */
const ING_B = { patron: ['Patrones', '🔷'], logica: ['Deducción', '🧠'], giro: ['Giros', '🔄'] };
const ingCol = p => p >= .8 ? '#2f9e5b' : p >= .5 ? '#e0a020' : '#d6453d';
const ingBar = (lab, ic, a, t, prev) => { const p = t ? a / t : 0, d = prev != null ? a - prev : null;
  return `<div class="ib-row"><span class="ib-l">${ic} ${lab}</span><span class="ib-bar"><i style="width:${Math.round(p * 100)}%;background:${ingCol(p)}"></i></span><b>${a}<small>/${t}</small></b>${d ? `<em class="${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'}${Math.abs(d)}</em>` : '<em></em>'}</div>`; };
async function ingenioAdmin() {
  if (!state.me?.admin) return;
  const close = modal('<div class="empty">Reuniendo los resultados de todos…</div>');
  let us = []; try { us = (await waitFor(store.allP(), 'Leyendo jugadores…')).filter(u => u.k !== '_invitacion'); } catch { $('#sheet').innerHTML = '<p>No he podido leer los jugadores. Comprueba internet.</p><div class="acts"><button class="btn" data-close>Cerrar</button></div>'; return; }
  const data = await waitFor(Promise.all(us.map(async u => ({ u, p: (await within(store.getProg(u.k, 'ingenio'), 6000, {})) || {} }))), 'Leyendo resultados…');
  const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  const conEv = data.filter(d => d.p.evals?.length), conPr = data.filter(d => d.p.practica?.hechas), nadie = data.filter(d => !d.p.evals?.length && !d.p.practica?.hechas);
  const media = t => { const L = conEv.map(d => d.p.evals.at(-1).bloques[t]).filter(Boolean); return L.length ? [L.reduce((s, b) => s + b.aciertos, 0) / L.length, L[0].total] : [0, 10]; };
  const last = d => d.p.evals?.length ? d.p.evals.at(-1).fecha : 0;
  data.sort((a, b) => last(b) - last(a) || (b.p.practica?.hechas || 0) - (a.p.practica?.hechas || 0));
  const card = ({ u, p }) => {
    const ev = p.evals || [], e = ev.at(-1), f = ev[0], pr = p.practica || {}, pct = pr.hechas ? pr.aciertos / pr.hechas : 0;
    const tot = e ? Object.values(e.bloques).reduce((s, b) => s + b.aciertos, 0) : 0, max = e ? Object.values(e.bloques).reduce((s, b) => s + b.total, 0) : 0;
    return `<div class="ia-card"><div class="ia-h"><span class="ia-av">${esc((u.name || '?')[0].toUpperCase())}</span><span><b>${esc(u.name || u.k)}</b><small>${e ? `Última evaluación: ${df.format(new Date(e.fecha))} · ${ev.length} intento${ev.length === 1 ? '' : 's'}` : 'Sin evaluación todavía'}</small></span>${e ? `<span class="ia-tot" style="--c:${ingCol(tot / max)}">${tot}<small>/${max}</small></span>` : ''}</div>
      ${e ? `<div class="ia-ev">${Object.entries(ING_B).map(([t, [l, ic]]) => e.bloques[t] ? ingBar(l, ic, e.bloques[t].aciertos, e.bloques[t].total, ev.length > 1 ? f.bloques[t]?.aciertos : null) : '').join('')}</div>${ev.length > 1 ? '<p class="ia-n">▲▼ = diferencia con su primera evaluación</p>' : ''}` : ''}
      ${pr.hechas ? `<div class="ia-pr"><span>🧩 Ha practicado <b>${pr.hechas}</b> pregunta${pr.hechas === 1 ? '' : 's'} y ha acertado el <b style="color:${ingCol(pct)}">${Math.round(pct * 100)} %</b></span>
        <div class="ia-lv">${Object.entries(ING_B).map(([t, [l]]) => `<span>${l}<i>${[1, 2, 3, 4, 5].map(n => `<u class="${n <= (p.nivel?.[t] || 0) ? 'on' : ''}"></u>`).join('')}</i></span>`).join('')}</div></div>` : (e ? '' : '<p class="ia-n">Todavía no ha jugado al Reto de ingenio.</p>')}</div>`;
  };
  $('#sheet').innerHTML = `<div class="ia"><h2>📊 Reto de ingenio · todos</h2>
    <div class="ia-help"><b>Cómo leerlo</b><br>Cada barra es un bloque de la evaluación (10 preguntas cada uno). <span style="color:#2f9e5b">■ verde</span> 8 o más · <span style="color:#c98a00">■ amarillo</span> de 5 a 7 · <span style="color:#d6453d">■ rojo</span> 4 o menos. Los puntitos ●●●○○ son el nivel al que ha llegado practicando (de 1 a 5).<br><small>Es una prueba piloto: sirve para ver cómo va cada uno y si mejora, no es un CI ni dice quién es más listo.</small></div>
    <div class="ia-sum"><div><b>${data.length}</b><small>jugadores</small></div><div><b>${conEv.length}</b><small>han hecho la evaluación</small></div><div><b>${conPr.length}</b><small>han practicado</small></div></div>
    ${conEv.length ? `<div class="ia-card ia-grp"><div class="ia-h"><span class="ia-av">👥</span><span><b>Media del grupo</b><small>Última evaluación de cada uno</small></span></div><div class="ia-ev">${Object.entries(ING_B).map(([t, [l, ic]]) => { const [m, tt] = media(t); return ingBar(l, ic, Math.round(m * 10) / 10, tt, null); }).join('')}</div></div>` : ''}
    ${data.filter(d => !nadie.includes(d)).map(card).join('')}
    ${nadie.length ? `<p class="ia-n" style="margin-top:10px">Sin jugar todavía: ${nadie.map(d => esc(d.u.name || d.u.k)).join(', ')}</p>` : ''}
    <div class="acts"><button class="btn" data-close>Cerrar</button></div></div>`;
}
/* ---------- RANKING, LOGROS Y MENSAJES ---------- */
const ini = n => esc(((n || '?').trim()[0] || '?').toUpperCase());
const AVC = ['#064456', '#e8833a', '#2a7f8d', '#7c5cff', '#d6453d', '#1f8a5b', '#c2458a', '#b07a2a'];
const avCol = k => AVC[[...String(k)].reduce((s, c) => s + c.charCodeAt(0), 0) % AVC.length];
const dayKey = t => { const d = new Date(t); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
function logrosDe(reps) { // todo sale de las partidas terminadas (los informes del psicólogo)
  const n = reps.length, juegos = new Set(reps.map(r => r.game)), dias = [...new Set(reps.map(r => dayKey(r.at)))].sort();
  let racha = 0, best = 0, prev = null; for (const d of dias) { const dt = new Date(Math.floor(d / 10000), Math.floor(d / 100) % 100 - 1, d % 100); racha = prev && (dt - prev) / 864e5 < 1.5 ? racha + 1 : 1; best = Math.max(best, racha); prev = dt; }
  const horas = reps.map(r => new Date(r.at).getHours()), last = n ? Math.max(...reps.map(r => r.at)) : 0;
  const L = [];
  if (n >= 1) L.push(['🐣', 'Primera partida']); if (n >= 10) L.push(['🎮', '10 partidas']); if (n >= 50) L.push(['🏅', '50 partidas']); if (n >= 100) L.push(['🏆', '100 partidas']);
  if (juegos.size >= 5) L.push(['🌈', 'Explorador/a: 5 juegos distintos']); if (juegos.size >= GAMES.length) L.push(['🧭', '¡Ha probado todos los juegos!']);
  if (best >= 3) L.push(['🔥', `Racha de ${best} días seguidos`]); if (best >= 7) L.push(['☄️', 'Una semana sin fallar']);
  if (juegos.has('ingenio')) L.push(['🧠', 'Ha hecho el Reto de ingenio']); if (horas.some(h => h >= 23 || h < 5)) L.push(['🦉', 'Búho: juega de madrugada']); if (horas.some(h => h >= 5 && h < 8)) L.push(['🐓', 'Madrugador/a']);
  const pts = n * 10 + juegos.size * 25 + dias.length * 5 + best * 10;
  return { n, juegos: juegos.size, dias: dias.length, racha: best, last, pts, L };
}
async function repsOf(k) {
  if (store.cloud) { try { const q = await store.db.collection('players/' + k + '/reports').orderBy('at', 'desc').limit(300).get(); return q.docs.map(d => d.data()); } catch { return []; } }
  return ls.get('iqme.r.' + k, []);
}
let rankCache = null;
async function rankData(force) {
  if (rankCache && !force && Date.now() - rankCache.t < 120000) return rankCache.L;
  const us = (await store.allP()).filter(u => u.k !== '_invitacion' && !u.blocked), R = await rankRules(); // solo cuentan las partidas desde el último reinicio y no quitadas
  const L = await Promise.all(us.map(async u => ({ u, ...logrosDe((await within(repsOf(u.k), 6000, [])).filter(r => r.at >= R.from && !R.excl.has(r.id))) })));
  L.sort((a, b) => b.pts - a.pts || b.n - a.n); rankCache = { t: Date.now(), L }; return L;
}
async function showRanking() {
  sound('star'); modal('<div class="empty">Contando puntos y medallas… 🏅</div>');
  let L; try { L = await waitFor(rankData(true), 'Preparando el ranking…'); } catch { $('#sheet').innerHTML = '<p>No he podido leer los jugadores. Comprueba internet.</p><div class="acts"><button class="btn" data-close>Cerrar</button></div>'; return; }
  const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short' }), top = L.filter(p => p.pts > 0).slice(0, 3), med = ['🥇', '🥈', '🥉'], ord = [1, 0, 2];
  const me = state.me.k;
  $('#sheet').innerHTML = `<div class="rk"><h2>🏆 Ranking de IQMe</h2><p class="note" style="margin:-4px 0 6px">Toca a alguien para ver sus logros y mandarle un mensaje 💬</p>
    ${!top.length ? '<div class="secb" style="text-align:center"><b style="font:700 18px var(--fh)">🏁 ¡Ranking recién estrenado!</b><small style="color:var(--soft);font-weight:700">Todos empezáis con 0 puntos. La primera partida que acabéis ya cuenta.</small></div>' : ''}${top.length ? `<div class="podio">${ord.filter(i => top[i]).map(i => { const p = top[i]; return `<button class="pd p${i + 1}" data-rk="${esc(p.u.k)}"><span class="av" style="background:${avCol(p.u.k)}">${ini(p.u.name)}</span><b>${esc(p.u.name)}</b><small>${p.pts} pts</small><div class="step">${med[i]}</div></button>`; }).join('')}</div>` : ''}
    <div class="rkl">${L.map((p, i) => `<button class="rkr ${p.u.k === me ? 'me' : ''}" data-rk="${esc(p.u.k)}"><i>${p.pts > 0 && med[i] ? med[i] : i + 1}</i><span class="av" style="background:${avCol(p.u.k)}">${ini(p.u.name)}</span><span class="tx"><b>${esc(p.u.name)}${p.u.k === me ? ' (tú)' : ''}</b><small>${p.n} partida${p.n === 1 ? '' : 's'} · ${p.juegos} juego${p.juegos === 1 ? '' : 's'}${p.last ? ' · ' + df.format(new Date(p.last)) : ''}</small><span class="bd">${p.L.slice(-6).map(([e, t]) => `<em title="${esc(t)}">${e}</em>`).join('')}</span></span><strong>${p.pts}<small>pts</small></strong></button>`).join('')}</div>
    <details class="rkh"><summary>¿Cómo se ganan los puntos?</summary><p>10 por cada partida terminada · 25 por cada juego distinto que pruebas · 5 por cada día que juegas · 10 por cada día de tu mejor racha seguida. Las medallas salen solas al conseguir cosas (10 partidas, 5 juegos distintos, 3 días seguidos, jugar de madrugada…).</p></details>
    <div class="acts"><button class="btn" data-close>Cerrar</button></div></div>`;
  document.querySelectorAll('#sheet [data-rk]').forEach(b => b.onclick = () => { const p = L.find(x => x.u.k === b.dataset.rk); if (p) perfil(p); });
}
function perfil(p) {
  sound('tap'); const me = p.u.k === state.me.k;
  modal(`<div class="rk pf"><span class="av big" style="background:${avCol(p.u.k)}">${ini(p.u.name)}</span><h2>${esc(p.u.name)}</h2>
    <div class="pfs"><div><b>${p.pts}</b><small>puntos</small></div><div><b>${p.n}</b><small>partidas</small></div><div><b>${p.juegos}</b><small>juegos</small></div><div><b>${p.racha}</b><small>mejor racha</small></div></div>
    <h3>🏅 Logros</h3>${p.L.length ? `<div class="lg">${p.L.map(([e, t]) => `<span><em>${e}</em>${esc(t)}</span>`).join('')}</div>` : '<p class="note">Todavía sin medallas. ¡A jugar!</p>'}
    <div class="acts">${me ? '' : `<button class="btn" id="pfChat">💬 Enviarle un mensaje</button>`}<button class="btn ghost" id="pfBack">← Ranking</button></div></div>`);
  if ($('#pfChat')) $('#pfChat').onclick = () => openChat(p.u.k, p.u.name);
  $('#pfBack').onclick = showRanking;
}
/* mensajes: una conversación por pareja de jugadores, en tiempo real */
const pairOf = (a, b) => [a, b].sort().join('__');
const chatRef = pair => store.db.doc('games/CHAT-' + pair);
async function chatGet(pair) { if (store.cloud) { const s = await chatRef(pair).get(); return s.exists ? s.data() : null; } return ls.get('iqme.chat.' + pair, null); }
async function chatPut(pair, d) { if (store.cloud) return chatRef(pair).set(d); ls.set('iqme.chat.' + pair, d); }
let chatUnsub = null;
async function openChat(k, name) {
  if (chatUnsub) { chatUnsub(); chatUnsub = null; }
  const me = state.me.k, pair = pairOf(me, k); let D = null;
  const close = modal(`<div class="chat"><div class="ch-h"><button class="ib" id="chBack" aria-label="Volver">←</button><span class="av" style="background:${avCol(k)}">${ini(name)}</span><b>${esc(name)}</b><button class="ib" id="chMenu" aria-label="Opciones">⋯</button></div>
    <div class="ch-m" id="chM"><div class="empty">Abriendo la conversación…</div></div>
    <form class="ch-f" id="chF"><input class="in" id="chT" maxlength="500" placeholder="Escribe un mensaje…" autocomplete="off"><button class="btn" id="chS" aria-label="Enviar">➤</button></form></div>`, () => { if (chatUnsub) { chatUnsub(); chatUnsub = null; } updMsgBadge(); });
  if (!store.cloud) $('#chM').insertAdjacentHTML('beforebegin', '<p class="note" style="margin:4px 0">📶 Sin internet los mensajes se quedan en este aparato. Con conexión llegan a la otra persona.</p>');
  const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const visible = () => { const cl = D?.clear?.[me] || 0; return (D?.msgs || []).filter(m => m.at > cl); };
  const paint = () => { const M = $('#chM'); if (!M) return; const L = visible();
    M.innerHTML = L.length ? L.map(m => `<div class="bb ${m.from === me ? 'mine' : ''}"><p>${esc(m.text)}</p><small>${df.format(new Date(m.at))}</small></div>`).join('') : `<div class="empty"><p>Todavía no os habéis escrito.<br>¡Dile algo a ${esc(name)}! 👋</p></div>`;
    M.scrollTop = M.scrollHeight; };
  const markRead = async () => { if (!D) return; const last = D.msgs?.at(-1)?.at || 0; if ((D.read?.[me] || 0) >= last) return; D.read = { ...(D.read || {}), [me]: last }; ls.set('iqme.chatread.' + pair, last); try { await chatPut(pair, D); } catch {} };
  try { D = await chatGet(pair); } catch {} D = D || { pair, a: me, b: k, names: { [me]: state.me.name, [k]: name }, msgs: [] }; paint(); markRead();
  if (store.cloud && chatRef(pair).onSnapshot) chatUnsub = chatRef(pair).onSnapshot(s => { if (!s.exists) return; const n = s.data(), nuevo = (n.msgs?.length || 0) > (D?.msgs?.length || 0) && n.msgs.at(-1)?.from !== me; D = n; paint(); if (nuevo) { sound('tweet'); markRead(); } }, () => {});
  $('#chF').onsubmit = async e => { e.preventDefault(); const t = $('#chT').value.trim(); if (!t) return; $('#chT').value = '';
    let cur = null; try { cur = await chatGet(pair); } catch {} D = cur || D; const m = { from: me, name: state.me.name, text: t.slice(0, 500), at: Date.now() };
    D.msgs = [...(D.msgs || []), m].slice(-300); D.names = { ...(D.names || {}), [me]: state.me.name, [k]: name }; D.read = { ...(D.read || {}), [me]: m.at }; D.a = D.a || me; D.b = D.b || k;
    paint(); sound('pop'); try { await chatPut(pair, D); } catch { toast('📶 No se ha podido enviar. Comprueba internet.'); } $('#chT').focus(); };
  $('#chBack').onclick = () => { if (chatUnsub) { chatUnsub(); chatUnsub = null; } mensajes(); };
  $('#chMenu').onclick = () => {
    const L = visible(), txt = `💬 Chat de IQMe · ${state.me.name} y ${name}\n\n` + L.map(m => `[${df.format(new Date(m.at))}] ${m.from === me ? state.me.name : name}: ${m.text}`).join('\n');
    const back = () => openChat(k, name); if (chatUnsub) { chatUnsub(); chatUnsub = null; }
    modal(`<h2>⋯ Conversación con ${esc(name)}</h2><p class="note" style="text-align:left">${L.length} mensaje${L.length === 1 ? '' : 's'}.</p>
      <div class="shr"><button class="btn ghost" id="cxCopy">📋 Copiar todo el chat</button><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt.slice(-3500))}" target="_blank" rel="noopener">Enviar el chat por WhatsApp</a><button class="btn ghost rdel" id="cxDel">🗑️ Borrar el historial</button></div>
      <p class="note">«Borrar el historial» lo borra solo para ti: ${esc(name)} seguirá viendo su copia.</p><div class="acts"><button class="btn" id="cxBack">← Volver al chat</button></div>`);
    $('#cxCopy').onclick = async () => { await copyTxt(txt); toast('📋 Chat copiado: pégalo donde quieras'); };
    $('#cxBack').onclick = back;
    $('#cxDel').onclick = () => { modal(`<div style="text-align:center"><div style="font-size:44px">🗑️</div><h2>¿Borrar el historial?</h2><p class="note">Desaparecerán de tu pantalla los mensajes de esta conversación. No se puede deshacer.</p><div class="acts"><button class="btn danger" id="cxY">Sí, borrar</button><button class="btn ghost" id="cxN">Cancelar</button></div></div>`);
      $('#cxN').onclick = back; $('#cxY').onclick = async () => { try { const cur = (await chatGet(pair)) || D; cur.clear = { ...(cur.clear || {}), [me]: Date.now() }; await chatPut(pair, cur); D = cur; } catch {} toast('🗑️ Historial borrado'); back(); }; };
  };
  setTimeout(() => $('#chT')?.focus(), 200);
}
async function mensajes() {
  if (chatUnsub) { chatUnsub(); chatUnsub = null; }
  modal('<div class="empty">Buscando tus conversaciones… 💬</div>', updMsgBadge);
  let us = []; try { us = (await waitFor(store.allP(), 'Abriendo mensajes…')).filter(u => u.k !== '_invitacion' && u.k !== state.me.k && !u.blocked); } catch {}
  const me = state.me.k, df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const C = await Promise.all(us.map(async u => { const D = await within(chatGet(pairOf(me, u.k)), 5000, null), cl = D?.clear?.[me] || 0, L = (D?.msgs || []).filter(m => m.at > cl), last = L.at(-1), rd = D?.read?.[me] || 0;
    return { u, last, unread: L.filter(m => m.from !== me && m.at > rd).length }; }));
  C.sort((a, b) => (b.last?.at || 0) - (a.last?.at || 0) || a.u.name.localeCompare(b.u.name));
  $('#sheet').innerHTML = `<div class="rk"><h2>💬 Mensajes</h2><p class="note" style="text-align:left;margin-top:0">Deja un mensaje a cualquiera que juegue a IQMe. Le llegará al momento si está conectado, y si no, lo verá cuando entre (le saldrá un aviso en Configuración).</p>
    ${C.length ? `<div class="rkl">${C.map(c => `<button class="rkr" data-ch="${esc(c.u.k)}"><span class="av" style="background:${avCol(c.u.k)}">${ini(c.u.name)}</span><span class="tx"><b>${esc(c.u.name)}</b><small>${c.last ? `${c.last.from === me ? 'Tú: ' : ''}${esc(c.last.text.slice(0, 40))}${c.last.text.length > 40 ? '…' : ''} · ${df.format(new Date(c.last.at))}` : 'Sin mensajes todavía'}</small></span>${c.unread ? `<em class="unr">${c.unread}</em>` : ''}</button>`).join('')}</div>` : '<p class="note">Todavía no hay más jugadores en IQMe.</p>'}
    <div class="acts"><button class="btn" data-close>Cerrar</button></div></div>`;
  document.querySelectorAll('#sheet [data-ch]').forEach(b => b.onclick = () => { const c = C.find(x => x.u.k === b.dataset.ch); if (c) openChat(c.u.k, c.u.name); });
}
async function updMsgBadge() { // avisos de mensajes sin leer (en Configuración)
  if (!state.me || !store.cloud) return; try {
    const us = (await within(store.allP(), 5000, [])).filter(u => u.k !== '_invitacion' && u.k !== state.me.k); let n = 0;
    await Promise.all(us.map(async u => { const D = await within(chatGet(pairOf(state.me.k, u.k)), 4000, null); if (!D) return; const rd = D.read?.[state.me.k] || 0, cl = D.clear?.[state.me.k] || 0; n += (D.msgs || []).filter(m => m.from !== state.me.k && m.at > rd && m.at > cl).length; }));
    const b = $('#hcfgB'); if (b) { b.textContent = n || ''; b.classList.toggle('hide', !n); } const c = $('#cMsgS'); if (c) c.textContent = n ? `${n} sin leer` : 'Escribe a quien quieras';
    if (n && !updMsgBadge.told) { updMsgBadge.told = 1; toast(`💬 Tienes ${n} mensaje${n === 1 ? '' : 's'} sin leer`); }
  } catch {}
}
/* ---------- MANUAL DE LA APP (sin las reglas de cada juego: esas están en sus Instrucciones) ---------- */
const MANUAL = [
  ['👋', 'Entrar en IQMe', ['Escribe tu <b>nombre</b> y tu <b>PIN</b> de 4 números. Con eso entras desde cualquier móvil, tablet u ordenador.', 'La primera vez que alguien se crea un usuario, IQMe le pide la <b>palabra secreta</b> que da la administradora.', 'Si pasas <b>2 días sin jugar</b>, la sesión se cierra sola por seguridad. El botón <b>Salir</b> la cierra cuando quieras.']],
  ['🏠', 'La pantalla de inicio', ['Arriba: <b>Salir</b>, tu saludo, el número de <b>versión</b> (V…) y la <b>señal de conexión</b>.', 'Toca la <b>versión</b> y verás el <b>🏆 ranking</b> con los mejores jugadores y sus medallas.', 'La <b>señal</b> lleva un punto: 🟢 hay internet, 🔴 no hay. Tócala para ver qué funciona sin conexión.', 'El <b>logo</b>: un toque le da la vuelta (sale el correo de contacto) y dos toques lo hacen grande.', '<b>Mi psicólogo</b> guarda los informes del psicólogo y <b>Configuración</b> tiene todo lo demás. Si te han escrito, sale un numerito en Configuración.', 'El <b>dicho</b>: tócalo y se copia para pegarlo donde quieras; 🔄 trae otro.', 'Debajo están los <b>juegos</b>. Toca uno para jugar.']],
  ['🎮', 'Dentro de un juego', ['<b>← Volver</b> te lleva al inicio (si la partida está a medias te pregunta antes).', '<b>📖 Instrucciones</b> explica ese juego con dibujos.', 'El <b>⏱ relojito</b> pequeño es el temporizador (ver más abajo).', 'La <b>💡 bombilla</b> se ilumina al acabar una partida: el psicólogo ya tiene tu informe. También puedes tocar el aviso amarillo que sale al final.']],
  ['🧠', 'Mi psicólogo personal (los informes)', ['Cada partida terminada genera un informe divertido del psicólogo.', 'Filtra por <b>juego</b>, por <b>mes</b> o por <b>día</b> (se pueden combinar).', 'Toca un informe para <b>enviarlo por WhatsApp</b>, <b>guardarlo como imagen</b> o <b>copiar el texto</b>.', '<b>🗑️ Borrarlo todo</b> vacía tus informes (te pide confirmación). Tus niveles y récords no se tocan.']],
  ['🏆', 'Ranking y medallas', ['Puntos: <b>10</b> por partida terminada, <b>25</b> por cada juego distinto, <b>5</b> por cada día que juegas y <b>10</b> por cada día de tu mejor racha seguida.', 'Medallas: 🐣 primera partida, 🎮 10 partidas, 🏅 50, 🏆 100, 🌈 5 juegos distintos, 🧭 todos los juegos, 🔥 3 días seguidos, ☄️ una semana, 🧠 Reto de ingenio, 🦉 de madrugada, 🐓 madrugador/a.', 'Toca a una persona para ver sus logros y <b>mandarle un mensaje</b>.']],
  ['💬', 'Mensajes', ['En <b>Configuración → Mensajes</b> están todas tus conversaciones. También desde el ranking, tocando a alguien.', 'Si la otra persona está conectada le llega al momento; si no, lo verá al entrar.', 'En <b>⋯</b> (arriba a la derecha del chat) puedes <b>copiar el chat</b>, <b>enviarlo por WhatsApp</b> o <b>borrar el historial</b> (solo para ti).', 'Los mensajes necesitan internet para llegar a la otra persona.']],
  ['⚙️', 'Configuración', ['<b>🎨 Temas</b>: cambia los colores de toda la app. Con «Mi tema» eliges tú cada color.', '<b>🔑 Mi PIN y palabra secreta</b>: salen con puntitos; el 👁️ los enseña. Puedes cambiar tu PIN.', '<b>🎮 Mis juegos</b>: esconde los que no quieras ver y activa «Cambiar el orden» para moverlos con los puntitos ⠿.', '<b>⏰ Temporizador</b>, <b>💬 Mensajes</b>, <b>🔊 Sonidos</b> (encender o apagar) y <b>Salir</b>.']],
  ['⏰', 'El temporizador', ['Elige cuánto rato quieres jugar (1 minuto, 1 hora, lo que quieras).', 'Si sales de IQMe, cierras sesión o la dejas en segundo plano, el temporizador se quita solo.', 'Cuando se acaba suena una alarma, salen <b>pájaros estresados</b> revoloteando y la partida se para (no cuenta).', '<b>Parar</b>: descansas con el pájaro de la hamaca y vuelves al inicio con todo guardado. <b>5 minutitos más</b>: te da una prórroga.']],
  ['📶', 'Sin internet', ['Puedes seguir jugando: lo que juegues se guarda en el móvil y se sube solo cuando vuelve la conexión.', 'Sin internet no funcionan: jugar online con amigos, crear usuarios nuevos, los mensajes y la administración.']],
  ['📲', 'Tenerla como una app', ['En el iPhone o iPad: abre IQMe en Safari → botón <b>Compartir</b> → <b>Añadir a pantalla de inicio</b>.', 'En Android: menú ⋮ de Chrome → <b>Instalar aplicación</b>.', 'Si arriba no ves la última versión (V…), cierra la app y vuelve a abrirla.']],
];
const MANUAL_ADMIN = ['👑', 'Solo para la administradora', ['<b>Administración</b> (al final del inicio): ver jugadores con su PIN, quitar o devolver el acceso, cambiar PIN, borrar jugadores y poner la palabra secreta.', '<b>📊 Resultados del Reto de ingenio</b> (en Configuración): las barras de todos los jugadores, la media del grupo y cómo mejora cada uno.', '<b>🏆 Gestionar el ranking</b> (en Configuración): quita partidas que no deben contar o reinicia el ranking a 0. No se borra nada de los jugadores y se puede deshacer.']];
function manual() {
  const S = state.me?.admin ? [...MANUAL, MANUAL_ADMIN] : MANUAL;
  modal(`<div class="man"><h2>📖 Cómo funciona IQMe</h2><p class="note" style="text-align:left;margin-top:0">Toca cada apartado para abrirlo. Las reglas de cada juego están dentro del juego, en <b>📖 Instrucciones</b>.</p>
    ${S.map(([e, t, L], i) => `<details ${i ? '' : 'open'}><summary><span>${e}</span>${t}<i>▾</i></summary><ul>${L.map(x => `<li>${x}</li>`).join('')}</ul></details>`).join('')}
    <div class="acts"><button class="btn" data-close>¡Entendido!</button></div></div>`);
}
/* ---------- SOLO ADMINISTRADORA: gestionar el ranking (quitar partidas y empezar de 0) ---------- */
// No se borra nada de los jugadores: en meta/settings se guarda desde cuándo cuenta el ranking y qué partidas no cuentan
const rankRules = async () => { const s = await store.getSettings().catch(() => ({})); return { s, from: s.rankFrom || 0, excl: new Set(s.rankExcl || []) }; };
async function saveRank(patch) { const s = await store.getSettings().catch(() => ({})); await store.setSettings({ ...s, ...patch }); rankCache = null; }
async function rankAdmin() {
  if (!state.me?.admin) return;
  modal('<div class="empty">Abriendo la gestión del ranking…</div>');
  let us = [], R; try { R = await waitFor(rankRules(), 'Leyendo el ranking…'); us = (await store.allP()).filter(u => u.k !== '_invitacion'); } catch { $('#sheet').innerHTML = '<p>No he podido leer los datos. Comprueba internet.</p><div class="acts"><button class="btn" data-close>Cerrar</button></div>'; return; }
  const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const data = await waitFor(Promise.all(us.map(async u => { const reps = await within(repsOf(u.k), 6000, []); return { u, reps, cuentan: reps.filter(r => r.at >= R.from && !R.excl.has(r.id)).length }; })), 'Contando partidas…');
  data.sort((a, b) => b.cuentan - a.cuentan);
  $('#sheet').innerHTML = `<div class="rk"><h2>🏆 Gestionar el ranking</h2><p class="note" style="text-align:left;margin-top:0">Solo lo ves tú. Aquí decides qué partidas cuentan para el ranking. <b>No se borra nada</b> de los jugadores: sus informes siguen en «Mi psicólogo personal».</p>
    <div class="secb"><div class="sech"><b>🔄 Empezar de 0</b><small>${R.from ? `Ahora el ranking cuenta las partidas desde el ${df.format(new Date(R.from))}` : 'Ahora el ranking cuenta todas las partidas desde el principio.'}</small></div>
      <button class="btn danger" id="raReset">Reiniciar el ranking a 0 desde ahora</button>${R.from ? '<button class="btn ghost" id="raUndo">↶ Deshacer el reinicio (volver a contar todo)</button>' : ''}</div>
    <div class="secb"><div class="sech"><b>🗑️ Quitar partidas del ranking</b><small>Toca un jugador para ver sus partidas y quitar las que no deben contar (por ejemplo, pruebas o trampas).</small></div>
      <div class="rkl">${data.map(d => `<button class="rkr" data-ra="${esc(d.u.k)}"><span class="av" style="background:${avCol(d.u.k)}">${ini(d.u.name)}</span><span class="tx"><b>${esc(d.u.name)}</b><small>${d.cuentan} partida${d.cuentan === 1 ? '' : 's'} cuentan · ${d.reps.length} en total</small></span><strong>›</strong></button>`).join('')}</div></div>
    ${R.excl.size ? `<button class="btn ghost" id="raAll">Volver a contar las ${R.excl.size} partida${R.excl.size === 1 ? '' : 's'} quitada${R.excl.size === 1 ? '' : 's'}</button>` : ''}
    <div class="acts"><button class="btn" data-close>Cerrar</button></div></div>`;
  $('#raReset').onclick = () => { modal(`<div style="text-align:center"><div style="font-size:46px">🔄</div><h2>¿Reiniciar el ranking?</h2><p class="note">Todos empezarán con <b>0 puntos</b> y solo contarán las partidas que se jueguen a partir de ahora. Los informes de cada jugador no se borran. Podrás deshacerlo.</p><div class="acts"><button class="btn danger" id="raY">Sí, empezar de 0</button><button class="btn ghost" id="raN">Cancelar</button></div></div>`);
    $('#raN').onclick = rankAdmin; $('#raY').onclick = async () => { try { await saveRank({ rankFrom: Date.now() }); toast('🔄 Ranking a 0: ¡que empiece la competición!'); } catch { toast('📶 No se ha podido guardar'); } rankAdmin(); }; };
  if ($('#raUndo')) $('#raUndo').onclick = async () => { try { await saveRank({ rankFrom: 0 }); toast('↶ El ranking vuelve a contarlo todo'); } catch { toast('📶 No se ha podido guardar'); } rankAdmin(); };
  if ($('#raAll')) $('#raAll').onclick = async () => { try { await saveRank({ rankExcl: [] }); toast('Todas las partidas vuelven a contar'); } catch { toast('📶 No se ha podido guardar'); } rankAdmin(); };
  document.querySelectorAll('#sheet [data-ra]').forEach(b => b.onclick = () => { const d = data.find(x => x.u.k === b.dataset.ra); if (d) rankPartidas(d, R); });
}
function rankPartidas(d, R) {
  const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const reps = [...d.reps].sort((a, b) => b.at - a.at), excl = new Set(R.excl);
  const draw = () => {
    const cuentan = reps.filter(r => r.at >= R.from && !excl.has(r.id)).length;
    $('#sheet').innerHTML = `<div class="rk"><h2>${esc(d.u.name)}</h2><p class="note" style="margin-top:-4px">${cuentan} de ${reps.length} partidas cuentan para el ranking</p>
      ${reps.length ? `<div class="rkl">${reps.map(r => { const g = GAMES.find(x => x.id === r.game) || { id: r.game, name: r.game }, antes = r.at < R.from, fuera = excl.has(r.id);
        return `<div class="rkr ${fuera || antes ? 'off' : ''}" style="cursor:default"><span class="gi">${gameIc(g.id)}</span><span class="tx"><b>${esc(g.name)}</b><small>${esc(df.format(new Date(r.at)))}${r.verdict ? ' · ' + esc(r.verdict) : ''}${antes ? ' · antes del reinicio' : ''}</small></span>${antes ? '' : `<button class="btn sm ${fuera ? '' : 'ghost rdel'}" data-x="${esc(r.id)}">${fuera ? 'Volver a contar' : 'Quitar'}</button>`}</div>`; }).join('')}</div>` : '<p class="note">Todavía no ha jugado ninguna partida.</p>'}
      <div class="acts">${reps.some(r => r.at >= R.from && !excl.has(r.id)) ? '<button class="btn ghost rdel" id="rpAll">Quitar todas sus partidas</button>' : ''}<button class="btn" id="rpBack">← Volver</button></div></div>`;
    document.querySelectorAll('#sheet [data-x]').forEach(b => b.onclick = async () => { const id = b.dataset.x; excl.has(id) ? excl.delete(id) : excl.add(id); b.disabled = true; try { await saveRank({ rankExcl: [...excl] }); R.excl = excl; sound('tap'); } catch { toast('📶 No se ha podido guardar'); } draw(); });
    if ($('#rpAll')) $('#rpAll').onclick = async () => { reps.forEach(r => r.at >= R.from && excl.add(r.id)); try { await saveRank({ rankExcl: [...excl] }); R.excl = excl; toast(`Partidas de ${d.u.name} fuera del ranking`); } catch { toast('📶 No se ha podido guardar'); } draw(); };
    $('#rpBack').onclick = rankAdmin;
  };
  draw();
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
      const ord = [...list.children].map(x => x.dataset.g); const all = [...ord, ...GAMES.map(g => g.id).filter(id => !ord.includes(id))]; ls.set('iqme.order.' + state.me.k, all); saveHome(); sound('star'); }
  };
  list.addEventListener('pointerup', end); list.addEventListener('pointercancel', end);
  list.addEventListener('click', e => { if (e.target.closest('.grip') || Date.now() - dragged < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
}
let hgN = 0; // reloj de arena: sale si algo tarda más de medio segundo
function waitFor(p, text = 'Cargando…', delay = 450) {
  hgN++; const t = setTimeout(() => { $('#hgwT').textContent = text; $('#hgw').classList.remove('hide'); }, delay);
  return Promise.resolve(p).finally(() => { clearTimeout(t); if (--hgN <= 0) { hgN = 0; $('#hgw').classList.add('hide'); } });
}
const IMGPACK = { puzle: 1, park: 1, solitario: 1, pelotas: 1, parejas: 1, oca: 1, parchis: 1, tetris: 1, candy: 1 }, imgDone = {};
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
  modal(`${docPic()}<h2 style="text-align:center">${esc(r.title)}</h2><div class="verdict">${esc(r.verdict)}</div><p>${esc(r.text)}</p><div class="smile">${esc(r.smile)}</div><div class="chips">${r.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div><div class="acts"><button class="btn" data-close>Gracias, doctor</button></div><p class="note">Guardado en «Mi psicólogo».</p>`,
    () => { const b = $('#grep'); b.classList.remove('glow'); });
}
const ICOF = { park: 'icono-atasco.webp', c4: 'icono-4enraya.webp', oca: 'icono-oca.webp', parejas: 'icono-parejas.webp', stroop: 'icono-colores.webp', reflex: 'icono-reflejos.webp', sudoku: 'icono-sudoku.webp', pelotas: 'icono-pelotas.webp', solitario: 'icono-solitario.webp', parchis: 'icono-parchis.webp', tetris: 'icono-tetris.webp', candy: 'icono-candy.webp', ingenio: 'icono-ingenio.webp', crucigrama: 'icono-crucigrama.webp', puzle: 'icono-puzle.webp', marcianos: 'icono-marcianos.webp' };
const gameIc = id => ICOF[id] ? `<img src="${IQI(ICOF[id])}" alt="">` : (ICONS[id] || '🎲');
const RF = { game: '', month: '', day: '' }; // filtros de «Mi psicólogo»
async function showReports() {
  show('reports'); $('#rlist').innerHTML = '<div class="empty">Abriendo tu expediente…</div>';
  let a = []; try { a = await waitFor(store.reports(state.me.k), 'Abriendo tu expediente…'); } catch {}
  if (!a.length) { $('#rlist').innerHTML = `<div class="empty">${docPic()}<p>Aún no hay informes.<br>Juega una partida y pulsa la bombilla cuando se ilumine.</p></div>`; return; }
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
      <label>📅 Día <small style="font-weight:700">(toca para elegir)</small><input type="date" id="rfD" value="${RF.day}"></label></div>
      <div class="rfrow2"><span id="rfN"></span><button class="btn sm ghost" id="rfX">Quitar filtros</button><button class="btn sm ghost rdel" id="rfDel">🗑️ Borrarlo todo</button></div></div><div id="rcards"></div>`;
  const draw = () => {
    const L = a.filter(r => (!RF.game || r.game === RF.game) && (!RF.month || dkey(r.at).startsWith(RF.month)) && (!RF.day || dkey(r.at) === RF.day));
    const on = RF.game || RF.month || RF.day;
    $('#rfN').textContent = on ? `${L.length} de ${a.length} informe${a.length === 1 ? '' : 's'}` : `${a.length} informe${a.length === 1 ? '' : 's'}`;
    $('#rfX').classList.toggle('hide', !on);
    $('#rcards').innerHTML = L.length ? L.map(r => { const g = GAMES.find(x => x.id === r.game) || { id: r.game, name: r.game || 'Juego', c: '#888' };
      return `<article class="rcard rbtn" role="button" tabindex="0" data-rid="${esc(r.id)}"><header><span class="ic" style="--c:${g.c}">${gameIc(g.id)}</span><div><h3>${esc(r.title)} · ${esc(r.verdict)}</h3><time>${esc(g.name)} · ${esc(df.format(new Date(r.at)))}</time></div></header><p>${esc(r.text)}</p><p class="smile">${esc(r.smile)}</p><div class="chips">${(r.chips || []).map(c => `<span>${esc(c)}</span>`).join('')}</div><div class="rgo">📤 Toca para enviarlo por WhatsApp o guardarlo</div></article>`; }).join('')
      : '<div class="empty"><p>No hay informes con estos filtros.</p></div>';
    $('#rcards').querySelectorAll('[data-rid]').forEach(el => el.onclick = () => { const r = a.find(x => x.id === el.dataset.rid); if (r) { sound('tap'); reportPop(r); } });
  };
  $('#rfG').onchange = e => { RF.game = e.target.value; draw(); };
  $('#rfM').onchange = e => { RF.month = e.target.value; if (RF.month && RF.day && !RF.day.startsWith(RF.month)) { RF.day = ''; $('#rfD').value = ''; } draw(); };
  $('#rfD').onchange = e => { RF.day = e.target.value; if (RF.day) { RF.month = ''; $('#rfM').value = ''; } draw(); };
  $('#rfX').onclick = () => { RF.game = RF.month = RF.day = ''; $('#rfG').value = $('#rfM').value = $('#rfD').value = ''; draw(); };
  $('#rfDel').onclick = () => {
    const close = modal(`<div style="text-align:center"><div style="font-size:46px">🗑️</div><h2>¿Borrar todos los informes?</h2><p class="note">Se borrarán los <b>${a.length}</b> informes de «Mi psicólogo» y empezarás de cero. <b>No se puede deshacer.</b><br>Tus partidas, niveles y récords no se tocan.</p><div class="acts"><button class="btn danger" id="rdY">Sí, borrarlo todo</button><button class="btn ghost" data-close>Cancelar</button></div></div>`);
    $('#rdY').onclick = async () => { $('#rdY').disabled = true; $('#rdY').textContent = 'Borrando…'; try { await store.clearReports(state.me.k); } catch {} close(); RF.game = RF.month = RF.day = ''; const b = $('[data-go=reports] .badge'); if (b) b.remove(); toast('🗑️ Tu psicólogo ha vaciado tu expediente: ¡a empezar de nuevo!'); showReports(); };
  };
  draw();
}
function showConfig() {
  show('config'); $('#who').textContent = state.me.name + (state.me.admin ? ' · 👑 administradora' : '');
  $('#store2').textContent = store.cloud ? 'Tus partidas e informes se guardan en la nube de IQMe: los verás desde cualquier dispositivo.' : 'Ahora mismo se guarda solo en este dispositivo.';
  $('#snd').classList.toggle('on', state.sound);
  $('#cThemeS').textContent = 'Ahora: ' + (state.skin === 'custom' ? 'Mi tema' : SKINS[state.skin]?.name || '');
  const h = homePrefs().hidden.length; $('#cGamesS').textContent = h ? `${h} escondido${h === 1 ? '' : 's'}` : 'Todos a la vista';
  $('#cIng').classList.toggle('hide', !state.me.admin); $('#cRank').classList.toggle('hide', !state.me.admin); $('#cMsgS').textContent = store.cloud ? 'Escribe a quien quieras' : 'Necesita internet'; updMsgBadge();
  $('#cPinS').textContent = ls.get('iqme.mypin.' + state.me.k, null) ? 'Ver o cambiar' : 'Cambiar el PIN'; tmrPaint();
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
    const r = makeReport(result, state.me.name, state.me.k); r.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); r.at = Date.now(); r.game = result.game;
    setReady(r);
    try { await store.addReport(state.me.k, r); } catch { toast('No he podido guardar el informe'); }
  },
  clearReport() { setReady(null); },
};

/* ---------- PANTALLA DE ESPERA ---------- */
async function building(name, isNew, work) {
  const steps = isNew ? ['Creando tu ficha de jugador', 'Afilando los lápices de colores', 'Preparando tus juegos', 'Abriendo tu psicólogo personal', 'Buscando tu dicho del día'] : ['Comprobando que eres tú', 'Recogiendo tus partidas', 'Despertando a IQMe', 'Buscando tu dicho del día'];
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
        await store.setP(k, p); await store.db.auth.setPw?.(pw).catch(() => {}); await ensureKeys(pw, true).catch(() => {}); state.adminPw = pw; ls.set('iqme.mypin.' + k, pin); await saveSecret(k, p.name, pin).catch(() => {});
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
    state.me = { name: p.name, k, admin: k === ADMIN.k }; ls.set('iqme.last', { name: p.name, k }); ls.set('iqme.mypin.' + k, pass); active();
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
  else if (t.dataset.skin && t.classList.contains('skin')) { setSkin(t.dataset.skin); api.setProg('theme', { skin: state.skin, custom: state.custom }); renderSkins(); sound('star'); if (t.dataset.skin === 'custom') setTimeout(() => $('#editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80); }
  else if (t.id === 'sayN') { e.stopPropagation(); showSaying(true); sound('tap'); }
  else if (t.id === 'cTheme') themesModal();
  else if (t.id === 'cPin') pinModal();
  else if (t.id === 'cGames') gamesModal();
  else if (t.id === 'cIng') ingenioAdmin();
  else if (t.id === 'cRank') rankAdmin();
  else if (t.id === 'cMsg') mensajes();
  else if (t.id === 'cMan') manual();
  else if (t.id === 'cTimer' || t.id === 'tmrB') timerModal();
});
document.addEventListener('pointerdown', e => { const b = e.target.closest('.k3,.btn,.ib,.skin,.saying'); if (!b || b.disabled) return; sound('press'); try { navigator.vibrate && navigator.vibrate(8); } catch {} });
$('#gback').onclick = () => {
  if (!state.game?.busy?.()) return goHome();
  modal(`<div style="text-align:center"><div style="font-size:46px">🏳️</div><h2>¿Abandonas la partida?</h2><p class="note">Si sales ahora, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir jugando</button><button class="btn ghost" id="quitG">Abandonar</button></div></div>`);
  $('#quitG').onclick = () => { $('#modal').classList.add('hide'); goHome(); cheer('quit', 'Has abandonado la partida. ¡La próxima la terminas!'); };
};
$('#ghelp').onclick = showHelp;
$('#ver').addEventListener('click', () => state.me && showRanking());
$('#saying').addEventListener('click', async e => { if (e.target.closest('#sayN')) return; await copyTxt('«' + SAYINGS[sayI] + '» — IQMe'); sound('star'); const b = $('#saying'); b.classList.add('copied'); setTimeout(() => b.classList.remove('copied'), 1400); toast('📋 Dicho copiado'); });
$('#grep').onclick = () => state.report && showReport(state.report);
$('#snd').onclick = () => { state.sound = !state.sound; ls.set('iqme.sound', state.sound); $('#snd').classList.toggle('on', state.sound); sound('tap'); };
const DOS_DIAS = 2 * 24 * 3600 * 1000; // sin jugar 2 días seguidos: se cierra la sesión sola
const active = () => ls.set('iqme.act', Date.now());
function logout() { timerCancel(); ls.set('iqme.last', null); state.me = null; $('#lpass').value = ''; $('#lpw2L').classList.add('hide'); $('#lpw2').value = ''; show('login'); }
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
  const ok = ['icono-atasco.webp|Atasco', 'icono-sudoku.webp|Sudoku', 'icono-pelotas.webp|Pelotas', 'icono-colores.webp|Colores locos', 'icono-reflejos.webp|Reflejos', 'icono-4enraya.webp|4 en raya contra IQMe', 'icono-oca.webp|La Oca contra IQMe', 'icono-parejas.webp|Parejas sola o contra IQMe', 'icono-solitario.webp|Solitario', 'icono-parchis.webp|Parchís con IQMe o en el móvil', 'icono-tetris.webp|Tetris', 'icono-candy.webp|Candy Crash', 'icono-ingenio.webp|Reto de ingenio', 'icono-crucigrama.webp|Crucigrama', 'icono-puzle.webp|Puzle sola o a dos en el móvil', 'icono-marcianos.webp|Marcianitos'];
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
