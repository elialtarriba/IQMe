// IQMe · SOLITARIO (Klondike): ordena la baraja en 4 montones, del As al Rey
const SUITS = ['S', 'H', 'D', 'C']; // picas, corazones, diamantes, tréboles
const RED = { H: 1, D: 1 };
const NAME = { S: 'picas', H: 'corazones', D: 'diamantes', C: 'tréboles' };
const RK = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const COL = s => RED[s] ? '#8e2a3c' : '#1b5e4a';
const SP = {
  H: 'M12 21s-7.6-4.7-9.7-9.3C.8 8.3 3.1 3.8 7 3.8c2.2 0 3.7 1.2 5 3 1.3-1.8 2.8-3 5-3 3.9 0 6.2 4.5 4.7 7.9C19.6 16.3 12 21 12 21z',
  D: 'M12 1.8l8.2 10.2L12 22.2 3.8 12z',
  S: 'M12 1.5C9 5.8 2.8 9.3 2.8 14a4.6 4.6 0 0 0 7.8 3.3c-.3 2-1.1 3.5-2.7 5h8.2c-1.6-1.5-2.4-3-2.7-5A4.6 4.6 0 0 0 21.2 14c0-4.7-6.2-8.2-9.2-12.5z',
  C: 'M12 2.2a4.6 4.6 0 0 0-3.9 7 4.6 4.6 0 1 0 2.6 7.9c-.3 2-1.1 3.6-2.7 5.1h8c-1.6-1.5-2.4-3.1-2.7-5.1a4.6 4.6 0 1 0 2.6-7.9 4.6 4.6 0 0 0-3.9-7z',
};
const pip = (s, x, y, z) => `<path d="${SP[s]}" transform="translate(${x - z / 2} ${y - z / 2}) scale(${z / 24})" fill="${COL(s)}"/>`;
const LAY = { // posiciones de los palos en las cartas numeradas (x: 0 izq · 1 centro · 2 der; y de 0 a 1)
  2: [[1, 0], [1, 1]], 3: [[1, 0], [1, .5], [1, 1]], 4: [[0, 0], [2, 0], [0, 1], [2, 1]], 5: [[0, 0], [2, 0], [1, .5], [0, 1], [2, 1]],
  6: [[0, 0], [2, 0], [0, .5], [2, .5], [0, 1], [2, 1]], 7: [[0, 0], [2, 0], [1, .25], [0, .5], [2, .5], [0, 1], [2, 1]],
  8: [[0, 0], [2, 0], [1, .25], [0, .5], [2, .5], [1, .75], [0, 1], [2, 1]],
  9: [[0, 0], [2, 0], [0, 1 / 3], [2, 1 / 3], [1, .5], [0, 2 / 3], [2, 2 / 3], [0, 1], [2, 1]],
  10: [[0, 0], [2, 0], [1, 1 / 6], [0, 1 / 3], [2, 1 / 3], [0, 2 / 3], [2, 2 / 3], [1, 5 / 6], [0, 1], [2, 1]],
};
/* carta numerada dibujada con el mismo estilo que las figuras (crema, borde dorado, índices verdes o granates) */
function numCard(r, s) {
  const c = COL(s), body = r === 1
    ? `<circle cx="50" cy="74" r="27" fill="none" stroke="#c9a46a" stroke-width="1.6"/><circle cx="50" cy="74" r="23" fill="none" stroke="#c9a46a" stroke-width=".8" stroke-dasharray="2 2.5"/>${pip(s, 50, 74, 30)}`
    : LAY[r].map(([x, y]) => pip(s, [33, 50, 67][x], 44 + y * 60, 15)).join('');
  return `<svg viewBox="0 0 100 140" class="cs"><rect x="1" y="1" width="98" height="138" rx="9" fill="#fdf3df" stroke="#d2b07a" stroke-width="1.4"/><rect x="5" y="5" width="90" height="130" rx="6" fill="none" stroke="#e3c896" stroke-width=".7"/>
    <text x="${r === 10 ? 15 : 14}" y="25" font-size="${r === 10 ? 19 : 22}" font-weight="800" text-anchor="middle" fill="${c}" font-family="'Nunito',sans-serif" letter-spacing="-1">${RK[r]}</text>${pip(s, 14, 36, 11)}
    ${body}<text x="${r === 10 ? 79 : 81}" y="129" font-size="${r === 10 ? 15 : 17}" font-weight="800" text-anchor="middle" fill="${c}" font-family="'Nunito',sans-serif" letter-spacing="-1">${RK[r]}</text>${pip(s, 91, 123, 9)}</svg>`;
}
const face = c => `<img class="cs" src="${IQI(`naipe-${RK[c.r]}${c.s}.webp`)}" alt="${RK[c.r]} de ${NAME[c.s]}" draggable="false">`; // dibujos de Elisabeth
const BACK = `<img class="cs" src="${IQI('naipe-back.webp')}" alt="" draggable="false">`;

/* dibujitos del manual */
const mini = (r, s, x, y, w = 46) => `<image href="${IQI(`naipe-${RK[r]}${s}.webp`)}" x="${x}" y="${y}" width="${w}" height="${w * 1.4}"/>`;
const fimg = (n, x, y, w = 46) => `<image href="${IQI(`naipe-${n}.webp`)}" x="${x}" y="${y}" width="${w}" height="${w * 1.4}"/>`;
const arrow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 22} ${x2} ${y2}" fill="none" stroke="#064456" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/><circle cx="${x2}" cy="${y2}" r="4.5" fill="#064456"/>`;
export const HELP = { title: 'Solitario', steps: [
  { t: 'Sube las cartas del As al Rey', d: 'Gana quien lleve las 52 cartas arriba: un montón por palo, empezando por el As.', img: `<svg viewBox="0 0 220 130">${mini(1, 'H', 14, 30)}${mini(2, 'H', 62, 30)}${mini(3, 'H', 110, 30)}<text x="172" y="78" font-size="26" text-anchor="middle">…</text>${fimg('KH', 166, 30, 46)}</svg>` },
  { t: 'Abajo, alterna colores', d: 'En las columnas, pon una carta sobre otra un número mayor y de otro color (un 6 negro sobre un 7 rojo). Solo un Rey va en un hueco vacío.', img: `<svg viewBox="0 0 220 130">${mini(7, 'H', 50, 6, 52)}${mini(6, 'S', 50, 34, 52)}${mini(5, 'D', 50, 62, 52)}${mini(4, 'C', 138, 30, 52)}${arrow(158, 32, 78, 70)}</svg>` },
  { t: 'Toca o arrastra', d: 'Toca una carta y va sola a su mejor sitio, o arrástrala tú. Toca el mazo para sacar cartas nuevas.', img: `<svg viewBox="0 0 220 130"><image href="${IQI('naipe-back.webp')}" x="34" y="26" width="52" height="73"/>${mini(9, 'C', 104, 26, 52)}<text x="160" y="72" font-size="34">👆</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .sl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 6px calc(10px + env(safe-area-inset-bottom));overflow:hidden}
  .sl .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:6px;overflow:auto;padding:0 4px 10px}
  .sl .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .sl .opt h3{font-size:19px}.sl .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .sl .tier{display:flex;align-items:center;gap:12px;text-align:left;background:#fbe8c6;border:2px solid #d9bf93;border-radius:16px;padding:10px 14px;box-shadow:0 5px 0 #c9a774}
  .sl .tier:active{transform:translateY(4px);box-shadow:0 1px 0 #c9a774}
  .sl .tier b{font:800 19px var(--fh);color:#3b2a1e}.sl .tier small{display:block;color:#8a6c4d;font-weight:800}.sl .tier em{margin-left:auto;font-style:normal;font-weight:800;color:var(--acc);font-size:22px}
  .sl .sltg{display:flex;align-items:center;gap:12px;justify-content:space-between;font-weight:800;text-align:left}.sl .sltg>span{flex:1}
  .sl .tog{width:58px;height:34px;border-radius:99px;background:#cdbb9e;position:relative;flex:none;transition:background .2s}.sl .tog::after{content:"";position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 4px #0003;transition:left .2s}
  .sl .tog.on{background:var(--acc)}.sl .tog.on::after{left:28px}
  .sl .sc{display:flex;flex-direction:column;align-items:center;gap:8px;flex:1;min-height:0;width:100%}
  .sl.land{flex-direction:row;align-items:stretch;gap:6px;padding:4px 4px calc(4px + env(safe-area-inset-bottom)) calc(4px + env(safe-area-inset-left))}
  .sl.land .sc{display:block;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:0 4px 24px}
  .sl.land .hud{margin:2px 0 6px}.sl.land .bd{flex:none;width:100%;touch-action:pan-y}.sl.land .cd{touch-action:none}
  .sl.land .bar{grid-template-columns:1fr;width:74px;flex:none;align-content:center;gap:8px;padding-right:env(safe-area-inset-right)}
  .sl.land .bar .btn{min-height:58px;font-size:12px;padding:6px 2px}
  .sl .hud{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;width:100%}
  .sl .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:3px 11px;font-weight:800;font-size:14px;white-space:nowrap}
  .sl .pill.t{cursor:pointer}.sl .pill.t.off{opacity:.55}
  .sl .bd{position:relative;isolation:isolate;flex:1;width:min(560px,100%);touch-action:none;user-select:none;-webkit-user-select:none}
  .sl .slot{position:absolute;border-radius:7%/5%;border:2px dashed #b89c74;background:#ffffff26;display:grid;place-items:center;color:#a88a62;font:800 18px var(--fh)}
  .sl .slot svg{width:45%;opacity:.45}
  .sl .cd{position:absolute;transition:left .22s ease,top .22s ease,transform .22s;will-change:left,top;filter:drop-shadow(0 1px 1.5px #4a2e1240)}
  .sl .cd .cs{width:100%;height:100%;display:block;border-radius:7%/5%;pointer-events:none}
  .sl.flyall .cd{transition:left .5s cubic-bezier(.3,.1,.25,1),top .5s cubic-bezier(.2,-.6,.3,1),transform .5s}
  .sl .cd.vuela{animation:slvuela .55s ease-out;z-index:400!important}@keyframes slvuela{0%{transform:scale(1) rotate(0)}45%{transform:scale(1.25) rotate(-12deg);filter:drop-shadow(0 12px 12px #4a2e1266)}100%{transform:scale(1) rotate(0)}}
  .sl .cd.drag{transition:none;filter:drop-shadow(0 8px 10px #4a2e1266);z-index:500!important}
  .sl .cd.hint{animation:slh 1s ease-in-out 2}@keyframes slh{50%{transform:translateY(-8px);filter:drop-shadow(0 0 8px #ffcf3f)}}
  .sl .cd.no{animation:slno .3s}@keyframes slno{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
  .sl .bar{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:min(460px,100%)}
  .sl .bar .btn{font-size:13.5px;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 2px;min-height:54px}.sl .bar .btn svg{width:22px;height:22px;color:var(--acc)}
  .sl .auto{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);z-index:30}
  .slw .big{font:800 50px/1 var(--fh);color:var(--acc);margin:6px 0 2px}.slw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0}
  .slw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.slw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.slw .st b{display:block;font:800 22px var(--fh);color:var(--acc)}.slw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .slh .hist{display:grid;gap:8px;margin:8px 0}.slh .hist div{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:8px 10px}
  .slh .hist div.top1{background:#fff1c9;border-color:#e3bd5c}.slh .hist i{font-style:normal;font:800 18px var(--fh);text-align:center}.slh .hist small{display:block;color:var(--soft);font-weight:700;font-size:12.5px}.slh .hist strong{font:800 19px var(--fh);color:var(--acc)}
  .slh .seg button.on{background:var(--acc);color:var(--onacc)}
  </style><div class="sl" id="sl"></div>`;
  const box = root.querySelector('#sl'), KEY = 'iqme.solitario.' + api.me.k;
  const I = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const mmss = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  const DF = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  let G = null, tick, prog = { hist: [], best: {}, timer: true, draw: 1, plays: 0, wins: 0 }, els = {}, geo = null, drag = null, autoT = null;
  (async () => { const p = await api.getProg('solitario'); if (p && typeof p === 'object') prog = Object.assign(prog, p); if (box.querySelector('.menu')) menu(); })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(G)); } catch {} };
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const saveProg = () => api.setProg('solitario', prog);

  /* ---------- menú ---------- */
  function menu() {
    box.classList.remove('land');
    clearInterval(tick); clearTimeout(autoT); G = null; els = {}; api.clearReport(); const sv = load();
    box.innerHTML = `<div class="menu">${sv && !sv.won && sv.moves ? `<div class="opt"><h3>▶️ Seguir la partida</h3><p>Tienes un solitario a medias (${sv.moves} movimientos).</p><button class="btn" data-cont>Continuar</button></div>` : ''}
      <div class="opt"><h3>🃏 Partida nueva</h3><p>Elige cuántas cartas sacas del mazo cada vez:</p>
        <button class="tier" data-new="1"><span><b>Robar 1</b><small>Más fácil · sacas las cartas de una en una</small></span><em>›</em></button>
        <button class="tier" data-new="3"><span><b>Robar 3</b><small>El clásico · sacas tres y juegas la de arriba</small></span><em>›</em></button>
        <div class="sltg"><span>⏱ Contar el tiempo<br><small style="color:var(--soft);font-weight:700">Para saber cuánto tardas</small></span><button class="tog ${prog.timer ? 'on' : ''}" data-tog aria-label="Contar el tiempo"></button></div></div>
      <div class="opt"><h3>🏆 Mis partidas</h3><p>${prog.wins ? `Has ganado ${prog.wins} de ${prog.plays} partida${prog.plays === 1 ? '' : 's'}.` : 'Aún no has ganado ninguna. ¡A por la primera!'}</p><button class="btn ghost" data-histo>Ver mis récords</button></div></div>`;
  }

  /* ---------- partida ---------- */
  function deal(draw) {
    const d = []; let id = 0; for (const s of SUITS) for (let r = 1; r <= 13; r++) d.push({ id: id++, s, r, up: false });
    for (let i = d.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [d[i], d[j]] = [d[j], d[i]]; }
    const tab = Array.from({ length: 7 }, () => []);
    for (let c = 0; c < 7; c++) for (let r = c; r < 7; r++) tab[r].push(d.pop());
    tab.forEach(t => t[t.length - 1].up = true);
    return { draw, stock: d, waste: [], found: [[], [], [], []], tab, moves: 0, undos: 0, hints: 0, recycles: 0, secs: 0, timer: prog.timer, won: false, hist: [], t0: Date.now() };
  }
  function start(draw) { prog.draw = draw; prog.plays = (prog.plays || 0) + 1; saveProg(); G = deal(draw); save(); play(); }
  function play() {
    if (G) G.flying = false; box.classList.remove('flyall');
    api.clearReport(); clearInterval(tick); els = {};
    tick = setInterval(() => { if (G && !G.won && document.visibilityState === 'visible') { G.secs++; const t = box.querySelector('#slT'); if (t && G.timer) t.textContent = '⏱ ' + mmss(G.secs); if (G.secs % 15 === 0) save(); } }, 1000);
    box.innerHTML = `<div class="sc" id="slS"><div class="hud"><button class="pill t" data-snd>${api.soundOn() ? '🔊' : '🔇'}</button><span class="pill">${G.draw === 1 ? 'Robar 1' : 'Robar 3'}</span><span class="pill t ${G.timer ? '' : 'off'}" id="slT" data-tt>${G.timer ? '⏱ ' + mmss(G.secs) : '⏱ sin tiempo'}</span><span class="pill" id="slM">${G.moves} movs</span></div>
      <div class="bd" id="slB"></div></div>
      <div class="bar"><button class="btn ghost" data-a="undo">${I('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>')}Deshacer</button><button class="btn ghost" data-a="hint">${I('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>')}Pista</button><button class="btn ghost" data-a="give">${I('<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>')}Me rindo</button><button class="btn ghost" data-a="menu">${I('<path d="M4 6h16M4 12h16M4 18h16"/>')}Menú</button></div>`;
    layout(); draw();
  }
  function layout() { // en apaisado: cartas grandes y el tablero se desliza con el dedo; los botones, a la derecha
    const land = box.clientWidth > box.clientHeight * 1.15; box.querySelector('#sl')?.classList.toggle('land', land); box.classList.toggle('land', land);
    const B = box.querySelector('#slB'); if (!B) return; B.style.height = ''; const W = B.clientWidth, H = land ? box.clientHeight : B.clientHeight, gap = Math.max(4, W * .012);
    const cw = land ? Math.min((W - gap * 8) / 7, 150) : Math.min((W - gap * 8) / 7, (H - 20) / 1.4 / 3.2), ch = cw * 1.4, x = i => gap + i * (cw + gap) + (W - (gap * 8 + cw * 7)) / 2;
    geo = { W, H, cw, ch, gap, x, top: 2, row: 2 + ch + gap * 2.2, land };
  }
  const where = c => { // dónde está una carta: [pila, índice de pila, posición]
    if (G.stock.includes(c)) return ['stock', 0, G.stock.indexOf(c)]; if (G.waste.includes(c)) return ['waste', 0, G.waste.indexOf(c)];
    for (let i = 0; i < 4; i++) if (G.found[i].includes(c)) return ['found', i, G.found[i].indexOf(c)];
    for (let i = 0; i < 7; i++) if (G.tab[i].includes(c)) return ['tab', i, G.tab[i].indexOf(c)];
  };
  const byId = id => [...G.stock, ...G.waste, ...G.found.flat(), ...G.tab.flat()].find(c => c.id === id);
  function offs(t) { // separación vertical en cada columna, encogiendo si no cabe
    const { ch, H, row } = geo; let dn = ch * .13, up = ch * .29; const n = t.length; if (n < 2) return { dn, up };
    const nd = t.filter(c => !c.up).length, nu = n - nd - 1, need = row + ch + nd * dn + nu * up;
    if (need > H && !geo.land) { const k = Math.max(.3, (H - row - ch) / (nd * dn + nu * up)); dn *= k; up *= k; }
    return { dn, up };
  }
  function draw() {
    const B = box.querySelector('#slB'); if (!B || !geo) return; const { cw, ch, x, top, row } = geo;
    if (!B.querySelector('.slot')) {
      B.innerHTML = `<div class="slot" data-p="stock" style="left:${x(0)}px;top:${top}px;width:${cw}px;height:${ch}px">⟳</div>` +
        [0, 1, 2, 3].map(i => `<div class="slot" data-p="found" data-i="${i}" style="left:${x(3 + i)}px;top:${top}px;width:${cw}px;height:${ch}px"><svg viewBox="0 0 24 24"><path d="${SP[SUITS[i]]}" fill="currentColor"/></svg></div>`).join('') +
        [0, 1, 2, 3, 4, 5, 6].map(i => `<div class="slot" data-p="tab" data-i="${i}" style="left:${x(i)}px;top:${row}px;width:${cw}px;height:${ch}px;border-color:#c9b08a55">K</div>`).join('');
    }
    const pos = new Map(); let z = 1;
    G.stock.forEach((c, k) => pos.set(c.id, [x(0) - Math.min(k, 6) * .4, top - Math.min(k, 6) * .4, z++]));
    const fan = G.draw === 3 ? Math.min(3, G.waste.length) : 1;
    G.waste.forEach((c, k) => { const v = k - (G.waste.length - fan); pos.set(c.id, [x(1) + Math.max(0, v) * cw * .3, top, z++]); });
    G.found.forEach((f, i) => f.forEach(c => pos.set(c.id, [x(3 + i), top, z++])));
    G.tab.forEach((t, i) => { const o = offs(t); let y = row; t.forEach(c => { pos.set(c.id, [x(i), y, z++]); y += c.up ? o.up : o.dn; }); });
    for (const [id, [l, t, zz]] of pos) {
      const c = byId(id); let e = els[id];
      if (!e) { e = els[id] = document.createElement('div'); e.className = 'cd'; e.dataset.id = id; e.style.left = x(0) + 'px'; e.style.top = top + 'px'; B.appendChild(e); }
      if (e.dataset.up !== String(c.up)) { e.innerHTML = c.up ? face(c) : BACK; e.dataset.up = String(c.up); }
      e.style.width = cw + 'px'; e.style.height = ch + 'px'; e.style.zIndex = zz; e.style.left = l + 'px'; e.style.top = t + 'px';
    }
    if (geo.land) { let mx = 0; for (const [, [, t]] of pos) mx = Math.max(mx, t); B.style.height = Math.max(mx + ch + 40, geo.row + ch * 2) + 'px'; }
    box.querySelector('#slM').textContent = G.moves + ' movs';
    const stockSlot = B.querySelector('.slot[data-p=stock]'); stockSlot.textContent = G.stock.length ? '' : G.waste.length ? '⟳' : '';
    const canAuto = !G.won && !G.stock.length && !G.waste.length && G.tab.every(t => t.every(c => c.up));
    if (canAuto && !G.flying) { G.flying = true; box.classList.add('flyall'); api.toast('✨ ¡Partida ganada! Las cartas vuelan a su sitio'); autoT = setTimeout(auto, 500); } // ganada: terminan solas
  }

  /* ---------- reglas ---------- */
  const top = a => a[a.length - 1];
  const canFound = (c, i) => { const f = G.found[i]; return c.s === SUITS[i] && (f.length ? top(f).r === c.r - 1 : c.r === 1); };
  const canTab = (c, i) => { const t = G.tab[i]; if (!t.length) return c.r === 13; const u = top(t); return u.up && u.r === c.r + 1 && !!RED[u.s] !== !!RED[c.s]; };
  const snap = () => JSON.stringify({ stock: G.stock, waste: G.waste, found: G.found, tab: G.tab });
  function commit(before, sound = 'drop') {
    G.hist.push(before); if (G.hist.length > 200) G.hist.shift(); G.moves++;
    G.tab.forEach(t => { if (t.length && !top(t).up) { top(t).up = true; } });
    api.sound(sound === 'slide' ? 'cards' : 'card'); if (sound === 'star') setTimeout(() => api.sound('star'), 90); save(); draw();
    if (G.found.every(f => f.length === 13)) win();
  }
  function moveTo(src, cards, dst, di) { // src: [pila, i]
    const before = snap();
    if (src[0] === 'waste') G.waste.pop(); else if (src[0] === 'found') G.found[src[1]].pop(); else G.tab[src[1]].splice(G.tab[src[1]].length - cards.length);
    if (dst === 'found') G.found[di].push(cards[0]); else G.tab[di].push(...cards);
    commit(before, dst === 'found' ? 'star' : 'drop');
  }
  function stockTap() {
    const before = snap();
    if (G.stock.length) { for (let k = 0; k < G.draw && G.stock.length; k++) { const c = G.stock.pop(); c.up = true; G.waste.push(c); } commit(before, 'slide'); }
    else if (G.waste.length) { G.stock = G.waste.reverse().map(c => ({ ...c, up: false })); G.waste = []; G.recycles++; commit(before, 'slide'); }
  }
  function moving(c) { const [p, i, k] = where(c); if (!c.up) return null; if (p === 'waste') return k === G.waste.length - 1 ? [[p, 0], [c]] : null; if (p === 'found') return k === G.found[i].length - 1 ? [[p, i], [c]] : null; if (p === 'tab') return [[p, i], G.tab[i].slice(k)]; return null; }
  function bestDst(src, cards) {
    const c = cards[0];
    if (cards.length === 1 && src[0] !== 'found') for (let i = 0; i < 4; i++) if (canFound(c, i)) return ['found', i];
    const opts = []; for (let i = 0; i < 7; i++) if (!(src[0] === 'tab' && src[1] === i) && canTab(c, i)) opts.push(i);
    if (src[0] === 'tab' && c.r === 13 && G.tab[src[1]].indexOf(c) === 0) return null; // un rey que ya está en hueco: no lo pasees
    const full = opts.find(i => G.tab[i].length); if (full != null) return ['tab', full]; if (opts.length) return ['tab', opts[0]];
    return null;
  }
  function tapCard(c) {
    const m = moving(c); const e = els[c.id];
    if (!m) { const w = where(c); if (w[0] === 'stock') return stockTap(); e?.classList.remove('no'); void e?.offsetWidth; e?.classList.add('no'); return; }
    const d = bestDst(...m); if (!d) { api.sound('bump'); m[1].forEach(k => { const el = els[k.id]; el.classList.remove('no'); void el.offsetWidth; el.classList.add('no'); }); return; }
    moveTo(m[0], m[1], d[0], d[1]);
  }
  function hint() {
    G.hints++; const cand = [];
    const add = (c, why) => cand.push([c, why]);
    const wt = top(G.waste); if (wt) for (let i = 0; i < 4; i++) if (canFound(wt, i)) add(wt, 'f');
    G.tab.forEach((t, i) => { const u = top(t); if (u) for (let j = 0; j < 4; j++) if (canFound(u, j)) add(u, 'f'); });
    G.tab.forEach((t, i) => { const k = t.findIndex(c => c.up); if (k < 0) return; const c = t[k]; if (k === 0 && c.r === 13) return; for (let j = 0; j < 7; j++) if (j !== i && canTab(c, j)) { add(c, 't'); break; } });
    if (wt) for (let j = 0; j < 7; j++) if (canTab(wt, j)) { add(wt, 't'); break; }
    const h = cand[0]; save();
    if (h) { const e = els[h[0].id]; e.classList.remove('hint'); void e.offsetWidth; e.classList.add('hint'); api.toast(h[1] === 'f' ? 'Esta carta puede subir a su montón' : 'Esta carta se puede mover a otra columna'); }
    else if (G.stock.length || G.waste.length) { api.toast('Saca cartas del mazo (arriba a la izquierda)'); const s = box.querySelector('.slot[data-p=stock]'); s?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 600, iterations: 2 }); }
    else api.toast('No veo más jugadas… puede que toque rendirse');
  }
  function auto() {
    clearTimeout(autoT); if (!G || G.won) return;
    for (const src of [...G.tab.map((t, i) => ['tab', i])]) { const c = top(G.tab[src[1]]); if (!c) continue; for (let i = 0; i < 4; i++) if (canFound(c, i)) { const el = els[c.id]; if (el) { el.classList.remove('vuela'); void el.offsetWidth; el.classList.add('vuela'); el.addEventListener('animationend', () => el.classList.remove('vuela'), { once: true }); } moveTo(src, [c], 'found', i); if (!G.won) autoT = setTimeout(auto, 170); return; } }
  }

  /* ---------- final ---------- */
  function win() {
    G.won = true; clearInterval(tick); save(); api.sound('win'); box.querySelector('.auto')?.remove(); setTimeout(() => box.classList.remove('flyall'), 800); api.fireworks(5500);
    api.cheer('win', '¡Las 52 cartas en su sitio!');
    const secs = G.timer ? G.secs : null, prev = G.timer ? prog.best?.[G.draw] : null, record = G.timer && (!prev || secs < prev);
    prog.wins = (prog.wins || 0) + 1; prog.best = prog.best || {}; if (G.timer) prog.best[G.draw] = Math.min(prev || 1e9, secs);
    prog.hist = [...(prog.hist || []), { d: G.draw, secs, moves: G.moves, at: Date.now() }].slice(-300); saveProg();
    api.finish({ game: 'solitario', draw: G.draw, won: true, moves: G.moves, secs: G.secs, timer: G.timer, undos: G.undos, hints: G.hints, recycles: G.recycles });
    const txt = `🃏 ¡He ganado un solitario (robar ${G.draw}) en IQMe${G.timer ? ` en ${mmss(G.secs)}` : ''} con ${G.moves} movimientos! ¿Lo mejoras? https://elialtarriba.github.io/IQMe/`;
    setTimeout(() => {
      document.querySelector('.cheer')?.remove();
      api.modal(`<div class="slw" style="text-align:center"><h2>🎉 ¡Solitario completado!</h2>${G.timer ? `<p style="margin:0">Lo has hecho en</p><div class="big">${mmss(G.secs)}</div>${record ? `<div class="rec">🏆 ${prev ? `¡Nuevo récord! Antes: ${mmss(prev)}` : '¡Tu primer récord!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord (robar ${G.draw}): <b>${mmss(prev)}</b></p>`}` : '<p>¡Sin mirar el reloj, como debe ser!</p>'}
        <div class="st"><div><b>${G.moves}</b><small>movimientos</small></div><div><b>${G.undos}</b><small>deshacer</small></div><div><b>${prog.wins}</b><small>ganadas</small></div></div>
        <div class="acts"><a class="btn" style="background:#25d366;color:#fff;text-decoration:none" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Compartir por WhatsApp</a></div>
        <div class="acts"><button class="btn" data-close id="slAgain">Otra partida</button><button class="btn ghost" id="slHist">🏆 Récords</button><button class="btn ghost" data-close id="slMenu">Menú</button></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      document.getElementById('slAgain').onclick = () => start(G.draw); document.getElementById('slMenu').onclick = menu; document.getElementById('slHist').onclick = () => histo(G.draw);
    }, 2600);
  }
  function giveUp() {
    api.modal(`<div style="text-align:center"><div style="font-size:46px">🏳️</div><h2>¿Te rindes?</h2><p class="note">A veces el reparto no tiene salida. No pasa nada.</p><div class="acts"><button class="btn" data-close>Seguir intentando</button><button class="btn ghost" id="slGive">Me rindo</button></div></div>`);
    document.getElementById('slGive').onclick = () => {
      document.getElementById('modal').classList.add('hide'); clearInterval(tick); const up = G.found.reduce((a, f) => a + f.length, 0);
      api.sound('lose'); api.cheer('lose', `Has subido ${up} de 52 cartas`);
      api.finish({ game: 'solitario', draw: G.draw, won: false, up, moves: G.moves, secs: G.secs, timer: G.timer, undos: G.undos, hints: G.hints, recycles: G.recycles });
      G.won = true; localStorage.removeItem(KEY); setTimeout(menu, 600);
    };
  }
  function histo(d) {
    d = +(d || prog.draw || 1); const L = (prog.hist || []).filter(h => h.d === d).sort((a, b) => (a.secs ?? 1e9) - (b.secs ?? 1e9) || a.moves - b.moves);
    api.modal(`<div class="slh"><h2>🏆 Mis solitarios</h2><div class="seg"><button class="btn sm ghost ${d === 1 ? 'on' : ''}" data-hd="1">Robar 1</button><button class="btn sm ghost ${d === 3 ? 'on' : ''}" data-hd="3">Robar 3</button></div>
      ${L.length ? `<p class="note" style="text-align:left;margin:6px 0 0">Del más rápido al más lento · ${L.length} ganada${L.length === 1 ? '' : 's'}</p><div class="hist">${L.slice(0, 50).map((h, i) => `<div class="${i ? '' : 'top1'}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i><span><b>${DF.format(h.at)}</b><small>${h.moves} movimientos</small></span><strong>${h.secs != null ? mmss(h.secs) : 'sin ⏱'}</strong></div>`).join('')}</div>` : `<p class="note">Todavía no has ganado ninguno con robar ${d}.</p>`}
      <div class="acts"><button class="btn" data-close>Cerrar</button></div></div>`);
    document.querySelectorAll('#sheet [data-hd]').forEach(b => b.onclick = () => histo(b.dataset.hd));
  }

  /* ---------- tocar y arrastrar ---------- */
  box.addEventListener('pointerdown', e => {
    if (!G || G.won) return; const el = e.target.closest('.cd'), sl = e.target.closest('.slot[data-p=stock]');
    if (sl && !el) { stockTap(); return; }
    if (!el) return; const c = byId(+el.dataset.id); const m = c && moving(c);
    drag = { c, m, x0: e.clientX, y0: e.clientY, moved: false, els: m ? m[1].map(k => els[k.id]) : [], start: m ? m[1].map(k => [parseFloat(els[k.id].style.left), parseFloat(els[k.id].style.top)]) : [] };
    try { el.setPointerCapture(e.pointerId); } catch {}
  });
  box.addEventListener('pointermove', e => {
    if (!drag || !drag.m) return; const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.moved && Math.hypot(dx, dy) < 7) return; if (!drag.moved) api.sound('card'); drag.moved = true;
    drag.els.forEach((el, k) => { el.classList.add('drag'); el.style.zIndex = 500 + k; el.style.left = drag.start[k][0] + dx + 'px'; el.style.top = drag.start[k][1] + dy + 'px'; });
  });
  const endDrag = e => {
    if (!drag) return; const d = drag; drag = null;
    if (!d.moved) { if (d.c) tapCard(d.c); return; }
    d.els.forEach(el => el.classList.remove('drag'));
    const B = box.querySelector('#slB').getBoundingClientRect(), px = e.clientX - B.left, py = e.clientY - B.top, { cw, ch, x, row } = geo;
    const col = [0, 1, 2, 3, 4, 5, 6].find(i => px >= x(i) - geo.gap / 2 && px <= x(i) + cw + geo.gap / 2);
    let ok = false;
    if (col != null) {
      const c = d.m[1][0];
      if (py < row - geo.gap && col >= 3 && d.m[1].length === 1 && canFound(c, col - 3)) { moveTo(d.m[0], d.m[1], 'found', col - 3); ok = true; }
      else if (py >= row - geo.gap && canTab(c, col) && !(d.m[0][0] === 'tab' && d.m[0][1] === col)) { moveTo(d.m[0], d.m[1], 'tab', col); ok = true; }
    }
    if (!ok) { api.sound('bump'); draw(); }
  };
  box.addEventListener('pointerup', endDrag); box.addEventListener('pointercancel', () => { drag = null; draw(); });
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-new],[data-cont],[data-tog],[data-histo],[data-a],[data-tt],[data-snd]'); if (!t) return;
    if ('snd' in t.dataset) { api.setSound(!api.soundOn()); t.textContent = api.soundOn() ? '🔊' : '🔇'; if (api.soundOn()) api.sound('card'); return; }
    if (t.dataset.new) start(+t.dataset.new);
    else if ('cont' in t.dataset) { G = load(); if (G) play(); }
    else if ('tog' in t.dataset) { prog.timer = !prog.timer; t.classList.toggle('on', prog.timer); saveProg(); api.sound('tap'); }
    else if ('histo' in t.dataset) histo();
    else if ('tt' in t.dataset) { G.timer = !G.timer; prog.timer = G.timer; saveProg(); t.classList.toggle('off', !G.timer); t.textContent = G.timer ? '⏱ ' + mmss(G.secs) : '⏱ sin tiempo'; api.toast(G.timer ? '⏱ Tiempo a la vista' : 'Tiempo oculto: juega tranquila'); save(); }
    else if (t.dataset.a === 'undo') { const h = G.hist.pop(); if (!h) return; Object.assign(G, JSON.parse(h)); G.undos++; G.moves++; api.sound('card'); save(); draw(); }
    else if (t.dataset.a === 'hint') hint();
    else if (t.dataset.a === 'give') giveUp();
    else if (t.dataset.a === 'menu') { save(); menu(); }
    else if (t.dataset.a === 'auto') { t.remove(); auto(); }
  });
  const onR = () => { if (G && box.querySelector('#slB')) { layout(); const B = box.querySelector('#slB'); B.innerHTML = ''; els = {}; draw(); } };
  addEventListener('resize', onR);
  menu();
  return { busy: () => !!(G && !G.won && G.moves > 0), unmount() { clearInterval(tick); clearTimeout(autoT); if (G && !G.won) save(); removeEventListener('resize', onR); } };
}
