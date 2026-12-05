// IQMe · SUDOKU: tres niveles, partidas nuevas cada vez, notas en Intermedio y Avanzado
const LV = { facil: { t: 'Fácil', holes: 38, notes: false }, medio: { t: 'Intermedio', holes: 48, notes: true }, dificil: { t: 'Avanzado', holes: 56, notes: true } };
const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
const mini = (cells) => `<rect x="25" y="8" width="60" height="60" rx="5" fill="#fbf1df" stroke="#4a3426" stroke-width="2"/><path d="M45 8v60M65 8v60M25 28h60M25 48h60" stroke="#4a3426" stroke-width="1.3"/>${cells}`;
const T = (x, y, t, c = '#3b2a1e', s = 15) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${c}" font-family="sans-serif">${t}</text>`;
export const HELP = { title: 'Sudoku', steps: [
  { t: 'Del 1 al 9, sin repetir', d: 'Cada fila, cada columna y cada cuadro de 3×3 lleva los números del 1 al 9.', pic: 'icono-sudoku.webp' },
  { t: 'Toca y escribe', d: 'Toca una casilla vacía y luego un número. Si no va ahí, sale en rojo.', img: `<svg viewBox="0 0 220 130"><rect x="62" y="12" width="96" height="96" rx="8" fill="#fbf1df" stroke="#4a3426" stroke-width="3"/><path d="M94 12v96M126 12v96M62 44h96M62 76h96" stroke="#4a3426" stroke-width="1.6"/><rect x="95" y="45" width="30" height="30" fill="#9fcfe0"/>${T(110, 68, '7', '#064456', 24)}${T(78, 36, '2')}${T(142, 100, '8')}${'<path d="M146 124c-7-12-4-23 6-31l2 13 9-6c5 8 3 19-4 25z" fill="#f2c9a5" stroke="#4a3426" stroke-width="2.4" stroke-linejoin="round"/>'}</svg>` },
  { t: 'O arrástralo 👆', d: 'También puedes coger un número de abajo, llevarlo hasta su casilla y soltarlo: encaja con un clic.', img: `<svg viewBox="0 0 220 130"><rect x="62" y="12" width="96" height="96" rx="8" fill="#fbf1df" stroke="#4a3426" stroke-width="3"/><path d="M94 12v96M126 12v96M62 44h96M62 76h96" stroke="#4a3426" stroke-width="1.6"/><rect x="95" y="45" width="30" height="30" fill="#bfe3b4" stroke="#2fa84f" stroke-width="3"/><rect x="150" y="80" width="34" height="34" rx="8" fill="#fbe8c6" stroke="#d9bf93" stroke-width="2"/>${T(167, 104, '5', '#3b2a1e', 20)}<path d="M150 88 Q 135 70 125 62" stroke="#4a3426" stroke-width="2" stroke-dasharray="4 4" fill="none"/></svg>` },
  { t: 'Notas ✏️', d: 'En Intermedio y Avanzado, activa Notas para apuntar en pequeño los números posibles.', img: `<svg viewBox="0 0 220 130"><rect x="68" y="14" width="84" height="84" rx="10" fill="#fbf1df" stroke="#4a3426" stroke-width="3"/>${T(84, 36, '1', '#7a6450', 16)}${T(136, 36, '3', '#7a6450', 16)}${T(84, 90, '7', '#7a6450', 16)}${T(136, 90, '9', '#7a6450', 16)}</svg>` },
] };

/* ---------- generador ---------- */
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ok = (g, i, v) => { const r = i / 9 | 0, c = i % 9, br = r - r % 3, bc = c - c % 3; for (let k = 0; k < 9; k++) { if (g[r * 9 + k] === v || g[k * 9 + c] === v || g[(br + (k / 3 | 0)) * 9 + bc + k % 3] === v) return false; } return true; };
function fill(g) { const i = g.indexOf(0); if (i < 0) return true; for (const v of shuf([1, 2, 3, 4, 5, 6, 7, 8, 9])) { if (ok(g, i, v)) { g[i] = v; if (fill(g)) return true; g[i] = 0; } } return false; }
function count(g, lim = 2) { // número de soluciones (hasta lim)
  let best = -1, bc = 10; for (let i = 0; i < 81; i++) if (!g[i]) { let n = 0; for (let v = 1; v <= 9; v++) if (ok(g, i, v)) n++; if (n < bc) { bc = n; best = i; if (n < 2) break; } }
  if (best < 0) return 1; let s = 0; for (let v = 1; v <= 9 && s < lim; v++) if (ok(g, best, v)) { g[best] = v; s += count(g, lim - s); g[best] = 0; } return s;
}
function make(holes) {
  const sol = Array(81).fill(0); fill(sol); const p = sol.slice(); let removed = 0;
  for (const i of shuf([...Array(81).keys()])) { if (removed >= holes) break; const keep = p[i]; p[i] = 0; if (count(p.slice()) !== 1) p[i] = keep; else removed++; }
  return { sol, puz: p };
}

export function mount(root, api) {
  root.innerHTML = `<style>
  .sd{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px 10px calc(14px + env(safe-area-inset-bottom))}
  .sd .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:6px}
  .sd .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .sd .opt h3{font-size:19px}.sd .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .sd .seg{display:flex;gap:8px;flex-wrap:wrap;width:min(460px,100%)}.sd .seg .btn{flex:1}
  .sd .top{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .sd .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 12px;font-weight:800;font-size:14px;white-space:nowrap}
  .sd .g{--z:min(calc((100vw - 28px)/9),calc((100dvh - 330px)/9),50px);display:grid;grid-template-columns:repeat(9,var(--z));grid-template-rows:repeat(9,var(--z));background:#4a3426;border:3px solid #4a3426;border-radius:12px;overflow:hidden;gap:1px;box-shadow:0 6px 0 #c9a774,0 12px 24px #6b4a2233}
  .sd .k{background:#fbf1df;display:grid;place-items:center;font:800 calc(var(--z)*.56)/1 var(--fh);color:#3b2a1e;position:relative;cursor:pointer;-webkit-user-select:none;user-select:none}
  .sd .k.c2{margin-right:2px}.sd .k.r2{margin-bottom:2px}
  .sd .k.giv{background:#f1e2c4}
  .sd .k.u{color:var(--acc)}.sd .k.bad{color:#d8342c;background:#fbe0d8}
  .sd .k.same{background:#cfe7e6}.sd .k.zone{background:#f6ead2}.sd .k.giv.zone{background:#ead8b5}.sd .k.sel{background:#9fcfe0!important}
  .sd .k .n{position:absolute;inset:1px;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);font:700 calc(var(--z)*.22)/1 var(--fb);color:#7a6450}
  .sd .k .n i{font-style:normal;display:grid;place-items:center}
  .sd .k.pop{animation:sdpop .35s}@keyframes sdpop{50%{transform:scale(1.18)}}
  .sd .pad{display:grid;grid-template-columns:repeat(9,1fr);gap:5px;width:min(460px,100%)}
  .sd .pad button{aspect-ratio:.85;border-radius:12px;background:#fbe8c6;border:2px solid #d9bf93;box-shadow:0 4px 0 #c9a774;font:800 22px var(--fh);color:#3b2a1e;position:relative}
  .sd .pad button:active{transform:translateY(3px);box-shadow:0 1px 0 #c9a774}
  .sd .pad button[disabled]{opacity:.3}
  .sd .pad button{touch-action:none;cursor:grab}
  .sd .pad button.lift{opacity:.45}
  .sdGhost{position:fixed;z-index:999;pointer-events:none;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:14px;background:#fbe8c6;border:2px solid #d9bf93;box-shadow:0 10px 22px #6b4a2266;display:grid;place-items:center;font:800 30px var(--fh);color:#3b2a1e;transform:scale(1.08) rotate(-4deg)}
  .sd .k.drop{background:#bfe3b4!important;outline:3px solid #2fa84f;outline-offset:-3px;z-index:1}
  .sd .k.drop.no{background:#f3d2cb!important;outline-color:#d6453d}
  .sd .pad small{position:absolute;bottom:1px;right:4px;font-size:10px;color:#8a6c4d}
  .sd .tools{display:flex;gap:8px;width:min(460px,100%)}.sd .tools .btn{flex:1;font-size:14px;padding:6px 8px}
  .sd .tools .btn.on{background:var(--acc);color:var(--onacc)}
  .sdw .big{font:800 52px/1 var(--fh);color:var(--acc);margin:6px 0 2px}.sdw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0}
  .sdw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.sdw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.sdw .st b{display:block;font:800 22px var(--fh);color:var(--acc)}.sdw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .sdh .hist{display:grid;gap:8px;margin:8px 0}.sdh .hist div{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:8px 10px}
  .sdh .hist div.top1{background:#fff1c9;border-color:#e3bd5c}.sdh .hist i{font-style:normal;font:800 18px var(--fh);text-align:center}.sdh .hist small{display:block;color:var(--soft);font-weight:700;font-size:12.5px}.sdh .hist strong{font:800 20px var(--fh);color:var(--acc)}
  .sdh .seg button.on{background:var(--acc);color:var(--onacc)}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="sd" id="sd"></div>`;
  const box = root.querySelector('#sd'), key = 'iqme.sudoku.' + api.me.k;
  let G = null, tick, prog = { hist: [], best: {} };
  (async () => { const p = await api.getProg('sudoku'); if (p && p.hist) prog = Object.assign({ hist: [], best: {} }, p); if (box.querySelector('.menu')) menu(); })();
  const mmss = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  const DF = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const save = () => { try { localStorage.setItem(key, JSON.stringify(G)); } catch {} };
  const load = () => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };

  function menu() {
    clearInterval(tick); api.clearReport(); const saved = load();
    box.innerHTML = `<div class="menu">${saved && !saved.done ? `<div class="opt"><h3>▶️ Seguir la partida</h3><p>Tienes un sudoku ${LV[saved.lv].t.toLowerCase()} a medias.</p><button class="btn" data-cont>Continuar</button></div>` : ''}
      <div class="opt"><h3>🧩 Sudoku nuevo</h3><p>Cada partida es distinta. Elige nivel:</p><div class="seg">${Object.entries(LV).map(([k, v], i) => `<button class="btn sm ${i ? 'ghost' : ''}" data-lv="${k}">${v.t}</button>`).join('')}</div><p class="note" style="text-align:left">Intermedio y Avanzado incluyen ✏️ Notas para apuntar posibles números.</p></div>
      <div class="opt"><h3>🏆 Mis tiempos</h3><p>${prog.hist.length ? `Has resuelto ${prog.hist.length} sudoku${prog.hist.length === 1 ? '' : 's'}.` : 'Aún no has terminado ninguno. ¡A por el primero!'}</p><button class="btn ghost" data-histo>Ver mis tiempos</button></div></div>`;
  }
  function start(lv) {
    box.innerHTML = '<div class="empty">Preparando un sudoku nuevo…</div>';
    setTimeout(() => { const { sol, puz } = make(LV[lv].holes); G = { lv, sol, giv: puz.map(v => !!v), val: puz.slice(), notes: Array.from({ length: 81 }, () => []), sel: -1, errs: 0, hints: 0, noteUses: 0, secs: 0, hist: [], noteMode: false, done: false }; save(); play(); }, 30);
  }
  function play() {
    api.clearReport(); clearInterval(tick); tick = setInterval(() => { if (!G.done && document.visibilityState === 'visible') { G.secs++; const t = box.querySelector('#sdT'); if (t) t.textContent = clock(); if (G.secs % 10 === 0) save(); } }, 1000);
    render();
  }
  const clock = () => `${Math.floor(G.secs / 60)}:${String(G.secs % 60).padStart(2, '0')}`;
  function render() {
    const s = G.sel, sv = s >= 0 ? G.val[s] : 0, rs = s / 9 | 0, cs = s % 9, left = G.val.filter((v, i) => v !== G.sol[i]).length;
    const cnt = n => G.val.filter((v, i) => v === n && v === G.sol[i]).length;
    box.innerHTML = `<div class="top"><span class="pill">${LV[G.lv].t}</span><span class="pill">⏱ <b id="sdT">${clock()}</b></span><span class="pill">❌ ${G.errs}</span><span class="pill">Faltan ${left}</span></div>
      <div class="g">${G.val.map((v, i) => { const r = i / 9 | 0, c = i % 9, zone = s >= 0 && (r === rs || c === cs || ((r / 3 | 0) === (rs / 3 | 0) && (c / 3 | 0) === (cs / 3 | 0)));
        const cls = ['k', G.giv[i] ? 'giv' : v ? (v === G.sol[i] ? 'u' : 'bad') : '', c === 2 || c === 5 ? 'c2' : '', r === 2 || r === 5 ? 'r2' : '', i === s ? 'sel' : sv && v === sv ? 'same' : zone ? 'zone' : ''].join(' ');
        return `<div class="${cls}" data-i="${i}">${v || (G.notes[i].length ? `<span class="n">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<i>${G.notes[i].includes(n) ? n : ''}</i>`).join('')}</span>` : '')}</div>`; }).join('')}</div>
      <div class="tools">${LV[G.lv].notes ? `<button class="btn ghost ${G.noteMode ? 'on' : ''}" data-t="notes">✏️ Notas ${G.noteMode ? 'ON' : 'OFF'}</button>` : ''}<button class="btn ghost" data-t="del">⌫ Borrar</button><button class="btn ghost" data-t="undo">↶ Deshacer</button><button class="btn ghost" data-t="hint">💡 Pista</button></div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}" ${cnt(n) >= 9 ? 'disabled' : ''}>${n}<small>${9 - cnt(n)}</small></button>`).join('')}</div>
      <div class="seg"><button class="btn ghost sm" data-menu>Menú</button></div>`;
  }
  function put(n, drag) {
    const i = G.sel; if (i < 0 || G.giv[i] || G.done) return;
    if (G.noteMode && LV[G.lv].notes) { if (G.val[i]) return; G.hist.push([i, G.val[i], G.notes[i].slice()]); const a = G.notes[i]; a.includes(n) ? a.splice(a.indexOf(n), 1) : a.push(n); G.noteUses++; api.sound('tap'); }
    else {
      if (G.val[i] === n) return; G.hist.push([i, G.val[i], G.notes[i].slice()]); G.val[i] = n; G.notes[i] = [];
      if (n !== G.sol[i]) { G.errs++; api.sound('bump'); }
      else { api.sound(drag ? 'click' : 'drop'); const r = i / 9 | 0, c = i % 9; for (let k = 0; k < 81; k++) { const rr = k / 9 | 0, cc = k % 9; if (rr === r || cc === c || ((rr / 3 | 0) === (r / 3 | 0) && (cc / 3 | 0) === (c / 3 | 0))) G.notes[k] = G.notes[k].filter(x => x !== n); } }
    }
    save(); render(); box.querySelector(`[data-i="${i}"]`)?.classList.add('pop');
    if (G.val.every((v, k) => v === G.sol[k])) win();
  }
  function win() {
    G.done = true; save(); clearInterval(tick); api.sound('win'); api.cheer('win', '¡Sudoku resuelto!');
    api.finish({ game: 'sudoku', lv: G.lv, level: LV[G.lv].t, secs: G.secs, errs: G.errs, hints: G.hints, notes: G.noteUses });
    const prev = prog.best[G.lv], record = !prev || G.secs < prev, nLv = prog.hist.filter(h => h.lv === G.lv).length + 1;
    prog.best[G.lv] = Math.min(prev || 1e9, G.secs);
    prog.hist = [...prog.hist, { lv: G.lv, secs: G.secs, errs: G.errs, hints: G.hints, at: Date.now() }].slice(-300);
    api.setProg('sudoku', prog);
    const txt = `🧩 ¡He resuelto un sudoku ${LV[G.lv].t} de IQMe en ${clock()}${G.errs ? ` con ${G.errs} error${G.errs === 1 ? '' : 'es'}` : ' sin ningún error'}! ¿Lo mejoras? https://elialtarriba.github.io/IQMe/`;
    setTimeout(() => {
      api.modal(`<div class="sdw" style="text-align:center"><h2>🎆 ¡Enhorabuena! 🎆</h2><p style="margin:0">Has resuelto el sudoku <b>${LV[G.lv].t}</b> en</p><div class="big">${clock()}</div>
        ${record ? `<div class="rec">🏆 ${prev ? `¡Nuevo récord! Antes: ${mmss(prev)}` : '¡Tu primer récord en este nivel!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord en ${LV[G.lv].t}: <b>${mmss(prev)}</b></p>`}
        <div class="st"><div><b>${G.errs}</b><small>errores</small></div><div><b>${G.hints}</b><small>pistas</small></div><div><b>${nLv}º</b><small>sudoku ${LV[G.lv].t.toLowerCase()}</small></div></div>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>Compartir por WhatsApp</a></div>
        <div class="acts"><button class="btn" data-close id="sdAgain">Otro igual</button><button class="btn ghost" id="sdHist">🏆 Mis tiempos</button><button class="btn ghost" data-close id="sdMenu">Menú</button></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      document.getElementById('sdAgain').onclick = () => start(G.lv); document.getElementById('sdMenu').onclick = menu; document.getElementById('sdHist').onclick = () => histo(G.lv);
    }, 1200);
  }
  function histo(lv) {
    lv = lv || Object.keys(LV).find(k => prog.hist.some(h => h.lv === k)) || Object.keys(LV)[0];
    const L = prog.hist.filter(h => h.lv === lv).sort((a, b) => a.secs - b.secs || a.at - b.at);
    api.modal(`<div class="sdh"><h2>🏆 Mis tiempos de Sudoku</h2><div class="seg">${Object.entries(LV).map(([k, v]) => `<button class="btn sm ghost ${k === lv ? 'on' : ''}" data-hl="${k}">${v.t}</button>`).join('')}</div>
      ${L.length ? `<p class="note" style="text-align:left;margin:6px 0 0">Del más rápido al más lento · ${L.length} resuelto${L.length === 1 ? '' : 's'}</p><div class="hist">${L.slice(0, 50).map((h, i) => `<div class="${i ? '' : 'top1'}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i><span><b>${DF.format(h.at)}</b><small>${h.errs} error${h.errs === 1 ? '' : 'es'} · ${h.hints} pista${h.hints === 1 ? '' : 's'}</small></span><strong>${mmss(h.secs)}</strong></div>`).join('')}</div>` : `<p class="note">Todavía no has terminado ningún sudoku ${LV[lv].t.toLowerCase()}.</p>`}
      <div class="acts"><button class="btn" data-close>Cerrar</button></div></div>`);
    document.querySelectorAll('#sheet [data-hl]').forEach(b => b.onclick = () => histo(b.dataset.hl));
  }
  /* arrastrar un número desde el teclado hasta la casilla: encaja con un clic */
  let D = null, noClick = 0;
  const cellAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest && el.closest('.sd .k'); };
  const mark = k => { box.querySelectorAll('.k.drop').forEach(e => e.classList.remove('drop', 'no')); if (k) { k.classList.add('drop'); if (G.giv[+k.dataset.i]) k.classList.add('no'); } };
  box.addEventListener('pointerdown', e => {
    const b = e.target.closest('.pad [data-n]'); if (!b || b.disabled || !G || G.done) return;
    D = { n: +b.dataset.n, b, x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
  });
  addEventListener('pointermove', e => {
    if (!D || e.pointerId !== D.id) return;
    if (!D.on) { if (Math.hypot(e.clientX - D.x, e.clientY - D.y) < 8) return; D.on = true; D.b.classList.add('lift'); D.g = document.createElement('div'); D.g.className = 'sdGhost'; D.g.textContent = D.n; document.body.appendChild(D.g); api.sound('pick'); }
    e.preventDefault(); D.g.style.left = e.clientX + 'px'; D.g.style.top = (e.clientY - 34) + 'px';
    mark(cellAt(e.clientX, e.clientY - 34));
  }, { passive: false });
  const endDrag = e => {
    if (!D || (e && e.pointerId !== D.id)) return; const d = D; D = null;
    if (!d.on) return; noClick = Date.now(); d.b.classList.remove('lift'); d.g.remove();
    const k = e && e.type === 'pointerup' ? cellAt(e.clientX, e.clientY - 34) : null; mark(null);
    if (!k || !G || G.done) return; const i = +k.dataset.i;
    if (G.giv[i]) { api.sound('bump'); return; }
    G.sel = i; put(d.n, true);
  };
  addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
  box.addEventListener('click', e => {
    if (Date.now() - noClick < 350) return;
    const k = e.target.closest('.k'); if (k && G && !G.done) { G.sel = +k.dataset.i; api.sound('tap'); render(); return; }
    const n = e.target.closest('.pad [data-n]'); if (n) return put(+n.dataset.n);
    if (e.target.closest('[data-histo]')) return histo();
    const t = e.target.closest('[data-t],[data-lv],[data-cont],[data-menu]'); if (!t) return;
    if (t.dataset.lv) start(t.dataset.lv);
    else if ('cont' in t.dataset) { G = load(); play(); }
    else if ('menu' in t.dataset) menu();
    else if (t.dataset.t === 'notes') { G.noteMode = !G.noteMode; render(); }
    else if (t.dataset.t === 'del') { const i = G.sel; if (i < 0 || G.giv[i]) return; G.hist.push([i, G.val[i], G.notes[i].slice()]); G.val[i] = 0; G.notes[i] = []; save(); render(); }
    else if (t.dataset.t === 'undo') { const h = G.hist.pop(); if (!h) return; G.val[h[0]] = h[1]; G.notes[h[0]] = h[2]; G.sel = h[0]; save(); render(); }
    else if (t.dataset.t === 'hint') { let i = G.sel >= 0 && G.val[G.sel] !== G.sol[G.sel] ? G.sel : G.val.findIndex((v, k) => v !== G.sol[k]); if (i < 0) return; G.sel = i; G.hints++; const nm = G.noteMode; G.noteMode = false; put(G.sol[i]); G.noteMode = nm; api.toast('Pista: aquí va un ' + G.sol[i]); }
  });
  const onKey = e => { if (!G || G.done || !box.querySelector('.g')) return; if (/^[1-9]$/.test(e.key)) put(+e.key); else if (e.key === 'Backspace' || e.key === 'Delete') box.querySelector('[data-t=del]')?.click(); };
  addEventListener('keydown', onKey);
  menu();
  return { busy: () => !!(G && !G.done && G.hist.length), unmount() { clearInterval(tick); if (G && !G.done) save(); removeEventListener('keydown', onKey); removeEventListener('pointerup', endDrag); removeEventListener('pointercancel', endDrag); D && D.g && D.g.remove(); } };
}
