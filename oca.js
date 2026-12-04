// IQMe · LA OCA DE FIESTA: 63 casillas, contra IQMe (la máquina) u online hasta 4 jugadores
const W = 7, H = 9, N = 63;
const PIP = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const OCAS = [5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59];
const SP = { 6: 'puente', 12: 'puente', 19: 'cordon', 26: 'dado', 53: 'dado', 31: 'piscina', 42: 'laberinto', 52: 'karaoke', 58: 'globo', 63: 'meta' };
OCAS.forEach(n => SP[n] = 'oca');
const PCOL = ['#ff4d6d', '#2a6fdb', '#2a9d47', '#f4a20d'];
const BOT = 'IQMe';
const QUIPS = ['Calculando… ¡es broma, es un dado!', 'Mis circuitos tienen un buen presentimiento', 'Tiro con estilo binario', 'Allá voy, humana', '01100110… ¡fiesta!', 'Que la suerte me acompañe (y a ti un poquito menos)'];

/* ---------- iconos de casillas (SVG propios) ---------- */
const IMGF = { oca: IQI('icono-oca.webp'), puente: IQI('casilla-puente.webp'), dado: IQI('casilla-dado.webp'), cordon: IQI('casilla-cordon.webp'), piscina: IQI('casilla-piscina.webp'), laberinto: IQI('casilla-laberinto.webp'), karaoke: IQI('casilla-karaoke.webp'), globo: IQI('casilla-globo.webp'), meta: IQI('casilla-meta.webp') };
const I = Object.fromEntries(Object.entries(IMGF).map(([k, f]) => [k, `<img src="${f}" alt="" draggable="false">`]));
const NAMES = { oca: 'La Oca', puente: 'El Puente', dado: 'Los Dados', cordon: 'El cordón VIP', piscina: 'La piscina de bolas', laberinto: 'El laberinto', karaoke: 'El karaoke', globo: 'El globo pinchado', meta: '¡La gran fiesta!' };
const INFO = {
  oca: { n: '5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54 y 59', good: true, d: '«¡De oca a oca y tiro porque me toca!» Saltas a la siguiente oca y vuelves a tirar. Desde la 59 vuelas directa a la meta.' },
  puente: { n: '6 y 12', good: true, d: '«¡De puente a puente y tiro porque me lleva la corriente!» Del 6 pasas al 12 (o del 12 al 6) y vuelves a tirar.' },
  dado: { n: '26 y 53', good: true, d: '«¡De dado a dado y tiro porque me ha tocado!» Del 26 saltas al 53 (o del 53 al 26) y vuelves a tirar.' },
  cordon: { n: '19', good: false, d: 'Hay cola para entrar en la zona VIP de la fiesta: te toca esperar y pierdes 1 turno.' },
  piscina: { n: '31', good: false, d: '¡Al agua! Te zambulles en la piscina de bolas y no hay quien te saque: pierdes 2 turnos.' },
  laberinto: { n: '42', good: false, d: 'Te lías en el laberinto de setos y sales por donde no era: vuelves a la casilla 30.' },
  karaoke: { n: '52', good: false, d: 'Te dan el micro y te vienes arriba: te quedas cantando y pierdes 2 turnos.' },
  globo: { n: '58', good: false, d: '¡PUM! Se pincha tu globo y se acaba tu fiesta: vuelves a la casilla 1 a empezar de nuevo.' },
  meta: { n: '63', good: true, d: 'La meta. Hay que llegar con el número justo: si te pasas, rebotas hacia atrás. ¡Quien llegue primero sopla las velas!' },
};
const QUE = { oca: 'Saltas a la siguiente oca y vuelves a tirar', puente: 'Saltas al otro puente (6 ↔ 12) y vuelves a tirar', dado: 'Saltas al otro dado (26 ↔ 53) y vuelves a tirar', cordon: 'Te quedas 1 turno sin tirar', piscina: 'Te quedas 2 turnos sin tirar', laberinto: 'Vuelves atrás, a la casilla 30', karaoke: 'Te quedas 2 turnos sin tirar', globo: 'Vuelves a la casilla 1, a empezar', meta: 'Ganas si llegas con el número justo; si te pasas, rebotas' };

/* ---------- la voz de la Oca (dice la frase de cada casilla) ---------- */
const FRASE = { oca: '¡De oca a oca, y tiro porque me toca!', puente: '¡De puente a puente, y tiro porque me guía la corriente!', dado: '¡De dado a dado, y tiro porque me ha tocado!', cordon: '¡Cola en la zona VIP! Un turno sin tirar.', piscina: '¡Al agua, a la piscina de bolas! Dos turnos sin tirar.', laberinto: '¡Me he perdido en el laberinto! Vuelvo a la casilla treinta.', karaoke: '¡Al karaoke! Dos turnos cantando sin tirar.', globo: '¡Pum! Se ha pinchado el globo. ¡A la salida!', meta: '¡He llegado a la gran fiesta!' };
let VOZ = null;
function hablar(t, on) {
  try { const sy = window.speechSynthesis; if (!sy || !on || !t) return;
    if (!VOZ) { const vs = sy.getVoices(); VOZ = vs.find(v => /^es-ES/i.test(v.lang) && /Mónica|Monica|Paulina|Marisol|Google/i.test(v.name)) || vs.find(v => /^es-ES/i.test(v.lang)) || vs.find(v => /^es/i.test(v.lang)) || null; }
    sy.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'es-ES'; if (VOZ) u.voice = VOZ; u.rate = 1; u.pitch = 1.15; sy.speak(u);
  } catch {}
}
try { speechSynthesis.onvoiceschanged = () => { VOZ = null; }; } catch {}
const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
const ic = (k, x, y, s = 30) => `<image href="${IMGF[k]}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const imgs = (ks, y = 22, s = 64) => ks.map((k, i) => `<image href="${IMGF[k]}" x="${110 - (ks.length * (s + 6) - 6) / 2 + i * (s + 6)}" y="${y}" width="${s}" height="${s}"/>`).join('');
export const HELP = { title: 'La Oca de fiesta', steps: [
  { t: 'Tira el dado y avanza', d: 'Gana quien llegue antes a la casilla 63, con el número justo.', pic: 'icono-oca.webp' },
  { t: 'Casillas que ayudan', d: 'Oca, puente y dados: saltas y vuelves a tirar.', img: `<svg viewBox="0 0 220 130">${imgs(['oca', 'puente', 'dado'], 30, 62)}</svg>` },
  { t: 'Casillas que fastidian', d: 'Pierdes turnos o vuelves atrás. Toca dos veces una casilla para ver qué hace.', img: `<svg viewBox="0 0 220 130">${imgs(['cordon', 'piscina', 'laberinto', 'karaoke', 'globo'], 40, 38)}</svg>` },
] };

/* ---------- reglas ---------- */
function spiral() { // casilla n → [fila, columna], empezando abajo a la izquierda y girando hacia dentro
  const out = []; let t = 0, b = H - 1, l = 0, r = W - 1;
  while (out.length < N) {
    for (let c = l; c <= r && out.length < N; c++) out.push([b, c]); b--;
    for (let y = b; y >= t && out.length < N; y--) out.push([y, r]); r--;
    for (let c = r; c >= l && out.length < N; c--) out.push([t, c]); t++;
    for (let y = t; y <= b && out.length < N; y++) out.push([y, l]); l++;
  }
  return out;
}
const POS = spiral();
function move(from, roll) { // devuelve recorrido, posición final, efecto
  const path = []; let p = from, dir = 1;
  for (let k = 0; k < roll; k++) { if (p === N) dir = -1; p += dir; path.push(p); }
  const ev = { bounce: dir < 0, again: false, skip: 0, jump: null, kind: SP[p] || null };
  const k = SP[p];
  if (k === 'oca') { const nx = OCAS.find(o => o > p); ev.jump = nx || N; ev.again = ev.jump !== N; }
  else if (k === 'puente') { ev.jump = p === 6 ? 12 : 6; ev.again = true; }
  else if (k === 'dado') { ev.jump = p === 26 ? 53 : 26; ev.again = true; }
  else if (k === 'cordon') ev.skip = 1;
  else if (k === 'piscina' || k === 'karaoke') ev.skip = 2;
  else if (k === 'laberinto') ev.jump = 30;
  else if (k === 'globo') ev.jump = 1;
  const end = ev.jump ?? p; return { path, end, ev };
}
function text(name, roll, m) {
  const k = m.ev.kind, you = name;
  const s = { oca: '¡De oca a oca y tiro porque me toca!', puente: '¡De puente a puente y tiro porque me lleva la corriente!', dado: '¡De dado a dado y tiro porque me ha tocado!', cordon: 'se queda en la cola del cordón VIP: pierde 1 turno.', piscina: 'cae en la piscina de bolas: pierde 2 turnos.', karaoke: 'se engancha al karaoke: pierde 2 turnos.', laberinto: 'se pierde en el laberinto de globos: vuelve a la 30.', globo: '¡PUM! Globo pinchado: vuelta a la salida.', meta: '¡llega a la gran fiesta! 🎉' }[k];
  const base = `${you} saca un ${roll}${m.ev.bounce ? ', se pasa y rebota' : ''}`;
  if (!s) return base + '.';
  return ['oca', 'puente', 'dado'].includes(k) ? `${base}. ${s}` : `${base} y ${s}`;
}

export function mount(root, api) {
  root.innerHTML = `<style>
  .oc{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px 10px calc(14px + env(safe-area-inset-bottom))}
  .oc .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:6px}
  .oc .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .oc .opt h3{font-size:19px}.oc .opt p{margin:0;color:var(--soft);font-size:14.5px}
  html[data-skin=arcade] .oc .opt h3{font-size:12px;line-height:1.5}
  .oc .seg{display:flex;gap:8px;flex-wrap:wrap}.oc .seg .btn{flex:1}
  .oc .pl{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
  .oc .pl span{display:flex;align-items:center;gap:6px;background:var(--card);border:2px solid var(--line);border-radius:99px;padding:3px 10px 3px 4px;font-weight:800;font-size:14px;white-space:nowrap}
  .oc .pl span.on{border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 35%,transparent)}
  .oc .pl i{width:20px;height:20px;border-radius:50%;display:inline-block;border:2px solid #fff;box-shadow:0 1px 3px #0005}
  .oc .pl small{color:var(--soft)}
  .oc .bw{touch-action:none;-webkit-user-select:none;user-select:none;--s:min(calc((100vw - 44px)/7),calc((100dvh - 350px)/9),58px);position:relative;width:calc(var(--s)*7);height:calc(var(--s)*9);flex:none;box-sizing:content-box;padding:10px;margin:-2px;border-radius:22px;background:color-mix(in srgb,#6b8f5a 30%,var(--bg)) radial-gradient(color-mix(in srgb,#6b8f5a 45%,transparent) 1.2px,transparent 1.6px) 0 0/14px 14px;box-shadow:inset 0 2px 8px #0002}
  .oc .bw>.bd,.oc .bw>svg{inset:10px;width:auto;height:auto}
  .oc .bd{position:absolute;inset:0;display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:repeat(9,1fr);gap:calc(var(--s)*.24);padding:0;z-index:1}
  .oc .path{position:absolute;inset:0;width:100%;height:100%;z-index:0;overflow:visible}
  .oc .arrows{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;overflow:visible}
  .oc .c em{position:absolute;bottom:2px;right:3px;font-style:normal;font-size:calc(var(--s)*.14);background:var(--card);border-radius:4px;padding:0 3px;font-weight:900;letter-spacing:.5px;color:var(--ink)}
  .oc .c{border-radius:calc(var(--s)*.2);background:var(--cb);position:relative;display:grid;place-items:center;box-shadow:inset 0 -3px 0 #0002,0 0 0 2px color-mix(in srgb,var(--ink) 22%,transparent);overflow:hidden}
  html[data-skin=arcade] .oc .c{border-radius:0}
  .oc .c b{position:absolute;top:1px;left:4px;font-size:calc(var(--s)*.24);font-weight:900;color:var(--ink);opacity:.8;font-family:var(--fb)}
  .oc .c img{width:84%;height:84%;margin-top:10%;object-fit:contain;mix-blend-mode:multiply;pointer-events:none;border-radius:8px}
  .oc .c.sp{cursor:help}
  .oc .c.tap{animation:tapc .3s}@keyframes tapc{50%{transform:scale(.9)}}
  .ocinfo{text-align:center}.ocinfo img{width:150px;height:150px;border-radius:24px;box-shadow:0 8px 20px #6b4a2233;margin:4px auto 8px;display:block;background:#fbe8c6}
  .ocinfo .tagx{font-size:13px}.ocinfo p{font-size:17px;line-height:1.45;margin:10px 0}
  .leg{display:grid;gap:8px;margin:6px 0 10px}.leg button{display:flex;gap:10px;align-items:center;text-align:left;background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px 10px}.leg img{width:46px;height:46px;border-radius:10px;flex:none}.leg b{display:block;font-size:15px}.leg small{color:var(--soft);font-weight:700}
  .oc .c.sp{background:#fcebcb;outline:2.5px solid var(--acc3);outline-offset:-3px}
  .oc .c.goal{background:var(--acc3)}
  .oc .tk{z-index:4;position:absolute;width:calc(var(--s)*.46);height:calc(var(--s)*.46);border-radius:50%;border:2.5px solid #fff;box-shadow:0 3px 6px #0006;display:grid;place-items:center;color:#fff;font:800 calc(var(--s)*.2)/1 var(--fb);transition:left .16s ease-out,top .16s ease-out;z-index:3;transform:translate(-50%,-50%)}
  .oc .die{width:78px;height:78px;flex:none;background:none;border:0;padding:0;perspective:420px;cursor:pointer;position:relative}
  .oc .die::after{content:"";position:absolute;left:12%;right:12%;bottom:-10px;height:12px;border-radius:50%;background:radial-gradient(ellipse,#3a234055,#3a234000 70%)}
  .oc .die[disabled]{cursor:default}
  .oc .cube{position:absolute;inset:8px;transform-style:preserve-3d;transition:transform .95s cubic-bezier(.2,.75,.25,1.08)}
  .oc .cube .f{position:absolute;inset:0;border-radius:14px;background:radial-gradient(circle at 30% 25%,#fffdf6,#f6ead2 70%,#e8d6b2);box-shadow:inset 0 0 0 2px #e2cfa8,inset 0 -4px 6px #c9a77455;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:9px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .oc .cube .f i{width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#3c8a92,#1d6b73 60%,#0f4247);box-shadow:inset 0 1px 1px #0006;place-self:center;visibility:hidden}
  .oc .cube .f i.on{visibility:visible}.oc .cube .f1 i.on{width:15px;height:15px;background:radial-gradient(circle at 35% 30%,#e06a4e,#c4553a 60%,#8a3422)}
  .oc .cube .f1{transform:translateZ(31px)}.oc .cube .f6{transform:rotateY(180deg) translateZ(31px)}.oc .cube .f2{transform:rotateY(90deg) translateZ(31px)}
  .oc .cube .f5{transform:rotateY(-90deg) translateZ(31px)}.oc .cube .f3{transform:rotateX(90deg) translateZ(31px)}.oc .cube .f4{transform:rotateX(-90deg) translateZ(31px)}
  .oc .tk.grab{cursor:grab;z-index:6;animation:ocgrab 1s ease-in-out infinite}.oc .tk.drag{transition:none;z-index:8;transform:translate(-50%,-60%) scale(1.25);box-shadow:0 10px 16px #0007;animation:none}
  @keyframes ocgrab{50%{transform:translate(-50%,-58%) scale(1.12)}}
  .oc .c.tgt{box-shadow:inset 0 0 0 4px var(--acc),0 0 12px var(--acc);animation:octgt 1s ease-in-out infinite}@keyframes octgt{50%{box-shadow:inset 0 0 0 4px var(--acc3),0 0 18px var(--acc3)}}
  .oc .c.over{filter:brightness(1.15);transform:scale(1.06)}
  .oc .tk.hop{animation:hop .18s}
  @keyframes hop{50%{transform:translate(-50%,-85%)}}
  .oc .foot{display:flex;align-items:center;gap:12px;width:min(460px,100%)}
  .oc .msg{flex:1;background:var(--card);border:2px solid var(--line);border-radius:16px;padding:8px 12px;font-weight:700;font-size:14.5px;min-height:56px;display:flex;align-items:center}
  
  
  @keyframes roll{0%{transform:rotate(0) scale(1)}40%{transform:rotate(200deg) scale(1.15)}100%{transform:rotate(360deg) scale(1)}}
  
  
  .oc .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  </style><div class="oc" id="oc"></div>`;
  const box = root.querySelector('#oc'), esc = api.esc, cloud = api.store.cloud;
  let S = null, unsub = null, busy = false, botT, seen = 0, st = null, mode = null, code = null;
  const me = () => api.me.name;
  const myIdx = () => S ? S.players.findIndex(p => p.n === me()) : -1;

  function menu() {
    DR = null; G = null;
    if (unsub) { unsub(); unsub = null; } clearTimeout(botT); S = null; mode = null;
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🤖 Contra IQMe</h3><p>Juega contra la máquina de la app. Tiene mucho sentido del humor… y la misma suerte que tú.</p><button class="btn sm" data-bot>Jugar contra IQMe</button></div>
      <div class="opt"><h3>🌍 Online con amigos</h3><p>${cloud ? 'De 2 a 4 jugadores, cada uno en su móvil.' : '📶 Para jugar online hace falta internet. Lo demás funciona sin conexión.'}</p><div class="seg"><button class="btn sm" data-new ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-join ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div></div>`;
  }
  const fresh = players => ({ players, pos: players.map(() => 1), skip: players.map(() => 0), turn: 0, seq: 0, last: null, winner: -1, started: true });
  const newStats = () => ({ rolls: 0, sum: 0, ocas: 0, jumps: 0, traps: 0, lost: 0, backs: 0, sixes: 0, t0: Date.now() });

  /* ---------- tablero ---------- */
  function render() {
    const cur = S.turn, mine = mode === 'bot' ? cur === 0 : S.players[cur]?.n === me();
    const tint = n => `color-mix(in srgb,color-mix(in srgb,var(--acc4) ${Math.round((n - 1) / (N - 1) * 100)}%,var(--acc2)) 34%,var(--card))`;
    const grid = Array(W * H).fill(null); POS.forEach(([r, c], i) => grid[r * W + c] = i + 1);
    box.innerHTML = `<div class="pl">${S.players.map((p, i) => `<span class="${i === cur && S.winner < 0 ? 'on' : ''}"><i style="background:${PCOL[i]}"></i>${esc(p.n)} <small>${S.pos[i]}${S.skip[i] ? ' · 💤' + S.skip[i] : ''}</small></span>`).join('')}</div>
      <div class="bw" id="bw"><svg class="path" id="ocPath"></svg><div class="bd">${grid.map(n => { if (!n) return '<div></div>'; const k = SP[n]; return `<div class="c ${k ? 'sp' : ''} ${n === N ? 'goal' : ''}" data-n="${n}" style="--cb:${tint(n)}" title="${k ? NAMES[k] : ''}"><b>${n}</b>${k ? I[k] : ''}${n === 1 ? '<em>SALIDA</em>' : n === N ? '<em>META</em>' : ''}</div>`; }).join('')}</div><svg class="arrows" id="ocArr"></svg>
      ${S.players.map((p, i) => `<div class="tk" id="tk${i}" style="background:${PCOL[i]}">${p.n === BOT ? 'IQ' : esc(p.n[0].toUpperCase())}</div>`).join('')}</div>
      <div class="foot"><div class="msg" id="ocMsg"></div><button class="die" id="die" aria-label="Tirar el dado" ${mine && S.winner < 0 && !busy ? '' : 'disabled'}><div class="cube" id="cube">${[1, 2, 3, 4, 5, 6].map(n => `<div class="f f${n}">${Array(9).fill(0).map((_, k) => `<i class="${PIP[n].includes(k) ? 'on' : ''}"></i>`).join('')}</div>`).join('')}</div></button></div>
      <div class="seg" style="width:min(460px,100%)">${S.winner >= 0 ? '<button class="btn" data-again>Otra partida</button>' : ''}<button class="btn ghost sm" data-legend>📖 Casillas</button><button class="btn ghost sm" data-menu>Menú</button></div><p class="note" style="margin:0">Toca dos veces una casilla con dibujo para saber qué pasa.</p>`;
    drawPath(); S.pos.forEach((p, i) => place(i, p, false)); face(S.last?.roll || 1);
    say(S.winner >= 0 ? `🎉 ¡${S.players[S.winner].n} gana la Oca de fiesta!` : S.last ? S.last.txt + (mine ? ' · Te toca.' : '') : mine ? 'Te toca: toca el dado para empezar.' : `Turno de ${S.players[cur].n}.`);
  }
  const say = t => { const m = box.querySelector('#ocMsg'); if (m) m.textContent = t; };
  let rx = 0, ry = 0; // dado 3D: gira hasta enseñar la cara n
  const ROT = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] };
  function face(n, spin) {
    const c = box.querySelector('#cube'); if (!c) return; const [x, y] = ROT[n];
    if (spin) { rx += 720 + (Math.random() < .5 ? 360 : 0); ry += 720; rx = rx - (rx % 360) + x; ry = ry - (ry % 360) + y; c.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; }
    else { rx = x; ry = y; c.style.transition = 'none'; c.style.transform = `rotateX(${x - 12}deg) rotateY(${y + 18}deg)`; void c.offsetWidth; c.style.transition = ''; }
  }
  const ctr = n => { const e = box.querySelector(`.c[data-n="${n}"]`); return e ? [e.offsetLeft + e.offsetWidth / 2, e.offsetTop + e.offsetHeight / 2, e.offsetWidth] : [0, 0, 0]; };
  function drawPath() { // camino: una cinta que une las casillas en orden + flechitas de dirección
    const P = box.querySelector('#ocPath'), A = box.querySelector('#ocArr'); if (!P) return;
    const pts = Array.from({ length: N }, (_, i) => ctr(i + 1)), w = pts[0][2];
    const pl = pts.map(p => p[0] + ',' + p[1]).join(' ');
    P.innerHTML = `<polyline points="${pl}" fill="none" style="stroke:#8a6a45" stroke-width="${w * 1.12}" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${pl}" fill="none" style="stroke:#e9d3ac" stroke-width="${w * .98}" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${pl}" fill="none" style="stroke:#c9a774" stroke-width="${w * .06}" stroke-dasharray="${w * .18} ${w * .16}" stroke-linejoin="round"/>`;
    A.innerHTML = pts.slice(0, -1).map((p, i) => { const q = pts[i + 1], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, a = w * .1;
      return `<path d="M${-a} ${-a * 1.1}L${a} 0L${-a} ${a * 1.1}" transform="translate(${mx} ${my}) rotate(${ang})" fill="none" style="stroke:var(--acc)" stroke-width="${w * .08}" stroke-linecap="round" stroke-linejoin="round"/>`; }).join('');
  }
  function place(i, n, hop = true) {
    const t = box.querySelector('#tk' + i), bw = box.querySelector('#bw'); if (!t || !bw) return;
    const [cx, cy, cw] = ctr(n), s = cw, same = S.pos.map((p, j) => [p, j]).filter(([p]) => p === n).map(([, j]) => j), k = Math.max(0, same.indexOf(i)), off = [[0, 0], [.22, .18], [-.22, .18], [0, -.2]][k] || [0, 0];
    const bd = box.querySelector('.bd'); t.style.left = bd.offsetLeft + cx + off[0] * s + 'px'; t.style.top = bd.offsetTop + cy + (.08 + off[1]) * s + 'px';
    if (hop) { t.classList.remove('hop'); void t.offsetWidth; t.classList.add('hop'); }
  }
  function animate(i, path, end, done) {
    let k = 0; const step = () => {
      if (k < path.length) { S.pos[i] = path[k++]; place(i, S.pos[i]); api.sound('tap'); setTimeout(step, 190); }
      else { hablar(FRASE[SP[S.pos[i]]], api.soundOn()); if (end !== S.pos[i]) { setTimeout(() => { S.pos[i] = end; place(i, end); api.sound(end > path[path.length - 1] ? 'star' : 'bump'); setTimeout(done, 420); }, 260); } else setTimeout(done, 200); }
    }; step();
  }
  /* ---------- un turno ---------- */
  function roll() {
    if (busy || S.winner >= 0) return; busy = true; const i = S.turn, from = S.pos[i], n = 1 + Math.random() * 6 | 0, m = move(from, n);
    const d = box.querySelector('#die'); d.disabled = true; face(n, true); api.sound('slide');
    setTimeout(() => { api.sound('drop');
      const isMe = mode === 'bot' ? i === 0 : S.players[i].n === me();
      if (isMe) { st.rolls++; st.sum += n; if (n === 6) st.sixes++; const k = m.ev.kind; if (k === 'oca') st.ocas++; if (k === 'puente' || k === 'dado') st.jumps++; if (m.ev.skip) { st.traps++; st.lost += m.ev.skip; } if (k === 'laberinto' || k === 'globo') { st.traps++; st.backs++; } }
      const txt = text(S.players[i].n, n, m);
      if (isMe) return arrastrar(i, n, from, m, txt); // la ficha la mueve la jugadora, no la app
      say(txt);
      animate(i, m.path, m.end, () => commit(i, n, from, m, txt));
    }, 1000);
  }

  /* ---------- tu ficha: la coges y la llevas tú ---------- */
  let DR = null;
  function arrastrar(i, n, from, m, txt) {
    const land = m.path[m.path.length - 1], pasos = [land]; if (m.end !== land) pasos.push(m.end);
    DR = { i, n, from, m, txt, pasos, k: 0, fallos: 0 };
    say(`Has sacado un ${n}${m.ev.bounce ? ' (llegas a la meta y rebotas)' : ''}: coge tu ficha y llévala a su casilla.`);
    marca();
  }
  function marca() {
    box.querySelectorAll('.c.tgt').forEach(e => e.classList.remove('tgt'));
    const t = box.querySelector('#tk' + DR.i); t?.classList.add('grab');
    if (DR.k > 0 || DR.fallos > 0) box.querySelector(`.c[data-n="${DR.pasos[DR.k]}"]`)?.classList.add('tgt'); // ayuda: se ilumina tras un fallo o en los saltos
  }
  function soltar(n) {
    const dest = DR.pasos[DR.k], t = box.querySelector('#tk' + DR.i);
    if (n === dest) {
      S.pos[DR.i] = dest; place(DR.i, dest); api.sound('click'); if (DR.k === 0) hablar(FRASE[SP[dest]], api.soundOn()); DR.k++;
      if (DR.k < DR.pasos.length) { const k = DR.m.ev.kind; api.sound(DR.m.end > dest ? 'star' : 'bump');
        say(({ oca: '¡De oca a oca y tiro porque me toca! ', puente: '¡De puente a puente! ', dado: '¡De dado a dado! ', laberinto: '¡Uy, el laberinto! Vuelves atrás: ', globo: '¡El globo se escapa! Vuelves a la salida: ' })[k] + `lleva tu ficha a la casilla ${DR.pasos[DR.k]}.`); marca(); return; }
      t?.classList.remove('grab'); box.querySelectorAll('.c.tgt').forEach(e => e.classList.remove('tgt'));
      const d = DR; DR = null; say(d.txt); setTimeout(() => commit(d.i, d.n, d.from, d.m, d.txt), 350);
    } else {
      DR.fallos++; api.sound('bump'); place(DR.i, S.pos[DR.i]);
      say(DR.k === 0 ? `Esa no es: cuenta ${DR.n} casilla${DR.n > 1 ? 's' : ''} desde la ${S.pos[DR.i]}. Te la marco.` : `Esa no es: tienes que ir a la casilla ${DR.pasos[DR.k]}.`); marca();
    }
  }
  let G = null;
  box.addEventListener('pointerdown', e => {
    if (!DR) return; const tk = box.querySelector('#tk' + DR.i); if (!tk) return; // vale tocar la ficha o su casilla
    const tr = tk.getBoundingClientRect(), near = Math.hypot(e.clientX - (tr.left + tr.width / 2), e.clientY - (tr.top + tr.height / 2)) < Math.max(34, tr.width * 1.1);
    const t = e.target.closest('#tk' + DR.i) || (near ? tk : null); if (!t) return; e.preventDefault();
    const bw = box.querySelector('#bw'); try { bw.setPointerCapture(e.pointerId); } catch {}
    G = { t, bw, over: null }; t.classList.add('drag'); t.style.pointerEvents = 'none'; api.sound('pick');
  });
  box.addEventListener('pointermove', e => {
    if (!G) return; const r = G.bw.getBoundingClientRect(); G.t.style.left = (e.clientX - r.left) + 'px'; G.t.style.top = (e.clientY - r.top) + 'px';
    const c = document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest?.('.c[data-n]')).find(Boolean);
    if (c !== G.over) { G.over?.classList.remove('over'); G.over = c; c?.classList.add('over'); }
  });
  const fin = e => { if (!G) return; const g = G; G = null; g.over?.classList.remove('over'); g.t.classList.remove('drag'); g.t.style.pointerEvents = '';
    if (!e || e.type === 'pointercancel') return place(DR.i, S.pos[DR.i], false);
    // la casilla buena cuenta si el dedo está encima o muy cerca de ella
    const dest = DR.pasos[DR.k], dc = box.querySelector(`.c[data-n="${dest}"]`);
    if (dc) { const r = dc.getBoundingClientRect(), m = r.width * .3; if (e.clientX > r.left - m && e.clientX < r.right + m && e.clientY > r.top - m && e.clientY < r.bottom + m) return soltar(dest); }
    if (g.over) soltar(+g.over.dataset.n); else place(DR.i, S.pos[DR.i], false); };
  box.addEventListener('pointerup', fin); box.addEventListener('pointercancel', fin);
  function commit(i, n, from, m, txt) {
    S.pos[i] = m.end; S.seq++; S.last = { who: i, roll: n, from, path: m.path, end: m.end, txt };
    if (m.end === N) S.winner = i;
    else { S.skip[i] += m.ev.skip; if (!m.ev.again) S.turn = nextTurn(); }
    busy = false;
    if (mode === 'online') { seen = S.seq; push(); }
    render(); if (S.winner >= 0) return finish();
    if (mode === 'bot' && S.turn === 1) botTurn();
  }
  function nextTurn() {
    let t = S.turn; const msgs = [];
    for (let g = 0; g < 20; g++) { t = (t + 1) % S.players.length; if (S.skip[t] > 0) { S.skip[t]--; msgs.push(`${S.players[t].n} sigue descansando`); continue; } break; }
    if (msgs.length && S.last) S.last.txt += ' · ' + msgs.join(' · ') + '.';
    return t;
  }
  function botTurn() { clearTimeout(botT); botT = setTimeout(() => { if (!S || mode !== 'bot' || S.turn !== 1 || S.winner >= 0) return; say('IQMe: «' + QUIPS[Math.random() * QUIPS.length | 0] + '»'); setTimeout(roll, 900); }, 700); }
  function finish() {
    const won = mode === 'bot' ? S.winner === 0 : S.players[S.winner].n === me(), myPos = S.pos[mode === 'bot' ? 0 : myIdx()];
    api.sound(won ? 'win' : 'lose'); api.cheer(won ? 'win' : 'lose', won ? '¡Has llegado la primera a la meta!' : (S.players[S.winner].n || 'Tu rival') + ' ha llegado antes a la meta');
    const order = S.pos.map((p, j) => [p, j]).sort((a, b) => b[0] - a[0]), place = order.findIndex(([, j]) => j === (mode === 'bot' ? 0 : myIdx())) + 1;
    api.finish({ game: 'oca', mode, outcome: won ? 'win' : 'lose', place, players: S.players.length, winner: S.players[S.winner].n, myPos, rolls: st.rolls, avg: st.rolls ? +(st.sum / st.rolls).toFixed(1) : 0, ocas: st.ocas, jumps: st.jumps, traps: st.traps, lost: st.lost, backs: st.backs, sixes: st.sixes, secs: (Date.now() - st.t0) / 1000 });
    api.toast('💡 Tu informe está listo: pulsa la bombilla');
  }
  function info(k) {
    const x = INFO[k]; api.sound('star');
    api.modal(`<div class="ocinfo"><img src="${IMGF[k]}" alt=""><h2>${NAMES[k]}</h2><span class="tagx ${x.good ? 'ok' : 'no'}">${x.good ? '¡Te ayuda!' : 'Te fastidia'}</span> <span class="tagx boss">Casilla ${x.n}</span><p>${x.d}</p><div class="acts"><button class="btn" data-close>¡Entendido!</button><button class="btn ghost" id="ocLeg2">Ver todas</button></div></div>`);
    document.getElementById('ocLeg2').onclick = legend;
  }
  function legend() {
    api.modal(`<h2>Las casillas de la Oca</h2><p class="note" style="text-align:left;margin:0">Toca una para ver qué pasa si caes en ella.</p><div class="leg">${Object.keys(INFO).map(k => `<button data-inf="${k}"><img src="${IMGF[k]}" alt=""><span><b>${NAMES[k]} · ${INFO[k].n.length > 12 ? 'varias' : INFO[k].n}</b><small>${INFO[k].good ? '👍' : '👎'} ${QUE[k]}</small></span></button>`).join('')}</div><div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
    document.querySelectorAll('[data-inf]').forEach(b => b.onclick = () => info(b.dataset.inf));
  }
  let lastTap = { n: 0, t: 0 };
  box.addEventListener('pointerup', e => {
    const c = e.target.closest('.c.sp'); if (!c) return; const n = +c.dataset.n, now = Date.now();
    c.classList.remove('tap'); void c.offsetWidth; c.classList.add('tap');
    if (lastTap.n === n && now - lastTap.t < 450) { lastTap = { n: 0, t: 0 }; info(SP[n]); } else lastTap = { n, t: now };
  });
  /* ---------- online ---------- */
  const ref = c => api.store.db.doc('games/OCA-' + c);
  async function push() { try { await ref(code).set({ type: 'oca', code, ...S, at: Date.now() }); } catch { api.toast('No se pudo enviar la jugada'); } }
  function lobby() {
    const host = S.players[0]?.n === me();
    box.innerHTML = `<div class="menu"><div class="opt"><h3>Partida ${esc(code)}</h3><div class="codebox">${esc(code)}</div><p>Pasa este código: tus amigos entran en IQMe → La Oca → «Unirme con código».</p>
      <div class="pl">${S.players.map((p, i) => `<span><i style="background:${PCOL[i]}"></i>${esc(p.n)}</span>`).join('')}</div>
      ${host ? `<button class="btn" data-start ${S.players.length < 2 ? 'disabled' : ''}>${S.players.length < 2 ? 'Esperando jugadores…' : `Empezar con ${S.players.length}`}</button>` : '<p class="note">Esperando a que empiece la partida…</p>'}
      <button class="btn ghost sm" data-menu>Salir</button></div></div>`;
  }
  function listen() {
    if (unsub) unsub();
    unsub = ref(code).onSnapshot(s => {
      if (!s.exists || mode !== 'online') return; const d = s.data();
      const prev = S; S = { players: d.players, pos: d.pos, skip: d.skip, turn: d.turn, seq: d.seq || 0, last: d.last, winner: d.winner ?? -1, started: d.started };
      if (!S.started) return lobby();
      if (!prev?.started || !box.querySelector('#bw')) { if (S.seq === 0) st = newStats(); seen = S.seq; render(); if (S.winner >= 0 && S.last?.who !== myIdx()) finish(); return; }
      if (S.seq > seen && S.last && S.last.who !== myIdx()) { // jugada de otro: la animamos
        seen = S.seq; const L = S.last, fin = { ...S }; S = { ...fin, pos: prev.pos.slice() }; busy = true; face(L.roll); say(L.txt);
        animate(L.who, L.path, L.end, () => { S = fin; busy = false; render(); if (S.winner >= 0) finish(); else if (S.players[S.turn].n === me()) api.sound('star'); });
      } else if (S.seq === 0 && prev.seq > 0) { st = newStats(); seen = 0; api.clearReport(); render(); }
      else if (!busy) render();
    }, () => api.toast('Se perdió la conexión con la partida'));
  }
  async function create() {
    code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join(''); mode = 'online';
    S = { players: [{ n: me() }], pos: [1], skip: [0], turn: 0, seq: 0, last: null, winner: -1, started: false };
    try { await push(); } catch {} lobby(); listen();
  }
  function join() {
    api.modal(`<h2>Unirme a La Oca</h2><label class="f">Código de 4 letras<input class="in" id="ocCode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="ocJm"></div><div class="acts"><button class="btn" id="ocGo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('ocGo').onclick = async () => {
      const c = document.getElementById('ocCode').value.trim().toUpperCase(), m = document.getElementById('ocJm');
      try { const s = await ref(c).get(); if (!s.exists) { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); const inside = d.players.some(p => p.n === me());
        if (d.started && !inside) { m.textContent = 'Esa partida ya ha empezado'; return; }
        if (!inside && d.players.length >= 4) { m.textContent = 'La partida está llena (4 jugadores)'; return; }
        if (!inside) { d.players.push({ n: me() }); d.pos.push(1); d.skip.push(0); d.at = Date.now(); await ref(c).set(d); }
        document.getElementById('modal').classList.add('hide'); code = c; mode = 'online'; st = newStats(); S = null; listen();
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  box.addEventListener('click', async e => {
    const t = e.target.closest('#die,[data-bot],[data-new],[data-join],[data-start],[data-again],[data-menu],[data-legend]'); if (!t) return;
    if ('legend' in t.dataset) return legend();
    if (t.id === 'die') { if (!t.disabled) { try { if (!hablar.ok) { hablar.ok = 1; speechSynthesis.speak(new SpeechSynthesisUtterance(' ')); } } catch {} roll(); } }
    else if ('bot' in t.dataset) { mode = 'bot'; S = fresh([{ n: me() }, { n: BOT }]); st = newStats(); api.clearReport(); render(); }
    else if ('new' in t.dataset) create();
    else if ('join' in t.dataset) join();
    else if ('start' in t.dataset) { const p = S.players; S = fresh(p); st = newStats(); seen = 0; await push(); render(); }
    else if ('menu' in t.dataset) menu();
    else if ('again' in t.dataset) { api.clearReport(); st = newStats(); if (mode === 'bot') { S = fresh(S.players); render(); } else { S = fresh(S.players); seen = 0; await push(); render(); } }
  });
  const onR = () => { if (S && box.querySelector('#bw')) { drawPath(); S.pos.forEach((p, i) => place(i, p, false)); } }; addEventListener('resize', onR);
  if (location.hostname === 'localhost') window.__oca = () => ({ S, DR }); // solo para pruebas
  menu();
  return { busy: () => !!(S && S.winner < 0 && st && st.rolls > 0), unmount() { try { speechSynthesis.cancel(); } catch {} if (unsub) unsub(); clearTimeout(botT); removeEventListener('resize', onR); } };
}
