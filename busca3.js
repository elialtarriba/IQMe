// IQMe · BusCa3: casillas cerradas con números; abre tres y, si son el mismo número, ¡trío encontrado!
// Yo sola u online (las dos en el mismo tablero, viendo en directo cómo se abren las casillas).
// Fácil 30 casillas, Intermedio 45 y Difícil 90 (se desliza). Entre ellas hay casillas de ayuda 💡 y bombas 💣: Fácil 2 y 1, Intermedio 4 y 2, Difícil 6 y 3.
// Online: si las dos pulsan la misma casilla casi a la vez, ¡chispas! ⚡ y no se abre para nadie.
const LV = {
  facil: { t: 'Fácil', n: 30, cols: 5, par: 100, h: 2, b: 1 },       // 27 casillas = 9 tríos
  medio: { t: 'Intermedio', n: 45, cols: 5, par: 180, h: 4, b: 2 },  // 39 casillas = 13 tríos
  dificil: { t: 'Difícil', n: 90, cols: 6, par: 420, h: 6, b: 3 },   // 81 casillas = 27 tríos
};
const PTS = { trio: 100, fallo: -10, trampa: -150, vago: -30 }; // la tabla de puntos
const LAZY = 6, SPARK = 700; // SPARK: milisegundos en los que dos toques a la misma casilla cuentan como «a la vez». // online: si una pulsa 6 casillas seguidas sin que la otra pulse ninguna, a la otra se le restan puntos
const COL = [['#e8603c', '#ffb48a'], ['#2f86b3', '#9fd3f0'], ['#3fae6a', '#a8e6bf'], ['#8a5cd6', '#cdb6f5'], ['#e2a21f', '#ffe08a'], ['#d6457e', '#ffb3cf'], ['#1fa3a0', '#9ee8e2'], ['#6b7ad6', '#c3cbff'], ['#b8652f', '#f2c49a'], ['#4f9a2f', '#c4ec9e']];
const PC = [{ c: '#2f86b3', n: 'Jugador 1' }, { c: '#e2679b', n: 'Jugador 2' }]; // azul y rosa
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tileSvg = (n, c) => `<svg viewBox="0 0 60 60"><rect x="4" y="4" width="52" height="52" rx="14" fill="${c[0]}"/><text x="30" y="42" text-anchor="middle" font-size="32" font-weight="900" font-family="system-ui,sans-serif" fill="#fff8ec">${n}</text></svg>`;
const HELPC = -1, TRAP = -2; // casillas especiales

export const HELP = { title: 'BusCa3', steps: [
  { t: 'Busca tres iguales', d: 'Todas las casillas están cerradas. Toca una y se abre: verás un número. Abre otras dos: si las tres tienen el mismo número, ¡trío encontrado! Si no, se vuelven a cerrar.', img: `<svg viewBox="0 0 220 130"><g transform="translate(18 35)">${tileSvg(7, COL[1])}</g><g transform="translate(80 35)">${tileSvg(7, COL[1])}</g><g transform="translate(142 35)">${tileSvg(7, COL[1])}</g></svg>` },
  { t: 'Usa la memoria', d: 'Fíjate bien en cada número antes de que se cierre: cuando sepas dónde están los tres iguales, ve a por ellos. Hay que encontrar todos los tríos.', img: `<svg viewBox="0 0 220 130"><g transform="translate(18 35)">${tileSvg(2, COL[0])}</g><g transform="translate(80 35)">${tileSvg(5, COL[4])}</g><rect x="146" y="39" width="52" height="52" rx="14" fill="#1d5f63"/><text x="172" y="75" text-anchor="middle" font-size="28" fill="#fff">?</text></svg>` },
  { t: 'Casillas sorpresa', d: 'Escondidas entre las demás hay casillas especiales: cada 💡 te da una ayuda que puedes usar cuando quieras (te enseña dónde están los iguales) y cada 💣 es una bomba que te quita puntos. Fácil: 2 💡 y 1 💣 · Intermedio: 4 💡 y 2 💣 · Difícil: 6 💡 y 3 💣. Online, la casilla se pone del color de quien la abre y sale su nombre.', img: `<svg viewBox="0 0 220 130"><text x="60" y="85" font-size="54" text-anchor="middle">💡</text><text x="160" y="85" font-size="54" text-anchor="middle">💣</text></svg>` },
  { t: 'Online, a la vez', d: `Las dos en el mismo tablero: ves en directo las casillas que abre la otra. Quien abre la tercera casilla de un trío lo ve en su móvil y toca «¡Es mío!» para sumárselo (+${PTS.trio}). Hay que pulsar las dos: si una abre ${LAZY} casillas seguidas sin que la otra pulse ninguna, a la otra se le restan ${-PTS.vago} puntos. Y si las dos pulsáis la misma casilla a la vez, ¡chispas! ⚡: no se abre para nadie. ¡Hay que ser más rápida!`, img: `<svg viewBox="0 0 220 130"><rect x="20" y="30" width="80" height="70" rx="16" fill="${PC[0].c}"/><text x="60" y="75" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">J1</text><text x="110" y="72" font-size="20" font-weight="900" text-anchor="middle" fill="#6b4a22" font-family="sans-serif">VS</text><rect x="120" y="30" width="80" height="70" rx="16" fill="${PC[1].c}"/><text x="160" y="75" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">J2</text></svg>` },
  { t: 'Los puntos', d: `Cada trío: +${PTS.trio}. Cada trampa 💣: ${PTS.trampa}. Sola: cada fallo ${PTS.fallo} y puntos extra si acabas rápido. Fácil tiene 30 casillas, Intermedio 45 y Difícil 90 (desliza para verlas todas).`, img: `<svg viewBox="0 0 220 130"><text x="110" y="58" font-size="26" font-weight="900" text-anchor="middle" fill="#3fae6a" font-family="sans-serif">+100 por trío</text><text x="110" y="96" font-size="22" font-weight="800" text-anchor="middle" fill="#d6453d" font-family="sans-serif">−150 💣 · −30 sin pulsar</text></svg>` },
] };

/* ---------- el juego en sí (lo comparten «Yo sola» y online; online lo lleva quien crea la partida) ---------- */
function newGame(lv, online) {
  const L = LV[lv], kinds = (L.n - L.h - L.b) / 3;
  const cards = shuffle([...Array(kinds).keys()].flatMap(k => [k + 1, k + 1, k + 1]).concat(Array(L.h).fill(HELPC), Array(L.b).fill(TRAP)));
  return { lv, online: !!online, cards, kinds, open: [], openBy: [], done: cards.map(() => -1), gone: cards.map(() => 0), bad: [], claim: null, hint: null,
    score: [0, 0], trios: [0, 0], fails: [0, 0], traps: [0, 0], helps: [0, 0], used: [0, 0], lazy: [0, 0], sparks: 0, presses: [], ot: {}, t0: 0, end: 0, over: false, ev: null, evn: 0 };
}
const left = S => S.trios[0] + S.trios[1] < S.kinds;
function ev(S, type, who, extra) { S.evn++; S.ev = { type, who, n: S.evn, ...extra }; }
function closeBad(S) { if (S.bad.length) { S.open = []; S.openBy = []; S.bad = []; ev(S, 'close', -1); } }
function award(S, who, idx) { idx.forEach(i => { S.done[i] = who; }); S.trios[who]++; S.score[who] += PTS.trio; S.open = []; S.openBy = []; S.claim = null; ev(S, 'trio', who, { idx });
  if (!left(S)) { S.over = true; S.end = Date.now(); } }
function act(S, a) { // a = { t: 'tap' | 'claim' | 'help' | 'close', i, who }
  if (S.over) return false;
  if (a.t === 'close') { closeBad(S); return true; }
  if (a.t === 'claim') { if (!S.claim || S.claim.by !== a.who) return false; award(S, a.who, S.claim.idx); return true; }
  if (a.t === 'help') { if (!S.helps[a.who]) return false; S.helps[a.who]--; S.used[a.who]++;
    const rest = S.cards.map((v, i) => ({ v, i })).filter(x => x.v > 0 && S.done[x.i] < 0);
    const v = S.open.length && S.cards[S.open[0]] > 0 ? S.cards[S.open[0]] : rest[Math.random() * rest.length | 0]?.v;
    S.hint = { who: a.who, idx: rest.filter(x => x.v === v && !S.open.includes(x.i)).map(x => x.i) }; ev(S, 'help', a.who); return true; }
  // tocar una casilla
  const i = a.i, v = S.cards[i], prev = S.ot?.[i];
  if (S.online && v > 0 && prev && prev.who !== a.who && Date.now() - prev.t < SPARK && S.done[i] < 0) { // ⚡ las dos a la vez: no se abre para nadie
    const k = S.open.indexOf(i);
    if (S.bad.includes(i)) { S.open = []; S.openBy = []; S.bad = []; }
    else if (k >= 0) { if (S.claim?.idx.includes(i)) S.claim = null; S.open.splice(k, 1); S.openBy.splice(k, 1); }
    delete S.ot[i]; S.sparks++; S.lastSpark = i; ev(S, 'spark', -1, { i }); return true; }
  if (v === undefined || S.done[i] >= 0 || S.gone[i] || S.claim || S.open.includes(i)) return false;
  if (S.bad.length) closeBad(S); // si se pulsa mientras se cierran, se cierran ya
  if (!S.t0) S.t0 = Date.now();
  if (S.online) { // regla de las 6: hay que pulsar las dos
    S.presses.push(a.who); if (S.presses.length > LAZY) S.presses.shift();
    if (S.presses.length === LAZY && S.presses.every(w => w === a.who)) { const o = 1 - a.who; S.score[o] += PTS.vago; S.lazy[o]++; S.presses = []; ev(S, 'lazy', o); }
  }
  if (v < 0) { S.gone[i] = 1; S.goneBy = S.goneBy || {}; S.goneBy[i] = a.who; // casillas sorpresa: no cuentan para el trío (se guarda quién la abrió)
    if (v === HELPC) { S.helps[a.who]++; ev(S, 'gethelp', a.who, { i }); } else { S.traps[a.who]++; S.score[a.who] += PTS.trampa; ev(S, 'trap', a.who, { i }); }
    return true; }
  S.open.push(i); S.openBy.push(a.who); if (S.online) { S.ot = S.ot || {}; S.ot[i] = { who: a.who, t: Date.now() }; } ev(S, 'open', a.who, { i });
  if (S.open.length < 3) return true;
  const [x, y, z] = S.open.map(j => S.cards[j]);
  if (x === y && y === z) { if (S.online) { S.claim = { by: a.who, idx: S.open.slice() }; ev(S, 'found', a.who); } else award(S, a.who, S.open.slice()); }
  else { S.bad = S.open.slice(); if (!S.online) { S.fails[a.who]++; S.score[a.who] += PTS.fallo; } ev(S, 'fail', a.who); }
  return true;
}

export function mount(root, api) {
  root.innerHTML = `<style>
  .b3{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .b3 .menu{width:min(520px,100%);display:grid;gap:12px;padding:12px;overflow:auto;max-height:100%;box-sizing:border-box}
  .b3 .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .b3 .opt h3{margin:0;font-family:var(--fh)}.b3 .opt p{margin:0}
  .b3 .hero{border-radius:22px;background:linear-gradient(135deg,#1d5f63,#2f86b3);padding:14px;display:flex;justify-content:center;gap:10px;box-shadow:var(--sh)}
  .b3 .hero svg{width:62px;height:62px;animation:b3Bob 1.6s ease-in-out infinite alternate}.b3 .hero svg:nth-child(2){animation-delay:.2s}.b3 .hero svg:nth-child(3){animation-delay:.4s}
  @keyframes b3Bob{to{transform:translateY(-8px) rotate(4deg)}}
  .b3 .seg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.b3 .seg.two{grid-template-columns:1fr 1fr}.b3 .seg .btn{min-height:60px;flex-direction:column;line-height:1.1}.b3 .seg .btn small{display:block;font-size:12px;opacity:.8;font-weight:700}
  .b3 .seg .btn.on{background:var(--acc);color:var(--onacc)}.b3 .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .b3 table{width:100%;border-collapse:collapse;font-weight:700}.b3 td{padding:5px 4px;border-bottom:1px dashed var(--line)}.b3 td:last-child{text-align:right;font-family:var(--fh)}
  .b3 .plus{color:#2f9e5b}.b3 .minus{color:#d6453d}
  .b3 .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.b3 .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.b3 .recs b{display:block;font:800 19px var(--fh);color:var(--acc)}.b3 .recs small{font-weight:800;color:var(--soft);font-size:11.5px;display:block}
  .b3 .lobby{display:grid;gap:8px}.b3 .lobbyb{display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;min-height:64px;background:#1d5f63;color:#fff}
  .b3 .lobbyb span{display:flex;flex-direction:column;font-size:17px}.b3 .lobbyb small{font-weight:700;opacity:.85;font-size:13px}.b3 .lobbyb em{font-style:normal;background:#fff;color:#1d5f63;border-radius:99px;padding:8px 16px;font-weight:900}
  .b3 .hud{width:100%;box-sizing:border-box;display:grid;grid-template-columns:1.4fr 1.4fr 1fr 1fr;gap:6px;padding:8px 8px 6px}
  .b3 .hud>*{font:inherit;color:inherit;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:4px;text-align:center;min-width:0}
  .b3 .hud small{display:block;font:800 10.5px var(--fb);color:var(--soft);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.b3 .hud b{font:900 16px var(--fh);color:var(--ink);white-space:nowrap;display:block;overflow:hidden;text-overflow:ellipsis}
  .b3 .hud .help{background:linear-gradient(#ffe9a6,#ffd25a);border-color:#e0a920;cursor:pointer}.b3 .hud .help[disabled]{opacity:.45;filter:grayscale(.8)}
  .b3 .hud .pl{border-color:var(--pc);background:color-mix(in srgb,var(--pc) 14%,var(--card))}.b3 .hud .pl small{color:var(--pc)}.b3 .hud .ex{display:block;font:800 12px var(--fb);font-style:normal;white-space:nowrap;overflow:hidden}.b3 .hud .pl.me{box-shadow:0 0 0 3px color-mix(in srgb,var(--pc) 35%,transparent)}
  .b3 .hud .pl.bump{animation:b3Bump .5s}@keyframes b3Bump{40%{transform:scale(1.15)}}
  .b3 .warn{width:calc(100% - 16px);box-sizing:border-box;margin:0 8px 4px;padding:6px 10px;border-radius:12px;background:#fff1c9;border:2px solid #e3bd5c;font-weight:800;font-size:13.5px;text-align:center;animation:b3Blink 1s ease-in-out infinite alternate}
  @keyframes b3Blink{to{background:#ffd98a}}
  .b3 .board{flex:1;width:100%;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:6px 8px calc(16px + env(safe-area-inset-bottom));box-sizing:border-box}
  .b3 .grid{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:8px;width:min(560px,100%);margin:0 auto}
  .b3 .grid.fill{height:100%;grid-template-rows:repeat(var(--r),1fr)}.b3 .grid.fill .tl{aspect-ratio:auto;height:100%}
  .b3 .tl{display:block;width:100%;aspect-ratio:1;perspective:600px;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;position:relative}
  .b3 .tin{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .22s cubic-bezier(.3,1.3,.5,1)}
  .b3 .tl.open .tin,.b3 .tl.done .tin,.b3 .tl.sp .tin{transform:rotateY(180deg)}
  .b3 .tl:active .back{filter:brightness(1.15)}
  .b3 .fc{position:absolute;inset:0;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center}
  .b3 .back{background:radial-gradient(90% 70% at 30% 20%,#ffffff33,#fff0 60%),linear-gradient(145deg,#2a8a8f,#1d5f63);box-shadow:inset 0 0 0 3px #ffffff22,0 4px 0 #134347,0 6px 10px #0003}
  .b3 .back::after{content:'';width:34%;height:34%;border-radius:50%;background:radial-gradient(#ffffff40,#fff0 70%);opacity:.7}
  .b3 .front{transform:rotateY(180deg);background:linear-gradient(160deg,var(--c2),var(--c1) 70%);box-shadow:inset 0 0 0 3px #ffffff55,0 4px 0 #0003;color:#fff;font:900 clamp(22px,8vw,40px)/1 var(--fh);text-shadow:0 2px 0 #0004}
  .b3 .tl[data-by="0"] .front{box-shadow:inset 0 0 0 4px ${PC[0].c},0 0 0 3px ${PC[0].c}88,0 4px 0 #0003}.b3 .tl[data-by="1"] .front{box-shadow:inset 0 0 0 4px ${PC[1].c},0 0 0 3px ${PC[1].c}88,0 4px 0 #0003}
  .b3 .front.sp{background:linear-gradient(160deg,#fff7d6,#ffd25a);font-size:clamp(24px,9vw,42px)}.b3 .front.trap{background:linear-gradient(160deg,#ffd3cc,#e8452c)}
  .b3 .tl.done .front{animation:b3Win .55s ease-out}.b3 .tl.done{cursor:default}
  .b3 .own{display:none}.b3 .tl.sp .own{display:block;position:absolute;left:50%;bottom:4px;transform:translateX(-50%);padding:0 6px;border-radius:99px;font:900 11px/18px var(--fb);color:#fff;text-shadow:none;font-style:normal;white-space:nowrap}.b3 .tl.done .own{display:block;position:absolute;right:4px;bottom:4px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;font:900 11px/20px var(--fb);color:#fff;text-shadow:none;box-shadow:0 1px 3px #0005;font-style:normal}
  .b3 .tl.sp{opacity:0;transform:scale(.6);transition:opacity .5s 1.8s,transform .5s 1.8s;pointer-events:none} /* se queda un momento a la vista y desaparece */
  .b3 .tl.found .front{animation:b3Glow .6s ease-in-out infinite alternate}@keyframes b3Glow{to{box-shadow:0 0 0 5px #ffe14a,0 0 22px 8px #ffe14acc}}
  .b3 .tl.hint .back{box-shadow:0 0 0 4px #ffd25a,0 0 18px 6px #ffd25aaa;animation:b3Hint .45s ease-in-out 4 alternate}
  .b3 .tl.zap{z-index:3}.b3 .tl.zap .tin{animation:b3Zap .5s}.b3 .tl.zap .back{background:radial-gradient(circle,#fff 0 12%,#ffe14a 30%,#ff9a1a 60%,#1d5f63 85%);box-shadow:0 0 0 4px #ffe14a,0 0 26px 10px #ffd25a}
  .b3 .tl.zap::before,.b3 .tl.zap::after{content:'⚡✨⚡';position:absolute;left:50%;top:50%;font-size:22px;letter-spacing:10px;white-space:nowrap;pointer-events:none;animation:b3Sp1 .8s ease-out forwards}
  .b3 .tl.zap::after{content:'✨⚡✨';animation-name:b3Sp2}
  @keyframes b3Zap{0%,100%{transform:none}20%{transform:translate(-5px,2px) rotate(-6deg)}40%{transform:translate(5px,-2px) rotate(6deg)}60%{transform:translate(-3px,-1px) rotate(-3deg)}80%{transform:translate(3px,1px)}}
  @keyframes b3Sp1{from{transform:translate(-50%,-50%) scale(.4) rotate(0);opacity:1}to{transform:translate(-50%,-160%) scale(1.5) rotate(-20deg);opacity:0}}
  @keyframes b3Sp2{from{transform:translate(-50%,-50%) scale(.4) rotate(0);opacity:1}to{transform:translate(-50%,60%) scale(1.5) rotate(20deg);opacity:0}}
  .b3 .tl.bad .tin{animation:b3Shake .32s}.b3 .tl.bad .front{filter:saturate(.6) brightness(.9)}
  @keyframes b3Win{0%{transform:scale(1)}40%{transform:scale(1.16)}100%{transform:scale(1)}}
  @keyframes b3Hint{to{transform:scale(1.07)}}
  @keyframes b3Shake{0%,100%{transform:rotateY(180deg) translateX(0)}25%{transform:rotateY(180deg) translateX(-6px)}75%{transform:rotateY(180deg) translateX(6px)}}
  .b3 .msg{position:fixed;left:50%;top:40%;transform:translate(-50%,-50%);font:900 28px var(--fh);color:#fff;text-shadow:0 3px 0 #000a,0 0 6px #000,0 0 18px #0008;-webkit-text-stroke:1px #0006;pointer-events:none;z-index:8;animation:b3Pop 1.1s ease-out forwards;white-space:nowrap;text-align:center}
  @keyframes b3Pop{0%{opacity:0;transform:translate(-50%,-50%) scale(.5)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-75%) scale(1)}}
  .b3 .claim{position:absolute;left:10px;right:10px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9;display:grid;gap:6px;justify-items:center;padding:14px;border-radius:24px;background:var(--card);border:3px solid var(--pc);box-shadow:0 16px 40px #0007;animation:b3Pop2 .35s cubic-bezier(.3,1.5,.5,1);text-align:center}
  .b3 .claim b{font:900 20px var(--fh)}.b3 .claim .btn{width:100%;min-height:66px;font-size:20px;background:var(--pc);color:#fff;animation:b3Pulse .8s ease-in-out infinite alternate}@keyframes b3Pulse{to{transform:scale(1.03);filter:brightness(1.1)}}
  .b3 .claim.wait{border-color:var(--line)}.b3 .claim.wait b{font-size:17px}
  .b3 .end,.b3 .wait{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:#0008;overflow:auto}
  .b3 .endc{width:min(420px,100%);background:var(--card);border:3px solid var(--line);border-radius:26px;padding:16px;box-shadow:0 20px 60px #000a;text-align:center;animation:b3Pop2 .45s cubic-bezier(.3,1.5,.5,1)}
  @keyframes b3Pop2{from{transform:scale(.7);opacity:0}}
  .b3 .endc .big{font:900 54px/1 var(--fh);color:var(--acc);margin:4px 0}.b3 .endc .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:4px 0}
  .b3 .vs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.b3 .vs div{border-radius:16px;padding:8px;color:#fff}.b3 .vs b{display:block;font:900 30px var(--fh)}.b3 .vs small{display:block;font-weight:800}
  .b3 .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .b3 .dots{font-size:30px;letter-spacing:6px;animation:b3Blink .8s infinite alternate}
  .b3 .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none}
  </style><div class="b3" id="b3"></div>`;
  const box = root.querySelector('#b3'), esc = api.esc, cloud = api.store?.cloud;
  let prog = { best: {}, fast: {}, n: 0 }, sel = { lv: 'facil', mode: 'solo' }, S = null, me = 0, NET = null, tick = null, closeT = null, claimT = null, lastEv = 0, unsubs = [], lobbyUn = null;
  (async () => { const p = await api.getProg('busca3'); if (p && Object.keys(p).length) { prog = Object.assign({ best: {}, fast: {}, n: 0 }, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();

  /* ---------- sonidos: abrir, cerrar, acierto, fallo, trampa, ayuda y aviso ---------- */
  let ac = null;
  const A = () => { if (!api.soundOn()) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { return null; } return ac; };
  function tone(f, d, type = 'sine', v = .08, f2, at = 0) { const a = A(); if (!a) return; const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .03); }
  function swish(hi) { const a = A(); if (!a) return; const t = a.currentTime, n = a.createBufferSource(), b = a.createBuffer(1, a.sampleRate * .1, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / d.length);
    const f = a.createBiquadFilter(), g = a.createGain(); f.type = 'bandpass'; f.frequency.setValueAtTime(hi ? 900 : 2200, t); f.frequency.exponentialRampToValueAtTime(hi ? 2600 : 700, t + .1); f.Q.value = 1.4; g.gain.value = .22; n.buffer = b; n.connect(f).connect(g).connect(a.destination); n.start(t); }
  const sfx = {
    open: () => { swish(true); tone(660, .07, 'triangle', .06, 990); },
    close: () => { swish(false); tone(420, .06, 'triangle', .04, 260); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .18, 'triangle', .09, null, i * .07)),
    fail: () => { tone(392, .2, 'sawtooth', .05, 370); tone(330, .38, 'sawtooth', .05, 262, .18); },
    trap: () => { tone(160, .5, 'sawtooth', .09, 60); swish(false); },
    help: () => [880, 1175, 1568].forEach((f, i) => tone(f, .14, 'sine', .08, null, i * .06)),
    alarm: () => [0, .18, .36].forEach(t => tone(740, .12, 'square', .06, 520, t)),
    found: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, .12, 'square', .05, null, i * .05)),
    spark: () => { for (let k = 0; k < 9; k++) tone(1800 + Math.random() * 2600, .03, 'square', .05, 600, k * .035); swish(true); swish(false); }, // chisporroteo
    end: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, .22, 'triangle', .09, null, i * .1)),
  };
  const vib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch {} };

  /* ---------- menú ---------- */
  const lvTxt = lv => `${LV[lv].t} · ${LV[lv].n} casillas`;
  function menu() {
    stop(); leave(); S = null; NET = null; api.clearReport();
    const b = (k, v, txt) => `<button class="btn sm ${sel[k] === v ? 'on' : ''}" data-${k}="${v}">${txt}</button>`, on = sel.mode === 'online';
    const best = prog.best[sel.lv], fast = prog.fast[sel.lv];
    box.innerHTML = `<div class="menu"><div class="hero">${tileSvg(2, COL[0])}${tileSvg(7, COL[6])}${tileSvg(5, COL[4])}</div>
      <div class="opt"><h3>🎮 ¿Cómo juegas?</h3><div class="seg two">${b('mode', 'solo', '🔢 Yo sola')}${b('mode', 'online', '🌍 Online')}</div>
        <p>${on ? (cloud ? 'Las dos en el mismo tablero, a la vez: ves en directo las casillas que abre la otra. Quien completa un trío toca «¡Es mío!» para sumárselo. ¡Hay que pulsar las dos! Y si pulsáis la misma casilla a la vez, saltan chispas ⚡ y no se abre.' : '📶 Para jugar online hace falta internet.') : 'Abre tres casillas: si tienen el mismo número, ¡trío! Si no, se cierran y lo intentas otra vez. Encuentra todos los tríos.'}</p></div>
      <div class="opt"><h3>🎯 Nivel</h3><div class="seg">${Object.entries(LV).map(([k, v]) => b('lv', k, `${v.t}<small>${v.n} casillas</small>`)).join('')}</div>${sel.lv === 'dificil' ? '<p class="note" style="margin:0">↕ En Difícil hay tantas casillas que tendrás que deslizar para verlas todas.</p>' : ''}${on ? '<p class="note" style="margin:0">Si te unes a una partida, se juega con el nivel de quien la crea.</p>' : ''}</div>
      ${on ? `<div class="opt"><h3>🌍 Jugar online</h3><button class="btn" data-on="new" style="min-height:62px;font-size:20px" ${cloud ? '' : 'disabled'}>🔢 Crear partida y esperar</button>
          <h3 style="margin-top:4px">👀 Te están esperando</h3><div class="lobby" id="b3Lobby"><p class="note" style="margin:0">${cloud ? 'Buscando partidas…' : '📶 Sin internet'}</p></div>
          <button class="btn ghost sm" data-on="join" ${cloud ? '' : 'disabled'}>🔑 Tengo un código</button></div>`
        : '<button class="btn" data-go style="min-height:62px;font-size:20px">🔢 ¡A jugar!</button>'}
      <div class="opt"><h3>📋 Tabla de puntos</h3><table>
        <tr><td>🎉 Cada trío encontrado</td><td class="plus">+${PTS.trio}</td></tr>
        <tr><td>💣 Cada bomba (${LV[sel.lv].b} en ${LV[sel.lv].t})</td><td class="minus">${PTS.trampa}</td></tr>
        <tr><td>💡 Cada ayuda (${LV[sel.lv].h} en ${LV[sel.lv].t})</td><td>te enseña los iguales</td></tr>
        ${on ? `<tr><td>😴 Online: no pulsar en ${LAZY} casillas seguidas de la otra</td><td class="minus">${PTS.vago}</td></tr><tr><td>⚡ Online: las dos a la vez en la misma casilla</td><td>¡chispas! no se abre</td></tr>`
          : `<tr><td>😕 Cada fallo (tres que no son iguales)</td><td class="minus">${PTS.fallo}</td></tr><tr><td>⏱ Rapidez (antes de ${mmss(LV[sel.lv].par)})</td><td class="plus">+5 por segundo</td></tr>`}</table></div>
      <div class="opt"><h3>🏆 Mis récords · ${LV[sel.lv].t}</h3><div class="recs"><div><b>${best ? best.p : '—'}</b><small>mejores puntos</small></div><div><b>${fast ? mmss(fast) : '—'}</b><small>mejor tiempo</small></div><div><b>${prog.n || 0}</b><small>partidas</small></div></div></div></div>`;
    if (on && cloud) watchLobby();
  }

  /* ---------- tablero ---------- */
  function board(net) {
    const L = LV[S.lv];
    box.innerHTML = `<div class="hud">${net
        ? [0, 1].map(w => `<div class="pl ${me === w ? 'me' : ''}" id="b3p${w}" style="--pc:${PC[w].c}"><small>${w ? 'J2' : 'J1'} · ${esc(net.names[w] || '…')}</small><b>0</b><i class="ex"></i></div>`).join('')
        : '<div><small>Tríos</small><b id="b3T">0</b></div><div><small>Puntos</small><b id="b3P">0</b></div>'}
      <div><small>${net ? 'Tríos' : 'Tiempo'}</small><b id="b3C">${net ? `0/${S.kinds}` : '0:00'}</b></div><button class="help" id="b3H" disabled><small>💡 Ayuda</small><b id="b3Hn">0</b></button></div>
      <div id="b3W"></div>
      <div class="board"><div class="grid ${S.lv === 'dificil' ? '' : 'fill'}" style="--c:${L.cols};--r:${L.n / L.cols}">${S.cards.map((v, i) => { const co = COL[(Math.max(1, v) - 1) % COL.length];
        return `<button class="tl" data-i="${i}" aria-label="Casilla ${i + 1}"><span class="tin"><span class="fc back"></span><span class="fc front ${v < 0 ? 'sp' : ''} ${v === TRAP ? 'trap' : ''}" style="--c1:${co[0]};--c2:${co[1]}">${v === HELPC ? '💡' : v === TRAP ? '💣' : v}<i class="own"></i></span></span></button>`; }).join('')}</div></div>`;
    clearInterval(tick); tick = setInterval(clock, 250);
  }
  const tileEl = i => box.querySelector(`.tl[data-i="${i}"]`);
  function paint() { // pone cada casilla como está ahora (abierta, cerrada, encontrada…)
    if (!S) return;
    S.cards.forEach((v, i) => { const e = tileEl(i); if (!e) return; const o = S.open.indexOf(i), d = S.done[i];
      if (o >= 0) e.classList.remove('pend');
      e.classList.toggle('open', o >= 0 || e.classList.contains('pend')); e.classList.toggle('done', d >= 0); e.classList.toggle('sp', !!S.gone[i]);
      e.classList.toggle('bad', S.bad.includes(i)); e.classList.toggle('found', !!S.claim?.idx.includes(i));
      const gb = S.goneBy?.[i]; if (S.online && o >= 0) e.dataset.by = S.openBy[o]; else if (S.online && d >= 0) e.dataset.by = d; else if (S.online && S.gone[i] && gb != null) e.dataset.by = gb; else if (!e.classList.contains('pend')) delete e.dataset.by;
      if (S.online && S.gone[i] && gb != null) { const ow = e.querySelector('.own'); ow.textContent = nm(gb).slice(0, 8); ow.style.background = PC[gb].c; }
      if (d >= 0 && S.online) { const ow = e.querySelector('.own'); ow.textContent = d ? 'J2' : 'J1'; ow.style.background = PC[d].c; } });
    hud();
  }
  function hud() { if (!S) return; const s = (id, v) => { const e = box.querySelector(id); if (e) e.textContent = v; };
    if (S.online) { [0, 1].forEach(w => { s(`#b3p${w} b`, S.score[w]); s(`#b3p${w} .ex`, `🎉${S.trios[w]}${S.helps[w] ? ` 💡${S.helps[w]}` : ''}${S.traps[w] ? ' 💣' : ''}${S.lazy[w] ? ` 😴${S.lazy[w]}` : ''}`); }); s('#b3C', `${S.trios[0] + S.trios[1]}/${S.kinds}`); }
    else { s('#b3T', `${S.trios[0]}/${S.kinds}`); s('#b3P', S.score[0]); }
    s('#b3Hn', S.helps[me]); const h = box.querySelector('#b3H'); if (h) h.disabled = !S.helps[me] || S.over;
    // aviso a quien no está pulsando: «¡pulsa tú también!» (a partir de 4 seguidas de la otra)
    const W = box.querySelector('#b3W'); if (!W) return; let run = 0; for (let k = S.presses.length - 1; k >= 0 && S.presses[k] !== me; k--) run++;
    W.innerHTML = S.online && run >= LAZY - 2 && !S.over ? `<div class="warn">⏰ ¡Pulsa tú también! ${esc(nm(1 - me))} lleva ${run} seguidas: a las ${LAZY}, ${PTS.vago} para ti</div>` : '';
  }
  function clock() { if (!S || S.online) return; const e = box.querySelector('#b3C'); if (e) e.textContent = mmss(S.t0 ? ((S.over ? S.end : Date.now()) - S.t0) / 1000 : 0); }
  function stop() { clearInterval(tick); tick = null; clearTimeout(closeT); clearTimeout(claimT); }
  function pop(txt, col) { box.querySelectorAll('.msg').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'msg'; d.innerHTML = txt; if (col) d.style.color = col; box.appendChild(d); setTimeout(() => d.remove(), 1150); }
  const nm = w => NET ? NET.names[w] || PC[w].n : ''; // nombre de cada jugadora
  let seenSparks = 0;
  function effects() { // sonidos y mensajes según lo último que ha pasado (igual en los dos móviles)
    if ((S.sparks || 0) > seenSparks) { // ⚡ chispas: suenan y se ven en los dos móviles (se cuentan aparte para que no se pierdan nunca)
      seenSparks = S.sparks; sfx.spark(); vib([30, 30, 30, 30, 30]); const t = tileEl(S.lastSpark);
      if (t) { t.classList.remove('pend', 'zap'); void t.offsetWidth; t.classList.add('zap'); setTimeout(() => t.classList.remove('zap'), 900); }
      pop('⚡ ¡Chispas! ⚡<br><small style="font-size:16px">Las dos a la vez en la misma casilla: ¡no se abre!</small>', '#ffe14a'); }
    const e = S.ev; if (!e || e.n === lastEv) { claimBox(); return; } lastEv = e.n; const mine = e.who === me;
    if (e.type === 'open') { if (!(S.online && mine && NET && !NET.host)) sfx.open(); }
    else if (e.type === 'close') sfx.close();
    else if (e.type === 'fail') { sfx.fail(); if (!S.online) pop(`😕 ${PTS.fallo}`, '#ffb3a8'); }
    else if (e.type === 'trio') { sfx.win(); vib(30); pop(S.online ? `🎉 ¡Trío para ${esc(nm(e.who))}! +${PTS.trio}` : `🎉 ¡Trío! +${PTS.trio}`, S.online ? '#fff' : '#7dffb0'); bump(e.who); }
    else if (e.type === 'found') sfx.found();

    else if (e.type === 'gethelp') { sfx.help(); pop(S.online ? `💡 ¡Ayuda para ${esc(nm(e.who))}!<br><small style="font-size:15px">(Jugador ${e.who + 1})</small>` : '💡 ¡Una ayuda!', S.online ? PC[e.who].c : '#ffe14a'); bump(e.who); if (mine) api.toast('💡 Tienes una ayuda: púlsala arriba cuando la necesites'); }
    else if (e.type === 'trap') { sfx.trap(); vib([60, 40, 60]); pop(S.online ? `💣 ¡Bomba para ${esc(nm(e.who))}!<br><small style="font-size:18px">${PTS.trampa} puntos</small>` : `💣 ${PTS.trampa}`, S.online ? PC[e.who].c : '#ff8a7a'); bump(e.who);
      if (S.online && e.who === me) api.toast(`💣 ¡Has pisado la bomba! ${PTS.trampa} puntos`); }
    else if (e.type === 'help') { sfx.help(); if (S.hint?.who === me) { pop('💡 ¡Mira!', '#ffe14a'); const h = S.hint.idx; h.forEach(i => tileEl(i)?.classList.add('hint')); setTimeout(() => h.forEach(i => tileEl(i)?.classList.remove('hint')), 1900); tileEl(h[0])?.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
    else if (e.type === 'lazy') { sfx.alarm(); vib([100, 60, 100]); pop(`😴 ${esc(nm(e.who))}: ${PTS.vago}<br><small style="font-size:16px">por no pulsar en ${LAZY} casillas</small>`, '#ffd25a');
      if (mine) api.toast(`😴 Te he restado ${-PTS.vago} puntos: la otra ha pulsado ${LAZY} casillas seguidas y tú ninguna. ¡Pulsa tú también!`); }
    claimBox();
  }
  function bump(w) { const pc = box.querySelector('#b3p' + w); if (pc) { pc.classList.remove('bump'); void pc.offsetWidth; pc.classList.add('bump'); } }
  function claimBox() { // online: quien completa el trío lo reclama; la otra ve lo que está pasando
    const key = S?.claim && !S.over ? S.claim.idx.join(',') : '', old = box.querySelector('.claim');
    if (old && old.dataset.k === key) return; old?.remove(); if (!key) return;
    const by = S.claim.by, v = S.cards[S.claim.idx[0]], d = document.createElement('div');
    d.className = 'claim' + (by === me ? '' : ' wait'); d.dataset.k = key; d.style.setProperty('--pc', PC[by].c);
    d.innerHTML = by === me ? `<b>🎉 ¡Has encontrado el trío del ${v}!</b><button class="btn" data-claim>✋ ¡Es mío! Soy el Jugador ${me + 1} (${esc(nm(me))})</button><small class="note">Tócalo para sumarte los ${PTS.trio} puntos</small>`
      : `<b>✨ ${esc(nm(by))} ha encontrado el trío del ${v}…</b><small class="note">Está tocando «¡Es mío!»</small>`;
    box.appendChild(d); if (by === me) vib([40, 40, 40]);
  }

  /* ---------- jugar: «Yo sola» lo lleva este móvil; online lo lleva quien crea la partida y la otra le manda sus toques ---------- */
  function apply(a) { // solo aquí se cambia el juego (en «Yo sola» o en el móvil que manda online)
    if (!S || !act(S, a)) return;
    clearTimeout(closeT); if (S.bad.length) closeT = setTimeout(() => apply({ t: 'close' }), 850); // los que no son iguales se cierran solos
    clearTimeout(claimT); if (S.claim) { const by = S.claim.by; claimT = setTimeout(() => apply({ t: 'claim', who: by }), 9000); } // si no lo reclama, se le suma igual
    paint(); effects(); if (NET) publish(); if (S.over) finish();
  }
  function tap(i) {
    if (!S || S.over) return; A();
    if (!NET || NET.host) return apply({ t: 'tap', i, who: me });
    // invitada: se ve abrir al momento y se avisa a quien manda
    const e = tileEl(i), v = S.cards[i]; if (!e || S.done[i] >= 0 || S.gone[i] || S.claim || S.open.includes(i) || e.classList.contains('pend')) return;
    if ((S.bad.length ? 0 : S.open.length) + box.querySelectorAll('.tl.pend').length >= 3) return;
    sfx.open(); send({ t: 'tap', i }); if (v > 0) { e.classList.add('open', 'pend'); e.dataset.by = me; e.dataset.n = NET.n; }
  }
  function start() { seenSparks = 0; prog.sel = sel; api.setProg('busca3', prog); api.clearReport(); me = 0; NET = null; S = newGame(sel.lv, false); lastEv = 0; board(null); paint(); }

  /* ---------- online ---------- */
  const LOBBY = 'games/B3LOBBY', FRESH = 20 * 60e3, db = () => api.store.db;
  async function lobbyEdit(fn) { try { const s = await db().doc(LOBBY).get(); const o = (s.exists && s.data().open) || {}; for (const [c, g] of Object.entries(o)) if (Date.now() - g.at > FRESH) delete o[c]; fn(o); await db().doc(LOBBY).set({ open: o, at: Date.now() }); } catch {} }
  function watchLobby() {
    if (lobbyUn) { try { lobbyUn(); } catch {} }
    lobbyUn = db().doc(LOBBY).onSnapshot(s => { const el = box.querySelector('#b3Lobby'); if (!el) return;
      const L = Object.entries((s.exists && s.data().open) || {}).filter(([, g]) => Date.now() - g.at < FRESH && g.a !== api.me.name).sort((x, y) => y[1].at - x[1].at);
      el.innerHTML = L.length ? L.map(([c, g]) => `<button class="btn lobbyb" data-lob="${c}"><span><b>🔢 ${esc(g.a)} te espera</b><small>${lvTxt(g.lv)}</small></span><em>¡Jugar!</em></button>`).join('')
        : '<p class="note" style="margin:0">Ahora no hay nadie esperando. Crea una partida y avisa: a la otra persona le saldrá aquí tu nombre y solo tendrá que tocarlo.</p>'; }, () => {});
  }
  const publish = () => { if (!NET?.host) return; NET.v++; db().doc(NET.id).set({ kind: 'busca3', code: NET.code, a: NET.names[0], b: NET.names[1] || '', lv: S.lv, v: NET.v, got: NET.got, S: JSON.stringify(S), at: Date.now() }).catch(() => {}); };
  // la invitada manda sus toques en una pequeña cola (así no se pierde ninguno aunque pulse muy deprisa)
  const send = a => { NET.n++; NET.q = [...(NET.q || []), { a, n: NET.n }].slice(-12); db().doc(NET.id + 'b').set({ q: NET.q, at: Date.now() }).catch(() => api.toast('📶 No ha llegado tu toque. Comprueba internet.')); };
  function listen() {
    const g = NET;
    unsubs.push(db().doc(g.id).onSnapshot(s => { if (!s.exists || NET !== g) return; const d = s.data();
      if (g.host) { if (d.b && !g.names[1]) { g.names[1] = d.b; box.querySelector('.wait')?.remove(); api.toast('🔢 ' + d.b + ' ha entrado. ¡A buscar tríos!'); sfx.found(); const e = box.querySelector('#b3p1 small'); if (e) e.textContent = 'J2 · ' + d.b; publish(); } return; }
      if (d.left) { if (S && !S.over) api.toast(`🚪 ${g.names[0]} ha salido de la partida`); return; }
      if (!d.S || d.v <= g.seen) return; g.seen = d.v; S = JSON.parse(d.S);
      box.querySelectorAll('.tl.pend').forEach(e => { if (+e.dataset.n <= (d.got || 0)) e.classList.remove('pend'); }); // toques ya contestados (o que no valían: p. ej. mientras se reclamaba un trío)
      paint(); effects(); if (S.over) finish();
    }, () => api.toast('Se perdió la conexión con la partida')));
    if (g.host) unsubs.push(db().doc(g.id + 'b').onSnapshot(s => { if (!s.exists || NET !== g) return;
      for (const x of s.data().q || []) { if (x.n <= g.got) continue; g.got = x.n;
        if (x.a.left) { if (S && !S.over) api.toast(`🚪 ${g.names[1]} ha salido de la partida`); continue; } apply({ ...x.a, who: 1 }); } }));
  }
  function leave() {
    if (NET && S && !S.over) { if (NET.host && !NET.names[1]) lobbyEdit(o => { delete o[NET.code]; }); else if (NET.host) db().doc(NET.id).set({ kind: 'busca3', left: 1, at: Date.now() }).catch(() => {}); else send({ left: 1 }); }
    unsubs.forEach(u => { try { u(); } catch {} }); unsubs = []; if (lobbyUn) { try { lobbyUn(); } catch {} lobbyUn = null; }
  }
  async function create() {
    const code = code4(), id = 'games/B3' + code; me = 0; lastEv = 0;
    seenSparks = 0; S = newGame(sel.lv, true); NET = { host: true, id, code, names: [api.me.name, ''], v: 0, n: 0, got: 0, seen: 0 };
    try { await api.wait(db().doc(id).set({ kind: 'busca3', code, a: api.me.name, b: '', lv: S.lv, v: 0, S: JSON.stringify(S), at: Date.now() }), 'Creando la partida…'); } catch { NET = null; S = null; return api.toast('No he podido crear la partida'); }
    lobbyEdit(o => { o[code] = { a: api.me.name, at: Date.now(), lv: S.lv }; });
    if (lobbyUn) { try { lobbyUn(); } catch {} lobbyUn = null; }
    A(); board(NET); paint(); listen();
    const txt = `🔢 ¡Juega conmigo a BusCa3! Entra en IQMe → BusCa3 → 🌍 Online y toca «${api.me.name} te espera». (Código: ${code}) ${URL_IQME}`, W = document.createElement('div'); W.className = 'wait';
    W.innerHTML = `<div class="endc"><div class="dots">🔢 • • •</div><h2 style="margin:4px 0">Esperando a tu amiga…</h2><p>Cuando entre en <b>BusCa3 → 🌍 Online</b> le saldrá <b>«${esc(api.me.name)} te espera»</b>: solo tiene que tocarlo.</p>
      <p class="note">${lvTxt(S.lv)} · código <b style="letter-spacing:3px">${code}</b></p><div style="display:grid;gap:8px"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Avisar por WhatsApp</a><button class="btn ghost" data-a="cancel">Cancelar</button></div></div>`;
    box.appendChild(W);
  }
  async function joinCode(code, msg) {
    const id = 'games/B3' + code;
    try { const s = await api.wait(db().doc(id).get(), 'Entrando…'); if (!s.exists || s.data().kind !== 'busca3' || !s.data().S) { msg('No encuentro esa partida'); return; }
      const d = s.data(); if (d.b && d.b !== api.me.name) { msg('Esa partida ya ha empezado con otra persona'); lobbyEdit(o => { delete o[code]; }); return; }
      d.b = api.me.name; await db().doc(id).set(d); lobbyEdit(o => { delete o[code]; });
      document.getElementById('modal')?.classList.add('hide'); if (lobbyUn) { try { lobbyUn(); } catch {} lobbyUn = null; }
      me = 1; lastEv = 0; S = JSON.parse(d.S); lastEv = S.evn; seenSparks = S.sparks || 0; NET = { host: false, id, code, names: [d.a, api.me.name], v: 0, n: 0, got: 0, seen: d.v || 0 };
      A(); board(NET); paint(); listen(); sfx.found();
      api.toast(`🔢 Tú eres el Jugador 2 (rosa) y ${d.a} el Jugador 1 (azul). ¡A buscar tríos!`);
    } catch { msg('No he podido conectar'); }
  }
  function join() {
    api.modal(`<h2>Unirme con código</h2><label class="f">Código de 4 letras<input class="in" id="b3code" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="b3msg"></div><div class="acts"><button class="btn" id="b3go">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('b3go').onclick = () => joinCode(document.getElementById('b3code').value.trim().toUpperCase(), t => { document.getElementById('b3msg').textContent = t; });
  }

  /* ---------- final ---------- */
  function finish() {
    if (!S || S.fin) return; S.fin = true; stop(); box.querySelector('.claim')?.remove(); box.querySelector('#b3W')?.replaceChildren();
    const secs = Math.round(((S.end || Date.now()) - (S.t0 || Date.now())) / 1000);
    if (S.online) {
      const o = 1 - me, win = S.score[0] === S.score[1] ? -1 : S.score[0] > S.score[1] ? 0 : 1, outcome = win === -1 ? 'draw' : win === me ? 'win' : 'lose';
      prog.n = (prog.n || 0) + 1; api.setProg('busca3', prog);
      api.finish({ game: 'busca3', mode: 'online', level: S.lv, n: LV[S.lv].n, trios: S.trios[me], score: S.score[me], score2: S.score[o], opponent: nm(o), outcome, fails: 0, traps: S.traps[me], helps: S.used[me], lazy: S.lazy[me], secs });
      sfx.end(); if (win === me) { api.fireworks?.(); api.cheer?.('win', '¡Has ganado!'); }
      const W = win >= 0 ? win : null;
      setTimeout(() => { if (!S) return; const E = document.createElement('div'); E.className = 'end';
        E.innerHTML = `<div class="endc"><div style="font-size:52px">${W == null ? '🤝' : '🏆'}</div>${W == null ? '<h2 style="margin:0">¡Empate!</h2>' : `<div class="ribbon">¡Gana ${esc(nm(W))}!</div>`}
          <div class="vs">${[0, 1].map(w => `<div style="background:${PC[w].c}"><small>${esc(nm(w))}</small><b>${S.score[w]}</b><small>🎉 ${S.trios[w]} tríos${S.traps[w] ? ` · 💣 ${S.traps[w]}` : ''}${S.lazy[w] ? ` · 😴 ${S.lazy[w]}` : ''}</small></div>`).join('')}</div>
          <p>${W == null ? 'Las dos con los mismos puntos.' : `🎉 ¡Enhorabuena, <b>${esc(nm(W))}</b>!<br>💪 Otra vez será, <b>${esc(nm(1 - W))}</b>.`}</p><p class="note">${lvTxt(S.lv)} · ⏱ ${mmss(secs)}</p>
          <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>${api.END_BAR || ''}</div>`;
        box.appendChild(E); }, 900);
      return;
    }
    const L = LV[S.lv], bonus = Math.max(0, Math.round((L.par - secs) * 5)), total = S.score[0] + bonus;
    const prevB = prog.best[S.lv], prevF = prog.fast[S.lv], rec = !prevB || total > prevB.p, recT = !prevF || secs < prevF;
    if (rec) prog.best[S.lv] = { p: total, s: secs }; if (recT) prog.fast[S.lv] = secs; prog.n = (prog.n || 0) + 1; api.setProg('busca3', prog);
    api.finish({ game: 'busca3', mode: 'solo', level: S.lv, n: L.n, trios: S.kinds, score: total, bonus, fails: S.fails[0], traps: S.traps[0], helps: S.used[0], secs, record: rec, prev: prevB ? prevB.p : 0 });
    sfx.end(); api.fireworks?.(); api.cheer?.('win', '¡Todos los tríos!');
    const txt = `🔢 ¡He encontrado los ${S.kinds} tríos de BusCa3 (${L.t}) en ${mmss(secs)} con ${total} puntos, en IQMe! ¿Me superas? ${URL_IQME}`;
    setTimeout(() => { if (!S) return; const E = document.createElement('div'); E.className = 'end';
      E.innerHTML = `<div class="endc"><div style="font-size:52px">🎉</div><h2 style="margin:0">¡Todos los tríos!</h2><div class="big">${total}</div><p style="margin:0">puntos · ${L.t} · ⏱ ${mmss(secs)}</p>
        ${rec ? `<div class="rec">🏆 ${prevB ? `¡Nuevo récord! Antes: ${prevB.p}` : '¡Tu primer récord!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord: <b>${prevB.p}</b></p>`}${recT && prevF ? `<div class="rec">⚡ ¡Más rápida que nunca! Antes: ${mmss(prevF)}</div>` : ''}
        <table style="margin-top:8px"><tr><td>🎉 ${S.kinds} tríos × ${PTS.trio}</td><td class="plus">+${S.kinds * PTS.trio}</td></tr>
          <tr><td>😕 ${S.fails[0]} fallo${S.fails[0] === 1 ? '' : 's'}</td><td class="minus">${S.fails[0] * PTS.fallo}</td></tr>
          <tr><td>💣 ${S.traps[0]} trampa${S.traps[0] === 1 ? '' : 's'}</td><td class="minus">${S.traps[0] * PTS.trampa}</td></tr>
          <tr><td>⏱ Rapidez</td><td class="plus">+${bonus}</td></tr><tr><td><b>Total</b></td><td><b>${total}</b></td></tr></table>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Enviar por WhatsApp</a></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>${api.END_BAR || ''}</div>`;
      box.appendChild(E); }, 900);
  }

  // los toques: al apoyar el dedo (más rápido que esperar al «clic»)
  box.addEventListener('pointerdown', e => { const t = e.target.closest('.tl'); if (!t) return; e.preventDefault(); tap(+t.dataset.i); });
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-lv],[data-mode],[data-go],[data-on],[data-lob],[data-a],[data-claim],#b3H'); if (!t) return;
    if (t.dataset.lv) { sel.lv = t.dataset.lv; api.sound('tap'); return menu(); }
    if (t.dataset.mode) { sel.mode = t.dataset.mode; api.sound('tap'); return menu(); }
    if ('go' in t.dataset) { A(); api.sound('star'); return start(); }
    if (t.dataset.on === 'new') { prog.sel = sel; api.setProg('busca3', prog); return create(); }
    if (t.dataset.on === 'join') return join();
    if (t.dataset.lob) { prog.sel = sel; api.setProg('busca3', prog); return joinCode(t.dataset.lob, m => api.toast(m)); }
    if (t.dataset.a === 'cancel') return menu();
    if ('claim' in t.dataset) { t.disabled = true; vib(20); if (!NET || NET.host) apply({ t: 'claim', who: me }); else { send({ t: 'claim' }); S.claim = null; box.querySelector('.claim')?.remove(); } return; }
    if (t.id === 'b3H') { if (!S?.helps[me]) return; if (!NET || NET.host) apply({ t: 'help', who: me }); else send({ t: 'help' }); }
  });
  box.addEventListener('contextmenu', e => e.preventDefault());
  menu();
  return { busy: () => !!(S && !S.over && S.t0), unmount() { stop(); leave(); try { ac && ac.close(); } catch {} } };
}
