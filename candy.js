// IQMe · DESESTRESANTE: junta caramelos iguales en raya antes de que se acabe el tiempo
const N = 8, MIN = 3;
const KINDS = ['rojo', 'amarillo', 'verde', 'morado', 'naranja', 'azul'];
const NAMES = { rojo: 'gominola roja', amarillo: 'gema de limón', verde: 'tira de menta', morado: 'cubito de mora', naranja: 'gema de naranja', azul: 'cubito de arándano' };
const TIERS = [
  { k: 'facil', t: 'Fácil', d: '4 caramelos distintos', n: 4 },
  { k: 'medio', t: 'Intermedio', d: '5 caramelos distintos', n: 5 },
  { k: 'experto', t: 'Experto', d: '6 caramelos distintos', n: 6 },
];
const TIMES = [1, 2, 3, 5];
const fmt = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const cimg = (k, x, y, s) => `<image href="${IQI(`dulce-${k}.webp`)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const tile = (x, y, s) => `<rect x="${x + 1}" y="${y + 1}" width="${s - 2}" height="${s - 2}" rx="7" fill="#fff4df" stroke="#d9bf93" stroke-width="2"/>`;
export const HELP = { title: 'Desestresante', steps: [
  { t: 'Junta caramelos iguales', d: `Cambia de sitio dos caramelos que estén al lado para hacer una raya de ${MIN} o más iguales. ¡Brillan y desaparecen!`, pic: 'icono-candy.webp' },
  { t: 'Desliza o toca', d: 'Arrastra un caramelo hacia su vecino, o toca uno y después el de al lado. Si no hace raya, vuelven a su sitio.', img: `<svg viewBox="0 0 220 130">${[0, 1, 2, 3].map(i => tile(30 + i * 40, 45, 40)).join('')}${cimg('rojo', 32, 47, 36)}${cimg('rojo', 72, 47, 36)}${cimg('verde', 112, 47, 36)}${cimg('rojo', 152, 47, 36)}<path d="M168 40q-20-28-40 0" fill="none" stroke="#e8833a" stroke-width="3" stroke-dasharray="6 4"/></svg>` },
  { t: 'Suma puntos contra el reloj', d: 'Antes de empezar eliges nivel y tiempo. Con 4 o 5 en raya, y con las cadenas que caen solas, sumas muchos más puntos.', img: `<svg viewBox="0 0 220 130"><text x="110" y="58" text-anchor="middle" font-size="34" font-weight="800" fill="#e8833a">⏱ 1:30</text><text x="110" y="100" text-anchor="middle" font-size="28" font-weight="800" fill="#7c5cff">★ 1.250</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .cy{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px 10px calc(14px + env(safe-area-inset-bottom));user-select:none;-webkit-user-select:none}
  .cy .top{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .cy .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 12px;font-weight:800;font-size:14px;white-space:nowrap}
  .cy .pill.lv{background:var(--acc);color:var(--onacc);border-color:transparent}.cy button.pill{cursor:pointer}
  .cy .score{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;width:min(460px,100%)}
  .cy .score div{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:5px 4px;text-align:center;box-shadow:0 3px 0 var(--line)}
  .cy .score b{display:block;font:800 26px/1.1 var(--fh);color:var(--acc)}.cy .score small{font-weight:800;color:var(--soft);font-size:12px}
  .cy .score .low b{color:#d6453d;animation:cylow 1s infinite}@keyframes cylow{50%{transform:scale(1.15)}}
  .cy .score .bump b{animation:cybump .35s}@keyframes cybump{40%{transform:scale(1.3)}}
  .cy .wrap{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
  .cy .board{position:relative;padding:10px;border-radius:22px;background:linear-gradient(150deg,#f0d9b2,#d4b384);box-shadow:inset 0 2px 0 #fff8,inset 0 -3px 0 #b8925f,0 8px 0 #a88456,0 14px 24px #5a3a1a45;touch-action:none}
  .cy .grid{position:relative}
  .cy .cell{position:absolute;border-radius:12px;background:linear-gradient(145deg,#fffaf0,#f6e4c4);box-shadow:inset 2px 2px 0 #fff,inset -3px -3px 0 #dcc196,0 1px 2px #8a6c4d40}
  .cy .cd{position:absolute;left:0;top:0;transition:transform .2s cubic-bezier(.3,1.25,.6,1);will-change:transform;z-index:2}
  .cy .cd img{width:100%;height:100%;display:block;filter:drop-shadow(0 3px 2px #5a3a1a50);pointer-events:none;-webkit-user-drag:none}
  .cy .cd.sel img{animation:cysel .8s infinite}@keyframes cysel{50%{transform:scale(1.14) rotate(-6deg);filter:drop-shadow(0 0 8px #fff) drop-shadow(0 3px 2px #5a3a1a50)}}
  .cy .cd.hint img{animation:cyhint 1s 2}@keyframes cyhint{25%{transform:rotate(-12deg) scale(1.08)}75%{transform:rotate(12deg) scale(1.08)}}
  .cy .cd.pop{z-index:3}.cy .cd.pop img{animation:cypop .42s ease-out forwards}
  @keyframes cypop{0%{transform:scale(1);filter:brightness(1)}35%{transform:scale(1.3);filter:brightness(2.2) drop-shadow(0 0 14px #fff8d0)}100%{transform:scale(.2);opacity:0;filter:brightness(3.5) blur(3px)}}
  .cy .spk{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;z-index:5;pointer-events:none;background:radial-gradient(circle,#fff 0 30%,var(--sc) 55%,transparent 72%);border-radius:50%;animation:cyspk .6s ease-out forwards}
  .cy .spk.st{background:none;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:0}.cy .spk.st::before{content:"✦";position:absolute;inset:0;font-size:14px;line-height:14px;color:var(--sc);text-shadow:0 0 6px #fff}
  @keyframes cyspk{0%{transform:translate(0,0) scale(.4);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1.2);opacity:0}}
  .cy .flt{position:absolute;z-index:6;pointer-events:none;font:800 22px var(--fh);color:#fff;text-shadow:0 2px 0 #c0563a,0 0 8px #e8833a;animation:cyflt .9s ease-out forwards;transform:translate(-50%,-50%)}
  @keyframes cyflt{0%{opacity:0;transform:translate(-50%,-20%) scale(.6)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}100%{opacity:0;transform:translate(-50%,-160%) scale(1)}}
  .cy .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:4px;overflow:auto;padding-bottom:6px}
  .cy .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .cy .opt h3{font-size:19px}.cy .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .cy .hero{width:120px;height:120px;border-radius:24px;margin:0 auto;display:block;box-shadow:var(--sh)}
  .cy .cyo{display:grid;gap:8px}.cy .cyo.t{grid-template-columns:repeat(4,1fr)}
  .cy .ch{display:flex;align-items:center;gap:10px;text-align:left;background:#fbe8c6;border:2px solid #d9bf93;border-radius:16px;padding:9px 12px;box-shadow:0 5px 0 #c9a774;cursor:pointer;font-weight:800;color:#3b2a1e}
  .cy .cyo.t .ch{justify-content:center;font:800 18px var(--fh);padding:10px 4px}
  .cy .ch.on{background:var(--acc);border-color:transparent;color:var(--onacc);box-shadow:0 5px 0 color-mix(in srgb,var(--acc) 60%,#000)}
  .cy .ch.on small{color:var(--onacc)}
  .cy .ch b{font:800 18px var(--fh)}.cy .ch small{display:block;color:#8a6c4d;font-weight:800}.cy .ch .mini{margin-left:auto;display:flex}.cy .ch .mini img{width:22px;height:22px;margin-left:-4px}
  .cy .ch:active{transform:translateY(4px);box-shadow:0 1px 0 #c9a774}
  .cys .score{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(460px,100%)}
  .cys .score div{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:6px 4px;text-align:center;box-shadow:0 3px 0 var(--line)}
  .cys .score b{display:block;font:800 24px/1.1 var(--fh);color:var(--acc)}.cys .score small{font-weight:800;color:var(--soft);font-size:12px}
  .hist{display:grid;gap:8px;margin:8px 0}.hist div{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:8px 10px}
  .hist div.top1{background:#fff1c9;border-color:#e3bd5c}.hist i{font-style:normal;font:800 18px var(--fh);text-align:center}.hist b{font-size:15px}.hist small{display:block;color:var(--soft);font-weight:700;font-size:12.5px}.hist strong{font:800 18px var(--fh);color:var(--acc)}
  .cytabs{display:flex;gap:6px;justify-content:center;margin:6px 0;flex-wrap:wrap}
  </style><div class="cy" id="cy"></div>`;
  const box = root.querySelector('#cy');
  const SC = { rojo: '#ff5a5a', amarillo: '#ffd23f', verde: '#5fd3b0', morado: '#b27cff', naranja: '#ff9f1c', azul: '#5b8cff' };
  let prog = {}, tier = TIERS[0], mins = 2, B = null, s = 40, uid = 0, busyAnim = false, playing = false, sel = null, endAt = 0, tick = 0, idleT = 0, score = 0, shown = 0;
  let st = { moves: 0, bad: 0, best: 0, four: 0, five: 0, chain: 0, shuffles: 0 };

  /* ---------- menú: nivel y tiempo ---------- */
  function menu() {
    playing = false; clearInterval(tick); clearTimeout(idleT);
    const ti = TIERS.indexOf(tier), key = `${tier.k}-${mins}`, best = prog.best?.[key];
    box.innerHTML = `<div class="menu"><div class="opt" style="text-align:center"><img class="hero" src="${IQI('icono-candy.webp')}" alt=""><h3>¡A por los caramelos!</h3><p>Elige nivel y tiempo, y haz todos los puntos que puedas.</p></div>
      <div class="opt"><h3>🎯 Nivel</h3><div class="cyo">${TIERS.map((t, i) => `<button class="ch ${i === ti ? 'on' : ''}" data-tier="${i}"><span><b>${t.t}</b><small>${t.d}</small></span><span class="mini">${KINDS.slice(0, t.n).map(k => `<img src="${IQI(`dulce-${k}.webp`)}" alt="">`).join('')}</span></button>`).join('')}</div></div>
      <div class="opt"><h3>⏱ Tiempo</h3><div class="cyo t">${TIMES.map(m => `<button class="ch ${m === mins ? 'on' : ''}" data-min="${m}">${m} min</button>`).join('')}</div></div>
      <button class="btn" data-a="go" style="min-height:58px;font-size:20px">▶ Jugar · ${tier.t} · ${mins} min</button>
      <p class="note" style="margin:0">${best ? `🏆 Tu récord aquí: <b>${best.toLocaleString('es-ES')}</b> puntos` : 'Aún no tienes récord con este nivel y tiempo.'}</p>
      <div class="opt"><h3>🏆 Mis puntos</h3><button class="btn ghost" data-a="hist">Ver el histórico</button></div></div>`;
  }

  /* ---------- tablero ---------- */
  const rnd = () => KINDS[Math.random() * tier.n | 0];
  const at = (r, c) => (r >= 0 && r < N && c >= 0 && c < N) ? B[r][c] : null;
  function fresh() {
    let tries = 0;
    do { B = []; for (let r = 0; r < N; r++) { B[r] = []; for (let c = 0; c < N; c++) { let k; do k = rnd(); while ((c >= 2 && B[r][c - 1].k === k && B[r][c - 2].k === k) || (r >= 2 && B[r - 1][c].k === k && B[r - 2][c].k === k)); B[r][c] = { k, id: ++uid }; } } }
    while (!findMove() && ++tries < 50);
  }
  function matches() { // devuelve grupos de casillas en raya
    const out = [];
    for (let r = 0; r < N; r++) { let c = 0; while (c < N) { let e = c; while (e + 1 < N && B[r][e + 1] && B[r][c] && B[r][e + 1].k === B[r][c].k) e++; if (B[r][c] && e - c + 1 >= MIN) out.push(Array.from({ length: e - c + 1 }, (_, i) => [r, c + i])); c = e + 1; } }
    for (let c = 0; c < N; c++) { let r = 0; while (r < N) { let e = r; while (e + 1 < N && B[e + 1][c] && B[r][c] && B[e + 1][c].k === B[r][c].k) e++; if (B[r][c] && e - r + 1 >= MIN) out.push(Array.from({ length: e - r + 1 }, (_, i) => [r + i, c])); r = e + 1; } }
    return out;
  }
  function swapB(a, b) { const t = B[a[0]][a[1]]; B[a[0]][a[1]] = B[b[0]][b[1]]; B[b[0]][b[1]] = t; }
  function findMove() {
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const r2 = r + dr, c2 = c + dc; if (r2 >= N || c2 >= N) continue; swapB([r, c], [r2, c2]); const m = matches().length; swapB([r, c], [r2, c2]); if (m) return [[r, c], [r2, c2]];
    }
    return null;
  }

  /* ---------- dibujo ---------- */
  function layout() {
    box.innerHTML = `<div class="top"><span class="pill lv">${tier.t} · ${mins} min</span><button class="pill" data-a="snd" aria-label="Sonido">${api.soundOn() ? '🔊' : '🔇'}</button><button class="pill" data-a="menu">Nivel y tiempo</button></div>
      <div class="score"><div id="cyTb"><b id="cyT">${fmt(mins * 60)}</b><small>tiempo</small></div><div id="cySb"><b id="cyS">0</b><small>puntos</small></div><div><b id="cyR">${(prog.best?.[`${tier.k}-${mins}`] || 0).toLocaleString('es-ES')}</b><small>récord</small></div></div>
      <div class="wrap" id="cyW"><div class="board"><div class="grid" id="cyG"></div></div></div>`;
    size();
  }
  function size() {
    const W = box.querySelector('#cyW'); if (!W) return; s = Math.floor(Math.min(W.clientWidth - 24, W.clientHeight - 24, 600) / N);
    const g = box.querySelector('#cyG'); g.style.width = g.style.height = N * s + 'px';
    g.innerHTML = Array.from({ length: N * N }, (_, i) => `<div class="cell" style="left:${(i % N) * s + 2}px;top:${(i / N | 0) * s + 2}px;width:${s - 4}px;height:${s - 4}px"></div>`).join('');
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (B[r][c]) place(el(B[r][c]), r, c, true);
  }
  function el(o) {
    let e = box.querySelector(`.cd[data-id="${o.id}"]`);
    if (!e) { e = document.createElement('div'); e.className = 'cd'; e.dataset.id = o.id; e.innerHTML = `<img src="${IQI(`dulce-${o.k}.webp`)}" alt="${NAMES[o.k]}" draggable="false">`; box.querySelector('#cyG').appendChild(e); }
    const p = Math.round(s * .07); e.style.width = e.style.height = (s - p * 2) + 'px'; e.style.marginLeft = e.style.marginTop = p + 'px'; return e;
  }
  function place(e, r, c, now, ms) {
    if (now) { e.style.transition = 'none'; e.style.transform = `translate(${c * s}px,${r * s}px)`; void e.offsetWidth; e.style.transition = ''; return; }
    if (ms) e.style.transitionDuration = ms + 'ms'; e.style.transform = `translate(${c * s}px,${r * s}px)`;
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  function sparkle(r, c, k) {
    const g = box.querySelector('#cyG'), x = c * s + s / 2, y = r * s + s / 2;
    for (let i = 0; i < 9; i++) { const a = Math.random() * Math.PI * 2, d = s * (.5 + Math.random() * .8), sp = document.createElement('i');
      sp.className = 'spk' + (i % 3 === 0 ? ' st' : ''); sp.style.left = x + 'px'; sp.style.top = y + 'px'; sp.style.setProperty('--dx', Math.cos(a) * d + 'px'); sp.style.setProperty('--dy', Math.sin(a) * d + 'px'); sp.style.setProperty('--sc', SC[k]); sp.style.animationDelay = (Math.random() * 90) + 'ms';
      g.appendChild(sp); setTimeout(() => sp.remove(), 800); }
  }
  function floater(txt, r, c) { const g = box.querySelector('#cyG'), f = document.createElement('div'); f.className = 'flt'; f.textContent = txt; f.style.left = (c * s + s / 2) + 'px'; f.style.top = (r * s + s / 2) + 'px'; g.appendChild(f); setTimeout(() => f.remove(), 950); }
  function addScore(n) {
    score += n; const sb = box.querySelector('#cySb'); sb?.classList.remove('bump'); void sb?.offsetWidth; sb?.classList.add('bump');
    const from = shown, to = score, t0 = performance.now(); (function up() { const k = Math.min(1, (performance.now() - t0) / 400); shown = Math.round(from + (to - from) * k); const e = box.querySelector('#cyS'); if (e) e.textContent = shown.toLocaleString('es-ES'); if (k < 1) requestAnimationFrame(up); })();
  }

  /* ---------- jugar ---------- */
  function start() {
    st = { moves: 0, bad: 0, best: 0, four: 0, five: 0, chain: 0, shuffles: 0 }; score = shown = 0; sel = null; busyAnim = false;
    fresh(); layout(); playing = true; endAt = Date.now() + mins * 60000; lastTick = -1;
    clearInterval(tick); tick = setInterval(timer, 200); idle();
  }
  let lastTick = -1;
  function timer() {
    if (!playing) return; const left = (endAt - Date.now()) / 1000, e = box.querySelector('#cyT'); if (e) e.textContent = fmt(left);
    box.querySelector('#cyTb')?.classList.toggle('low', left <= 10);
    const sec = Math.ceil(left); if (left <= 10 && sec !== lastTick && sec > 0) { lastTick = sec; api.sound('tap'); }
    if (left <= 0) { playing = false; clearInterval(tick); clearTimeout(idleT); waitEnd(); }
  }
  async function waitEnd() { while (busyAnim) await wait(100); end(); }
  function idle() { clearTimeout(idleT); idleT = setTimeout(() => { if (!playing || busyAnim) return idle(); const m = findMove(); if (m) m.forEach(([r, c]) => { const e = el(B[r][c]); e.classList.remove('hint'); void e.offsetWidth; e.classList.add('hint'); }); idle(); }, 6000); }
  async function trySwap(a, b) {
    if (busyAnim || !playing) return; busyAnim = true; setSel(null); idle();
    const A = B[a[0]][a[1]], Bo = B[b[0]][b[1]]; swapB(a, b); place(el(A), b[0], b[1]); place(el(Bo), a[0], a[1]); api.sound('slide'); await wait(210);
    if (!matches().length) { swapB(a, b); place(el(A), a[0], a[1]); place(el(Bo), b[0], b[1]); st.bad++; api.sound('bump'); await wait(210); busyAnim = false; return; }
    st.moves++; await resolve(); busyAnim = false;
    if (playing && !findMove()) { st.shuffles++; api.toast('No quedan jugadas: ¡mezclo los caramelos! 🍬'); await shuffle(); }
  }
  async function resolve() {
    let combo = 0;
    for (;;) {
      const gs = matches(); if (!gs.length) break; combo++;
      const kill = new Map(); let pts = 0;
      for (const g of gs) { for (const [r, c] of g) kill.set(r * N + c, [r, c]); const L = g.length; pts += L * 10 + (L === 4 ? 40 : L >= 5 ? 120 : 0); if (L === 4) st.four++; if (L >= 5) st.five++; }
      pts *= combo; st.best = Math.max(st.best, pts); st.chain = Math.max(st.chain, combo);
      api.sound(combo > 1 || gs.some(g => g.length >= 4) ? 'tilin2' : 'tilin');
      const mid = [...kill.values()][kill.size >> 1];
      for (const [r, c] of kill.values()) { const o = B[r][c], e = el(o); e.classList.remove('hint', 'sel'); e.classList.add('pop'); sparkle(r, c, o.k); setTimeout(() => e.remove(), 430); B[r][c] = null; }
      floater('+' + pts, mid[0], mid[1]); addScore(pts);
      const big = gs.find(g => g.length >= 5) ? '¡Increíble! ⭐' : gs.find(g => g.length === 4) ? '¡Cuatro en raya! ✨' : combo >= 3 ? `¡Cadena x${combo}! 🔥` : '';
      if (big) api.toast(big);
      await wait(380);
      // caen los de arriba y entran nuevos
      let far = 0;
      for (let c = 0; c < N; c++) {
        let w = N - 1;
        for (let r = N - 1; r >= 0; r--) if (B[r][c]) { if (w !== r) { B[w][c] = B[r][c]; B[r][c] = null; place(el(B[w][c]), w, c, false, 180 + (w - r) * 45); far = Math.max(far, w - r); } w--; }
        for (let r = w, n = 1; r >= 0; r--, n++) { const o = { k: rnd(), id: ++uid }; B[r][c] = o; const e = el(o); place(e, -n, c, true); void e.offsetWidth; place(e, r, c, false, 200 + (r + n) * 45); far = Math.max(far, r + n); }
      }
      api.sound('drop'); await wait(220 + far * 45);
    }
    box.querySelectorAll('.cd').forEach(e => e.style.transitionDuration = '');
  }
  async function shuffle() {
    busyAnim = true; let tries = 0; const all = B.flat();
    do { for (let i = all.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [all[i], all[j]] = [all[j], all[i]]; } for (let i = 0; i < all.length; i++) B[i / N | 0][i % N] = all[i]; }
    while ((matches().length || !findMove()) && ++tries < 200);
    if (tries >= 200) fresh();
    box.querySelectorAll('.cd').forEach(e => e.remove()); for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const e = el(B[r][c]); place(e, r, c, true); }
    await wait(250); busyAnim = false;
  }
  function setSel(p) { box.querySelectorAll('.cd.sel').forEach(e => e.classList.remove('sel')); sel = p; if (p) { el(B[p[0]][p[1]]).classList.add('sel'); api.sound('pick'); } }
  const cellAt = (x, y) => { const g = box.querySelector('#cyG'); if (!g) return null; const R = g.getBoundingClientRect(), c = Math.floor((x - R.left) / s), r = Math.floor((y - R.top) / s); return r >= 0 && r < N && c >= 0 && c < N ? [r, c] : null; };
  const adj = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
  let D = null;
  box.addEventListener('pointerdown', e => { if (!playing || busyAnim) return; const p = cellAt(e.clientX, e.clientY); if (!p) return; D = { p, x: e.clientX, y: e.clientY, done: false }; try { e.target.setPointerCapture?.(e.pointerId); } catch {} });
  box.addEventListener('pointermove', e => {
    if (!D || D.done) return; const dx = e.clientX - D.x, dy = e.clientY - D.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < s * .35) return;
    D.done = true; const q = Math.abs(dx) > Math.abs(dy) ? [D.p[0], D.p[1] + Math.sign(dx)] : [D.p[0] + Math.sign(dy), D.p[1]];
    if (q[0] >= 0 && q[0] < N && q[1] >= 0 && q[1] < N) trySwap(D.p, q);
  });
  box.addEventListener('pointerup', () => { if (!D) return; const d = D; D = null; if (d.done || !playing || busyAnim) return;
    if (sel && adj(sel, d.p)) return trySwap(sel, d.p); if (sel && sel[0] === d.p[0] && sel[1] === d.p[1]) return setSel(null); setSel(d.p); });
  box.addEventListener('pointercancel', () => D = null);

  function end() {
    const key = `${tier.k}-${mins}`, prev = prog.best?.[key] || 0, record = score > prev;
    prog.best = prog.best || {}; if (record) prog.best[key] = score;
    prog.hist = [...(prog.hist || []), { lv: tier.k, mins, pts: score, moves: st.moves, at: Date.now() }].sort((a, b) => b.pts - a.pts).slice(0, 100);
    api.setProg('candy', prog);
    api.finish({ game: 'candy', level: tier.t, mins, pts: score, moves: st.moves, bad: st.bad, four: st.four, five: st.five, chain: st.chain, best: st.best, record, prev });
    if (record) { api.sound('win'); api.cheer('win', `¡${score.toLocaleString('es-ES')} puntos! Nuevo récord.`); } else { api.sound('lose'); api.cheer('lose', `${score.toLocaleString('es-ES')} puntos. Tu récord: ${prev.toLocaleString('es-ES')}.`); }
    setTimeout(() => {
      document.querySelector('.cheer')?.remove();
      api.modal(`<div style="text-align:center"><h2>${record ? '¡Enhorabuena! 🍬🏆' : 'Otra vez será 💪'}</h2>${record ? `<p class="tagx ok" style="font-size:14px;display:inline-block">${prev ? '¡Nuevo récord!' : '¡Tu primer récord!'}</p>` : `<p class="note">Tu récord en ${tier.t} · ${mins} min: ${prev.toLocaleString('es-ES')} puntos</p>`}
        <div class="cys"><div class="score" style="margin:10px auto"><div><b>${score.toLocaleString('es-ES')}</b><small>puntos</small></div><div><b>${st.moves}</b><small>jugadas</small></div><div><b>x${st.chain || 1}</b><small>mejor cadena</small></div></div></div>
        <p class="note">${tier.t} · ${mins} min${st.four ? ` · ${st.four} de cuatro` : ''}${st.five ? ` · ${st.five} de cinco` : ''}</p>
        <div class="acts"><button class="btn" data-close id="cyAgain">Volver a jugar</button><button class="btn ghost" data-close id="cyMenu">Nivel y tiempo</button><button class="btn ghost" id="cyHist">🏆 Histórico</button></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      document.getElementById('cyAgain').onclick = start; document.getElementById('cyMenu').onclick = menu; document.getElementById('cyHist').onclick = () => history(tier.k);
    }, 2000);
  }
  function history(k = tier.k) {
    const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const h = (prog.hist || []).filter(r => r.lv === k).sort((a, b) => b.pts - a.pts);
    api.modal(`<h2>🏆 Mis puntos · Desestresante</h2><div class="cytabs">${TIERS.map(t => `<button class="btn sm ${t.k === k ? '' : 'ghost'}" data-ch="${t.k}">${t.t}</button>`).join('')}</div>
      ${h.length ? `<div class="hist">${h.slice(0, 30).map((r, i) => `<div class="${i ? '' : 'top1'}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i><span><b>${r.pts.toLocaleString('es-ES')} puntos</b><small>${df.format(new Date(r.at))} · ${r.mins} min · ${r.moves} jugadas</small></span><strong>${r.mins}′</strong></div>`).join('')}</div>` : '<p>Todavía no has jugado en este nivel.</p>'}<div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
    document.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => history(b.dataset.ch));
  }
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-tier]'); if (t) { tier = TIERS[+t.dataset.tier]; api.sound('tap'); return menu(); }
    const m = e.target.closest('[data-min]'); if (m) { mins = +m.dataset.min; api.sound('tap'); return menu(); }
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'go') return start();
    if (a === 'hist') return history();
    if (a === 'snd') { api.setSound(!api.soundOn()); e.target.closest('[data-a]').textContent = api.soundOn() ? '🔊' : '🔇'; if (api.soundOn()) api.sound('tilin'); return; }
    if (a === 'menu') { if (playing && st.moves > 0) { api.modal(`<h2>¿Dejar la partida?</h2><p>Si cambias de nivel o de tiempo, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close id="cyQ">Sí, dejarla</button><button class="btn ghost" data-close>Seguir jugando</button></div>`); document.getElementById('cyQ').onclick = () => { api.cheer('quit', 'Has dejado la partida. ¡La próxima, más caramelos!'); menu(); }; return; } menu(); }
  });
  const onR = () => { if (B && box.querySelector('#cyG')) size(); }; addEventListener('resize', onR);
  (async () => { prog = (await api.getProg('candy')) || {}; const l = prog.last; if (l) { tier = TIERS.find(t => t.k === l.lv) || tier; mins = l.mins || mins; } menu(); })();
  const remember = () => { prog.last = { lv: tier.k, mins }; };
  box.addEventListener('click', e => { if (e.target.closest('[data-a=go]')) { remember(); api.setProg('candy', prog); } }, true);
  return { busy: () => playing && st.moves > 0, unmount() { playing = false; clearInterval(tick); clearTimeout(idleT); removeEventListener('resize', onR); } };
}
