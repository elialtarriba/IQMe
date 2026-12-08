// IQMe · IQBIRDS: un pajarito come pipas por el laberinto mientras unos gatitos lo persiguen. Sola o a dos en el mismo móvil
const MAP = [
  '###################',
  '#o.......#.......o#',
  '#.##.###.#.###.##.#',
  '#.................#',
  '#.##.#.#####.#.##.#',
  '#....#...#...#....#',
  '####.###.#.###.####',
  '   #.#.......#.#   ',
  '####.#.##-##.#.####',
  '......#GGGGG#......',
  '####.#.#####.#.####',
  '   #.#.......#.#   ',
  '####.#.#####.#.####',
  '#........#........#',
  '#.##.###.#.###.##.#',
  '#o.#.....P.....#.o#',
  '##.#.#.#####.#.#.##',
  '#....#...#...#....#',
  '#.######.#.######.#',
  '#.................#',
  '###################',
];
const W = 19, H = 21, TUN = 9, DOOR = { x: 9, y: 8 }, OUT = { x: 9, y: 7 }, HOME = { x: 9, y: 9 };
const DIRS = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }, OPP = { u: 'd', d: 'u', l: 'r', r: 'l' };
const PCOL = [{ b: '#4fb3ff', w: '#2a7fd0', n: 'J1' }, { b: '#ff86b8', w: '#d9508a', n: 'J2' }];
const CATS = [{ c: '#ff9a3c', n: 'Naranjita', corner: [17, 0] }, { c: '#ff7ab0', n: 'Rosita', corner: [1, 0] }, { c: '#b68cff', n: 'Lila', corner: [17, 20] }, { c: '#5cc8ff', n: 'Celeste', corner: [1, 20] }];
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const AR = d => `<svg viewBox="0 0 24 24"><path d="${{ u: 'M4 16L12 5l8 11z', d: 'M4 8l8 11 8-11z', l: 'M16 4L5 12l11 8z', r: 'M8 4l11 8-11 8z' }[d]}" fill="#fff" stroke="#0005" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const BIRD_SVG = (b, w) => `<svg viewBox="0 0 60 60"><circle cx="30" cy="32" r="22" fill="${b}"/><ellipse cx="22" cy="38" rx="11" ry="7" fill="${w}" transform="rotate(-20 22 38)"/><circle cx="36" cy="25" r="7" fill="#fff"/><circle cx="38" cy="25" r="3.5" fill="#222"/><path d="M48 30l11-4-11 9z" fill="#ffb12e"/><path d="M48 35l10 1-10 4z" fill="#f08a00"/></svg>`;
const CAT_SVG = c => `<svg viewBox="0 0 60 60"><path d="M12 22l4-14 9 9zM48 22l-4-14-9 9z" fill="${c}"/><path d="M8 56V30a22 22 0 0 1 44 0v26l-7-5-7 5-8-5-8 5-7-5z" fill="${c}"/><circle cx="22" cy="30" r="6" fill="#fff"/><circle cx="38" cy="30" r="6" fill="#fff"/><circle cx="23" cy="31" r="3" fill="#222"/><circle cx="39" cy="31" r="3" fill="#222"/><path d="M27 40q3 3 6 0" stroke="#0007" stroke-width="2" fill="none"/></svg>`;

export const HELP = { title: 'IQbirds', steps: [
  { t: 'Come todas las pipas', d: 'Eres un pajarito en un laberinto. Recorre los pasillos y cómete todas las pipas para pasar de nivel.', img: `<svg viewBox="0 0 220 130"><rect width="220" height="130" rx="14" fill="#141b36"/><rect x="10" y="50" width="200" height="30" rx="15" fill="none" stroke="#3ccfc1" stroke-width="4"/>${[90, 115, 140, 165, 190].map(x => `<circle cx="${x}" cy="65" r="3.5" fill="#ffe6b0"/>`).join('')}<g transform="translate(36 41) scale(.8)">${BIRD_SVG('#4fb3ff', '#2a7fd0').replace(/<\/?svg[^>]*>/g, '')}</g></svg>` },
  { t: 'Cuidado con los gatitos', d: 'Cuatro gatitos te persiguen. Si te pillan, pierdes una vida (tienes 3).', img: `<svg viewBox="0 0 220 130"><rect width="220" height="130" rx="14" fill="#141b36"/>${CATS.map((c, i) => `<g transform="translate(${16 + i * 50} 34)">${CAT_SVG(c.c).replace(/<\/?svg[^>]*>/g, '')}</g>`).join('')}</svg>` },
  { t: 'La estrella mágica', d: 'En las esquinas hay estrellas. Si te comes una, los gatitos se asustan y se vuelven azules: ¡ahora puedes pillarlos tú y ganar muchos puntos!', img: `<svg viewBox="0 0 220 130"><rect width="220" height="130" rx="14" fill="#141b36"/><path transform="translate(60 65) scale(2.2)" d="M0-12 3.5-4 12-4 5 1.5 7.5 10 0 5-7.5 10-5 1.5-12-4-3.5-4z" fill="#ffe14a"/><g transform="translate(120 36)">${CAT_SVG('#3550c8').replace(/<\/?svg[^>]*>/g, '')}</g></svg>` },
  { t: 'Cómo moverte', d: 'Con las flechas de abajo (como en una recreativa) o deslizando el dedo por el laberinto. Puedes pulsar la flecha antes de llegar al cruce: el pajarito girará en cuanto pueda.', img: `<svg viewBox="0 0 220 130"><rect x="70" y="10" width="80" height="110" rx="16" fill="#26263a"/><rect x="95" y="16" width="30" height="30" rx="8" fill="#2f7fd6"/><rect x="76" y="50" width="30" height="30" rx="8" fill="#2f7fd6"/><rect x="114" y="50" width="30" height="30" rx="8" fill="#2f7fd6"/><rect x="95" y="84" width="30" height="30" rx="8" fill="#2f7fd6"/></svg>` },
  { t: 'Sola o a dos', d: 'A dos en el mismo móvil: un pajarito azul y otro rosa, cada uno con sus flechas. Os repartís las pipas: al final gana quien tenga más puntos.', img: `<svg viewBox="0 0 220 130"><g transform="translate(40 30)">${BIRD_SVG('#4fb3ff', '#2a7fd0').replace(/<\/?svg[^>]*>/g, '')}</g><text x="110" y="70" font-size="20" font-weight="900" text-anchor="middle" fill="#6b4a22" font-family="sans-serif">VS</text><g transform="translate(120 30)">${BIRD_SVG('#ff86b8', '#d9508a').replace(/<\/?svg[^>]*>/g, '')}</g></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .cc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;overflow:hidden;background:var(--bg);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .cc .menu{width:min(480px,100%);display:grid;gap:12px;padding:12px;overflow:auto;max-height:100%}
  .cc .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .cc .opt h3{font-size:19px;margin:0}.cc .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .cc .seg{display:flex;gap:8px;flex-wrap:wrap}.cc .seg .btn{flex:1}.cc .seg .btn.on{background:var(--acc);color:var(--onacc)}.cc .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .cc .hero{border-radius:22px;background:linear-gradient(#1a2348,#121a33);padding:12px;display:flex;justify-content:center;align-items:center;gap:6px;box-shadow:var(--sh);overflow:hidden}
  .cc .hero svg{width:54px;height:54px}.cc .hero .b{animation:ccRun 2.4s ease-in-out infinite alternate}.cc .hero .k{animation:ccRun 2.4s .3s ease-in-out infinite alternate}
  @keyframes ccRun{from{transform:translateX(-26px)}to{transform:translateX(26px)}}
  .cc .hero i{width:8px;height:8px;border-radius:50%;background:#ffe6b0;display:inline-block}
  .cc .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cc .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.cc .recs b{display:block;font:800 20px var(--fh);color:var(--acc)}.cc .recs small{font-weight:800;color:var(--soft);font-size:12px}
  .cc.play{background:#0d1226}
  .chud{width:100%;display:flex;gap:6px;padding:6px 8px 4px}
  .chud .pc{flex:1;background:#18204a;border:2px solid #2c3a78;border-radius:14px;padding:4px 8px;color:#fff;display:flex;align-items:center;gap:6px;min-width:0}
  .chud .pc b{font:800 13px var(--fb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--pc);flex:1}.chud .pc .sc{font:900 20px 'Courier New',monospace}.chud .pc .lv{font-size:11px}
  .chud .pc.out{opacity:.45;filter:grayscale(.7)}
  .chud .md{display:flex;flex-direction:column;align-items:center;justify-content:center;color:#c8d0ff;font:800 11px var(--fb);min-width:62px}.chud .md b{font:900 17px 'Courier New',monospace;color:#ffe14a}
  .chud .md button{margin-top:2px;background:#2c3a78;color:#fff;border:0;border-radius:9px;font-size:13px;padding:1px 10px}
  .cstage{flex:1;min-height:0;width:100%;display:grid;place-items:center;position:relative;touch-action:none}
  .cstage canvas{display:block;border-radius:12px;box-shadow:0 0 0 2px #2c3a78,0 0 30px #3ccfc133}
  .cmsg{position:absolute;left:0;right:0;top:46%;text-align:center;font:900 26px var(--fh);color:#ffe14a;text-shadow:0 3px 0 #000,0 0 14px #000;pointer-events:none;animation:ccPop .5s}@keyframes ccPop{from{transform:scale(.4);opacity:0}}
  .cpause{position:absolute;inset:0;display:grid;place-items:center;background:#0009;color:#fff;font:900 28px var(--fh);text-align:center;z-index:3}.cpause small{display:block;font:700 15px var(--fb);opacity:.85;margin-top:6px}
  .cpads{width:100%;display:flex;justify-content:space-around;align-items:center;gap:8px;padding:10px 10px calc(12px + env(safe-area-inset-bottom));background:linear-gradient(#34324a,#1f1d2e);border-top:3px solid #4a4766;position:relative;touch-action:none}
  .cpads::before{content:"IQMe ARCADE";position:absolute;left:50%;top:3px;transform:translateX(-50%);font:900 10px var(--fb);letter-spacing:3px;color:#8d88b8}
  .dpad{display:grid;grid-template-columns:repeat(3,var(--s));grid-template-rows:repeat(3,var(--s));gap:6px;--s:80px}
  .dpad .tag{grid-column:1;grid-row:1;align-self:center;justify-self:center;font:900 12px var(--fb);color:var(--pc)}
  .dpad [data-k=u]{grid-column:2;grid-row:1}.dpad [data-k=l]{grid-column:1;grid-row:2}.dpad [data-k=r]{grid-column:3;grid-row:2}.dpad [data-k=d]{grid-column:2;grid-row:3}
  .dpad .hub{grid-column:2;grid-row:2;border-radius:14px;background:radial-gradient(circle,#111 30%,#2a2838 75%);box-shadow:inset 0 3px 6px #000}
  .duo .dpad{--s:56px}
  .ab{--d:12px;width:100%;height:100%;border-radius:15px;border:0;padding:0;display:grid;place-items:center;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;
    background:linear-gradient(160deg,#ffffff55 0 12%,#fff0 40%),linear-gradient(var(--c1),var(--c2));
    box-shadow:inset 0 2px 0 #ffffff99,inset 0 -3px 0 #0003,0 var(--d) 0 var(--c3),0 calc(var(--d) + 3px) 10px #000c;transform:translateY(calc(var(--d) * -1));transition:transform .05s ease-out,box-shadow .05s ease-out,filter .05s}
  .ab svg{width:52%;height:52%;filter:drop-shadow(0 2px 0 #0005)}
  .ab.on{transform:translateY(1px);box-shadow:inset 0 4px 10px #0007,inset 0 -1px 0 #fff3,0 0 0 var(--c3),0 1px 2px #000a;filter:brightness(.86)}
  .ab.blue{--c1:#63b0ff;--c2:#2163c4;--c3:#123a78}.ab.pink{--c1:#ff95ba;--c2:#d63d76;--c3:#851d44}
  .duo .ab{--d:9px;border-radius:13px}
  .cend{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:#0b0f22cc;animation:ccIn .35s ease-out;overflow:auto}@keyframes ccIn{from{opacity:0}}
  .cendc{width:min(400px,100%);background:var(--card);color:var(--ink);border:3px solid var(--line);border-radius:26px;padding:14px 16px 16px;box-shadow:0 20px 60px #000a;text-align:center;animation:ccPop2 .45s cubic-bezier(.3,1.5,.5,1)}@keyframes ccPop2{from{transform:scale(.7)}}
  .cendc .mfin{display:inline-block;background:#18204a;color:#ffe14a;font:900 14px 'Courier New',monospace;letter-spacing:2px;padding:5px 14px;border-radius:10px}
  .cendc .big{font:900 52px/1 'Courier New',monospace;color:var(--acc);margin:6px 0 2px}.cendc .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0;color:#6b5420}
  .cendc .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.cendc .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.cendc .st b{display:block;font:800 20px var(--fh);color:var(--acc)}.cendc .st small{font-weight:800;color:var(--soft);font-size:12px}
  .cendc .vs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.cendc .vs div{border-radius:14px;padding:8px;color:#fff}.cendc .vs b{display:block;font:900 26px 'Courier New',monospace}
  .cendc .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="cc" id="cc"></div>`;
  const box = root.querySelector('#cc'), esc = api.esc;
  let prog = { best: 0, lvl: 0, n: 0 }, sel = { mode: 'solo', p2: 'Jugador 2' }, G = null, raf = 0, cv, ctx, T = 20, dpr = 1;
  (async () => { const p = await api.getProg('comecocos'); if (p) { prog = Object.assign(prog, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;

  /* ---------- sonidos propios ---------- */
  let ac = null;
  const A = () => { if (!api.soundOn()) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { return null; } return ac; };
  function tone(f, d, type = 'square', v = .05, f2) { const a = A(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02); }
  let pipN = 0;
  const sfx = { pip: () => tone(pipN++ % 2 ? 660 : 880, .05, 'triangle', .05), power: () => [523, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .12, 'square', .05), i * 70)), cat: () => tone(300, .3, 'sawtooth', .06, 1400), die: () => tone(900, 1, 'triangle', .08, 90), berry: () => [880, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .1, 'sine', .07), i * 60)), level: () => [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => tone(f, .14, 'square', .05), i * 100)), down: () => tone(180, .05, 'sine', .15, 90), up: () => tone(320, .03, 'triangle', .05) };

  function menu() {
    stop(); G = null; api.clearReport(); box.classList.remove('play', 'duo');
    box.innerHTML = `<div class="menu"><div class="hero"><span class="b">${BIRD_SVG('#4fb3ff', '#2a7fd0')}</span><i></i><i></i><i></i><span class="k">${CAT_SVG('#ff9a3c')}</span><span class="k">${CAT_SVG('#b68cff')}</span></div>
      <div class="opt"><h3>🎮 ¿Quién juega?</h3><div class="seg"><button class="btn sm ${sel.mode === 'solo' ? 'on' : ''}" data-mode="solo">🐦 Yo sola</button><button class="btn sm ${sel.mode === 'duo' ? 'on' : ''}" data-mode="duo">👯 Dos jugadores</button></div>
        ${sel.mode === 'duo' ? `<p>Los dos en este móvil: un pajarito azul y otro rosa, cada uno con sus flechas. Al final gana quien tenga más puntos.</p><label class="f">Nombre del jugador 2<input class="in" id="ccP2" maxlength="14" value="${esc(sel.p2)}"></label>` : '<p>Cómete todas las pipas sin que te pillen los gatitos. Cada nivel va más rápido.</p>'}</div>
      <button class="btn" data-go style="min-height:58px;font-size:20px">🐦 ¡A jugar!</button>
      <div class="opt"><h3>🏆 Mis récords</h3><div class="recs"><div><b>${prog.best || 0}</b><small>mejor puntuación</small></div><div><b>${prog.lvl || 0}</b><small>nivel más alto</small></div><div><b>${prog.n || 0}</b><small>partidas</small></div></div></div></div>`;
  }

  /* ---------- laberinto ---------- */
  const at = (x, y) => { if (y === TUN && (x < 0 || x >= W)) return ' '; return (MAP[y] || '')[x] || '#'; };
  const wall = (x, y, cat) => { const c = at(x, y); return c === '#' || (c === '-' && !cat); };
  function start() {
    prog.sel = sel; api.setProg('comecocos', prog); api.clearReport();
    const duo = sel.mode === 'duo'; box.classList.add('play'); box.classList.toggle('duo', duo);
    const card = i => `<div class="pc" id="pc${i}" style="--pc:${PCOL[i].b}"><b>${esc(i ? sel.p2 : api.me.name)}</b><span class="lv">❤️❤️❤️</span><span class="sc">0</span></div>`;
    const pad = p => `<div class="dpad" style="--pc:${PCOL[p].b}">${duo ? `<span class="tag">${PCOL[p].n}</span>` : ''}${['u', 'l', 'r', 'd'].map(k => `<button class="ab ${p ? 'pink' : 'blue'}" data-p="${p}" data-k="${k}">${AR(k)}</button>`).join('')}<span class="hub"></span></div>`;
    box.innerHTML = `<div class="chud">${card(0)}<div class="md"><span>NIVEL</span><b id="ccLv">1</b><button data-a="pause">⏸</button></div>${duo ? card(1) : ''}</div>
      <div class="cstage" id="ccS"><canvas id="ccC"></canvas></div><div class="cpads">${duo ? pad(0) + pad(1) : pad(0)}</div>`;
    cv = box.querySelector('#ccC'); ctx = cv.getContext('2d'); size();
    const names = [api.me.name, sel.p2];
    G = { mode: sel.mode, level: 1, t: 0, over: false, paused: false, ready: 2, P: (duo ? [0, 1] : [0]).map(i => ({ i, name: names[i], lives: 3, score: 0, out: false, eaten: 0, catsEaten: 0 })), msg: '¡Preparados!' };
    newLevel(); hud();
    let last = performance.now(); const loop = now => { const dt = Math.min(.035, (now - last) / 1000); last = now; if (!G.paused) update(dt); draw(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  }
  function size() { const st = box.querySelector('#ccS'); if (!st) return; T = Math.floor(Math.min((st.clientWidth - 10) / W, (st.clientHeight - 6) / H)); dpr = Math.min(2.5, devicePixelRatio || 1); cv.style.width = T * W + 'px'; cv.style.height = T * H + 'px'; cv.width = T * W * dpr; cv.height = T * H * dpr; }
  function newLevel() {
    G.seeds = new Set(); G.power = new Set();
    MAP.forEach((r, y) => [...r].forEach((c, x) => { if (c === '.') G.seeds.add(y * W + x); if (c === 'o') G.power.add(y * W + x); }));
    G.total = G.seeds.size + G.power.size; G.berry = null; G.berryDone = 0; resetActors(); G.ready = 2; G.msg = G.level === 1 ? '¡Preparados!' : `¡Nivel ${G.level}!`;
    const lv = box.querySelector('#ccLv'); if (lv) lv.textContent = G.level;
  }
  function resetActors() {
    const start = [[9, 15], [9, 15]], duo = G.P.length > 1;
    G.P.forEach((p, i) => Object.assign(p, { x: duo ? (i ? 11 : 7) : start[i][0], y: 15, dir: duo ? (i ? 'r' : 'l') : 'l', want: duo ? (i ? 'r' : 'l') : 'l', mouth: 0, dead: 0, k: {} }));
    G.cats = CATS.map((c, i) => ({ ...c, i, x: i === 0 ? OUT.x : 7 + i * 1, y: i === 0 ? OUT.y : HOME.y, dir: 'l', mode: i === 0 ? 'out' : 'home', rel: [0, 2.5, 6, 9.5][i], scared: 0, eyes: false }));
    G.fright = 0; G.mclock = 0; G.chase = false; G.combo = 0; G.relBase = G.t;
  }
  const speedP = () => Math.min(8.5, 6.2 + G.level * .3), speedC = () => Math.min(8.6, 5.3 + G.level * .45);
  const frightT = () => Math.max(2, 7 - G.level * .6);

  /* ---------- moverse por la cuadrícula ---------- */
  function step(e, sp, dt, chooser, cat) { // avanza por la cuadrícula; en el centro de cada casilla se decide hacia dónde seguir
    let rem = sp * dt, guard = 0;
    while (rem > 1e-6 && guard++ < 8) {
      const cx = Math.round(e.x), cy = Math.round(e.y), atC = Math.abs(e.x - cx) < 1e-4 && Math.abs(e.y - cy) < 1e-4;
      if (atC) { e.x = cx; e.y = cy; chooser(e); const d = DIRS[e.dir]; if (!d || wall(cx + d[0], cy + d[1], cat)) { e.moving = false; return; } e.moving = true; }
      else if (e.want && e.want === OPP[e.dir]) e.dir = e.want; // darse la vuelta a medio pasillo
      const [dx, dy] = DIRS[e.dir]; const nx = dx > 0 ? Math.floor(e.x + 1e-4) + 1 : dx < 0 ? Math.ceil(e.x - 1e-4) - 1 : e.x, ny = dy > 0 ? Math.floor(e.y + 1e-4) + 1 : dy < 0 ? Math.ceil(e.y - 1e-4) - 1 : e.y;
      const dist = Math.abs(nx - e.x) + Math.abs(ny - e.y), mv = Math.min(rem, dist);
      e.x += dx * mv; e.y += dy * mv; rem -= mv; if (mv === dist) { e.x = nx; e.y = ny; }
      if (e.x < -.5) e.x += W; else if (e.x > W - .5) e.x -= W;
    }
  }
  // giro con margen: si pulsas un poco antes o un poco tarde, gira en esa esquina (no en la siguiente)
  const tryTurn = p => { if (!p.want || p.want === p.dir || p.want === OPP[p.dir]) return; const cx = Math.round(p.x), cy = Math.round(p.y);
    if (Math.abs(p.x - cx) + Math.abs(p.y - cy) > .45) return; const d = DIRS[p.want]; if (wall(cx + d[0], cy + d[1])) return; p.x = cx; p.y = cy; p.dir = p.want; };
  const setWant = (p, d, hold) => { if (!p || !G) return; p.want = d; p.wantT = hold ? Infinity : G.t + .6; if (d === OPP[p.dir]) p.dir = d; else tryTurn(p); };
  const choosePlayer = p => { const cx = Math.round(p.x), cy = Math.round(p.y); if (p.want && !wall(cx + DIRS[p.want][0], cy + DIRS[p.want][1])) p.dir = p.want; else if (p.dir && wall(cx + DIRS[p.dir][0], cy + DIRS[p.dir][1])) { /* se para */ } };
  const near = (c) => { const al = G.P.filter(p => !p.out && !p.dead); if (!al.length) return null; return al.reduce((a, b) => Math.hypot(a.x - c.x, a.y - c.y) < Math.hypot(b.x - c.x, b.y - c.y) ? a : b); };
  function catTarget(c) {
    if (c.eyes) return DOOR; if (c.mode === 'out') return OUT; const p = near(c); if (!p) return { x: c.corner[0], y: c.corner[1] };
    if (!G.chase) return { x: c.corner[0], y: c.corner[1] };
    const [dx, dy] = DIRS[p.dir] || [0, 0];
    if (c.i === 0) return { x: p.x, y: p.y };
    if (c.i === 1) return { x: p.x + dx * 4, y: p.y + dy * 4 };
    if (c.i === 2) return { x: p.x * 2 - G.cats[0].x + dx * 2, y: p.y * 2 - G.cats[0].y + dy * 2 };
    return Math.hypot(p.x - c.x, p.y - c.y) > 8 ? { x: p.x, y: p.y } : { x: c.corner[0], y: c.corner[1] };
  }
  const chooseCat = c => {
    const cx = Math.round(c.x), cy = Math.round(c.y);
    if (c.eyes && cx === DOOR.x && cy === DOOR.y) { c.eyes = false; c.scared = 0; c.mode = 'out'; c.y = OUT.y; c.x = OUT.x; }
    if (c.mode === 'out' && cx === OUT.x && cy === OUT.y) c.mode = 'run';
    const opts = Object.keys(DIRS).filter(d => d !== OPP[c.dir] && !wall(cx + DIRS[d][0], cy + DIRS[d][1], c.eyes || c.mode === 'out') && !(at(cx + DIRS[d][0], cy + DIRS[d][1]) === '-' && !c.eyes && c.mode !== 'out' && d === 'd'));
    if (!opts.length) { c.dir = OPP[c.dir]; return; }
    if (c.scared && !c.eyes) { c.dir = opts[Math.random() * opts.length | 0]; return; }
    const t = catTarget(c); c.dir = opts.reduce((a, b) => { const da = Math.hypot(cx + DIRS[a][0] - t.x, cy + DIRS[a][1] - t.y), db = Math.hypot(cx + DIRS[b][0] - t.x, cy + DIRS[b][1] - t.y); return da <= db ? a : b; });
  };
  function update(dt) {
    G.t += dt;
    if (G.ready > 0) { G.ready -= dt; if (G.ready <= 0) G.msg = ''; return; }
    if (G.over) return;
    // fases: esconderse / perseguir
    G.mclock += dt; const ph = G.mclock % 27; G.chase = ph > 7;
    if (G.fright > 0) { G.fright -= dt; if (G.fright <= 0) { G.cats.forEach(c => c.scared = 0); G.combo = 0; } }
    for (const p of G.P) {
      if (p.out) { if (p.dead) p.dead = Math.max(0, p.dead - dt); continue; }
      if (p.dead) { p.dead -= dt; if (p.dead <= 0) { p.dead = 0; if (p.lives > 0) Object.assign(p, { x: G.P.length > 1 ? (p.i ? 11 : 7) : 9, y: 15, dir: 'l', want: 'l', safe: 2 }); } continue; }
      p.safe = Math.max(0, (p.safe || 0) - dt);
      if (p.want !== p.dir && (p.wantT ?? Infinity) < G.t) p.want = p.dir; // orden vieja: se olvida para no girar en otra salida
      tryTurn(p); step(p, speedP() * (G.fright > 0 ? 1.08 : 1), dt, choosePlayer, false); p.mouth += dt * (p.moving !== false ? 14 : 0);
      const k = Math.round(p.y) * W + Math.round(p.x);
      if (G.seeds.delete(k)) { add(p, 10); sfx.pip(); p.eaten++; }
      if (G.power.delete(k)) { add(p, 50); sfx.power(); G.fright = frightT(); G.combo = 0; G.cats.forEach(c => { if (!c.eyes && c.mode !== 'home') { c.scared = 1; c.dir = OPP[c.dir] || c.dir; } }); }
      if (G.berry && Math.abs(p.x - G.berry.x) < .6 && Math.abs(p.y - G.berry.y) < .6) { const pts = 100 * G.level; add(p, pts); pop(G.berry.x, G.berry.y, '+' + pts, '#ff6b6b'); G.berry = null; sfx.berry(); }
    }
    // fresa de premio
    const left = G.seeds.size + G.power.size, eatenN = G.total - left;
    if (!G.berryDone && eatenN >= 70) { G.berryDone = 1; G.berry = { x: 9, y: 11, t: 9 }; } if (G.berry && (G.berry.t -= dt) <= 0) G.berry = null;
    // gatitos
    for (const c of G.cats) {
      if (c.mode === 'home') { c.bob = (c.bob || 0) + dt * 4; c.y = HOME.y + Math.sin(c.bob) * .25; if (G.t - G.relBase - 1.6 > c.rel * (G.level > 1 ? .7 : 1) && G.ready <= 0) { c.mode = 'out'; c.x = DOOR.x; c.y = DOOR.y; c.dir = 'u'; } continue; }
      const tun = Math.round(c.y) === TUN && (c.x < 3 || c.x > W - 4);
      const sp = c.eyes ? 12 : c.scared ? 3.8 : tun ? 3.5 : c.mode === 'out' ? 3 : speedC();
      step(c, sp, dt, chooseCat, c.eyes || c.mode === 'out');
    }
    // choques
    for (const p of G.P) { if (p.out || p.dead || p.safe) continue;
      for (const c of G.cats) { if (c.mode === 'home' || c.eyes) continue; if (Math.abs(p.x - c.x) + Math.abs(p.y - c.y) > .75) continue;
        if (c.scared) { c.eyes = true; c.scared = 0; G.combo++; const pts = 100 * 2 ** Math.min(G.combo, 4); add(p, pts); p.catsEaten++; pop(c.x, c.y, '+' + pts, '#7fe3ff'); sfx.cat(); }
        else { die(p); break; } } }
    if (!G.seeds.size && !G.power.size && !G.over) { sfx.level(); G.level++; G.P.forEach(p => { if (!p.out) add(p, 0); }); api.toast(`🐦 ¡Nivel ${G.level}! Ahora los gatitos van más rápido`); newLevel(); }
    for (let i = (G.pops || []).length - 1; i >= 0; i--) { const q = G.pops[i]; q.l -= dt; q.y -= dt * .8; if (q.l <= 0) G.pops.splice(i, 1); }
  }
  function add(p, n) { p.score += n; hud(); }
  function pop(x, y, txt, c) { (G.pops = G.pops || []).push({ x, y, txt, c, l: 1.1 }); }
  function die(p) {
    p.lives--; p.dead = 1.6; sfx.die(); try { navigator.vibrate && navigator.vibrate(150); } catch {}
    if (p.lives <= 0) { p.out = true; if (G.P.some(q => !q.out)) api.toast(`💔 ${p.name} se ha quedado sin vidas. ¡${G.P.find(q => !q.out).name} sigue!`); }
    hud(); if (G.P.every(q => q.out)) return setTimeout(() => end(), 1500);
    if (G.P.length === 1) { setTimeout(() => { if (!G || G.over) return; resetActorsKeep(); G.ready = 1.6; G.msg = '¡Otra vez!'; }, 1600); }
  }
  function resetActorsKeep() { const keep = G.P.map(p => ({ lives: p.lives, score: p.score, out: p.out, eaten: p.eaten, catsEaten: p.catsEaten })); resetActors(); G.P.forEach((p, i) => Object.assign(p, keep[i])); }
  function hud() { if (!G) return; G.P.forEach(p => { const c = box.querySelector('#pc' + p.i); if (!c) return; c.querySelector('.sc').textContent = p.score; c.querySelector('.lv').textContent = p.out ? '💀' : '❤️'.repeat(Math.max(0, p.lives)) + '🖤'.repeat(Math.max(0, 3 - p.lives)); c.classList.toggle('out', p.out); }); }

  /* ---------- dibujo ---------- */
  function drawWalls() {
    const r = T * .3; ctx.fillStyle = '#1c2f6b'; ctx.strokeStyle = '#3ccfc1'; ctx.lineWidth = Math.max(1.5, T * .1);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = at(x, y); if (c !== '#') continue;
      const L = at(x - 1, y) === '#', R = at(x + 1, y) === '#', U = at(x, y - 1) === '#', D = at(x, y + 1) === '#', i = T * .2;
      const x0 = x * T + (L ? 0 : i), x1 = (x + 1) * T - (R ? 0 : i), y0 = y * T + (U ? 0 : i), y1 = (y + 1) * T - (D ? 0 : i);
      ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
    // borde brillante alrededor de los muros
    ctx.save(); ctx.shadowColor = '#3ccfc1'; ctx.shadowBlur = T * .4;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (at(x, y) !== '#') continue; const i = T * .2;
      const e = [[at(x, y - 1) !== '#', x * T + i, y * T + i, (x + 1) * T - i, y * T + i], [at(x, y + 1) !== '#', x * T + i, (y + 1) * T - i, (x + 1) * T - i, (y + 1) * T - i], [at(x - 1, y) !== '#', x * T + i, y * T + i, x * T + i, (y + 1) * T - i], [at(x + 1, y) !== '#', (x + 1) * T - i, y * T + i, (x + 1) * T - i, (y + 1) * T - i]];
      ctx.beginPath(); e.forEach(([ok, a, b, c, d]) => { if (ok) { ctx.moveTo(a, b); ctx.lineTo(c, d); } }); ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = '#ffb3d1'; ctx.fillRect(DOOR.x * T + T * .1, DOOR.y * T + T * .42, T * .8, T * .16); // puertecita de la casa de los gatos
  }
  function drawBird(p) {
    const cx = (p.x + .5) * T, cy = (p.y + .5) * T, s = T * .46, col = PCOL[p.i], open = Math.abs(Math.sin(p.mouth)) * .5;
    if (p.dead) { const k = p.dead / 1.6; ctx.globalAlpha = k; ctx.save(); ctx.translate(cx, cy); ctx.rotate((1 - k) * 8); ctx.scale(k, k); ctx.translate(-cx, -cy); }
    if (p.safe && (G.t * 10 | 0) % 2) { if (p.dead) ctx.restore(); ctx.globalAlpha = 1; return; }
    ctx.save(); ctx.translate(cx, cy); const flip = p.dir === 'l'; if (flip) ctx.scale(-1, 1); if (p.dir === 'u') ctx.rotate(-Math.PI / 2); if (p.dir === 'd') ctx.rotate(Math.PI / 2);
    ctx.fillStyle = col.b; ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.fill();
    ctx.fillStyle = col.w; ctx.beginPath(); ctx.ellipse(-s * .3, s * .25, s * .5, s * .3, -.4 + Math.sin(G.t * 18) * .3, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s * .25, -s * .3, s * .3, 0, 7); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(s * .33, -s * .3, s * .15, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffb12e'; ctx.beginPath(); ctx.moveTo(s * .75, -s * .12); ctx.lineTo(s * 1.35, -s * (.05 + open * .6)); ctx.lineTo(s * .8, s * .05); ctx.fill();
    ctx.fillStyle = '#f08a00'; ctx.beginPath(); ctx.moveTo(s * .75, s * .1); ctx.lineTo(s * 1.25, s * (.15 + open * .6)); ctx.lineTo(s * .75, s * .28); ctx.fill();
    ctx.restore(); if (p.dead) ctx.restore(); ctx.globalAlpha = 1;
  }
  function drawCat(c) {
    const cx = (c.x + .5) * T, cy = (c.y + .5) * T, s = T * .46, [dx, dy] = DIRS[c.dir] || [0, 0];
    const flash = c.scared && G.fright < 2 && (G.t * 6 | 0) % 2, col = c.scared ? (flash ? '#ffffff' : '#3550c8') : c.c;
    if (!c.eyes) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - s * .75, cy - s * .35); ctx.lineTo(cx - s * .55, cy - s * 1.05); ctx.lineTo(cx - s * .15, cy - s * .65); ctx.lineTo(cx + s * .15, cy - s * .65); ctx.lineTo(cx + s * .55, cy - s * 1.05); ctx.lineTo(cx + s * .75, cy - s * .35); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, cy - s * .05, s * .82, Math.PI, 0); const w = Math.sin(G.t * 12) * s * .1;
      ctx.lineTo(cx + s * .82, cy + s * .85); ctx.lineTo(cx + s * .5, cy + s * .65 + w); ctx.lineTo(cx + s * .2, cy + s * .85); ctx.lineTo(cx - s * .1, cy + s * .65 - w); ctx.lineTo(cx - s * .45, cy + s * .85); ctx.lineTo(cx - s * .82, cy + s * .65); ctx.closePath(); ctx.fill();
      if (c.scared) { ctx.strokeStyle = flash ? '#e8452c' : '#ffd6e6'; ctx.lineWidth = T * .06; ctx.beginPath(); for (let i = 0; i <= 4; i++) { const xx = cx - s * .45 + i * s * .225, yy = cy + s * .35 + (i % 2 ? -1 : 1) * s * .08; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
      else { ctx.strokeStyle = '#0006'; ctx.lineWidth = T * .04; ctx.beginPath(); ctx.moveTo(cx - s * .95, cy + s * .1); ctx.lineTo(cx - s * .45, cy + s * .2); ctx.moveTo(cx + s * .95, cy + s * .1); ctx.lineTo(cx + s * .45, cy + s * .2); ctx.stroke(); }
    }
    if (!c.scared || c.eyes) { [-1, 1].forEach(k => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(cx + k * s * .32, cy - s * .2, s * .24, s * .3, 0, 0, 7); ctx.fill(); ctx.fillStyle = c.eyes ? '#2b6cff' : '#222'; ctx.beginPath(); ctx.arc(cx + k * s * .32 + dx * s * .1, cy - s * .2 + dy * s * .12, s * .12, 0, 7); ctx.fill(); }); }
    else { ctx.fillStyle = flash ? '#e8452c' : '#ffd6e6'; [-1, 1].forEach(k => { ctx.beginPath(); ctx.arc(cx + k * s * .3, cy - s * .2, s * .12, 0, 7); ctx.fill(); }); }
  }
  function star(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
  function draw() {
    if (!ctx || !G) return; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, H * T); g.addColorStop(0, '#0f1530'); g.addColorStop(1, '#141b3e'); ctx.fillStyle = g; ctx.fillRect(0, 0, W * T, H * T);
    drawWalls();
    ctx.fillStyle = '#ffe6b0'; G.seeds.forEach(k => { const x = k % W, y = k / W | 0; ctx.beginPath(); ctx.ellipse((x + .5) * T, (y + .5) * T, T * .11, T * .08, .6, 0, 7); ctx.fill(); });
    const pulse = .8 + Math.sin(G.t * 6) * .2; ctx.fillStyle = '#ffe14a'; ctx.save(); ctx.shadowColor = '#ffe14a'; ctx.shadowBlur = T * .6; G.power.forEach(k => star((k % W + .5) * T, ((k / W | 0) + .5) * T, T * .38 * pulse)); ctx.restore();
    if (G.berry) { const x = (G.berry.x + .5) * T, y = (G.berry.y + .5) * T + Math.sin(G.t * 5) * T * .06; ctx.fillStyle = '#e8303f'; ctx.beginPath(); ctx.moveTo(x, y + T * .38); ctx.bezierCurveTo(x - T * .45, y + T * .1, x - T * .35, y - T * .3, x, y - T * .2); ctx.bezierCurveTo(x + T * .35, y - T * .3, x + T * .45, y + T * .1, x, y + T * .38); ctx.fill(); ctx.fillStyle = '#3fae4f'; ctx.beginPath(); ctx.ellipse(x, y - T * .25, T * .22, T * .08, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe14a'; [[-.12, 0], [.12, .02], [0, .15], [-.08, -.1], [.1, -.12]].forEach(([a, b]) => ctx.fillRect(x + a * T, y + b * T, 2, 2)); }
    G.cats.forEach(drawCat); G.P.forEach(p => { if (!p.out || p.dead) drawBird(p); });
    (G.pops || []).forEach(q => { ctx.globalAlpha = Math.min(1, q.l * 2); ctx.fillStyle = q.c; ctx.font = `900 ${T * .7}px 'Courier New',monospace`; ctx.textAlign = 'center'; ctx.fillText(q.txt, (q.x + .5) * T, (q.y + .5) * T); }); ctx.globalAlpha = 1;
    if (G.msg) { ctx.fillStyle = '#ffe14a'; ctx.font = `900 ${T * .9}px ${getComputedStyle(document.body).getPropertyValue('--fh') || 'sans-serif'}`; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 6; ctx.fillText(G.msg, W * T / 2, 11.75 * T); ctx.shadowBlur = 0; }
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  /* ---------- final ---------- */
  function end() {
    if (G.over) return; G.over = true; const P = G.P, duo = P.length > 1, me = P[0];
    const prevBest = prog.best || 0, rec = !duo && me.score > prevBest; prog.n = (prog.n || 0) + 1; if (!duo) { prog.best = Math.max(prevBest, me.score); prog.lvl = Math.max(prog.lvl || 0, G.level); } api.setProg('comecocos', prog);
    const win = duo ? (P[0].score === P[1].score ? -1 : P[0].score > P[1].score ? 0 : 1) : null, outcome = duo ? (win === -1 ? 'draw' : win === 0 ? 'win' : 'lose') : 'end';
    api.finish({ game: 'comecocos', mode: G.mode, score: me.score, score2: duo ? P[1].score : 0, opponent: duo ? P[1].name : '', outcome, level: G.level, secs: Math.round(G.t), cats: me.catsEaten, record: rec, prev: prevBest });
    if (duo && win >= 0) { api.sound('win'); api.cheer('win', `¡Gana ${P[win].name}!`); } else if (rec) { api.sound('win'); api.cheer('win', '¡Nuevo récord!'); } else api.sound('star');
    setTimeout(() => {
      let html;
      if (duo) { const w = win >= 0 ? P[win] : null, l = win >= 0 ? P[1 - win] : null;
        html = `<div style="font-size:56px">${w ? '🏆' : '🤝'}</div>${w ? `<div class="ribbon">¡Gana ${esc(w.name)}!</div>` : '<h2>¡Empate!</h2>'}<div class="vs">${P.map(p => `<div style="background:${PCOL[p.i].w}"><small>${esc(p.name)}</small><b>${p.score}</b></div>`).join('')}</div>
          <p>${w ? `🎉 ¡Felicidades, <b>${esc(w.name)}</b>!<br>💪 Otra vez será, <b>${esc(l.name)}</b>.` : 'Los dos con los mismos puntos.'}</p>`; }
      else { const txt = `🐦 ¡He hecho ${me.score} puntos en IQbirds, de IQMe y he llegado al nivel ${G.level}! ¿Me superas? ${URL_IQME}`;
        html = `<div style="font-size:56px">🐦</div><h2>¡Te han pillado los gatitos!</h2><div class="big">${me.score}</div><p style="margin:0">puntos</p>
          ${rec ? `<div class="rec">🏆 ${prevBest ? `¡Nuevo récord! Antes: ${prevBest}` : '¡Tu primer récord!'}</div>` : prevBest ? `<p class="note" style="margin:4px 0">Tu récord: <b>${prevBest}</b></p>` : ''}
          <div class="st"><div><b>${G.level}</b><small>nivel</small></div><div><b>${mmss(G.t)}</b><small>tiempo</small></div><div><b>${me.catsEaten}</b><small>gatitos pillados</small></div></div>
          <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Enviar por WhatsApp</a></div>`; }
      const E = document.createElement('div'); E.className = 'cend'; E.innerHTML = `<div class="cendc"><div class="mfin">🏁 PARTIDA TERMINADA</div>${html}<p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>${api.END_BAR || ''}</div>`; box.appendChild(E);
    }, 1400);
  }
  function pause(on) { if (!G || G.over) return; G.paused = on; box.querySelector('.cpause')?.remove(); if (on) { const d = document.createElement('div'); d.className = 'cpause'; d.innerHTML = '<div>⏸ Pausa<small>Toca para seguir</small></div>'; d.onclick = () => pause(false); box.querySelector('#ccS').appendChild(d); } }

  /* ---------- controles: flechas de recreativa, deslizar y teclado ---------- */
  const press = (el, on) => { el.classList.toggle('on', on); const p = G?.P[+el.dataset.p]; if (on) { A(); sfx.down(); setWant(p, el.dataset.k, true); try { navigator.vibrate && navigator.vibrate(15); } catch {} } else { sfx.up(); if (p && G && p.want === el.dataset.k) p.wantT = G.t + .35; } };
  box.addEventListener('pointerdown', e => { const b = e.target.closest('.ab'); if (b) { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch {} press(b, true); return; }
    if (e.target.closest('#ccS') && G) { SW.set(e.pointerId, { x: e.clientX, y: e.clientY }); } });
  const SW = new Map();
  box.addEventListener('pointermove', e => { const s = SW.get(e.pointerId); if (!s || !G) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (Math.hypot(dx, dy) < 22) return;
    const d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u');
    let p = G.P[0]; if (G.P.length > 1) { const r = box.querySelector('#ccC').getBoundingClientRect(); p = G.P[s.x < r.left + r.width / 2 ? 0 : 1]; } // a dos: cada uno desliza en su mitad
    setWant(p, d, false); s.x = e.clientX; s.y = e.clientY; });
  const rel = e => { SW.delete(e.pointerId); const b = e.target.closest?.('.ab'); if (b && b.classList.contains('on')) press(b, false); };
  box.addEventListener('pointerup', rel); box.addEventListener('pointercancel', rel); box.addEventListener('lostpointercapture', rel);
  box.addEventListener('contextmenu', e => e.preventDefault());
  const KEYS = { ArrowUp: [0, 'u'], ArrowDown: [0, 'd'], ArrowLeft: [0, 'l'], ArrowRight: [0, 'r'], w: [1, 'u'], s: [1, 'd'], a: [1, 'l'], d: [1, 'r'], W: [1, 'u'], S: [1, 'd'], A: [1, 'l'], D: [1, 'r'] };
  const kd = e => { const m = KEYS[e.key]; if (!m || !G) return; e.preventDefault(); const p = G.P[G.P.length > 1 ? m[0] : 0]; setWant(p, m[1], false); }; addEventListener('keydown', kd);
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-mode],[data-go],[data-a]'); if (!t) return;
    const p2 = box.querySelector('#ccP2'); if (p2) sel.p2 = p2.value.trim().slice(0, 14) || 'Jugador 2';
    if (t.dataset.mode) { sel.mode = t.dataset.mode; api.sound('tap'); menu(); }
    else if ('go' in t.dataset) { A(); api.sound('star'); start(); }
    else if (t.dataset.a === 'pause') pause(!G?.paused);
  });
  const onVis = () => { if (document.visibilityState === 'hidden') pause(true); }; document.addEventListener('visibilitychange', onVis);
  const onR = () => { if (G && cv) size(); }; addEventListener('resize', onR);
  menu();
  return { busy: () => !!(G && !G.over && G.P.some(p => p.score > 0)), unmount() { stop(); removeEventListener('keydown', kd); removeEventListener('resize', onR); document.removeEventListener('visibilitychange', onVis); try { ac && ac.close(); } catch {} } };
}
