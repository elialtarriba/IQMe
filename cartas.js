// IQMe · JUEGO DE CARTAS «IQMe»: quédate sin cartas antes que nadie. Contra la máquina o online (2 a 4 jugadores). Cartas de diseño propio
const COL = { r: { c: '#e8452c', d: '#a82a17', n: 'rojo' }, b: { c: '#2f7fd6', d: '#1c4f8c', n: 'azul' }, g: { c: '#3fae4f', d: '#26722f', n: 'verde' }, y: { c: '#f2b81c', d: '#a87a00', n: 'amarillo' } };
const CS = ['r', 'b', 'g', 'y'];
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const BOTS = ['IQMe', 'Robotina', 'Chispa'];

/* ---------- la baraja: números 0-9, «salta» (S), «cambio de sentido» (R), «roba 2» (D) y comodines: color (wC) y roba 4 (wF) ---------- */
function baraja() { const d = []; for (const c of CS) { d.push(c + '0'); for (let k = 0; k < 2; k++) { for (let n = 1; n <= 9; n++) d.push(c + n); d.push(c + 'S', c + 'R', c + 'D'); } } for (let k = 0; k < 4; k++) d.push('wC', 'wF'); return shuf(d); }
const colorOf = k => k[0], valOf = k => k.slice(1), isWild = k => k[0] === 'w';
const puede = (k, top, color) => isWild(k) || colorOf(k) === color || valOf(k) === valOf(top) && !isWild(top);
const nombreCarta = k => isWild(k) ? (k === 'wF' ? 'un comodín +4' : 'un comodín de color') : ({ S: 'un «salta»', R: 'un «cambio de sentido»', D: 'un +2' }[valOf(k)] || `un ${valOf(k)}`) + (isWild(k) ? '' : ' ' + COL[colorOf(k)].n);
function repartir(names) {
  const deck = baraja(), hands = names.map(() => deck.splice(0, 7)); let top; do { top = deck.shift(); if (isWild(top) || 'SRD'.includes(valOf(top))) { deck.push(top); top = null; } } while (!top);
  return { deck, disc: [top], hands, names, turn: 0, dir: 1, color: colorOf(top), drawn: 0, winner: -1, said: names.map(() => 0), log: [], seq: 0, calls: names.map(() => 0), pens: names.map(() => 0), turns: 0 };
}
function robar(S, p, n) { const got = []; for (let i = 0; i < n; i++) { if (!S.deck.length) { const top = S.disc.pop(); S.deck = shuf(S.disc); S.disc = [top]; if (!S.deck.length) break; } got.push(S.deck.shift()); } S.hands[p].push(...got); return got; }
const sig = (S, k = 1) => (S.turn + S.dir * k + S.names.length * 4) % S.names.length;
function jugar(S, p, i, color) { // devuelve el texto de lo que ha pasado
  const k = S.hands[p].splice(i, 1)[0], N = S.names.length; S.disc.push(k); S.color = isWild(k) ? color : colorOf(k); S.drawn = 0; S.turns++;
  let txt = `${S.names[p]} tira ${nombreCarta(k)}${isWild(k) ? ` y elige ${COL[color].n}` : ''}`;
  if (S.hands[p].length === 1) { if (S.said[p]) { txt += ' · ¡IQMe!'; S.calls[p]++; } else { robar(S, p, 2); S.pens[p]++; txt += ` · ¡no ha dicho «IQMe»! Roba 2`; } }
  S.said[p] = 0;
  if (!S.hands[p].length) { S.winner = p; S.log.push(txt + ' · ¡y gana!'); return txt; }
  const v = valOf(k); let steps = 1;
  if (v === 'S') { steps = 2; txt += ` · ${S.names[sig(S)]} pierde el turno`; }
  if (v === 'R') { S.dir *= -1; if (N === 2) steps = 2; txt += ' · cambia el sentido'; }
  if (v === 'D') { const q = sig(S); robar(S, q, 2); steps = 2; txt += ` · ${S.names[q]} roba 2`; }
  if (k === 'wF') { const q = sig(S); robar(S, q, 4); steps = 2; txt += ` · ${S.names[q]} roba 4`; }
  S.turn = sig(S, steps); S.log.push(txt); S.log = S.log.slice(-12); return txt;
}
function pasar(S, p) { S.drawn = 0; S.turn = sig(S); S.log.push(`${S.names[p]} pasa`); S.log = S.log.slice(-12); }
function maquina(S, p) { // la máquina elige qué tirar
  const H = S.hands[p], top = S.disc.at(-1), ok = H.map((k, i) => [k, i]).filter(([k]) => puede(k, top, S.color)), nextN = S.hands[sig(S)].length;
  if (!ok.length) return null;
  const score = ([k]) => (isWild(k) ? (k === 'wF' ? (nextN <= 2 ? 50 : -20) : -10) : 0) + ('SRD'.includes(valOf(k)) ? (nextN <= 3 ? 30 : 8) : 0) + (colorOf(k) === S.color ? 5 : 0) + (+valOf(k) || 0) * .3 + Math.random() * 4;
  const [k, i] = ok.sort((a, b) => score(b) - score(a))[0];
  const cnt = {}; H.forEach(x => { if (!isWild(x)) cnt[colorOf(x)] = (cnt[colorOf(x)] || 0) + 1; });
  const color = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0] || CS[Math.random() * 4 | 0];
  return { i, color };
}

/* ---------- dibujo de las cartas (diseño propio IQMe) ---------- */
const SYM = { S: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6.5 17.5l11-11" stroke="currentColor" stroke-width="3"/></svg>', R: '<svg viewBox="0 0 24 24"><path d="M5 9h11l-3-3M19 15H8l3 3" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
function carta(k, cls = '', extra = '') {
  if (!k) return `<div class="cd back ${cls}" ${extra}><span>IQ<br>Me</span></div>`;
  const w = isWild(k), v = valOf(k), c = w ? null : COL[colorOf(k)], lab = w ? (k === 'wF' ? '+4' : '') : v === 'D' ? '+2' : SYM[v] ? '' : v;
  const mid = w ? `<div class="wheel">${k === 'wF' ? '<b>+4</b>' : '<b>IQ</b>'}</div>` : `<div class="mid">${SYM[v] || `<b${v === '6' || v === '9' ? ' style="text-decoration:underline;text-decoration-thickness:3px"' : ''}>${lab}</b>`}</div>`;
  const corner = w ? (k === 'wF' ? '+4' : '★') : SYM[v] ? (v === 'S' ? '⊘' : '⇄') : lab;
  return `<div class="cd ${w ? 'wild' : ''} ${cls}" style="${c ? `--c:${c.c};--d:${c.d}` : ''}" ${extra}><i class="tl">${corner}</i>${mid}<i class="br">${corner}</i></div>`;
}

export const HELP = { title: 'IQMe (cartas)', steps: [
  { t: 'Quédate sin cartas', d: 'Cada jugador empieza con 7 cartas. Gana quien se quede sin cartas antes que nadie.', img: `<svg viewBox="0 0 220 130">${[['#e8452c', '7'], ['#2f7fd6', '3'], ['#3fae4f', '9'], ['#f2b81c', '5']].map(([c, n], i) => `<g transform="translate(${40 + i * 38} ${20 + Math.abs(i - 1.5) * 6}) rotate(${(i - 1.5) * 8})"><rect width="46" height="68" rx="8" fill="#fffaf0" stroke="#0002"/><rect x="4" y="4" width="38" height="60" rx="6" fill="${c}"/><circle cx="23" cy="34" r="13" fill="#fff"/><text x="23" y="41" font-size="18" font-weight="900" text-anchor="middle" fill="${c}" font-family="sans-serif">${n}</text></g>`).join('')}</svg>` },
  { t: 'Tira una carta que encaje', d: 'Puedes tirar una carta del mismo color o del mismo número (o símbolo) que la de arriba del montón. Arrástrala hasta el montón o tócala. Si no tienes ninguna, roba una del mazo.', img: `<svg viewBox="0 0 220 130"><rect x="40" y="30" width="46" height="68" rx="8" fill="#2f7fd6"/><text x="63" y="72" font-size="24" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">5</text><path d="M96 64h28" stroke="#4a3426" stroke-width="4" stroke-dasharray="5 4"/><path d="M118 56l8 8-8 8" fill="none" stroke="#4a3426" stroke-width="4"/><rect x="134" y="30" width="46" height="68" rx="8" fill="#2f7fd6"/><text x="157" y="72" font-size="24" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">8</text></svg>` },
  { t: 'Cartas especiales', d: '⊘ Salta: el siguiente pierde el turno. ⇄ Cambio: cambia el sentido. +2: el siguiente roba 2 y pierde el turno. ★ Comodín: eliges color. +4: eliges color y el siguiente roba 4.', img: `<svg viewBox="0 0 220 130"><text x="110" y="78" font-size="30" font-weight="900" text-anchor="middle" fill="#6b4a22" font-family="sans-serif">⊘  ⇄  +2  ★  +4</text></svg>` },
  { t: '¡Di «IQMe»!', d: 'Cuando tengas 2 cartas y vayas a tirar una, pulsa antes el botón «¡IQMe!». Si te quedas con una sola carta sin haberlo dicho, robas 2 de castigo.', img: `<svg viewBox="0 0 220 130"><rect x="45" y="38" width="130" height="54" rx="27" fill="#e8452c"/><text x="110" y="73" font-size="24" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">¡IQMe!</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .cr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 8px calc(12px + env(safe-area-inset-bottom));overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .cr .menu{width:min(480px,100%);display:grid;gap:12px;overflow:auto;max-height:100%;padding-bottom:6px}
  .cr .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .cr .opt h3{font-size:19px;margin:0}.cr .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .cr .seg{display:flex;gap:8px;flex-wrap:wrap}.cr .seg .btn{flex:1}.cr .seg .btn.on{background:var(--acc);color:var(--onacc)}.cr .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .cr .hero{display:flex;justify-content:center;padding:16px 0 4px;height:120px}.cr .hero .hc{margin:0 -10px;transform:rotate(var(--r)) translateY(var(--y))}.cr .hero .cd{--w:62px;box-shadow:0 8px 16px #0003}
  .cr .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cr .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.cr .recs b{display:block;font:800 20px var(--fh);color:var(--acc)}.cr .recs small{font-weight:800;color:var(--soft);font-size:12px}
  .cr .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  .cr .lobby{display:grid;gap:6px}.cr .lobby span{background:var(--bg2);border-radius:12px;padding:6px 12px;font-weight:800}
  /* cartas */
  .cd{--w:64px;width:var(--w);height:calc(var(--w) * 1.48);border-radius:calc(var(--w) * .14);background:#fffaf0;padding:calc(var(--w) * .07);position:relative;flex:none;box-shadow:0 3px 6px #0003,inset 0 0 0 1px #0001;display:grid}
  .cd::before{content:"";position:absolute;inset:calc(var(--w) * .07);border-radius:calc(var(--w) * .1);background:linear-gradient(150deg,color-mix(in srgb,var(--c) 75%,#fff),var(--c) 45%,var(--d));}
  .cd .mid{position:relative;place-self:center;width:62%;aspect-ratio:1;border-radius:30%;background:#fffaf0;display:grid;place-items:center;color:var(--c);box-shadow:inset 0 -3px 0 #0001,0 2px 4px #0003;transform:rotate(-8deg)}
  .cd .mid b{font:900 calc(var(--w) * .42)/1 var(--fh);transform:rotate(8deg)}.cd .mid svg{width:70%;height:70%;transform:rotate(8deg)}
  .cd i{position:absolute;font:900 calc(var(--w) * .2)/1 var(--fh);color:#fff;font-style:normal;text-shadow:0 1px 1px #0005;z-index:1}.cd i.tl{left:calc(var(--w) * .13);top:calc(var(--w) * .12)}.cd i.br{right:calc(var(--w) * .13);bottom:calc(var(--w) * .12);transform:rotate(180deg)}
  .cd.wild::before{background:#2b2238}.cd.wild .wheel{position:relative;place-self:center;width:72%;aspect-ratio:1;border-radius:50%;background:conic-gradient(#e8452c 0 25%,#2f7fd6 0 50%,#3fae4f 0 75%,#f2b81c 0);display:grid;place-items:center;box-shadow:0 0 0 3px #fffaf0}
  .cd.wild .wheel b{background:#fffaf0;border-radius:50%;width:56%;aspect-ratio:1;display:grid;place-items:center;font:900 calc(var(--w) * .2) var(--fh);color:#2b2238}
  .cd.back::before{background:repeating-linear-gradient(45deg,#1d5f63 0 8px,#1a5558 8px 16px)}.cd.back span{position:relative;place-self:center;background:#fffaf0;color:#1d5f63;border-radius:12px;font:900 calc(var(--w) * .24)/1 var(--fh);padding:5px 6px;text-align:center;transform:rotate(-12deg);box-shadow:0 2px 0 #0003}
  /* mesa */
  .cr .rivals{display:flex;gap:6px;justify-content:center;width:100%;flex-wrap:wrap}
  .cr .rv{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:5px 9px;display:flex;align-items:center;gap:7px;min-width:0;transition:all .2s}
  .cr .rv.on{border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 30%,transparent);transform:translateY(-2px)}
  .cr .rv b{font:800 14px var(--fb);max-width:90px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cr .rv .fan{display:flex}.cr .rv .fan .cd{--w:18px;margin-left:-11px;box-shadow:0 1px 2px #0003}.cr .rv .fan .cd:first-child{margin-left:0}.cr .rv .fan .cd span{display:none}
  .cr .rv em{font-style:normal;font:800 13px var(--fb);color:var(--soft)}.cr .rv .iq{background:#e8452c;color:#fff;border-radius:8px;padding:1px 6px;font:900 11px var(--fb);animation:crBl 1s infinite alternate}@keyframes crBl{to{opacity:.5}}
  .cr .table{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;gap:22px;position:relative}
  .cr .table .cd{--w:clamp(70px,22vw,96px)}
  .cr .pile{position:relative;border-radius:18px;padding:8px;box-shadow:0 0 0 4px var(--cc,#ccc),0 0 26px var(--cc,#0000);transition:box-shadow .3s}.cr .pile.hov{transform:scale(1.06)}
  .cr .pile .cd.new{animation:crIn .35s ease-out}@keyframes crIn{from{transform:translateY(-40px) rotate(-20deg) scale(1.2);opacity:.2}}
  .cr .deck{position:relative;cursor:pointer}.cr .deck .cd:nth-child(2){position:absolute;left:4px;top:-4px}.cr .deck .cd:nth-child(3){position:absolute;left:8px;top:-8px}
  .cr .deck.can{animation:crPulse 1s ease-in-out infinite alternate}@keyframes crPulse{to{filter:drop-shadow(0 0 12px #ffe14a)}}
  .cr .deck small{position:absolute;bottom:-22px;left:0;right:0;text-align:center;font:800 12px var(--fb);color:var(--soft)}
  .cr .dir{position:absolute;top:4px;font:900 22px var(--fh);color:var(--soft);opacity:.6}
  .cr .say{min-height:24px;text-align:center;font:800 15px var(--fb);color:var(--ink);padding:0 8px}.cr .say.me{color:var(--acc);font-size:17px}
  .cr .hand{width:100%;display:flex;justify-content:flex-start;padding:18px 10px 6px;overflow-x:auto;overflow-y:visible;min-height:calc(clamp(62px,18vw,84px) * 1.48 + 26px);touch-action:pan-x}
  .cr .hand .cd{--w:clamp(62px,18vw,84px);margin-left:calc(var(--w) * var(--ov));transition:transform .15s,margin .2s;cursor:pointer;touch-action:pan-x}
  .cr .hand .cd:first-child{margin-left:auto}.cr .hand .cd:last-child{margin-right:auto}.cr .hand .cd.ok{transform:translateY(-14px);box-shadow:0 10px 16px #0004,0 0 0 3px #ffe14a}.cr .hand .cd.no{filter:brightness(.82) saturate(.8)}
  .cr .hand .cd.lift{opacity:.3}
  .cr .bar{display:flex;gap:8px;width:min(480px,100%)}.cr .bar .btn{flex:1;min-height:52px}
  .cr .iqbtn{background:linear-gradient(#ff6a55,#c8281c);color:#fff;font:900 20px var(--fh);border:0;border-radius:99px;box-shadow:0 6px 0 #76120b,0 8px 14px #0005;letter-spacing:1px}.cr .iqbtn:active{transform:translateY(5px);box-shadow:0 1px 0 #76120b}
  .cr .iqbtn.done{background:linear-gradient(#7cd88a,#2f9e44);box-shadow:0 6px 0 #1a6b2b}.cr .iqbtn.pulse{animation:crIq .7s ease-in-out infinite alternate}@keyframes crIq{to{transform:scale(1.06)}}
  .crGhost{position:fixed;z-index:999;pointer-events:none;transform:translate(-50%,-50%) rotate(-6deg) scale(1.08);filter:drop-shadow(0 12px 14px #0006)}.crGhost .cd{--w:84px}
  .crcp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.crcp button{height:76px;border-radius:18px;border:0;font:900 18px var(--fh);color:#fff;text-shadow:0 2px 0 #0004;box-shadow:0 5px 0 #0003}
  .crw{text-align:center}.crw .trofeo{font-size:64px;line-height:1;animation:crT 1s ease-in-out infinite alternate}@keyframes crT{to{transform:translateY(-8px) rotate(6deg)}}
  .crw .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .crw .rank{display:grid;gap:6px;margin:8px 0}.crw .rank div{display:flex;justify-content:space-between;background:var(--bg);border:2px solid var(--line);border-radius:12px;padding:6px 12px;font-weight:800}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="cr" id="cr"></div>`;
  const box = root.querySelector('#cr'), esc = api.esc, cloud = api.store.cloud;
  let prog = { wins: 0, n: 0, best: 0 }, sel = { bots: 1 }, G = null, unsubs = [], botT = 0;
  (async () => { const p = await api.getProg('cartas'); if (p) { prog = Object.assign(prog, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;
  function cleanup() { clearTimeout(botT); unsubs.forEach(u => { try { u(); } catch {} }); unsubs = []; }

  function menu() {
    cleanup(); G = null; api.clearReport();
    box.innerHTML = `<div class="menu"><div class="hero">${['r7', 'bR', 'wF', 'gD', 'y5'].map((k, i) => `<span class="hc" style="--r:${(i - 2) * 9}deg;--y:${Math.abs(i - 2) * 7}px">${carta(k)}</span>`).join('')}</div>
      <div class="opt"><h3>🤖 Contra la máquina</h3><p>¿Contra cuántas jugadoras de la máquina quieres jugar?</p><div class="seg">${[1, 2, 3].map(n => `<button class="btn sm ${sel.bots === n ? 'on' : ''}" data-bots="${n}">${n}</button>`).join('')}</div><button class="btn" data-m="solo">Jugar</button></div>
      <div class="opt"><h3>🌍 Online con amigos</h3><p>${cloud ? 'De 2 a 4 jugadores, cada uno en su móvil. Solo ves tus cartas; de los demás ves cuántas les quedan.' : '📶 Para jugar online hace falta internet.'}</p><div class="seg"><button class="btn sm" data-m="new" ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-m="join" ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div>
      <div class="opt"><h3>🏆 Mis partidas</h3><div class="recs"><div><b>${prog.wins || 0}</b><small>ganadas</small></div><div><b>${prog.n || 0}</b><small>jugadas</small></div><div><b>${prog.n ? Math.round((prog.wins || 0) / prog.n * 100) : 0}%</b><small>victorias</small></div></div></div></div>`;
  }

  /* ---------- mesa ---------- */
  function startSolo() {
    cleanup(); api.clearReport(); prog.sel = sel; api.setProg('cartas', prog);
    const names = [api.me.name, ...BOTS.slice(0, sel.bots)];
    G = { mode: 'solo', me: 0, S: repartir(names), t0: Date.now(), bots: names.map((_, i) => i > 0) };
    G.S.turn = 0; render(); tickBots();
  }
  const myTurn = () => G && G.S.winner < 0 && G.S.turn === G.me;
  function render(newTop) {
    const S = G.S, top = S.disc.at(-1), me = G.me, H = S.hands[me], cc = COL[S.color]?.c || '#ccc';
    const order = S.names.map((_, i) => (me + i) % S.names.length).slice(1);
    const ov = -Math.min(.66, H.length <= 4 ? .1 : .3 + Math.max(0, H.length - 7) * .05);
    const canAny = myTurn() && H.some(k => puede(k, top, S.color));
    const msg = S.winner >= 0 ? `🏆 ¡${S.winner === me ? 'Has ganado' : 'Gana ' + S.names[S.winner]}!` : myTurn() ? (S.drawn ? (canAny ? '👆 Puedes tirar la carta que has robado o pasar' : 'No puedes tirar: pasa el turno') : canAny ? '👆 ¡Te toca! Tira una carta' : '👆 ¡Te toca! No tienes carta: roba del mazo') : `⏳ Turno de ${S.names[S.turn]}…`;
    box.innerHTML = `<div class="rivals">${order.map(i => `<div class="rv ${S.turn === i ? 'on' : ''}"><b>${G.bots?.[i] ? '🤖 ' : ''}${esc(S.names[i])}</b><span class="fan">${Array.from({ length: Math.min(S.hands[i].length, 8) }, () => carta(null)).join('')}</span><em>${S.hands[i].length}</em>${S.hands[i].length === 1 ? '<span class="iq">¡IQMe!</span>' : ''}</div>`).join('')}</div>
      <div class="table"><span class="dir">${S.dir > 0 ? '↻' : '↺'}</span>
        <div class="deck ${myTurn() && !S.drawn && !canAny ? 'can' : ''}" data-a="draw">${carta(null)}${carta(null)}${carta(null)}<small>${S.deck.length} cartas</small></div>
        <div class="pile" id="crPile" style="--cc:${cc}">${carta(top, newTop ? 'new' : '')}</div></div>
      <div class="say ${myTurn() ? 'me' : ''}">${msg}</div>
      <div class="hand" style="--ov:${ov}">${H.map((k, i) => carta(k, myTurn() ? (puede(k, top, S.color) ? 'ok' : 'no') : '', `data-i="${i}"`)).join('')}</div>
      <div class="bar">${H.length <= 2 && S.winner < 0 ? `<button class="btn iqbtn ${S.said[me] ? 'done' : H.length === 2 && myTurn() ? 'pulse' : ''}" data-a="iq">${S.said[me] ? '✓ ¡IQMe!' : '¡IQMe!'}</button>` : ''}${myTurn() && S.drawn ? '<button class="btn ghost" data-a="pass">Pasar ⏭</button>' : ''}<button class="btn ghost" data-a="${G.mode === 'online' ? 'quit' : 'menu'}" style="flex:.6">${G.mode === 'online' ? '🏳️' : 'Menú'}</button></div>`;
  }
  function tickBots() { // turnos de la máquina
    clearTimeout(botT); const S = G?.S; if (!S || S.winner >= 0 || G.mode !== 'solo' || S.turn === G.me) return;
    botT = setTimeout(() => { if (!G || G.S !== S) return; const p = S.turn;
      if (S.hands[p].length === 2 && Math.random() < .88) S.said[p] = 1;
      let mv = maquina(S, p);
      if (!mv) { const got = robar(S, p, 1); S.log.push(`${S.names[p]} roba una carta`); api.sound('pick'); if (puede(got[0], S.disc.at(-1), S.color)) mv = { i: S.hands[p].length - 1, color: maquina(S, p)?.color || 'r' }; }
      if (mv) { const txt = jugar(S, p, mv.i, mv.color); api.sound('click'); say(txt); if (S.hands[p].length === 1) api.sound('tweet'); } else { pasar(S, p); say(`${S.names[p]} no puede tirar y pasa`); }
      render(!!mv); if (S.winner >= 0) return fin(); tickBots(); }, 950 + Math.random() * 500);
  }
  function say(t) { api.toast(t); }

  /* ---------- mis jugadas ---------- */
  async function tirar(i) {
    const S = G.S, k = S.hands[G.me][i]; if (!myTurn() || k == null) return;
    if (!puede(k, S.disc.at(-1), S.color)) { api.sound('bump'); return api.toast(`No encaja: necesitas ${COL[S.color].n} o un ${valOf(S.disc.at(-1)) === 'D' ? '+2' : valOf(S.disc.at(-1)) === 'S' ? '«salta»' : valOf(S.disc.at(-1)) === 'R' ? '«cambio»' : valOf(S.disc.at(-1))}`); }
    if (S.drawn && i !== S.hands[G.me].length - 1) { api.sound('bump'); return api.toast('Ahora solo puedes tirar la carta que acabas de robar, o pasar'); }
    let color = null; if (isWild(k)) { color = await elegirColor(); if (!color) return; }
    await commit(S2 => { const txt = jugar(S2, G.me, i, color); return txt; }, true);
  }
  function elegirColor() { return new Promise(ok => { api.modal(`<div style="text-align:center"><h2>🎨 Elige el color</h2><div class="crcp">${CS.map(c => `<button data-col="${c}" style="background:${COL[c].c}">${COL[c].n}</button>`).join('')}</div><div class="acts"><button class="btn ghost" data-close>Cancelar</button></div></div>`, () => ok(null));
    document.querySelectorAll('#sheet [data-col]').forEach(b => b.onclick = () => { const c = b.dataset.col; document.getElementById('modal').classList.add('hide'); ok(c); }); }); }
  async function robarYo() {
    const S = G.S; if (!myTurn() || S.drawn) return;
    if (S.hands[G.me].some(k => puede(k, S.disc.at(-1), S.color))) return api.toast('Tienes alguna carta que encaja: ¡tírala!');
    await commit(S2 => { const got = robar(S2, G.me, 1); S2.drawn = 1; S2.log.push(`${S2.names[G.me]} roba una carta`); if (!puede(got[0], S2.disc.at(-1), S2.color)) { pasar(S2, G.me); return `Has robado y no encaja: pasas`; } return ''; }, false);
    api.sound('pick');
  }
  async function commit(fn, played) { // aplica una jugada mía (en solo en memoria; online se guarda para todos)
    if (G.mode === 'online') {
      const g = G; let S; try { const s = await api.store.db.doc(g.id).get(); S = s.data().S; } catch { return api.toast('📶 Sin conexión'); }
      if (S.turn !== g.me || S.winner >= 0) { G.S = S; render(); return; }
      S.said[g.me] = G.S.said[g.me] || 0; // lo de «¡IQMe!» que he dicho antes de tirar
      const txt = fn(S); S.seq++; G.S = S; render(played);
      try { const s = await api.store.db.doc(g.id).get(); const d = s.data(); d.S = S; await api.store.db.doc(g.id).set(d); } catch { api.toast('📶 No se ha podido enviar la jugada'); }
      if (played) api.sound('click'); if (txt) api.toast(txt); if (S.winner >= 0) fin(); return;
    }
    const txt = fn(G.S); render(played); if (played) api.sound('click'); if (txt && !played) api.toast(txt); if (G.S.winner >= 0) return fin(); tickBots();
  }

  /* ---------- final ---------- */
  function fin() {
    if (G.done) return; G.done = true; clearTimeout(botT); const S = G.S, w = S.winner, me = G.me, won = w === me;
    prog.n = (prog.n || 0) + 1; if (won) prog.wins = (prog.wins || 0) + 1; api.setProg('cartas', prog);
    api.finish({ game: 'cartas', mode: G.mode, players: S.names.length, outcome: won ? 'win' : 'lose', winner: S.names[w], left: S.hands[me].length, turns: S.turns, calls: S.calls[me], pens: S.pens[me], secs: Math.round((Date.now() - (G.t0 || Date.now())) / 1000) });
    if (won) { api.sound('win'); api.cheer('win', '¡Te has quedado sin cartas!'); } else { api.sound('lose'); api.cheer('lose', `${S.names[w]} ha ganado`); }
    const rank = S.names.map((n, i) => ({ n, c: S.hands[i].length })).sort((a, b) => a.c - b.c).map(x => `<div><span>${esc(x.n)}</span><span>${x.c} carta${x.c === 1 ? '' : 's'}</span></div>`).join('');
    const txt = `🃏 ¡He ganado una partida de IQMe (el juego de cartas) contra ${S.names.filter((_, i) => i !== me).join(', ')}! ${URL_IQME}`;
    setTimeout(() => {
      api.modal(won ? `<div class="crw"><div class="trofeo">🏆</div><div class="ribbon">¡Has ganado!</div><p>🎉 ¡Felicidades, <b>${esc(api.me.name)}</b>! Te has quedado sin cartas antes que nadie.</p><div class="rank">${rank}</div>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Presumir por WhatsApp</a></div>${G.mode === 'online' ? '<div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div>' : ''}<p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`
        : `<div class="crw"><div class="trofeo">💪</div><h2>Otra vez será</h2><p><b>${esc(S.names[w])}</b> se ha quedado sin cartas. A ti te quedaban ${S.hands[me].length}.</p><div class="rank">${rank}</div>${G.mode === 'online' ? '<div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div>' : ''}<p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      const re = document.querySelector('#sheet [data-re]'); if (re) re.onclick = revancha;
    }, 1500);
  }

  /* ---------- online: sala con código, de 2 a 4 ---------- */
  async function create() {
    const code = code4(), id = 'games/CR' + code;
    try { await api.wait(api.store.db.doc(id).set({ kind: 'cartas', code, host: api.me.name, players: [api.me.name], started: 0, round: 0, S: null, at: Date.now() }), 'Creando la partida…'); } catch { return api.toast('No he podido crear la partida'); }
    lobby({ id, code, idx: 0, host: true });
  }
  function join() {
    api.modal(`<h2>Unirme a una partida</h2><label class="f">Código de 4 letras<input class="in" id="crcode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="crmsg"></div><div class="acts"><button class="btn" id="crgo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('crgo').onclick = async () => {
      const code = document.getElementById('crcode').value.trim().toUpperCase(), m = document.getElementById('crmsg'), id = 'games/CR' + code;
      try { const s = await api.store.db.doc(id).get(); if (!s.exists || s.data().kind !== 'cartas') { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); let idx = d.players.indexOf(api.me.name);
        if (idx < 0) { if (d.started) { m.textContent = 'Esa partida ya ha empezado'; return; } if (d.players.length >= 4) { m.textContent = 'Esa partida ya está llena (4 jugadores)'; return; } d.players.push(api.me.name); idx = d.players.length - 1; await api.store.db.doc(id).set(d); }
        document.getElementById('modal').classList.add('hide'); lobby({ id, code, idx, host: false });
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  function lobby(L) {
    cleanup(); G = null; let lastRound = -1;
    const paint = d => { box.innerHTML = `<div class="menu"><div class="opt" style="text-align:center"><h3>🃏 Partida de IQMe</h3><p>Código de la partida</p><div class="codebox">${L.code}</div><p>${L.host ? 'Dile a tus amigos que entren en IQMe → IQMe (cartas) → «Unirme con código» y escriban estas letras.' : 'Esperando a que la anfitriona reparta…'}</p></div>
      <div class="opt"><h3>👥 Jugadores (${d.players.length}/4)</h3><div class="lobby">${d.players.map((p, i) => `<span>${i ? '🙂' : '👑'} ${esc(p)}</span>`).join('')}</div>
      ${L.host ? `<button class="btn" data-a="deal" ${d.players.length < 2 ? 'disabled' : ''}>${d.players.length < 2 ? 'Esperando jugadores…' : '🃏 ¡Repartir!'}</button>` : ''}<button class="btn ghost" data-a="menu">Salir</button></div></div>`; };
    unsubs.push(api.store.db.doc(L.id).onSnapshot(s => {
      if (!s.exists) return; const d = s.data(); L.d = d;
      if (!d.started) { if (!G) paint(d); return; }
      if (d.round !== lastRound) { lastRound = d.round; G = { mode: 'online', me: L.idx, S: d.S, id: L.id, L, t0: Date.now(), seenLog: d.S.log.length }; render(); api.toast('🃏 ¡Cartas repartidas!'); return; }
      if (!G || !d.S || d.S.seq <= G.S.seq && G.S.winner < 0) return;
      const prev = G.S, S = d.S; const nuevos = S.log.slice(Math.max(0, S.log.length - (S.seq - prev.seq)));
      G.S = S; render(S.disc.length !== prev.disc.length);
      nuevos.forEach(t => { if (!t.startsWith(api.me.name + ' ')) api.toast('🔔 ' + t); });
      if (S.turn === G.me && prev.turn !== G.me && S.winner < 0) { api.sound('tweet'); try { navigator.vibrate && navigator.vibrate(60); } catch {} }
      if (S.winner >= 0) fin();
    }, () => api.toast('Se perdió la conexión con la partida')));
    box.onDeal = async () => { const d = L.d; d.S = repartir(d.players); d.S.turn = Math.random() * d.players.length | 0; d.started = Date.now(); d.round = (d.round || 0) + 1; try { await api.store.db.doc(L.id).set(d); } catch { api.toast('No he podido repartir'); } };
  }
  async function revancha() { const L = G.L; try { const s = await api.store.db.doc(L.id).get(); const d = s.data(); d.S = repartir(d.players); d.S.turn = Math.random() * d.players.length | 0; d.round = (d.round || 0) + 1; await api.store.db.doc(L.id).set(d); } catch { api.toast('No he podido repartir'); } }

  /* ---------- tocar y arrastrar ---------- */
  let D = null, noClick = 0;
  const overPile = (x, y) => { const p = box.querySelector('#crPile'); if (!p) return false; const r = p.getBoundingClientRect(); return x > r.left - 30 && x < r.right + 30 && y > r.top - 30 && y < r.bottom + 30; };
  box.addEventListener('pointerdown', e => { const c = e.target.closest('.hand .cd'); if (!c || !myTurn()) return; D = { i: +c.dataset.i, el: c, x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; });
  const mv = e => { if (!D || e.pointerId !== D.id) return;
    if (!D.on) { if (Math.abs(e.clientY - D.y) < 10 || Math.abs(e.clientX - D.x) > Math.abs(e.clientY - D.y) * 1.4) return; D.on = true; D.el.classList.add('lift'); D.g = document.createElement('div'); D.g.className = 'crGhost'; D.g.innerHTML = D.el.outerHTML; document.body.appendChild(D.g); api.sound('pick'); }
    e.preventDefault(); D.g.style.left = e.clientX + 'px'; D.g.style.top = e.clientY + 'px'; box.querySelector('#crPile')?.classList.toggle('hov', overPile(e.clientX, e.clientY)); };
  const up = e => { if (!D || e.pointerId !== D.id) return; const d = D; D = null; if (!d.on) return; noClick = Date.now(); d.g.remove(); d.el.classList.remove('lift'); box.querySelector('#crPile')?.classList.remove('hov');
    if (e.type === 'pointerup' && overPile(e.clientX, e.clientY)) tirar(d.i); else api.sound('bump'); };
  addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  box.addEventListener('click', async e => {
    if (Date.now() - noClick < 350) return;
    const c = e.target.closest('.hand .cd'); if (c) return tirar(+c.dataset.i);
    const t = e.target.closest('[data-bots],[data-m],[data-a]'); if (!t) return;
    if (t.dataset.bots) { sel.bots = +t.dataset.bots; api.sound('tap'); return menu(); }
    const m = t.dataset.m, a = t.dataset.a;
    if (m === 'solo') startSolo(); else if (m === 'new') create(); else if (m === 'join') join();
    else if (a === 'deal') box.onDeal && box.onDeal();
    else if (a === 'draw') robarYo();
    else if (a === 'pass') { if (!myTurn() || !G.S.drawn) return; await commit(S => { pasar(S, G.me); return ''; }, false); }
    else if (a === 'iq') { if (!G || G.S.winner >= 0) return; const S = G.S; if (S.hands[G.me].length > 2) return; if (S.said[G.me]) return;
      if (G.mode === 'online') { if (!myTurn()) return api.toast('Dilo en tu turno, antes de tirar la penúltima carta'); }
      S.said[G.me] = 1; api.sound('star'); api.toast('📣 ¡IQMe!'); try { navigator.vibrate && navigator.vibrate(30); } catch {} render(); }
    else if (a === 'menu' || a === 'quit') { if (G && G.S && G.S.winner < 0 && G.S.turns > 0) return api.modal(`<div style="text-align:center"><h2>¿Dejar la partida?</h2><p class="note">${G.mode === 'online' ? 'Los demás no podrán seguir si es tu turno.' : 'Si sales, esta partida no cuenta.'}</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="crQ">Salir</button></div></div>`), document.getElementById('crQ').onclick = menu; menu(); }
  });
  box.addEventListener('contextmenu', e => e.preventDefault());
  menu();
  return { busy: () => !!(G && G.S && G.S.winner < 0 && G.S.turns > 0), unmount() { cleanup(); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); D?.g?.remove(); } };
}
