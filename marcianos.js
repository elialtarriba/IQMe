// IQMe · MARCIANITOS: matamarcianos de recreativa, sola o a dos en el mismo móvil, hasta llegar a la meta de puntos
const SPR = {
  squid: ['...XX...|..XXXX..|.XXXXXX.|XX.XX.XX|XXXXXXXX|..X..X..|.X.XX.X.|X.X..X.X', '...XX...|..XXXX..|.XXXXXX.|XX.XX.XX|XXXXXXXX|.X.XX.X.|X......X|.X....X.'],
  crab: ['..X.....X..|...X...X...|..XXXXXXX..|.XX.XXX.XX.|XXXXXXXXXXX|X.XXXXXXX.X|X.X.....X.X|...XX.XX...', '..X.....X..|X..X...X..X|X.XXXXXXX.X|XXX.XXX.XXX|XXXXXXXXXXX|.XXXXXXXXX.|..X.....X..|.X.......X.'],
  octo: ['....XXXX....|.XXXXXXXXXX.|XXXXXXXXXXXX|XXX..XX..XXX|XXXXXXXXXXXX|...XX..XX...|..XX.XX.XX..|XX........XX', '....XXXX....|.XXXXXXXXXX.|XXXXXXXXXXXX|XXX..XX..XXX|XXXXXXXXXXXX|..XXX..XXX..|.XX..XX..XX.|..XX....XX..'],
  ship: '......X......|.....XXX.....|.....XXX.....|.XXXXXXXXXXX.|XXXXXXXXXXXXX|XXXXXXXXXXXXX|XXXXXXXXXXXXX|XXXXXXXXXXXXX',
  ufo: '.....XXXXXX.....|...XXXXXXXXXX...|..XXXXXXXXXXXX..|.XX.XX.XX.XX.XX.|XXXXXXXXXXXXXXXX|..XXX..XX..XXX..|...X........X...',
  boom: 'X...X...X|.X..X..X.|..X...X..|XX.....XX|..X...X..|.X..X..X.|X...X...X',
  shield: '....XXXXXXXXXXXX....|...XXXXXXXXXXXXXX...|..XXXXXXXXXXXXXXXX..|.XXXXXXXXXXXXXXXXXX.|XXXXXXXXXXXXXXXXXXXX|XXXXXXXXXXXXXXXXXXXX|XXXXXXXXXXXXXXXXXXXX|XXXXXXXXXXXXXXXXXXXX|XXXXXXXXXXXXXXXXXXXX|XXXXXX........XXXXXX|XXXXX..........XXXXX|XXXX............XXXX',
};
const ROWS = [['squid', 30, '#ff5fd8'], ['crab', 20, '#4fe3ff'], ['crab', 20, '#4fe3ff'], ['octo', 10, '#86ff6b'], ['octo', 10, '#86ff6b']];
const PCOL = ['#58c8ff', '#ff7aa8'], PX = 2.3, W = 360;
const METAS = [500, 1000, 2000];
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const bm = s => s.split('|');
function sprite(rows, col, px = 6) { // dibujo de píxeles con brillo, a buena resolución
  const w = rows[0].length, h = rows.length, pad = 6, c = document.createElement('canvas'); c.width = w * px + pad * 2; c.height = h * px + pad * 2;
  const x = c.getContext('2d'); x.shadowColor = col; x.shadowBlur = 7; x.fillStyle = col;
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === 'X') x.fillRect(pad + i * px, pad + j * px, px - .6, px - .6); }));
  c.u = { w, h, pad: pad / px }; return c;
}
const AR = d => `<svg viewBox="0 0 24 24"><path d="${d ? 'M8 4l11 8-11 8z' : 'M16 4L5 12l11 8z'}" fill="#fff" stroke="#0005" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

export const HELP = { title: 'Marcianitos', steps: [
  { t: 'Defiende la Tierra', d: 'Mueve tu nave con las flechas y dispara con el botón rojo. Cada marciano da puntos: los de arriba valen más. El platillo que cruza por arriba da un premio sorpresa.', img: `<svg viewBox="0 0 220 130"><rect width="220" height="130" rx="14" fill="#14102e"/>${[40, 80, 120, 160].map(x => `<rect x="${x}" y="22" width="22" height="14" rx="2" fill="#4fe3ff"/>`).join('')}<rect x="99" y="100" width="22" height="12" fill="#58c8ff"/><rect x="108" y="92" width="4" height="8" fill="#58c8ff"/><rect x="109" y="56" width="2" height="16" fill="#ffe14a"/></svg>` },
  { t: 'Botones de verdad', d: 'Mantén pulsada una flecha para moverte. Si dejas el dedo en el botón rojo, la nave va disparando sola.', img: `<svg viewBox="0 0 220 130"><rect x="10" y="20" width="200" height="94" rx="20" fill="#26263a"/><circle cx="52" cy="67" r="26" fill="#2f7fd6"/><circle cx="108" cy="67" r="26" fill="#2f7fd6"/><circle cx="170" cy="67" r="32" fill="#d6453d"/><path d="M58 55l-14 12 14 12z" fill="#fff"/><path d="M102 55l14 12-14 12z" fill="#fff"/></svg>` },
  { t: 'Llega a la meta', d: 'Elige la meta: 500, 1000 o 2000 puntos. Tienes 3 vidas. Si los marcianos llegan abajo, se acabó.', img: `<svg viewBox="0 0 220 130"><text x="110" y="62" font-size="30" font-weight="900" text-anchor="middle" fill="#e8452c" font-family="sans-serif">META 1000</text><text x="110" y="100" font-size="26" text-anchor="middle">❤️❤️❤️</text></svg>` },
  { t: 'A dos en el mismo móvil', d: 'Cada uno tiene su nave, sus botones y su marcador. Gana quien llegue antes a la meta. Si alguien se queda sin vidas, el otro sigue jugando.', img: `<svg viewBox="0 0 220 130"><rect x="14" y="30" width="86" height="70" rx="16" fill="#2f7fd6"/><rect x="120" y="30" width="86" height="70" rx="16" fill="#e0567f"/><text x="57" y="74" font-size="24" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">J1</text><text x="163" y="74" font-size="24" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">J2</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .mc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;overflow:hidden;background:var(--bg);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .mc .menu{width:min(480px,100%);display:grid;gap:12px;padding:12px;overflow:auto;max-height:100%}
  .mc .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .mc .opt h3{font-size:19px;margin:0}.mc .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .mc .seg{display:flex;gap:8px;flex-wrap:wrap}.mc .seg .btn{flex:1}
  .mc .seg .btn.on{background:var(--acc);color:var(--onacc)}.mc .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .mc .hero{border-radius:22px;overflow:hidden;background:linear-gradient(#1a1240,#2c1d5e);padding:16px;text-align:center;color:#fff;box-shadow:var(--sh)}
  .mc .hero canvas{width:100%;height:120px;display:block}.mc .hero h2{font:900 26px var(--fh);margin:6px 0 0;letter-spacing:1px;color:#ffe14a;text-shadow:0 3px 0 #b3401f}
  .mc .in{width:100%}
  .mc .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mc .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.mc .recs b{display:block;font:800 20px var(--fh);color:var(--acc)}.mc .recs small{font-weight:800;color:var(--soft);font-size:12px}
  /* pantalla de juego: consola de recreativa */
  .mc.play{background:#0d0b1c}
  .mhud{width:100%;display:flex;gap:6px;padding:6px 8px 4px;align-items:stretch}
  .mhud .pc{flex:1;background:#1d1838;border:2px solid #39306a;border-radius:14px;padding:4px 8px 6px;color:#fff;display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:6px;min-width:0}
  .mhud .pc b{font:800 13px var(--fb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--pc)}.mhud .pc .sc{font:900 22px/1 'Courier New',monospace;color:#fff;text-align:right;text-shadow:0 0 8px var(--pc)}
  .mhud .pc .lv{font-size:12px;letter-spacing:1px}.mhud .pc i{grid-column:1/-1;height:6px;border-radius:9px;background:#0007;overflow:hidden;margin-top:3px}.mhud .pc i u{display:block;height:100%;background:var(--pc);box-shadow:0 0 8px var(--pc);transition:width .3s;width:0}
  .mhud .pc.out{opacity:.45;filter:grayscale(.7)}
  .mhud .md{display:flex;flex-direction:column;align-items:center;justify-content:center;color:#cfc6ff;font:800 11px var(--fb);gap:1px;min-width:64px}.mhud .md b{font:900 18px 'Courier New',monospace;color:#ffe14a}
  .mhud .md button{margin-top:2px;background:#39306a;color:#fff;border:0;border-radius:9px;font-size:14px;padding:2px 10px}
  .mstage{flex:1;min-height:0;width:100%;display:grid;place-items:center;position:relative}
  .mstage canvas{display:block;border-radius:12px;box-shadow:0 0 0 2px #39306a,0 0 30px #5b3cff33}
  .mend{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:#0b081ccc;animation:mendIn .35s ease-out;overflow:auto}@keyframes mendIn{from{opacity:0}}
  .mendc{width:min(400px,100%);background:var(--card);color:var(--ink);border:3px solid var(--line);border-radius:26px;padding:14px 16px 16px;box-shadow:0 20px 60px #000a;animation:mendPop .45s cubic-bezier(.3,1.5,.5,1)}@keyframes mendPop{from{transform:scale(.7)}}
  .mendc .mfin{display:inline-block;background:#1d1838;color:#ffe14a;font:900 14px 'Courier New',monospace;letter-spacing:2px;padding:5px 14px;border-radius:10px;margin:0 auto 4px}.mendc{text-align:center}
  .mendc .acts .btn{min-height:54px;font-size:18px}
  .mpause{position:absolute;inset:0;display:grid;place-items:center;background:#0009;color:#fff;font:900 28px var(--fh);text-align:center;z-index:3}.mpause small{display:block;font:700 15px var(--fb);opacity:.85;margin-top:6px}
  .mpads{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:12px 14px calc(14px + env(safe-area-inset-bottom));
    background:linear-gradient(#34324a,#1f1d2e);border-top:3px solid #4a4766;box-shadow:inset 0 2px 0 #ffffff1a;position:relative;touch-action:none}
  .mpads::before{content:"IQMe ARCADE";position:absolute;left:50%;top:4px;transform:translateX(-50%);font:900 10px var(--fb);letter-spacing:3px;color:#8d88b8}
  .mpads .cl{display:flex;align-items:center;gap:10px}
  .mpads .cl.tri{display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto;gap:4px 8px;justify-items:center}.mpads .cl.tri .ring.f{grid-column:1/-1}
  .mpads .tag{font:900 11px var(--fb);color:var(--pc);letter-spacing:1px;text-align:center;margin-bottom:2px}
  .ring{border-radius:20px;padding:6px;background:linear-gradient(#141320,#2c2a3c);box-shadow:inset 0 3px 6px #000,inset 0 -1px 0 #ffffff14,0 1px 0 #6a6688}
  .ab{--s:64px;--d:9px;width:var(--s);height:var(--s);border-radius:16px;border:0;padding:0;display:grid;place-items:center;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;
    background:linear-gradient(160deg,#ffffff55 0 12%,#fff0 40%),linear-gradient(var(--c1),var(--c2));
    box-shadow:inset 0 2px 0 #ffffff99,inset 0 -3px 0 #0003,inset 2px 0 0 #ffffff33,inset -2px 0 0 #0002,0 var(--d) 0 var(--c3),0 calc(var(--d) + 3px) 10px #000c;
    transform:translateY(calc(var(--d) * -1));transition:transform .045s ease-out,box-shadow .045s ease-out}
  .ab::before{content:"";position:absolute;inset:7px;border-radius:11px;background:linear-gradient(#ffffff26,#0000 60%,#00000014);box-shadow:inset 0 0 0 1px #ffffff1f;pointer-events:none}
  .ab svg{width:46%;height:46%;filter:drop-shadow(0 2px 0 #0005);position:relative}
  .ab.on{transform:translateY(-1px);box-shadow:inset 0 3px 7px #0006,inset 0 -1px 0 #ffffff22,0 1px 0 var(--c3),0 2px 3px #000a;filter:brightness(.92)}
  .ab.on::before{background:linear-gradient(#0000001a,#0000)}
  .ab.blue{--c1:#63b0ff;--c2:#2163c4;--c3:#123a78}.ab.pink{--c1:#ff95ba;--c2:#d63d76;--c3:#851d44}
  .ab.red{--c1:#ff6d58;--c2:#c8281c;--c3:#76120b;--s:82px;border-radius:20px}.ab.red::before{border-radius:14px}.ab.red span{position:relative;font:900 14px var(--fb);color:#fff;letter-spacing:1px;text-shadow:0 2px 0 #0005}
  .duo .ab{--s:52px;--d:7px;border-radius:13px}.duo .ab.red{--s:58px;border-radius:15px}.duo .ab.red span{font-size:11px}
  .mcw{text-align:center}.mcw .big{font:900 54px/1 'Courier New',monospace;color:var(--acc);margin:6px 0 2px}.mcw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0;color:#6b5420}
  .mcw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.mcw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.mcw .st b{display:block;font:800 20px var(--fh);color:var(--acc)}.mcw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .mcw .trofeo{font-size:64px;line-height:1;animation:mcB 1s ease-in-out infinite alternate}@keyframes mcB{to{transform:translateY(-8px) rotate(6deg)}}
  .mcw .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .mcw .vs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.mcw .vs div{border-radius:14px;padding:8px;color:#fff}.mcw .vs b{display:block;font:900 26px 'Courier New',monospace}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="mc" id="mc"></div>`;
  const box = root.querySelector('#mc'), esc = api.esc;
  let prog = { best: 0, wins: {}, n: 0 }, sel = { mode: 'solo', meta: 1000, p2: 'Jugador 2' }, G = null, raf = 0, cv, ctx, H = 540, sc = 1, dpr = 1, S = {}, heroRaf = 0;
  (async () => { const p = await api.getProg('marcianos'); if (p) { prog = Object.assign(prog, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();

  /* ---------- sonido de recreativa ---------- */
  let ac = null;
  const A = () => { if (!api.soundOn()) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { return null; } return ac; };
  function tone(f, d, type = 'square', v = .06, f2) { const a = A(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02); }
  function noise(d, v = .2, fq = 900) { const a = A(); if (!a) return; const t = a.currentTime, b = a.createBuffer(1, a.sampleRate * d | 0, a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 2); const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = fq; g.gain.value = v; s.connect(f).connect(g).connect(a.destination); s.start(t); }
  const sfx = { shoot: () => tone(1100, .1, 'square', .035, 260), kill: () => { noise(.18, .22, 2400); tone(420, .12, 'square', .03, 90); }, step: i => tone([98, 87, 78, 73][i % 4], .1, 'square', .07), ufo: () => tone(520, .09, 'sawtooth', .025, 780), ufoHit: () => { for (let i = 0; i < 6; i++) setTimeout(() => tone(600 + i * 180, .08, 'square', .04), i * 60); }, die: () => { noise(.9, .35, 500); tone(300, .8, 'sawtooth', .06, 40); }, down: big => { noise(.035, big ? .5 : .4, big ? 1800 : 2600); tone(big ? 140 : 190, .06, 'sine', .22, big ? 70 : 100); }, up: big => { noise(.025, .22, 3400); tone(big ? 260 : 320, .03, 'triangle', .06); }, wave: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .14, 'square', .05), i * 110)) };

  /* ---------- menú ---------- */
  function menu() {
    stop(); G = null; box.querySelector('.mend')?.remove(); api.clearReport(); box.classList.remove('play');
    box.innerHTML = `<div class="menu"><div class="hero"><canvas id="mcHero"></canvas><h2>MARCIANITOS</h2></div>
      <div class="opt"><h3>🎮 ¿Quién juega?</h3><div class="seg"><button class="btn sm ${sel.mode === 'solo' ? 'on' : ''}" data-mode="solo">🧑‍🚀 Yo sola</button><button class="btn sm ${sel.mode === 'duo' ? 'on' : ''}" data-mode="duo">👯 Dos jugadores</button></div>
        ${sel.mode === 'duo' ? `<p>Los dos en este móvil: cada uno con su nave, sus botones y su marcador.</p><label class="f">Nombre del jugador 2<input class="in" id="mcP2" maxlength="14" value="${esc(sel.p2)}"></label>` : '<p>Tienes 3 vidas para llegar a la meta antes de que los marcianos aterricen.</p>'}</div>
      <div class="opt"><h3>🎯 Meta de puntos</h3><div class="seg">${METAS.map(m => `<button class="btn sm ${sel.meta === m ? 'on' : ''}" data-meta="${m}">${m}</button>`).join('')}<button class="btn sm ${sel.meta === 0 ? 'on' : ''}" data-meta="0">♾️ Sin fin</button></div>
        <label class="f" style="margin:0">✏️ O escribe la meta que quieras<input class="in" id="mcMeta" type="number" inputmode="numeric" min="50" max="999999" step="50" placeholder="Por ejemplo 750" value="${sel.meta && !METAS.includes(sel.meta) ? sel.meta : ''}" style="font-size:20px;text-align:center"></label>
        <p>${sel.meta === 0 ? (sel.mode === 'duo' ? 'Sin meta: se juega hasta que os quedéis sin vidas. Gana quien tenga más puntos.' : 'Sin meta: juegas hasta quedarte sin vidas. ¿Cuántos puntos haces?') : sel.mode === 'duo' ? `Gana quien llegue antes a ${sel.meta} puntos.` : `Llega a ${sel.meta} puntos y habrás salvado la Tierra.`}</p></div>
      <button class="btn" data-go style="min-height:58px;font-size:20px">🚀 ¡A jugar!</button>
      <div class="opt"><h3>🏆 Mis récords</h3><div class="recs"><div><b>${prog.best || 0}</b><small>mejor puntuación</small></div><div><b>${Object.values(prog.wins || {}).reduce((a, b) => a + b, 0)}</b><small>metas logradas</small></div><div><b>${prog.n || 0}</b><small>partidas</small></div></div></div></div>`;
    hero();
  }
  function hero() { // marcianitos bailando en el menú
    cancelAnimationFrame(heroRaf); const c = box.querySelector('#mcHero'); if (!c) return; const d = devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; c.width = w * d; c.height = h * d; const x = c.getContext('2d'); x.scale(d, d);
    const sp = ROWS.slice(0, 4).map(([t, , col]) => [sprite(bm(SPR[t][0]), col, 5), sprite(bm(SPR[t][1]), col, 5)]), ship = sprite(bm(SPR.ship), PCOL[0], 5);
    const loop = t => { if (!c.isConnected) return; x.clearRect(0, 0, w, h); const f = (t / 450 | 0) % 2, ox = Math.sin(t / 900) * 20;
      sp.forEach((s, i) => { const im = s[f], k = .62; x.drawImage(im, w / 2 - 120 + i * 64 + ox, 8 + (i % 2) * 18, im.width * k, im.height * k); });
      x.drawImage(ship, w / 2 - 20 + Math.sin(t / 600) * 60, h - 34, ship.width * .55, ship.height * .55);
      if ((t / 700 | 0) % 2) { x.fillStyle = '#ffe14a'; x.fillRect(w / 2 - 2 + Math.sin(t / 600) * 60 + 3, h - 60 - ((t % 700) / 700) * 40, 3, 12); }
      heroRaf = requestAnimationFrame(loop); };
    heroRaf = requestAnimationFrame(loop);
  }

  /* ---------- partida ---------- */
  function start() {
    cancelAnimationFrame(heroRaf); prog.sel = sel; api.setProg('marcianos', prog); api.clearReport();
    const duo = sel.mode === 'duo';
    box.classList.add('play'); box.classList.toggle('duo', duo);
    const card = i => `<div class="pc" id="pc${i}" style="--pc:${PCOL[i]}"><b>${esc(i ? sel.p2 : api.me.name)}</b><span class="sc">0</span><span class="lv">❤️❤️❤️</span><i><u></u></i></div>`;
    const btn = (p, k, cls, inner) => `<div class="ring ${k === 'f' ? 'f' : ''}"><button class="ab ${cls}" data-p="${p}" data-k="${k}">${inner}</button></div>`;
    const cluster = p => duo
      ? `<div><div class="tag" style="--pc:${PCOL[p]}">${p ? '◆ J2' : '◆ J1'}</div><div class="cl tri">${btn(p, 'f', 'red', '<span>FUEGO</span>')}${btn(p, 'l', p ? 'pink' : 'blue', AR(0))}${btn(p, 'r', p ? 'pink' : 'blue', AR(1))}</div></div>`
      : `<div class="cl">${btn(0, 'l', 'blue', AR(0))}${btn(0, 'r', 'blue', AR(1))}</div><div class="cl">${btn(0, 'f', 'red', '<span>FUEGO</span>')}</div>`;
    box.innerHTML = `<div class="mhud">${card(0)}<div class="md"><span>META</span><b>${sel.meta || '∞'}</b><span id="mWave">Oleada 1</span><button data-a="pause">⏸</button></div>${duo ? card(1) : ''}</div>
      <div class="mstage" id="mStage"><canvas id="mCv"></canvas></div>
      <div class="mpads">${duo ? cluster(0) + cluster(1) : cluster(0)}</div>`;
    cv = box.querySelector('#mCv'); ctx = cv.getContext('2d'); size();
    const names = [api.me.name, sel.p2];
    G = { mode: sel.mode, target: sel.meta || Infinity, wave: 1, t: 0, over: false, paused: false, shake: 0, dir: 1, frame: 0, stepT: .6, stepN: 0, down: false, eb: [], pb: [], parts: [], pops: [], ufo: null, ufoT: 14 + Math.random() * 8, fireT: 2, shields: [], endT: 0,
      P: (duo ? [0, 1] : [0]).map(i => ({ i, name: names[i], col: PCOL[i], x: duo ? (i ? W * .7 : W * .3) : W / 2, lives: 3, score: 0, cool: 0, dead: 0, inv: 1.5, out: false, k: { l: 0, r: 0, f: 0 }, shots: 0, hits: 0 })) };
    makeSprites(); newWave(true); hud();
    let last = performance.now(); const loop = now => { const dt = Math.min(.04, (now - last) / 1000); last = now; if (!G.paused) update(dt); draw(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  }
  function size() {
    const st = box.querySelector('#mStage'); if (!st) return; const sw = st.clientWidth - 12, sh = st.clientHeight - 8;
    const r = Math.max(1.15, Math.min(1.9, sh / sw)); H = Math.round(W * r); let cw = Math.min(sw, sh / r); cw = Math.floor(cw); const ch = Math.floor(cw * r);
    dpr = Math.min(2.5, devicePixelRatio || 1); sc = cw / W; cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; cv.width = cw * dpr; cv.height = ch * dpr;
    if (G) G.P.forEach(p => p.y = H - 26);
  }
  function makeSprites() {
    S.inv = {}; for (const [t, , col] of ROWS) S.inv[t] = S.inv[t] || [sprite(bm(SPR[t][0]), col), sprite(bm(SPR[t][1]), col)];
    S.ship = PCOL.map(c => sprite(bm(SPR.ship), c)); S.ufo = sprite(bm(SPR.ufo), '#ff4a4a'); S.boom = sprite(bm(SPR.boom), '#fff2a8');
    S.stars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * 1000, s: Math.random() * 1.4 + .3, v: 6 + Math.random() * 22, tw: Math.random() * 6 }));
  }
  const dim = t => ({ w: bm(SPR[t][0])[0].length * PX, h: 8 * PX });
  function newWave(first) {
    const cols = 8, gx = 37, y0 = 52 + Math.min(G.wave - 1, 5) * 12; G.inv = [];
    ROWS.forEach(([t, pts, col], r) => { const d = dim(t); for (let c = 0; c < cols; c++) G.inv.push({ t, pts, col, r, c, w: d.w, h: d.h, x: (W - cols * gx) / 2 + c * gx + (gx - d.w) / 2, y: y0 + r * 27, alive: true }); });
    G.total = G.inv.length; G.dir = 1; G.down = false; G.stepT = .8; G.eb = [];
    if (first || G.wave % 3 === 1) makeShields();
    G.P.forEach(p => { p.y = H - 26; });
    const wv = box.querySelector('#mWave'); if (wv) wv.textContent = 'Oleada ' + G.wave;
  }
  function makeShields() {
    const rows = bm(SPR.shield), bw = 2.4, n = 4; G.shields = [];
    for (let s = 0; s < n; s++) { const w = rows[0].length * bw, x0 = (W / n) * (s + .5) - w / 2, y0 = H - 92; G.shields.push({ x: x0, y: y0, w, h: rows.length * bw, bw, c: rows.map(r => [...r].map(ch => ch === 'X' ? 1 : 0)) }); }
  }
  function hud() {
    if (!G) return; G.P.forEach(p => { const c = box.querySelector('#pc' + p.i); if (!c) return; c.querySelector('.sc').textContent = p.score; c.querySelector('.lv').textContent = p.out ? '💀' : '❤️'.repeat(p.lives) + '🖤'.repeat(3 - p.lives); c.querySelector('u').style.width = Math.min(100, p.score / G.target * 100) + '%'; c.classList.toggle('out', p.out); });
  }
  const boomAt = (x, y, col, n = 16, sp = 90) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: .5 + Math.random() * .5, c: col, s: 1.5 + Math.random() * 2 }); } };
  function hitShield(x, y) { // ¿la bala toca un escudo? lo va rompiendo
    for (const s of G.shields) { if (x < s.x || x >= s.x + s.w || y < s.y || y >= s.y + s.h) continue;
      const i = (x - s.x) / s.bw | 0, j = (y - s.y) / s.bw | 0; if (!s.c[j]?.[i]) continue;
      for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) if (s.c[j + dj] && s.c[j + dj][i + di] !== undefined && (Math.abs(di) + Math.abs(dj) < 2 || Math.random() < .45)) s.c[j + dj][i + di] = 0;
      return true; }
    return false;
  }
  function update(dt) {
    G.t += dt; G.shake = Math.max(0, G.shake - dt * 18);
    for (const s of S.stars) { s.y += s.v * dt; if (s.y > H) { s.y = -2; s.x = Math.random() * W; } }
    // naves
    for (const p of G.P) {
      if (p.out) continue; p.cool -= dt; p.inv = Math.max(0, p.inv - dt);
      if (p.dead > 0) { p.dead -= dt; if (p.dead <= 0) { p.inv = 2; p.x = W / 2; } continue; }
      if (G.over) continue;
      const mv = (p.k.r ? 1 : 0) - (p.k.l ? 1 : 0); p.x = Math.max(16, Math.min(W - 16, p.x + mv * 175 * dt));
      if (p.k.f && p.cool <= 0 && G.pb.filter(b => b.p === p.i).length < 2) { G.pb.push({ x: p.x, y: H - 42, p: p.i }); p.cool = .36; p.shots++; sfx.shoot(); }
    }
    // balas de las naves
    for (let i = G.pb.length - 1; i >= 0; i--) { const b = G.pb[i], ny = b.y - 400 * dt; let hit = false;
      for (let y = b.y; y >= ny && !hit; y -= 2) { if (hitShield(b.x, y)) { hit = true; boomAt(b.x, y, '#3ddc84', 6, 50); break; }
        for (const a of G.inv) if (a.alive && b.x >= a.x - 1 && b.x <= a.x + a.w + 1 && y >= a.y && y <= a.y + a.h) { a.alive = false; hit = true; score(b.p, a.pts, a.x + a.w / 2, a.y); boomAt(a.x + a.w / 2, a.y + a.h / 2, a.col, 18); G.parts.push({ boom: 1, x: a.x + a.w / 2, y: a.y + a.h / 2, l: .25 }); sfx.kill(); break; }
        if (!hit && G.ufo && b.x >= G.ufo.x && b.x <= G.ufo.x + 37 && y >= G.ufo.y && y <= G.ufo.y + 16) { const pts = [50, 100, 150, 300][Math.random() * 4 | 0]; score(b.p, pts, G.ufo.x + 18, G.ufo.y, true); boomAt(G.ufo.x + 18, G.ufo.y + 8, '#ff4a4a', 30, 130); G.ufo = null; hit = true; sfx.ufoHit(); } }
      b.y = ny; if (hit || b.y < -10) G.pb.splice(i, 1);
    }
    // formación de marcianos: pasitos como en la recreativa
    const alive = G.inv.filter(a => a.alive);
    if (!alive.length && !G.over) { G.wave++; G.P.forEach(p => { if (!p.out) score(p.i, 50, W / 2, H / 2, true, false); }); sfx.wave(); api.toast(`👾 ¡Oleada ${G.wave}! Ahora van más rápido`); newWave(false); return; }
    G.stepT -= dt;
    if (G.stepT <= 0 && !G.over) {
      G.stepT += Math.max(.04, .58 * alive.length / G.total + .03) / (1 + (G.wave - 1) * .14);
      if (G.down) { alive.forEach(a => a.y += 10); G.dir *= -1; G.down = false; }
      else { alive.forEach(a => a.x += 5 * G.dir); const mn = Math.min(...alive.map(a => a.x)), mx = Math.max(...alive.map(a => a.x + a.w)); if (mx > W - 8 || mn < 8) G.down = true; }
      G.frame ^= 1; sfx.step(G.stepN++);
      for (const a of alive) for (const s of G.shields) if (a.x + a.w > s.x && a.x < s.x + s.w && a.y + a.h > s.y) s.c.forEach((row, j) => row.forEach((v, i) => { const cx = s.x + i * s.bw, cy = s.y + j * s.bw; if (v && cx + s.bw > a.x && cx < a.x + a.w && cy + s.bw > a.y && cy < a.y + a.h) row[i] = 0; }));
      if (alive.some(a => a.y + a.h >= H - 44)) { G.P.forEach(p => { if (!p.out) { boomAt(p.x, H - 30, p.col, 40, 160); } }); G.shake = 10; sfx.die(); return end('invasion'); }
    }
    // disparos marcianos
    G.fireT -= dt;
    if (G.fireT <= 0 && !G.over && alive.length) {
      G.fireT = Math.max(.28, 1.25 - G.wave * .1) * (.55 + Math.random() * .8) * (G.P.length > 1 ? .75 : 1);
      if (G.eb.length < 3 + G.wave) {
        const bot = {}; for (const a of alive) if (!bot[a.c] || a.y > bot[a.c].y) bot[a.c] = a;
        const L = Object.values(bot), tg = G.P.filter(p => !p.out && p.dead <= 0); let s = L[Math.random() * L.length | 0];
        if (tg.length && Math.random() < .45) { const p = tg[Math.random() * tg.length | 0]; s = L.reduce((m, a) => Math.abs(a.x + a.w / 2 - p.x) < Math.abs(m.x + m.w / 2 - p.x) ? a : m, L[0]); }
        G.eb.push({ x: s.x + s.w / 2, y: s.y + s.h, v: 135 + G.wave * 14, t: Math.random() * 6 });
      }
    }
    for (let i = G.eb.length - 1; i >= 0; i--) { const b = G.eb[i], ny = b.y + b.v * dt; b.t += dt; let hit = false;
      for (let y = b.y; y <= ny && !hit; y += 2) { if (hitShield(b.x, y + 8)) { hit = true; boomAt(b.x, y + 8, '#3ddc84', 6, 50); }
        for (const p of G.P) if (!hit && !p.out && p.dead <= 0 && !p.inv && Math.abs(b.x - p.x) < 14 && y + 8 >= H - 40 && y + 8 <= H - 14) { hit = true; killShip(p); } }
      b.y = ny; if (hit || b.y > H) G.eb.splice(i, 1);
    }
    // platillo volante
    if (!G.ufo) { G.ufoT -= dt; if (G.ufoT <= 0 && !G.over) { const d = Math.random() < .5 ? 1 : -1; G.ufo = { x: d > 0 ? -40 : W + 4, y: 26, d, s: 0 }; G.ufoT = 16 + Math.random() * 10; } }
    else { G.ufo.x += G.ufo.d * 70 * dt; G.ufo.s -= dt; if (G.ufo.s <= 0) { G.ufo.s = .16; sfx.ufo(); } if (G.ufo.x < -50 || G.ufo.x > W + 50) G.ufo = null; }
    // chispas y puntos flotantes
    for (let i = G.parts.length - 1; i >= 0; i--) { const q = G.parts[i]; q.l -= dt; if (!q.boom) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 60 * dt; } if (q.l <= 0) G.parts.splice(i, 1); }
    for (let i = G.pops.length - 1; i >= 0; i--) { const q = G.pops[i]; q.l -= dt; q.y -= 22 * dt; if (q.l <= 0) G.pops.splice(i, 1); }
  }
  function score(i, pts, x, y, big, shot = true) {
    const p = G.P[i]; if (!p || p.out || G.over) return; p.score += pts; if (shot) p.hits++; G.pops.push({ x, y, txt: '+' + pts, c: p.col, l: big ? 1.4 : .8, big }); hud();
    if (p.score >= G.target) end('meta', i);
  }
  function killShip(p) {
    p.lives--; p.dead = 1.6; boomAt(p.x, H - 30, p.col, 46, 170); G.shake = 9; sfx.die(); try { navigator.vibrate && navigator.vibrate(120); } catch {}
    if (p.lives <= 0) { p.out = true; p.dead = 0; if (G.P.length > 1 && G.P.some(q => !q.out)) api.toast(`💀 ${p.name} se ha quedado sin vidas. ¡${G.P.find(q => !q.out).name} sigue!`); }
    hud(); if (G.P.every(q => q.out)) end('vidas');
  }
  function draw() {
    if (!ctx || !G) return; const k = dpr * sc; ctx.setTransform(k, 0, 0, k, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b0820'); g.addColorStop(1, '#1d1245'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (G.shake) ctx.translate((Math.random() - .5) * G.shake, (Math.random() - .5) * G.shake);
    for (const s of S.stars) { ctx.globalAlpha = .4 + .6 * Math.abs(Math.sin(G.t * 2 + s.tw)); ctx.fillStyle = '#fff'; ctx.fillRect(s.x, s.y % H, s.s, s.s); } ctx.globalAlpha = 1;
    ctx.fillStyle = '#3ddc8433'; ctx.fillRect(0, H - 12, W, 2);
    for (const s of G.shields) { ctx.fillStyle = '#3ddc84'; s.c.forEach((row, j) => row.forEach((v, i) => { if (v) ctx.fillRect(s.x + i * s.bw, s.y + j * s.bw, s.bw + .2, s.bw + .2); })); }
    for (const a of G.inv) if (a.alive) { const im = S.inv[a.t][G.frame], u = im.u; ctx.drawImage(im, a.x - u.pad * PX, a.y - u.pad * PX, im.width / 6 * PX, im.height / 6 * PX); }
    if (G.ufo) { const im = S.ufo; ctx.drawImage(im, G.ufo.x - im.u.pad * PX, G.ufo.y - im.u.pad * PX, im.width / 6 * PX, im.height / 6 * PX); }
    for (const p of G.P) { if (p.out || p.dead > 0) continue; if (p.inv && (G.t * 10 | 0) % 2) continue; const im = S.ship[p.i]; ctx.drawImage(im, p.x - 15 - im.u.pad * PX, H - 42 - im.u.pad * PX, im.width / 6 * PX, im.height / 6 * PX);
      if (G.P.length > 1) { ctx.fillStyle = p.col; ctx.font = '800 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.i ? 'J2' : 'J1', p.x, H - 4); } }
    for (const b of G.pb) { ctx.fillStyle = '#ffe14a'; ctx.shadowColor = '#ffe14a'; ctx.shadowBlur = 8; ctx.fillRect(b.x - 1.2, b.y - 10, 2.4, 10); } ctx.shadowBlur = 0;
    for (const b of G.eb) { ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 4; j++) { const yy = b.y + j * 2.5, xx = b.x + (j % 2 ? 2.5 : -2.5) * Math.sin(b.t * 20); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    for (const q of G.parts) { if (q.boom) { const im = S.boom; ctx.drawImage(im, q.x - 11, q.y - 9, im.width / 6 * PX * 1.1, im.height / 6 * PX * 1.1); continue; } ctx.globalAlpha = Math.min(1, q.l * 2); ctx.fillStyle = q.c; ctx.fillRect(q.x, q.y, q.s, q.s); } ctx.globalAlpha = 1;
    for (const q of G.pops) { ctx.globalAlpha = Math.min(1, q.l * 2); ctx.fillStyle = q.c; ctx.font = `900 ${q.big ? 16 : 11}px 'Courier New',monospace`; ctx.textAlign = 'center'; ctx.fillText(q.txt, q.x, q.y); } ctx.globalAlpha = 1;
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; cancelAnimationFrame(heroRaf); }

  /* ---------- final ---------- */
  function end(why, wi) {
    if (G.over) return; G.over = true; G.why = why; Object.values(G.P).forEach(p => p.k = { l: 0, r: 0, f: 0 }); box.querySelectorAll('.ab.on').forEach(b => b.classList.remove('on'));
    const P = G.P, duo = P.length > 1, secs = G.t;
    let win; if (why === 'meta') win = wi; else if (duo) win = P[0].score === P[1].score ? -1 : P[0].score > P[1].score ? 0 : 1; else win = null;
    const me = P[0], acc = me.shots ? Math.round(me.hits / me.shots * 100) : 0, outcome = duo ? (win === -1 ? 'draw' : win === 0 ? 'win' : 'lose') : (why === 'meta' ? 'win' : 'lose');
    prog.n = (prog.n || 0) + 1; const prevBest = prog.best || 0, rec = !duo && me.score > prevBest; if (!duo) prog.best = Math.max(prevBest, me.score);
    if (outcome === 'win' && (why === 'meta')) { prog.wins = prog.wins || {}; prog.wins[G.target] = (prog.wins[G.target] || 0) + 1; }
    api.setProg('marcianos', prog);
    if (me.shots >= 3 || duo) api.finish({ game: 'marcianos', mode: G.mode, target: G.target === Infinity ? 'sin fin' : G.target, score: me.score, score2: duo ? P[1].score : 0, opponent: duo ? P[1].name : '', outcome, why, wave: G.wave, secs: Math.round(secs), acc, lives: me.lives, record: rec, prev: prevBest });
    setTimeout(() => {
      if (outcome === 'win' || (duo && win !== -1)) { api.sound('win'); api.cheer('win', duo ? `¡Gana ${P[win].name}!` : '¡Has salvado la Tierra!'); } else if (duo) api.cheer('draw', 'Mismos puntos'); else { api.sound('lose'); api.cheer('lose', why === 'invasion' ? 'Los marcianos han aterrizado' : 'Te has quedado sin vidas'); }
      setTimeout(() => popup(win, outcome, rec, prevBest, acc), 1500);
    }, 700);
  }
  function popup(win, outcome, rec, prevBest, acc) {
    const P = G.P, duo = P.length > 1, me = P[0], url = 'https://elialtarriba.github.io/IQMe/';
    const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;
    let html;
    if (duo) {
      const w = win >= 0 ? P[win] : null, l = win >= 0 ? P[1 - win] : null;
      html = `<div class="mcw"><div class="trofeo">${w ? '🏆' : '🤝'}</div>${w ? `<div class="ribbon">¡Gana ${esc(w.name)}!</div>` : '<h2>¡Empate!</h2>'}
        <div class="vs">${P.map(p => `<div style="background:${p.col}"><small>${esc(p.name)}</small><b>${p.score}</b></div>`).join('')}</div>
        <p>${w ? `🎉 ¡Felicidades, <b>${esc(w.name)}</b>!${G.why === 'meta' ? ` Ha llegado a ${G.target} puntos.` : ''}<br>💪 Otra vez será, <b>${esc(l.name)}</b>.` : 'Los dos con los mismos puntos. ¡Hay que desempatar!'}</p>
        </div>`;
    } else {
      const okm = outcome === 'win', txt = okm ? `👾 ¡He salvado la Tierra en Marcianitos de IQMe! ${me.score} puntos en ${mmss(G.t)}. ¿Te atreves? ${url}` : `👾 He hecho ${me.score} puntos en Marcianitos de IQMe. ¿Me superas? ${url}`;
      html = `<div class="mcw"><div class="trofeo">${okm ? '🏆' : '👾'}</div><h2>${okm ? '¡Misión cumplida!' : G.why === 'invasion' ? '¡Te han invadido!' : '¡Sin vidas!'}</h2><div class="big">${me.score}</div><p style="margin:0">puntos${okm ? ` · meta ${G.target} ✅` : G.target === Infinity ? ' · partida sin fin' : ` de ${G.target}`}</p>
        ${rec ? `<div class="rec">🏆 ${prevBest ? `¡Nuevo récord! Antes: ${prevBest}` : '¡Tu primer récord!'}</div>` : prevBest ? `<p class="note" style="margin:4px 0">Tu récord: <b>${prevBest}</b></p>` : ''}
        <div class="st"><div><b>${mmss(G.t)}</b><small>tiempo</small></div><div><b>${G.wave}</b><small>oleada</small></div><div><b>${acc}%</b><small>puntería</small></div></div>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Enviar por WhatsApp</a></div>
        </div>`;
    }
    // el final sale dentro del juego, encima de la pantalla: «Partida terminada» con Volver a jugar y Salir
    box.querySelector('.mend')?.remove(); const E = document.createElement('div'); E.className = 'mend';
    E.innerHTML = `<div class="mendc"><div class="mfin">🏁 PARTIDA TERMINADA</div>${html}<p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>${api.END_BAR || ''}</div>`;
    box.appendChild(E); api.sound('star');

  }
  function pause(on) { if (!G || G.over) return; G.paused = on; box.querySelector('.mpause')?.remove(); if (on) { const d = document.createElement('div'); d.className = 'mpause'; d.innerHTML = '<div>⏸ Pausa<small>Toca para seguir</small></div>'; d.onclick = () => pause(false); box.querySelector('#mStage').appendChild(d); } }

  /* ---------- botones de recreativa ---------- */
  const press = (el, on) => { const p = G?.P[+el.dataset.p]; if (el.classList.contains('on') !== on) (on ? sfx.down : sfx.up)(el.dataset.k === 'f'); el.classList.toggle('on', on); if (!p || G.over) return; p.k[el.dataset.k] = on ? 1 : 0; if (on) { A(); try { navigator.vibrate && navigator.vibrate(8); } catch {} } };
  box.addEventListener('pointerdown', e => { const b = e.target.closest('.ab'); if (!b) return; e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch {} press(b, true); });
  const rel = e => { const b = e.target.closest?.('.ab'); if (b) press(b, false); };
  box.addEventListener('pointerup', rel); box.addEventListener('pointercancel', rel); box.addEventListener('lostpointercapture', rel);
  box.addEventListener('contextmenu', e => e.preventDefault());
  box.addEventListener('change', e => { if (e.target.id !== 'mcMeta') return; const v = Math.round(+e.target.value); if (v >= 50) { sel.meta = Math.min(999999, v); prog.sel = sel; api.setProg('marcianos', prog); menu(); } else if (e.target.value) api.toast('La meta tiene que ser de 50 puntos o más'); });
  const KEYS = { ArrowLeft: [0, 'l'], ArrowRight: [0, 'r'], ' ': [0, 'f'], ArrowUp: [0, 'f'], a: [1, 'l'], d: [1, 'r'], w: [1, 'f'], A: [1, 'l'], D: [1, 'r'], W: [1, 'f'] };
  const key = on => e => { const m = KEYS[e.key]; if (!m || !G) return; e.preventDefault(); const i = G.P.length > 1 ? m[0] : 0; const el = box.querySelector(`.ab[data-p="${i}"][data-k="${m[1]}"]`); if (el) press(el, on); };
  const kd = key(true), ku = key(false); addEventListener('keydown', kd); addEventListener('keyup', ku);
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-mode],[data-meta],[data-go],[data-a]'); if (!t) return;
    const p2 = box.querySelector('#mcP2'); if (p2) sel.p2 = p2.value.trim().slice(0, 14) || 'Jugador 2';
    const cm = box.querySelector('#mcMeta'); if (cm && cm.value && !t.dataset.meta) { const v = Math.round(+cm.value); if (v >= 50) sel.meta = Math.min(999999, v); }
    if (t.dataset.mode) { sel.mode = t.dataset.mode; api.sound('tap'); menu(); }
    else if (t.dataset.meta) { sel.meta = +t.dataset.meta; api.sound('tap'); menu(); }
    else if ('go' in t.dataset) { api.sound('star'); A(); start(); }
    else if (t.dataset.a === 'pause') pause(!G?.paused);
  });
  const onVis = () => { if (document.visibilityState === 'hidden') pause(true); }; document.addEventListener('visibilitychange', onVis);
  const onR = () => { if (G && cv) size(); else hero(); }; addEventListener('resize', onR);
  menu();
  return {
    busy: () => !!(G && !G.over && G.P.some(p => p.score > 0)),
    unmount() { stop(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('resize', onR); document.removeEventListener('visibilitychange', onVis); try { ac && ac.close(); } catch {} },
  };
}
