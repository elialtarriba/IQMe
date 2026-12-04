// IQMe · PARCHÍS: contra IQMe, en el mismo móvil u online. Sal con un 5, da la vuelta y mete tus fichas en el centro.
const COLS = ['#c8372d', '#3f7d3a', '#3c62a8', '#e7b21f'], CNAME = ['Rojo', 'Verde', 'Azul', 'Amarillo'], CDARK = ['#7e1d16', '#1f4a1c', '#1e3766', '#9a7208'];
const START = [0, 13, 26, 39], SAFE = new Set([0, 13, 26, 39, 8, 21, 34, 47]);
/* geometría del dibujo (en píxeles del original de 1254) */
const GL = [71, 144, 211, 279, 348, 417, 475], GV = [475, 584, 669, 777], GR = [777, 833, 901, 972, 1041, 1107, 1180];
const GT = [58, 126, 197, 269, 337, 407, 478], GH = [450, 550, 628, 728], GB = [701, 777, 849, 922, 996, 1071, 1150];
const mid = (a, i) => (a[i] + a[i + 1]) / 2;
const cx = c => (c < 6 ? mid(GL, c) : c < 9 ? mid(GV, c - 6) : mid(GR, c - 9)) / 1254;
const cy = r => (r < 6 ? mid(GT, r) : r < 9 ? mid(GH, r - 6) : mid(GB, r - 9)) / 1254;
const TRACK = (() => { const t = [], P = (r, c) => t.push([r, c]);
  for (let c = 1; c <= 5; c++) P(6, c); for (let r = 5; r >= 0; r--) P(r, 6); P(0, 7); for (let r = 0; r <= 5; r++) P(r, 8);
  for (let c = 9; c <= 14; c++) P(6, c); P(7, 14); for (let c = 14; c >= 9; c--) P(8, c); for (let r = 9; r <= 14; r++) P(r, 8);
  P(14, 7); for (let r = 14; r >= 9; r--) P(r, 6); for (let c = 5; c >= 0; c--) P(8, c); P(7, 0); P(6, 0); return t; })();
const HOMEC = [[1, 2, 3, 4, 5].map(c => [7, c]), [1, 2, 3, 4, 5].map(r => [r, 7]), [13, 12, 11, 10, 9].map(c => [7, c]), [13, 12, 11, 10, 9].map(r => [r, 7])];
const BASE = [[[205, 195], [334, 195], [205, 318], [334, 318]], [[915, 195], [1045, 195], [915, 318], [1045, 318]], [[915, 853], [1045, 853], [915, 982], [1045, 982]], [[205, 853], [334, 853], [205, 982], [334, 982]]];
const META = [[548, 590], [626, 515], [704, 590], [626, 665]];
const QUIPS = ['Voy a por ti, sin rencor.', 'El dado y yo somos íntimos.', 'Esto lo he calculado… más o menos.', 'Ni caso, que solo es un juego.', 'Mis fichas tienen prisa.', 'Respira, que ahora te toca a ti.'];
const BOT = 'IQMe';

/* dibujitos del manual */
const tok = (x, y, c, r = 11) => `<circle cx="${x}" cy="${y + 3}" r="${r}" fill="#0003"/><circle cx="${x}" cy="${y}" r="${r}" fill="${COLS[c]}" stroke="${CDARK[c]}" stroke-width="2"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .3}" fill="#fff8"/>`;
const PIP = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const die = (x, y, n, s = 40) => { const p = { 1: [[.5, .5]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] }[n]; return `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="9" fill="#fffaf0" stroke="#3b2a1e" stroke-width="2.5"/>${p.map(([a, b]) => `<circle cx="${x + a * s}" cy="${y + b * s}" r="${s * .09}" fill="#3b2a1e"/>`).join('')}`; };
const cells = (x, y, n, w = 26, hl = -1, col = '#fbf3e3') => Array.from({ length: n }, (_, i) => `<rect x="${x + i * w}" y="${y}" width="${w}" height="${w}" fill="${i === hl ? '#f6d98a' : col}" stroke="#a88a62" stroke-width="1.5"/>`).join('');
export const HELP = { title: 'Parchís', steps: [
  { t: 'Saca un 5 para salir', d: 'Tus 4 fichas empiezan en su casa. Con un 5 sale una a tu casilla de salida.', img: `<svg viewBox="0 0 220 130"><rect x="16" y="22" width="80" height="80" rx="12" fill="${COLS[0]}"/><circle cx="40" cy="46" r="13" fill="#f6ead2"/><circle cx="72" cy="46" r="13" fill="#f6ead2"/><circle cx="40" cy="78" r="13" fill="#f6ead2"/><circle cx="72" cy="78" r="13" fill="#f6ead2"/>${tok(40, 46, 0)}${tok(72, 78, 0)}${die(112, 20, 5)}${cells(108, 80, 4)}${tok(121, 93, 0)}<path d="M74 60Q100 70 116 86" fill="none" stroke="#064456" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/></svg>` },
  { t: 'Da la vuelta y entra al centro', d: 'Toca la ficha que quieres mover. Al dar la vuelta entra por el pasillo de tu color. Para llegar al centro hace falta el número justo.', pic: 'icono-parchis.webp' },
  { t: 'Come y cuenta 20', d: 'Si caes en una ficha rival, vuelve a su casa y tú avanzas 20 más. En las casillas con ★ nadie te puede comer.', img: `<svg viewBox="0 0 220 130">${cells(20, 50, 7)}${tok(59, 63, 0)}${tok(137, 63, 2)}<path d="M59 44Q98 10 137 44" fill="none" stroke="#064456" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><text x="98" y="112" text-anchor="middle" font-size="22" font-weight="800" fill="#064456" font-family="sans-serif">+20</text><text x="196" y="72" font-size="24" fill="#d4a017" text-anchor="middle">★</text></svg>` },
  { t: 'El 6 repite', d: 'Con un 6 vuelves a tirar (y si ya tienes todas fuera, cuenta 7). Tres 6 seguidos: la última ficha vuelve a casa. Cada ficha que llega al centro suma 10.', img: `<svg viewBox="0 0 220 130">${die(40, 40, 6, 50)}<text x="112" y="78" font-size="30" text-anchor="middle">🔁</text>${die(140, 40, 6, 50)}</svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .px{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:8px 8px calc(10px + env(safe-area-inset-bottom));overflow:auto}
  .px .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:4px}
  .px .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .px .opt h3{font-size:19px}.px .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .px .seg{display:flex;gap:6px;flex-wrap:wrap}.px .seg .btn{flex:1}.px .seg .btn.on{background:var(--acc);color:var(--onacc)}
  .px .lbl{font-weight:800;font-size:13px;color:var(--soft);margin-bottom:-4px}
  .px .pl{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;width:100%}
  .px .pl span{display:flex;align-items:center;gap:6px;background:var(--card);border:2px solid var(--line);border-radius:99px;padding:3px 10px 3px 4px;font-weight:800;font-size:13.5px}
  .px .pl span.on{border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 30%,transparent)}
  .px .pl i{width:20px;height:20px;border-radius:50%;border:2px solid #0003}.px .pl small{color:var(--soft)}
  .px .bw{position:relative;isolation:isolate;width:min(100%,62vh,560px);aspect-ratio:1;flex:none;border-radius:6%;background:url(${IQI('parchis-tablero.webp')}) center/100% 100%;box-shadow:0 10px 24px #4a2e1233;touch-action:none;-webkit-user-select:none;user-select:none}
  .px .mk{position:absolute;transform:translate(-50%,-50%);pointer-events:none;display:grid;place-items:center;color:#d4a017;font-size:calc(var(--s)*.5);text-shadow:0 1px 0 #fff}
  .px .st{position:absolute;transform:translate(-50%,-50%);border-radius:5px;pointer-events:none;opacity:.55}
  .px .pc{position:absolute;width:calc(var(--s)*.82);height:calc(var(--s)*.82);transform:translate(-50%,-58%);border-radius:50%;transition:left .16s ease,top .16s ease;pointer-events:none;
    background:radial-gradient(circle at 35% 30%,#fff9 0 14%,transparent 16%),radial-gradient(circle at 50% 45%,var(--c) 55%,var(--d) 100%);box-shadow:0 calc(var(--s)*.12) 0 var(--d),0 calc(var(--s)*.18) calc(var(--s)*.12) #0005}
  .px .pc.can{animation:pxp 0.8s ease-in-out infinite;z-index:20}@keyframes pxp{50%{transform:translate(-50%,-75%) scale(1.12);box-shadow:0 calc(var(--s)*.12) 0 var(--d),0 0 0 calc(var(--s)*.14) #fff,0 0 calc(var(--s)*.4) #ffd54a}}
  .px .die{width:78px;height:78px;flex:none;background:none;border:0;padding:0;perspective:420px;cursor:pointer;position:relative}
  .px .die::after{content:"";position:absolute;left:12%;right:12%;bottom:-10px;height:12px;border-radius:50%;background:radial-gradient(ellipse,#3a234055,#3a234000 70%)}
  .px .die:not([disabled])::before{content:"";position:absolute;inset:4px;border-radius:20px;box-shadow:0 0 0 4px #ffd54a,0 0 16px #ffd54a;animation:pxglow 1.2s ease-in-out infinite}@keyframes pxglow{50%{opacity:.25}}
  .px .cube{position:absolute;inset:8px;transform-style:preserve-3d;transition:transform .95s cubic-bezier(.2,.75,.25,1.08)}
  .px .cube .f{position:absolute;inset:0;border-radius:14px;background:radial-gradient(circle at 30% 25%,#fffdf6,#f6ead2 70%,#e8d6b2);box-shadow:inset 0 0 0 2px #e2cfa8,inset 0 -4px 6px #c9a77455;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:9px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .px .cube .f i{width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#3c8a92,#1d6b73 60%,#0f4247);box-shadow:inset 0 1px 1px #0006;place-self:center;visibility:hidden}
  .px .cube .f i.on{visibility:visible}.px .cube .f1 i.on{width:15px;height:15px;background:radial-gradient(circle at 35% 30%,#e06a4e,#c4553a 60%,#8a3422)}
  .px .cube .f1{transform:translateZ(31px)}.px .cube .f6{transform:rotateY(180deg) translateZ(31px)}.px .cube .f2{transform:rotateY(90deg) translateZ(31px)}
  .px .cube .f5{transform:rotateY(-90deg) translateZ(31px)}.px .cube .f3{transform:rotateX(90deg) translateZ(31px)}.px .cube .f4{transform:rotateX(-90deg) translateZ(31px)}
  .px .pc.drag{transition:none;z-index:99!important;animation:none;transform:translate(-50%,-72%) scale(1.25)}
  .px .tgt{position:absolute;width:calc(var(--s)*1.1);height:calc(var(--s)*1.1);transform:translate(-50%,-50%);border-radius:50%;border:3px dashed #ffd54a;box-shadow:0 0 12px #ffd54a;pointer-events:none;z-index:9;animation:pxt 1s ease-in-out infinite}@keyframes pxt{50%{transform:translate(-50%,-50%) scale(1.2)}}
  .px .foot{display:flex;align-items:center;gap:12px;width:min(460px,100%)}
  .px .msg{flex:1;background:var(--card);border:2px solid var(--line);border-radius:16px;padding:8px 12px;font-weight:800;font-size:14.5px;min-height:50px;display:flex;align-items:center}
  .px .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2,#f3e6cf);border-radius:16px;padding:8px}
  </style><div class="px" id="px"></div>`;
  const box = root.querySelector('#px'), esc = api.esc, cloud = api.store.cloud;
  let S = null, mode = null, code = null, unsub = null, busy = false, botT, seen = 0, st = null, opt = { rivals: 1, pcs: 4, locals: 2 };
  const me = () => api.me.name;
  const myIdx = () => mode === 'bot' ? 0 : mode === 'local' ? S.turn : S ? S.players.findIndex(p => p.n === me()) : -1;
  const isMyTurn = () => S && S.winner < 0 && (mode === 'local' || (mode === 'bot' ? S.turn === 0 : S.players[S.turn]?.n === me()));
  const newStats = () => ({ rolls: 0, eaten: 0, lost: 0, home: 0, sixes: 0, t0: Date.now() });

  /* ---------- menú ---------- */
  function menu() {
    if (unsub) { unsub(); unsub = null; } clearTimeout(botT); S = null; mode = null; busy = false; api.clearReport();
    const sg = (k, vals, lab) => `<div class="seg">${vals.map(v => `<button class="btn sm ghost ${opt[k] === v ? 'on' : ''}" data-o="${k}" data-v="${v}">${lab(v)}</button>`).join('')}</div>`;
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🎲 ¿Cuántas fichas?</h3>${sg('pcs', [2, 4], v => v === 2 ? 'Rápida · 2 fichas' : 'Normal · 4 fichas')}</div>
      <div class="opt"><h3>🤖 Contra IQMe</h3><p>Juega contra la máquina de la app.</p><div class="lbl">Rivales</div>${sg('rivals', [1, 2, 3], v => v + ' IQMe')}<button class="btn" data-bot>Jugar contra IQMe</button></div>
      <div class="opt"><h3>👨‍👩‍👧 En este móvil</h3><p>Os pasáis el móvil por turnos. Cada uno con su color.</p><div class="lbl">Jugadores</div>${sg('locals', [2, 3, 4], v => v + ' jugadores')}<button class="btn" data-local>Empezar</button></div>
      <div class="opt"><h3>🌍 Online con amigos</h3><p>${cloud ? 'De 2 a 4 jugadores, cada uno en su móvil.' : '📶 Para jugar online hace falta internet. Lo demás funciona sin conexión.'}</p><div class="seg"><button class="btn sm" data-new ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-join ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div></div>`;
  }
  const colorsFor = n => n === 2 ? [0, 2] : n === 3 ? [0, 1, 2] : [0, 1, 2, 3];
  function fresh(players, N) { const cs = colorsFor(players.length); return { players: players.map((p, i) => ({ ...p, c: cs[i] })), N, pcs: players.map(() => Array(N).fill(-1)), turn: 0, dice: 0, sixes: 0, phase: 'roll', bonus: 0, lastK: -1, seq: 0, last: null, winner: -1, started: true }; }

  /* ---------- reglas ---------- */
  const abs = (pl, p) => (START[S.players[pl].c] + p) % 52;
  function onTrack(a, exclude) { const o = []; S.pcs.forEach((ps, pl) => ps.forEach((p, k) => { if (p >= 0 && p <= 50 && abs(pl, p) === a && !(exclude && exclude[0] === pl && exclude[1] === k)) o.push([pl, k]); })); return o; }
  const barrier = (a, ex) => { const o = onTrack(a, ex); return o.length >= 2 && o[0][0] === o[1][0]; };
  function target(pl, k, n) { // dónde acabaría la ficha k con n; null si no puede
    const p = S.pcs[pl][k];
    if (p === -1) { if (n !== 5) return null; const a = START[S.players[pl].c], o = onTrack(a); if (o.filter(([q]) => q === pl).length >= 2) return null; const cap = o.find(([q]) => q !== pl); if (o.length >= 2 && !cap) return null; return { to: 0, cap: cap || null, exit: true }; }
    if (p >= 56) return null; const q = p + n; if (q > 56) return null;
    for (let s = p + 1; s <= Math.min(q, 50); s++) if (barrier(abs(pl, s), [pl, k])) return null;
    if (q <= 50) { const a = abs(pl, q), o = onTrack(a, [pl, k]); if (o.length >= 2) return null; if (o.length === 1 && o[0][0] !== pl) { if (SAFE.has(a)) return { to: q }; return { to: q, cap: o[0] }; } }
    return { to: q };
  }
  function legal(pl, n) {
    const L = []; S.pcs[pl].forEach((p, k) => { const t = target(pl, k, n); if (t) L.push({ k, ...t }); });
    if (n === 5 && S.phase === 'move') { const ex = L.filter(m => m.exit); if (ex.length) return [ex[0]]; } // con un 5 hay que sacar
    return L;
  }
  const steps = () => S.phase === 'bonus' ? S.bonus : S.dice === 6 && S.pcs[S.turn].every(p => p !== -1) ? 7 : S.dice;

  /* ---------- tablero ---------- */
  function ptOf(pl, k, p) {
    const c = S.players[pl].c;
    if (p === -1) { const [x, y] = BASE[c][k]; return [x / 1254, y / 1254]; }
    if (p >= 56) { const [x, y] = META[c], o = [[-1, -1], [1, -1], [-1, 1], [1, 1]][k]; return [(x + o[0] * 20) / 1254, (y + o[1] * 20) / 1254]; }
    const [r, cc] = p <= 50 ? TRACK[abs(pl, p)] : HOMEC[c][p - 51]; return [cx(cc), cy(r)];
  }
  function render() {
    const cur = S.turn, mine = isMyTurn();
    box.innerHTML = `<div class="pl">${S.players.map((p, i) => `<span class="${i === cur && S.winner < 0 ? 'on' : ''}"><i style="background:${COLS[p.c]}"></i>${esc(p.n)} <small>${S.pcs[i].filter(x => x >= 56).length}/${S.N}</small></span>`).join('')}</div>
      <div class="bw" id="bw">${[...SAFE].map(a => { const [r, c] = TRACK[a], s = START.indexOf(a); return s >= 0 ? `<div class="st" style="left:${cx(c) * 100}%;top:${cy(r) * 100}%;width:5.2%;height:5.2%;background:${COLS[s]}"></div>` : ''; }).join('')}
        ${[...SAFE].map(a => { const [r, c] = TRACK[a]; return `<div class="mk" style="left:${cx(c) * 100}%;top:${cy(r) * 100}%">${START.includes(a) ? '' : '★'}</div>`; }).join('')}
        ${S.players.map((p, pl) => S.pcs[pl].map((x, k) => `<div class="pc" id="pc${pl}_${k}" style="--c:${COLS[p.c]};--d:${CDARK[p.c]}"></div>`).join('')).join('')}</div>
      <div class="foot"><div class="msg" id="pxMsg"></div><button class="die" id="die" aria-label="Tirar el dado" ${mine && S.phase === 'roll' && !busy ? '' : 'disabled'}><div class="cube" id="cube">${[1, 2, 3, 4, 5, 6].map(n => `<div class="f f${n}">${Array(9).fill(0).map((_, k) => `<i class="${PIP[n].includes(k) ? 'on' : ''}"></i>`).join('')}</div>`).join('')}</div></button></div>
      <div class="seg" style="width:min(460px,100%)">${S.winner >= 0 ? '<button class="btn" data-again>Otra partida</button>' : ''}<button class="btn ghost sm" data-menu>Menú</button></div>`;
    const bw = box.querySelector('#bw'); bw.style.setProperty('--s', bw.clientWidth * .055 + 'px');
    placeAll(); face(S.dice || 5); highlight();
    say(S.winner >= 0 ? `🎉 ¡${S.players[S.winner].n} gana el parchís!` : S.last?.txt ? S.last.txt + (mine ? (S.phase === 'roll' ? ' · Tira el dado.' : '') : '') : mine ? `${mode === 'local' ? S.players[cur].n + ': ' : ''}toca el dado para tirar.` : `Turno de ${S.players[cur].n}.`);
  }
  function placeAll() {
    const groups = {}; S.pcs.forEach((ps, pl) => ps.forEach((p, k) => { const key = p === -1 ? `b${pl}${k}` : p >= 56 ? `m${pl}${k}` : p <= 50 ? 't' + abs(pl, p) : `h${pl}${p}`; (groups[key] = groups[key] || []).push([pl, k]); }));
    for (const g of Object.values(groups)) g.forEach(([pl, k], i) => { const e = box.querySelector(`#pc${pl}_${k}`); if (!e) return; let [x, y] = ptOf(pl, k, S.pcs[pl][k]); if (g.length > 1) { x += (i ? .012 : -.012); y += (i ? .008 : -.008); } e.style.left = x * 100 + '%'; e.style.top = y * 100 + '%'; e.style.zIndex = 10 + Math.round(y * 100); });
  }
  const say = t => { const m = box.querySelector('#pxMsg'); if (m) m.textContent = t; };
  let rx = 0, ry = 0; // dado 3D: gira hasta enseñar la cara n
  const ROT = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  function face(n, spin) {
    const c = box.querySelector('#cube'); if (!c || !ROT[n]) return; const [x, y] = ROT[n];
    if (spin) { rx += 720 + (Math.random() < .5 ? 360 : 0); ry += 720; rx = rx - (rx % 360) + x; ry = ry - (ry % 360) + y; c.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; }
    else { rx = x; ry = y; c.style.transition = 'none'; c.style.transform = `rotateX(${x - 12}deg) rotateY(${y + 18}deg)`; void c.offsetWidth; c.style.transition = ''; }
  }
  let moves = [];
  function highlight() { box.querySelectorAll('.pc.can').forEach(e => e.classList.remove('can')); if (!(S.phase === 'move' || S.phase === 'bonus') || !isMyTurn() || busy) return; moves.forEach(m => box.querySelector(`#pc${S.turn}_${m.k}`)?.classList.add('can')); }

  /* ---------- un turno ---------- */
  function roll(forced) {
    if (busy || S.winner >= 0 || S.phase !== 'roll') return; busy = true; fallos = 0; const pl = S.turn, n = forced || 1 + Math.random() * 6 | 0;
    const d = box.querySelector('#die'); if (d) d.disabled = true; face(n, true); api.sound('slide');
    setTimeout(() => {
      api.sound('drop'); S.dice = n; S.sixes = n === 6 ? S.sixes + 1 : 0; S.phase = 'move'; busy = false;
      if (myIdx() === pl && mode !== 'local') { st.rolls++; if (n === 6) st.sixes++; }
      const who = S.players[pl].n;
      if (S.sixes === 3) { // tres seises: la última ficha movida vuelve a casa
        const k = S.lastK, p = k >= 0 ? S.pcs[pl][k] : -1; let txt = `${who} saca el tercer 6 seguido`;
        if (k >= 0 && p >= 0 && p <= 50) { S.pcs[pl][k] = -1; txt += ' y su última ficha vuelve a casa 😱'; api.sound('lose'); } else txt += ': pierde el turno';
        S.last = { who: pl, txt }; S.sixes = 0; return endTurn(true);
      }
      moves = legal(pl, steps());
      if (!moves.length) { S.last = { who: pl, txt: `${who} saca un ${n} y no puede mover` }; return n === 6 ? again() : endTurn(true); }
      S.last = { who: pl, txt: `${who} saca un ${n}${steps() === 7 ? ' (cuenta 7)' : ''}` };
      if (mode === 'online') push();
      if (S.players[pl].bot) return botPick();
      render(); say(S.last.txt + (moves.length === 1 ? ' · Coge la ficha que brilla y llévala a su casilla.' : ' · Coge una de las fichas que brillan y llévala a su casilla.'));
    }, 1000);
  }
  function path(pl, from, to) { const P = []; for (let p = Math.max(0, from + 1); p <= to; p++) P.push(p); return from === -1 ? [0] : P; }
  function doMove(m, ya) { // ya = la ficha ya la ha llevado la jugadora con el dedo
    if (busy) return; busy = true; const pl = S.turn, k = m.k, from = S.pcs[pl][k], who = S.players[pl].n; highlight();
    box.querySelectorAll('.pc.can').forEach(e => e.classList.remove('can'));
    const P = ya ? [m.to] : path(pl, from, m.to); let i = 0;
    const step = () => {
      if (i < P.length) { S.pcs[pl][k] = P[i++]; placeAll(); api.sound('tap'); setTimeout(step, 150); return; }
      S.lastK = k; let txt = S.last?.txt || '', bonus = 0;
      if (m.exit) txt = `${who} saca una ficha 🎉`;
      if (m.cap) { const [q, kk] = m.cap; S.pcs[q][kk] = -1; bonus = 20; txt = `¡${who} se come una ficha de ${S.players[q].n}! Cuenta 20 🍽️`; api.sound('star'); if (myIdx() === pl && mode !== 'local') st.eaten++; if (mode !== 'local' && q === myIdx() && pl !== q) st.lost++; if (mode === 'bot' && q === 0) st.lost++; }
      if (m.to >= 56) { bonus = 10; txt = `¡${who} mete una ficha en el centro! Cuenta 10 🏠`; api.sound('star'); if (myIdx() === pl && mode !== 'local') st.home++; }
      placeAll(); S.last = { who: pl, txt }; busy = false;
      if (S.pcs[pl].every(p => p >= 56)) { S.winner = pl; S.seq++; if (mode === 'online') push(); render(); return finish(); }
      if (bonus) { S.phase = 'bonus'; S.bonus = bonus; moves = legal(pl, bonus); if (moves.length) { S.last.txt += ''; if (mode === 'online') push(); if (S.players[pl].bot) return botPick(); render(); say(txt + ` · Coge la ficha que quieras y llévala ${bonus} casillas más (te marco dónde).`); return; } S.last.txt += ` (no puede contar ${bonus})`; }
      if (S.dice === 6 && S.phase !== 'bonus-done') return again();
      endTurn();
    }; step();
  }
  function again() { S.phase = 'roll'; S.bonus = 0; S.seq++; if (S.last) S.last.txt += ' · ¡Vuelve a tirar!'; if (mode === 'online') push(); render(); if (S.players[S.turn].bot) botRoll(); }
  function endTurn() {
    S.phase = 'roll'; S.bonus = 0; S.sixes = 0; S.lastK = -1; S.turn = (S.turn + 1) % S.players.length; S.seq++;
    if (mode === 'online') push(); render(); if (mode === 'local' && S.winner < 0) say((S.last?.txt ? S.last.txt + ' · ' : '') + `Pasa el móvil a ${S.players[S.turn].n}.`);
    if (S.players[S.turn].bot) botRoll(); else if (isMyTurn() && mode !== 'local') api.sound('star');
  }
  /* bonus: tras mover el bonus, si el dado era 6 se vuelve a tirar */
  function botRoll() { clearTimeout(botT); botT = setTimeout(() => { if (!S || S.winner >= 0 || !S.players[S.turn].bot) return; if (Math.random() < .35) say(S.players[S.turn].n + ': «' + QUIPS[Math.random() * QUIPS.length | 0] + '»'); setTimeout(() => roll(), 700); }, 600); }
  function danger(pl, a) { if (SAFE.has(a)) return false; for (let q = 0; q < S.players.length; q++) if (q !== pl) for (const p of S.pcs[q]) if (p >= 0 && p <= 50) { const d = (a - abs(q, p) + 52) % 52; if (d >= 1 && d <= 6) return true; } return false; }
  function botPick() {
    const pl = S.turn; let best = null, bs = -1e9;
    for (const m of moves) { const p = S.pcs[pl][m.k]; let s = m.to / 10;
      if (m.cap) s += 100; if (m.to >= 56) s += 80; if (m.exit) s += 60; if (m.to > 50 && p <= 50) s += 40;
      if (m.to <= 50) { const a = abs(pl, m.to); if (SAFE.has(a)) s += 25; if (danger(pl, a)) s -= 40; }
      if (p >= 0 && p <= 50 && danger(pl, abs(pl, p))) s += 22; s += Math.random() * 3;
      if (s > bs) { bs = s; best = m; } }
    clearTimeout(botT); botT = setTimeout(() => { render(); say(S.last.txt); setTimeout(() => doMove(best), 500); }, 500);
  }
  function finish() {
    const winnerName = S.players[S.winner].n;
    if (mode === 'local') { api.sound('win'); api.cheer('win', `¡${winnerName} gana el parchís!`); return; }
    const won = S.winner === myIdx(); api.sound(won ? 'win' : 'lose');
    api.cheer(won ? 'win' : 'lose', won ? '¡Todas tus fichas en el centro!' : `${winnerName} ha llegado antes`);
    api.finish({ game: 'parchis', mode, outcome: won ? 'win' : 'lose', winner: winnerName, players: S.players.length, rolls: st.rolls, eaten: st.eaten, lost: st.lost, home: st.home, secs: (Date.now() - st.t0) / 1000 });
  }

  /* ---------- tu ficha: la coges y la llevas tú hasta su casilla ---------- */
  let G = null, fallos = 0;
  const bpt = (e, bw) => { const r = bw.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  function marcar(m) { const bw = box.querySelector('#bw'); bw?.querySelectorAll('.tgt').forEach(t => t.remove()); if (!m || !bw) return; const [x, y] = ptOf(S.turn, m.k, m.to); const t = document.createElement('div'); t.className = 'tgt'; t.style.left = x * 100 + '%'; t.style.top = y * 100 + '%'; bw.appendChild(t); }
  box.addEventListener('pointerdown', e => {
    const bw = e.target.closest('#bw'); if (!bw || !S || busy || !isMyTurn() || S.players[S.turn].bot || !(S.phase === 'move' || S.phase === 'bonus')) return;
    const [x, y] = bpt(e, bw); let best = null, bd = .07;
    for (const m of moves) { const [px, py] = ptOf(S.turn, m.k, S.pcs[S.turn][m.k]), d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; best = m; } }
    if (!best) return; e.preventDefault(); try { bw.setPointerCapture(e.pointerId); } catch {}
    const el = box.querySelector(`#pc${S.turn}_${best.k}`); el.classList.remove('can'); el.classList.add('drag');
    G = { m: best, el, bw }; api.sound('pick'); if (S.phase === 'bonus' || fallos) marcar(best);
  });
  box.addEventListener('pointermove', e => { if (!G) return; const [x, y] = bpt(e, G.bw); G.el.style.left = x * 100 + '%'; G.el.style.top = y * 100 + '%'; });
  const soltar = e => {
    if (!G) return; const g = G; G = null; g.el.classList.remove('drag'); const [x, y] = bpt(e, g.bw);
    // ¿la has dejado en su casilla? (cualquier ficha que pueda ir ahí con esta tirada)
    const ok = moves.find(m => { const [tx, ty] = ptOf(S.turn, m.k, m.to); return (m.k === g.m.k || S.pcs[S.turn][m.k] === S.pcs[S.turn][g.m.k]) && Math.hypot(tx - x, ty - y) < .045; });
    const sameSpot = Math.hypot(...(([px, py]) => [px - x, py - y])(ptOf(S.turn, g.m.k, S.pcs[S.turn][g.m.k]))) < .03;
    if (ok) { fallos = 0; marcar(null); api.sound('click'); return doMove({ ...ok, k: g.m.k }, true); }
    placeAll(); highlight(); if (sameSpot) return;
    fallos++; api.sound('bump'); marcar(g.m);
    say(S.phase === 'bonus' ? `Esa no es: avanza ${S.bonus} casillas. Te marco dónde va.` : g.m.exit ? 'Con el 5, la ficha sale a tu casilla de salida. Te la marco.' : `Esa no es: cuenta ${steps()} casillas. Te marco dónde va.`);
  };
  box.addEventListener('pointerup', soltar); box.addEventListener('pointercancel', () => { if (G) { G.el.classList.remove('drag'); G = null; placeAll(); highlight(); } });

  /* ---------- online ---------- */
  const ref = c => api.store.db.doc('games/PCH-' + c);
  async function push() { S.seq = (S.seq || 0) + 1; seen = S.seq; try { await ref(code).set({ type: 'parchis', code, ...JSON.parse(JSON.stringify(S)), at: Date.now() }); } catch { api.toast('No se pudo enviar la jugada'); } }
  function lobby() {
    const host = S.players[0]?.n === me(), cs = colorsFor(Math.max(2, S.players.length));
    box.innerHTML = `<div class="menu"><div class="opt"><h3>Partida de parchís</h3><div class="codebox">${esc(code)}</div><p>Pasa este código: tus amigos entran en IQMe → Parchís → «Unirme con código».</p>
      <div class="pl">${S.players.map((p, i) => `<span><i style="background:${COLS[cs[i] ?? i]}"></i>${esc(p.n)}</span>`).join('')}</div>
      ${host ? `<button class="btn" data-start ${S.players.length < 2 ? 'disabled' : ''}>${S.players.length < 2 ? 'Esperando jugadores…' : `Empezar con ${S.players.length}`}</button>` : '<p class="note">Esperando a que empiece la partida…</p>'}
      <button class="btn ghost sm" data-menu>Salir</button></div></div>`;
  }
  function listen() {
    if (unsub) unsub();
    unsub = ref(code).onSnapshot(s => {
      if (!s.exists || mode !== 'online') return; const d = s.data();
      if (!d.started) { S = d; return lobby(); }
            if (!S?.started || !box.querySelector('#bw')) { S = d; seen = d.seq; if (!st) st = newStats(); render(); return; }
      if (d.seq <= seen) return; // eco de mi propia jugada
      const prev = S; S = d; seen = d.seq;
      if (!busy) { render(); if (S.winner >= 0 && prev.winner < 0) finish(); else if (isMyTurn() && prev.turn !== S.turn) api.sound('star'); }
    }, () => api.toast('Se perdió la conexión con la partida'));
  }
  async function create() {
    code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join(''); mode = 'online';
    S = { players: [{ n: me() }], N: opt.pcs, started: false, seq: 0 }; await push(); lobby(); listen();
  }
  function join() {
    api.modal(`<h2>Unirme al parchís</h2><label class="f">Código de 4 letras<input class="in" id="pxCode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="pxJm"></div><div class="acts"><button class="btn" id="pxGo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('pxGo').onclick = async () => {
      const c = document.getElementById('pxCode').value.trim().toUpperCase(), m = document.getElementById('pxJm');
      try { const s = await ref(c).get(); if (!s.exists) { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(), inside = d.players.some(p => p.n === me());
        if (d.started && !inside) { m.textContent = 'Esa partida ya ha empezado'; return; }
        if (!inside && d.players.length >= 4) { m.textContent = 'La partida está llena (4 jugadores)'; return; }
        if (!inside) { d.players.push({ n: me() }); d.at = Date.now(); await ref(c).set(d); }
        document.getElementById('modal').classList.add('hide'); code = c; mode = 'online'; st = newStats(); S = null; listen();
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  box.addEventListener('click', async e => {
    const t = e.target.closest('#die,[data-o],[data-bot],[data-local],[data-new],[data-join],[data-start],[data-again],[data-menu]'); if (!t) return;
    if (t.dataset.o) { opt[t.dataset.o] = +t.dataset.v; api.sound('tap'); return menu(); }
    if (t.id === 'die') { if (!t.disabled) roll(); }
    else if ('bot' in t.dataset) { mode = 'bot'; S = fresh([{ n: me() }, ...Array.from({ length: opt.rivals }, (_, i) => ({ n: opt.rivals > 1 ? `${BOT} ${i + 1}` : BOT, bot: true }))], opt.pcs); st = newStats(); render(); }
    else if ('local' in t.dataset) { mode = 'local'; const cs = colorsFor(opt.locals); S = fresh(cs.map(c => ({ n: CNAME[c] })), opt.pcs); st = newStats(); render(); }
    else if ('new' in t.dataset) create();
    else if ('join' in t.dataset) join();
    else if ('start' in t.dataset) { S = fresh(S.players.map(p => ({ n: p.n })), S.N || opt.pcs); st = newStats(); seen = 0; await push(); render(); }
    else if ('menu' in t.dataset) menu();
    else if ('again' in t.dataset) { api.clearReport(); st = newStats(); const sq = S.seq; S = fresh(S.players.map(({ n, bot }) => bot ? { n, bot } : { n }), S.N); S.seq = sq; if (mode === 'online') { seen = 0; await push(); } render(); }
  });
  const onR = () => { const bw = box.querySelector('#bw'); if (S && bw) { bw.style.setProperty('--s', bw.clientWidth * .055 + 'px'); placeAll(); } }; addEventListener('resize', onR);
  if (location.hostname === 'localhost') window.__pch = { get S() { return S; }, set S(v) { S = v; }, render: () => render(), roll: n => roll(n), pt: (pl, k, q) => ptOf(pl, k, q), get moves() { return moves; } };
  menu();
  return { busy: () => !!(S && S.started && S.winner < 0 && st && st.rolls > 0), unmount() { if (unsub) unsub(); clearTimeout(botT); removeEventListener('resize', onR); } };
}
