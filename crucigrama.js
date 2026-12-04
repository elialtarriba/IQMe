// IQMe · CRUCIGRAMA: arrastra cada letra a su casilla; si es la buena, hace clic y se queda encajada
import { PALABRAS } from './crucigrama-palabras.js';
const PET = '#1d5f63', OCRE = '#d9a441', INK = '#2c3b3c';
const TIERS = [
  { k: 'facil', t: 'Fácil', d: '6 palabras cortas y fáciles', n: 6, from: ['facil'], W: 9, H: 9 },
  { k: 'medio', t: 'Intermedio', d: '7 palabras de todo un poco', n: 7, from: ['medio', 'facil'], W: 10, H: 11 },
  { k: 'experto', t: 'Experto', d: '8 palabras largas y pistas más difíciles', n: 8, from: ['experto', 'medio'], W: 10, H: 12 },
];
const KB = ['ABCDEFGHI', 'JKLMNÑOPQ', 'RSTUVWXYZ'];
const fmt = s => { s = Math.floor(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- generador ---------- */
function generar(tier) {
  const pool = tier.from.flatMap((k, i) => PALABRAS[k].filter(p => p.w.length <= Math.max(tier.W, tier.H) && (i === 0 || p.w.length >= 5)));
  let mejor = null;
  for (let intento = 0; intento < 80; intento++) {
    const ws = shuffle(pool).slice(0, tier.n + 8).sort((a, b) => b.w.length - a.w.length + (Math.random() - .5) * 3);
    const G = new Map(), puestas = [], key = (x, y) => x + ',' + y;
    const caja = () => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const k of G.keys()) { const [x, y] = k.split(',').map(Number); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return { x0, y0, x1, y1 }; };
    const prueba = (w, x, y, d) => {
      const dx = d === 'h' ? 1 : 0, dy = 1 - dx; let cruces = 0;
      if (G.has(key(x - dx, y - dy)) || G.has(key(x + dx * w.length, y + dy * w.length))) return -1;
      for (let i = 0; i < w.length; i++) {
        const cx = x + dx * i, cy = y + dy * i, c = G.get(key(cx, cy));
        if (c) { if (c.ch !== w[i] || c.dirs.has(d)) return -1; cruces++; }
        else if (G.has(key(cx + dy, cy + dx)) || G.has(key(cx - dy, cy - dx))) return -1;
      }
      const b = caja(); const nx0 = Math.min(b.x0, x), ny0 = Math.min(b.y0, y), nx1 = Math.max(b.x1, x + dx * (w.length - 1)), ny1 = Math.max(b.y1, y + dy * (w.length - 1));
      if (nx1 - nx0 + 1 > tier.W || ny1 - ny0 + 1 > tier.H) return -1;
      return cruces;
    };
    const poner = (p, x, y, d) => { const dx = d === 'h' ? 1 : 0, dy = 1 - dx; for (let i = 0; i < p.w.length; i++) { const k = key(x + dx * i, y + dy * i), c = G.get(k) || { ch: p.w[i], dirs: new Set() }; c.dirs.add(d); G.set(k, c); } puestas.push({ ...p, x, y, d }); };
    for (const p of ws) {
      if (puestas.length >= tier.n) break; const w = [...p.w];
      if (!puestas.length) { poner(p, 0, 0, Math.random() < .5 ? 'h' : 'v'); continue; }
      let best = null;
      for (const [k, c] of G) { const [cx, cy] = k.split(',').map(Number);
        for (let i = 0; i < w.length; i++) if (w[i] === c.ch) for (const d of ['h', 'v']) { if (c.dirs.has(d)) continue; const x = d === 'h' ? cx - i : cx, y = d === 'v' ? cy - i : cy, s = prueba(w, x, y, d); if (s > 0) { const sc = s * 10 + Math.random() * 4; if (!best || sc > best.sc) best = { x, y, d, sc }; } } }
      if (best) poner({ ...p, w }, best.x, best.y, best.d);
    }
    if (puestas.length < tier.n) continue;
    const b = caja(), cruces = [...G.values()].filter(c => c.dirs.size > 1).length, area = (b.x1 - b.x0 + 1) * (b.y1 - b.y0 + 1);
    const sc = cruces * 30 - area;
    if (!mejor || sc > mejor.sc) mejor = { sc, b, puestas: puestas.map(p => ({ ...p, w: typeof p.w === 'string' ? [...p.w] : p.w, x: p.x - b.x0, y: p.y - b.y0 })), W: b.x1 - b.x0 + 1, H: b.y1 - b.y0 + 1 };
    if (intento > 25 && mejor) break;
  }
  if (!mejor) return null;
  // numeración en orden de lectura
  const starts = [...new Set(mejor.puestas.map(p => p.y * 100 + p.x))].sort((a, b) => a - b);
  mejor.puestas.forEach(p => p.num = starts.indexOf(p.y * 100 + p.x) + 1);
  const cells = {}; mejor.puestas.forEach((p, wi) => p.w.forEach((ch, i) => { const x = p.x + (p.d === 'h' ? i : 0), y = p.y + (p.d === 'v' ? i : 0), k = x + ',' + y; cells[k] = cells[k] || { x, y, ch, words: [], got: false }; cells[k].words.push(wi); }));
  return { W: mejor.W, H: mejor.H, words: mejor.puestas, cells };
}

export const HELP = { title: 'Crucigrama', steps: [
  { t: 'Lee las pistas', d: 'Toca cualquier casilla y te sale la pista de su palabra. Si la casilla está en dos palabras, tócala dos veces seguidas para cambiar entre la horizontal y la vertical.', pic: 'icono-crucigrama.webp' },
  { t: 'Arrastra la letra', d: 'Coge una letra de abajo y llévala a su casilla. Si es la buena, hace «clic» y se queda encajada. Si no, vuelve a su sitio.', img: `<svg viewBox="0 0 220 130"><rect x="20" y="30" width="180" height="60" rx="12" fill="${PET}"/>${[0, 1, 2, 3].map(i => `<rect x="${34 + i * 40}" y="42" width="34" height="34" rx="6" fill="#fbf4e4"/>`).join('')}<text x="51" y="68" text-anchor="middle" font-size="22" font-weight="800" fill="${PET}">S</text><text x="91" y="68" text-anchor="middle" font-size="22" font-weight="800" fill="${PET}">O</text><rect x="150" y="92" width="34" height="34" rx="6" fill="#fbf4e4" stroke="${OCRE}" stroke-width="3"/><text x="167" y="117" text-anchor="middle" font-size="22" font-weight="800" fill="${PET}">L</text><path d="M160 92q-10-16-24-16" fill="none" stroke="${OCRE}" stroke-width="3" stroke-dasharray="5 4"/></svg>` },
  { t: 'También tocando', d: 'Si lo prefieres: toca una casilla y después la letra. El botón 💡 Pista te ayuda sin decirte ninguna letra: te recuerda la definición, cuántas letras y vocales tiene y lo que ya llevas.', img: `<svg viewBox="0 0 220 130"><text x="110" y="78" text-anchor="middle" font-size="40">⏱ 💡 🏆</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .cw{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;user-select:none;-webkit-user-select:none}
  .cw .top{display:flex;gap:5px;justify-content:center;flex-wrap:wrap;padding:10px 10px 6px}
  .cw .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:3px 9px;font-weight:800;font-size:13px;white-space:nowrap}
  .cw .pill.lv{background:${PET};color:#fff;border-color:transparent}.cw button.pill{cursor:pointer}.cw .pill.tm{font:800 16px var(--fh);color:${PET}}
  .cw .clue{width:min(480px,calc(100% - 20px));min-height:48px;background:#fbf4e4;border:2px solid #e2d2b4;border-radius:16px;padding:8px 12px;font-size:15.5px;color:${INK};display:flex;align-items:center;gap:8px;box-shadow:0 3px 0 #e2d2b4;transition:background .3s}
  .cw .clue b{font:800 15px var(--fh);color:#fff;background:${PET};border-radius:10px;padding:2px 8px;white-space:nowrap}.cw .clue.pulse{background:#fff1c9}
  .cw .scroll{flex:1;min-height:0;width:100%;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 10px 14px}
  .cw .board{position:relative;background:${PET};border-radius:20px;padding:10px;box-shadow:inset 0 0 0 3px #134447,inset 0 0 0 6px ${OCRE}66,0 6px 0 #0e3a3c,0 10px 18px #0e3a3c40;touch-action:none}
  .cw .gr{position:relative}
  .cw .c{position:absolute;border-radius:7px;background:#fbf4e4;box-shadow:inset 0 -3px 0 #e1cfae,0 2px 0 #0e3a3c80;display:grid;place-items:center;font:800 var(--fz) var(--fh);color:${PET};transition:background .15s}
  .cw .c i{position:absolute;left:3px;top:1px;font:800 calc(var(--fz)*.42) var(--fb);font-style:normal;color:#8a6c4d}
  .cw .c.w{background:#fde9b8}.cw .c.s{background:#ffd77a;box-shadow:inset 0 0 0 3px ${OCRE},inset 0 -3px 0 #e1cfae}.cw .c.drop{background:#ffe9a8;transform:scale(1.08)}
  .cw .c.got{animation:cwsnap .28s}@keyframes cwsnap{0%{transform:scale(1.35)}60%{transform:scale(.92)}100%{transform:scale(1)}}
  .cw .c.no{animation:cwno .3s}@keyframes cwno{25%{transform:translateX(-4px);background:#f7c9bd}75%{transform:translateX(4px);background:#f7c9bd}}
  .cw .lists{width:min(480px,100%);display:grid;grid-template-columns:1fr 1fr;gap:10px;background:#fbf6ea;border:2px dashed #e2c995;border-radius:18px;padding:12px}
  .cw .lists h4{font:800 16px var(--fh);color:${PET};margin:0 0 4px}.cw .lists p{margin:0 0 6px;font-size:14px;line-height:1.3;color:${INK};cursor:pointer;border-radius:8px;padding:2px 4px}
  .cw .lists p b{color:${PET}}.cw .lists p small{color:#8a6c4d}.cw .lists p.done{text-decoration:line-through;opacity:.5}.cw .lists p.on{background:#fde9b8}
  .cw .kb{width:100%;background:linear-gradient(#e9dcc2,#dccaa6);border-top:2px solid #cdb68c;padding:8px 6px calc(8px + env(safe-area-inset-bottom));display:grid;gap:6px;touch-action:none}
  .cw .kr{display:grid;grid-template-columns:repeat(9,1fr);gap:5px;max-width:480px;margin:0 auto;width:100%}
  .cw .k{height:46px;border-radius:10px;background:#fbf4e4;box-shadow:inset 0 -3px 0 #e1cfae,0 3px 0 #b39566;font:800 22px var(--fh);color:${PET};display:grid;place-items:center;cursor:grab;touch-action:none}
  .cw .k:active{transform:translateY(2px);box-shadow:inset 0 -2px 0 #e1cfae,0 1px 0 #b39566}
  .cw .fly{position:fixed;z-index:90;pointer-events:none;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:10px;background:#fbf4e4;box-shadow:0 10px 18px #0e3a3c60,inset 0 0 0 3px ${OCRE};font:800 26px var(--fh);color:${PET};display:grid;place-items:center;transform:scale(1.1)}
  .cw .fly.back{transition:left .25s,top .25s,opacity .25s;opacity:0}
  .cw .bub{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:20;width:min(320px,90%);background:#fffaf0;border:3px solid ${OCRE};border-radius:18px;padding:12px 14px;box-shadow:0 10px 24px #0e3a3c50;font-size:17px;line-height:1.35;color:${INK};text-align:center;animation:cwbub .25s}
  .cw .bub b{display:block;font:800 15px var(--fh);color:${PET};margin-bottom:4px}@keyframes cwbub{from{transform:translateX(-50%) scale(.8);opacity:0}}
  .cw .menu{width:min(460px,100%);display:grid;gap:12px;overflow:auto;padding:12px 10px 20px}
  .cw .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .cw .opt h3{font-size:19px}.cw .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .cw .hero{width:120px;height:120px;border-radius:24px;margin:0 auto;display:block;box-shadow:var(--sh)}
  .cw .tier{display:flex;align-items:center;gap:12px;text-align:left;background:#fbf4e4;border:2px solid #d9c6a2;border-radius:16px;padding:10px 14px;box-shadow:0 5px 0 #c9b28a;cursor:pointer}
  .cw .tier:active{transform:translateY(4px);box-shadow:0 1px 0 #c9b28a}
  .cw .tier b{font:800 19px var(--fh);color:${INK}}.cw .tier small{display:block;color:#8a6c4d;font-weight:800}.cw .tier em{margin-left:auto;font-style:normal;font-weight:800;color:${PET};white-space:nowrap}
  .cws .score{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cws .score div{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:6px 4px;text-align:center;box-shadow:0 3px 0 var(--line)}
  .cws .score b{display:block;font:800 24px/1.1 var(--fh);color:${PET}}.cws .score small{font-weight:800;color:var(--soft);font-size:12px}
  </style><div class="cw" id="cw"></div>`;
  const box = root.querySelector('#cw');
  let prog = {}, tier = TIERS[0], Z = null, sel = null, dir = 'h', t0 = 0, tick = 0, done = false, errs = 0, hints = 0, s = 34, lastTap = { k: null, t: 0 };

  function menu() {
    clearInterval(tick); Z = null; done = true;
    box.innerHTML = `<div class="menu"><div class="opt" style="text-align:center"><img class="hero" src="${IQI('icono-crucigrama.webp')}" alt=""><h3>Crucigrama</h3><p>Lee la pista y arrastra cada letra hasta su casilla. ¡El reloj corre!</p></div>
      <div class="opt"><h3>🎯 Elige nivel</h3>${TIERS.map((t, i) => `<button class="tier" data-go="${i}"><span><b>${t.t}</b><small>${t.d}</small></span><em>${prog.best?.[t.k] ? '🏆 ' + fmt(prog.best[t.k]) : '›'}</em></button>`).join('')}</div>
      <div class="opt"><h3>🏆 Mis tiempos</h3><button class="btn ghost" data-a="hist">Ver el histórico</button></div></div>`;
  }
  function start(i) {
    tier = TIERS[i]; box.innerHTML = '<div class="empty" style="margin:auto">Preparando el crucigrama…</div>';
    setTimeout(() => {
      Z = generar(tier); if (!Z) { api.toast('No he podido montarlo, vuelvo a probar'); return start(i); }
      done = false; errs = hints = 0; t0 = Date.now(); sel = null; dir = 'h'; layout();
      const w0 = Z.words.find(w => w.num === 1); select(w0.x + ',' + w0.y, w0.d);
      clearInterval(tick); tick = setInterval(() => { const e = box.querySelector('#cwT'); if (e && !done) e.textContent = '⏱ ' + fmt((Date.now() - t0) / 1000); }, 500);
    }, 30);
  }
  function layout() {
    box.innerHTML = `<div class="top"><span class="pill lv">${tier.t}</span><span class="pill tm" id="cwT">⏱ 0:00</span><button class="pill" data-a="hint">💡 Pista</button><button class="pill" data-a="snd">${api.soundOn() ? '🔊' : '🔇'}</button><button class="pill" data-a="menu">Niveles</button></div>
      <div class="clue" id="cwC"></div>
      <div class="scroll"><div class="board" id="cwB"><div class="gr" id="cwG"></div></div><div class="lists" id="cwL"></div></div>
      <div class="kb">${KB.map(r => `<div class="kr">${[...r].map(ch => `<div class="k" data-k="${ch}">${ch}</div>`).join('')}</div>`).join('')}</div>`;
    size(); lists();
  }
  function size() {
    const sc = box.querySelector('.scroll'); if (!sc || !Z) return;
    s = Math.floor(Math.min((sc.clientWidth - 44) / Z.W, 46, Math.max(28, (sc.clientHeight - 40) / Z.H)));
    const g = box.querySelector('#cwG'); g.style.width = Z.W * s + 'px'; g.style.height = Z.H * s + 'px'; g.style.setProperty('--fz', Math.round(s * .58) + 'px');
    g.innerHTML = Object.entries(Z.cells).map(([k, c]) => { const n = Z.words.find(w => w.x === c.x && w.y === c.y)?.num; return `<div class="c" data-c="${k}" style="left:${c.x * s + 2}px;top:${c.y * s + 2}px;width:${s - 4}px;height:${s - 4}px">${n ? `<i>${n}</i>` : ''}<span>${c.got ? c.ch : ''}</span></div>`; }).join('');
    paint();
  }
  function lists() {
    const L = d => Z.words.filter(w => w.d === d).sort((a, b) => a.num - b.num).map(w => `<p data-w="${Z.words.indexOf(w)}" class="${wordDone(w) ? 'done' : ''}"><b>${w.num}.</b> ${w.c} <small>(${w.w.length})</small></p>`).join('');
    box.querySelector('#cwL').innerHTML = `<div><h4>➡️ Horizontales</h4>${L('h')}</div><div><h4>⬇️ Verticales</h4>${L('v')}</div>`;
  }
  const cellsOf = w => w.w.map((_, i) => (w.x + (w.d === 'h' ? i : 0)) + ',' + (w.y + (w.d === 'v' ? i : 0)));
  const wordDone = w => cellsOf(w).every(k => Z.cells[k].got);
  const curWord = () => { if (!sel) return null; const c = Z.cells[sel]; const ws = c.words.map(i => Z.words[i]); return ws.find(w => w.d === dir) || ws[0]; };
  function select(k, d) {
    sel = k; const c = Z.cells[k]; const ws = c.words.map(i => Z.words[i]);
    if (d) dir = d; if (!ws.some(w => w.d === dir)) dir = ws[0].d; paint();
  }
  function paint() {
    const w = curWord(), on = new Set(w ? cellsOf(w) : []);
    box.querySelectorAll('.c').forEach(e => { e.classList.toggle('w', on.has(e.dataset.c)); e.classList.toggle('s', e.dataset.c === sel); });
    const cl = box.querySelector('#cwC'); if (cl && w) cl.innerHTML = `<b>${w.num} ${w.d === 'h' ? '➡️' : '⬇️'}</b><span>${w.c} <small style="color:#8a6c4d">(${w.w.length})</small></span>`;
    box.querySelectorAll('#cwL p').forEach(p => p.classList.toggle('on', w && +p.dataset.w === Z.words.indexOf(w)));
  }
  function bubble() {
    const w = curWord(); if (!w) return; box.querySelector('.bub')?.remove();
    const b = document.createElement('div'); b.className = 'bub'; b.innerHTML = `<b>${w.num} · ${w.d === 'h' ? 'Horizontal ➡️' : 'Vertical ⬇️'} · ${w.w.length} letras</b>${w.c}`;
    box.querySelector('#cwB').appendChild(b); api.sound('tap'); setTimeout(() => b.remove(), 2600); b.onclick = () => b.remove();
    const cl = box.querySelector('#cwC'); cl.classList.add('pulse'); setTimeout(() => cl.classList.remove('pulse'), 600);
  }
  function nextEmpty() { // tras acertar, salta a la siguiente casilla vacía de la palabra
    const w = curWord(); if (!w) return; const ks = cellsOf(w), i = ks.indexOf(sel);
    const nx = [...ks.slice(i + 1), ...ks.slice(0, i)].find(k => !Z.cells[k].got);
    if (nx) select(nx, w.d); else { const other = Z.words.find(x => !wordDone(x)); if (other) select(cellsOf(other).find(k => !Z.cells[k].got), other.d); }
  }
  function tryLetter(k, ch, fromDrag) {
    const c = Z.cells[k]; if (!c || done) return false; const el = box.querySelector(`[data-c="${k}"]`);
    if (c.got) { if (c.ch !== ch) { api.sound('bump'); } return c.ch === ch; }
    if (c.ch === ch) {
      c.got = true; el.querySelector('span').textContent = ch; el.classList.remove('got'); void el.offsetWidth; el.classList.add('got'); api.sound('click');
      const finished = c.words.map(i => Z.words[i]).filter(wordDone); if (finished.length) { api.sound('star'); lists(); }
      if (!fromDrag || k === sel) nextEmpty(); else paint();
      if (Object.values(Z.cells).every(x => x.got)) win();
      return true;
    }
    errs++; api.sound('bump'); el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); return false;
  }
  function win() {
    done = true; clearInterval(tick); const secs = Math.round((Date.now() - t0) / 1000), prev = prog.best?.[tier.k], record = !prev || secs < prev;
    prog.best = prog.best || {}; if (record) prog.best[tier.k] = secs;
    prog.hist = [...(prog.hist || []), { lv: tier.k, secs, errs, hints, words: Z.words.length, at: Date.now() }].sort((a, b) => a.secs - b.secs).slice(0, 100); api.setProg('crucigrama', prog);
    api.finish({ game: 'crucigrama', level: tier.t, secs, errs, hints, words: Z.words.length, record });
    api.sound('win'); api.cheer('win', `¡Crucigrama completo en ${fmt(secs)}!`); api.fireworks(5000);
    setTimeout(() => {
      document.querySelector('.cheer')?.remove();
      api.modal(`<div style="text-align:center"><h2>¡Enhorabuena! 🎉</h2>${record ? `<p class="tagx ok" style="font-size:14px;display:inline-block">${prev ? '¡Nuevo récord en ' + tier.t + '!' : '¡Tu primer récord en ' + tier.t + '!'}</p>` : `<p class="note">Tu récord en ${tier.t}: ${fmt(prev)}</p>`}
        <div class="cws"><div class="score" style="margin:10px auto"><div><b>${fmt(secs)}</b><small>tiempo</small></div><div><b>${errs}</b><small>fallos</small></div><div><b>${hints}</b><small>pistas</small></div></div></div>
        <div class="acts"><button class="btn" data-close id="cwAgain">Otro crucigrama</button><button class="btn ghost" data-close id="cwMenu">Niveles</button></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      document.getElementById('cwAgain').onclick = () => start(TIERS.indexOf(tier)); document.getElementById('cwMenu').onclick = menu;
    }, 2200);
  }
  function history() {
    const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
    api.modal(`<h2>🏆 Mis tiempos · Crucigrama</h2>${TIERS.map(t => { const h = (prog.hist || []).filter(r => r.lv === t.k).slice(0, 5); return `<h3 style="margin:10px 0 4px">${t.t}</h3>${h.length ? h.map((r, i) => `<p style="margin:2px 0">${['🥇', '🥈', '🥉'][i] || '·'} <b>${fmt(r.secs)}</b> <small>· ${df.format(new Date(r.at))} · ${r.errs} fallos · ${r.hints} pistas</small></p>`).join('') : '<p class="note" style="text-align:left">Aún sin partidas.</p>'}`; }).join('')}<div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
  }

  /* ---------- tocar y arrastrar ---------- */
  let D = null, onMove, onUp;
  const cellAt = (x, y) => document.elementsFromPoint(x, y).map(e => e.closest?.('.c')).find(Boolean);
  function nearCells(x, y) { // casillas candidatas: bajo la letra que vuela, bajo el dedo y la más cercana
    const out = [cellAt(x, y - 26), cellAt(x, y)];
    let best = null, bd = 1e9; box.querySelectorAll('#cwG .c').forEach(c => { const r = c.getBoundingClientRect(), d = Math.min(Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - (y - 26)), Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y)); if (d < bd) { bd = d; best = c; } });
    if (best && bd < s * .75) out.push(best);
    return [...new Set(out.filter(Boolean))];
  }
  box.addEventListener('pointerdown', e => {
    if (done || !Z) return;
    const k = e.target.closest('.k');
    if (k) { e.preventDefault(); const f = document.createElement('div'); f.className = 'fly'; f.textContent = k.dataset.k; f.style.left = e.clientX + 'px'; f.style.top = (e.clientY - 26) + 'px'; document.body.appendChild(f); D = { ch: k.dataset.k, f, key: k, x0: e.clientX, y0: e.clientY, moved: false, over: null }; api.sound('pick'); return; }
    const c = e.target.closest('.c'); if (c) {
      const now = Date.now();
      if (lastTap.k === c.dataset.c && now - lastTap.t < 380) { const ws = Z.cells[c.dataset.c].words.map(i => Z.words[i]); if (ws.length > 1) dir = dir === 'h' ? 'v' : 'h'; select(c.dataset.c); bubble(); lastTap = { k: null, t: 0 }; return; }
      lastTap = { k: c.dataset.c, t: now }; select(c.dataset.c); bubble(); // un toque: sale la pista de su palabra
    }
  });
  addEventListener('pointermove', onMove = e => {
    if (!D) return; e.preventDefault?.(); D.f.style.left = e.clientX + 'px'; D.f.style.top = (e.clientY - 26) + 'px';
    if (Math.hypot(e.clientX - D.x0, e.clientY - D.y0) > 12) D.moved = true;
    D.cands = nearCells(e.clientX, e.clientY); const c = D.cands.find(x => !Z.cells[x.dataset.c].got) || D.cands[0] || null; if (D.over !== c) { D.over?.classList.remove('drop'); D.over = c; c?.classList.add('drop'); }
  });
  addEventListener('pointerup', onUp = e => {
    if (!D) return; const d = D; D = null; d.over?.classList.remove('drop');
    let ok = false;
    if (d.moved) { const cs = nearCells(e.clientX, e.clientY), hit = cs.find(c => { const z = Z.cells[c.dataset.c]; return z && !z.got && z.ch === d.ch; }); // si encaja en alguna de las casillas bajo el dedo, se queda
      if (hit) ok = tryLetter(hit.dataset.c, d.ch, true); else { const t = cs.find(c => !Z.cells[c.dataset.c].got); if (t) ok = tryLetter(t.dataset.c, d.ch, true); } }
    else if (!d.moved && sel) ok = tryLetter(sel, d.ch, false);
    if (ok) { d.f.remove(); return; }
    const r = d.key.getBoundingClientRect(); d.f.classList.add('back'); d.f.style.left = (r.left + r.width / 2) + 'px'; d.f.style.top = (r.top + r.height / 2) + 'px'; setTimeout(() => d.f.remove(), 260);
  });
  box.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) return start(+g.dataset.go);
    const p = e.target.closest('[data-w]'); if (p && Z) { const w = Z.words[+p.dataset.w]; select(cellsOf(w).find(k => !Z.cells[k].got) || cellsOf(w)[0], w.d); box.querySelector('#cwB').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'hist') return history();
    if (a === 'snd') { api.setSound(!api.soundOn()); e.target.closest('[data-a]').textContent = api.soundOn() ? '🔊' : '🔇'; return; }
    if (a === 'hint') { if (done || !Z) return; const w = curWord(); if (!w) return; hints++; // pista sin decir ninguna letra
      const pat = cellsOf(w).map(k => Z.cells[k].got ? Z.cells[k].ch : '_').join(' '), voc = w.w.filter(c => 'AEIOU'.includes(c)).length, cruces = cellsOf(w).filter(k => Z.cells[k].words.length > 1 && !Z.cells[k].got).length;
      box.querySelector('.bub')?.remove(); const b = document.createElement('div'); b.className = 'bub';
      b.innerHTML = `<b>💡 Pista · ${w.num} ${w.d === 'h' ? 'Horizontal ➡️' : 'Vertical ⬇️'}</b>${w.c}<div style="font:800 22px var(--fh);letter-spacing:3px;color:${PET};margin:6px 0">${pat}</div><small style="color:#8a6c4d">${w.w.length} letras · ${voc} vocal${voc === 1 ? '' : 'es'}${cruces ? ` · ${cruces} casilla${cruces === 1 ? '' : 's'} se cruza${cruces === 1 ? '' : 'n'} con otra palabra: resuélvela antes` : ''}</small>`;
      box.querySelector('#cwB').appendChild(b); api.sound('tap'); setTimeout(() => b.remove(), 5000); b.onclick = () => b.remove(); return; }
    if (a === 'menu') { if (!done && Z && Object.values(Z.cells).some(c => c.got)) { api.modal(`<h2>¿Dejar el crucigrama?</h2><p>Si vuelves a los niveles, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close id="cwQ">Sí, dejarlo</button><button class="btn ghost" data-close>Seguir jugando</button></div>`); document.getElementById('cwQ').onclick = () => { api.cheer('quit', 'Has dejado el crucigrama. ¡El próximo lo terminas!'); menu(); }; return; } menu(); }
  });
  if (location.hostname === 'localhost') window.__cw = () => Z; // solo para pruebas
  const onR = () => { if (Z && !done) size(); }; addEventListener('resize', onR);
  (async () => { prog = (await api.getProg('crucigrama')) || {}; menu(); })();
  return { busy: () => !!(Z && !done && Object.values(Z.cells).some(c => c.got)), unmount() { clearInterval(tick); D?.f.remove(); removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); removeEventListener('resize', onR); } };
}
