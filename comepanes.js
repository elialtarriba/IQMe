// IQMe · IQBIRDS (comepanes.js): un pajarito come migas de pan por el laberinto mientras unas urracas lo persiguen. Sola, por turnos en el mismo móvil u online (las dos a la vez en el mismo tablero)
// tres tableros: el 1, el 2 y uno más grande (P = salida de los pajaritos, - = puerta del nido de las urracas)
const BOARDS = [[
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
], [
  '###################',
  '#.................#',
  '#o##.###.#.###.##o#',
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
  '#....#...#...#....#',
  '#.##.#.#.#.#.#.##.#',
  '#o.#...#.P.#...#.o#',
  '##.#.###.#.###.#.##',
  '#....#.......#....#',
  '#.######.#.######.#',
  '#.................#',
  '###################',
], [
  '#######################',
  '#o.........#.........o#',
  '#.###.####.#.####.###.#',
  '#.....................#',
  '#.###.#.#######.#.###.#',
  '#.....#....#....#.....#',
  '#####.####.#.####.#####',
  '    #.#.........#.#    ',
  '#####.#..##-##..#.#####',
  '........#GGGGG#........',
  '#####.#..#####..#.#####',
  '    #.#.........#.#    ',
  '#####.#.#######.#.#####',
  '#..........#..........#',
  '#.###.###..#..###.###.#',
  '#o..#......P......#..o#',
  '###.#.#.#######.#.#.###',
  '#.....#.........#.....#',
  '#.#######.###.#######.#',
  '#.....................#',
  '#.###.#.#######.#.###.#',
  '#.....#.........#.....#',
  '#######################',
]];
let MAP, W, H, TUN, DOOR, OUT, HOME, BER, PST;
const DIRS = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }, OPP = { u: 'd', d: 'u', l: 'r', r: 'l' };
const PCOL = [{ b: '#2f86b3', w: '#1d5f86', n: 'J1' }, { b: '#e2679b', w: '#b23f73', n: 'J2' }]; // pajarito azul (como el del icono) y pajarito rosa
const CATS = [{ c: '#2e6bd6', n: 'Azulita', corner: [17, 0] }, { c: '#2fae7a', n: 'Verdina', corner: [1, 0] }, { c: '#8a5cd6', n: 'Lila', corner: [17, 20] }, { c: '#1fa3b8', n: 'Turquesa', corner: [1, 20] }];
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
const AR = d => `<svg viewBox="0 0 24 24"><path d="${{ u: 'M12 2.5l8 8.5h-4.6v10.5H8.6V11H4z', d: 'M12 21.5l8-8.5h-4.6V2.5H8.6V13H4z', l: 'M2.5 12l8.5-8v4.6h10.5v6.8H11V20z', r: 'M21.5 12L13 4v4.6H2.5v6.8H13V20z' }[d]}" fill="#fdecd2" stroke="#fdecd2" stroke-width="1.4" stroke-linejoin="round"/></svg>`; // flechas gorditas color crema
const BIRD_SVG = (b, w) => `<svg viewBox="0 0 60 60"><path d="M14 30L2 20l3 16z" fill="${w}"/><circle cx="30" cy="32" r="20" fill="${b}"/><path d="M12 36a18 14 0 0 0 36 0z" fill="#f6ecd4"/><ellipse cx="24" cy="31" rx="11" ry="7" fill="${w}" transform="rotate(-15 24 31)"/><path d="M16 30q6 3 13 1M18 34q5 2 10 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M32 22q8-3 15 2" stroke="#f6ecd4" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="27" r="3.6" fill="#16181c"/><circle cx="41.2" cy="25.8" r="1.1" fill="#fff"/><path d="M48 28l10 2-10 4z" fill="#3c3f44"/></svg>`;
const CAT_SVG = c => `<svg viewBox="0 0 60 60"><path d="M10 34L-2 50l8 2 12-14z" fill="#16181e"/><path d="M4 48l8-12" stroke="${c}" stroke-width="2.5"/><ellipse cx="28" cy="36" rx="17" ry="13" fill="#16181e"/><ellipse cx="30" cy="42" rx="11" ry="7" fill="#f4f4f0"/><ellipse cx="22" cy="31" rx="9" ry="5" fill="#f4f4f0" transform="rotate(-20 22 31)"/><path d="M14 34q8 4 16 1" stroke="${c}" stroke-width="2.5" fill="none"/><circle cx="42" cy="22" r="10" fill="#16181e"/><path d="M50 20l10 3-10 3z" fill="#2a2a2e"/><circle cx="44" cy="20" r="3.6" fill="#fff"/><circle cx="45" cy="20.5" r="2" fill="#111"/></svg>`;
const WORM_SVG = () => `<svg viewBox="0 0 60 60">${[10, 20, 30, 40].map((x, i) => `<circle cx="${x}" cy="${34 + (i % 2 ? -5 : 5)}" r="8" fill="${i % 2 ? '#f2a6a6' : '#e88d93'}"/>`).join('')}<circle cx="49" cy="33" r="9" fill="#f2a6a6"/><circle cx="47" cy="30" r="2.2" fill="#222"/><circle cx="53" cy="30" r="2.2" fill="#222"/><path d="M46 36q3 3 7 0" stroke="#8a3a44" stroke-width="1.6" fill="none"/></svg>`;
const CRUMB_SVG = (r, big) => `<svg viewBox="-12 -12 24 24" width="${r * 2}" height="${r * 2}"><path d="M-9-3-5-8 2-9 8-5 9 2 5 8-3 9-8 5z" fill="#e2a24c"/>${big ? '<path d="M-6-2-3-6 2-6 6-3 6 2 3 6-3 6-6 3z" fill="#f7e2b3"/><circle cx="-1" cy="-1" r="1.4" fill="#e2b874"/><circle cx="2.5" cy="2" r="1.1" fill="#e2b874"/>' : ''}</svg>`;

export const HELP = { title: 'IQbirds', steps: [
  { t: 'Come todas las migas', d: 'Eres un pajarito en un laberinto. Recorre los pasillos y cómete todas las migas de pan para pasar al tablero siguiente.', img: `<svg viewBox="0 0 220 130"><rect width="220" height="130" rx="14" fill="#141b36"/><rect x="10" y="50" width="200" height="30" rx="15" fill="none" stroke="#3ccfc1" stroke-width="4"/>${[90, 115, 140, 165, 190].map(x => `<g transform="translate(${x} 65) scale(.45)"><path d="M-9-3-5-8 2-9 8-5 9 2 5 8-3 9-8 5z" fill="#e2a24c"/></g>`).join('')}<g transform="translate(36 41) scale(.8)">${BIRD_SVG(PCOL[0].b, PCOL[0].w).replace(/<\/?svg[^>]*>/g, '')}</g></svg>` },
  { t: 'Cuidado con las urracas', d: 'Cuatro urracas te persiguen. Si te pillan, pierdes una vida (tienes 3).', img: `<svg viewBox="0 0 220 130"><rect width="220" height="130" rx="14" fill="#141b36"/>${CATS.map((c, i) => `<g transform="translate(${16 + i * 50} 34)">${CAT_SVG(c.c).replace(/<\/?svg[^>]*>/g, '')}</g>`).join('')}</svg>` },
  { t: 'La miga grandota', d: 'En las esquinas hay migas grandotas. Si te comes una, las urracas se convierten en gusanos: ¡ahora te los puedes comer tú y ganar muchos puntos!', img: `<svg viewBox="0 0 220 130"><rect width="220" height="130" rx="14" fill="#141b36"/><g transform="translate(55 65) scale(2.4)"><path d="M-9-3-5-8 2-9 8-5 9 2 5 8-3 9-8 5z" fill="#e2a24c"/><path d="M-6-2-3-6 2-6 6-3 6 2 3 6-3 6-6 3z" fill="#f7e2b3"/></g><text x="103" y="72" font-size="22" text-anchor="middle" fill="#fff">→</text><g transform="translate(128 34)">${WORM_SVG().replace(/<\/?svg[^>]*>/g, '')}</g></svg>` },
  { t: 'Cómo moverte', d: 'Con las flechas de abajo (como en una recreativa) o deslizando el dedo por el laberinto. Puedes pulsar la flecha antes de llegar al cruce: el pajarito girará en cuanto pueda.', img: `<svg viewBox="0 0 220 130"><rect x="70" y="10" width="80" height="110" rx="16" fill="#26263a"/><rect x="95" y="16" width="30" height="30" rx="8" fill="#2f7fd6"/><rect x="76" y="50" width="30" height="30" rx="8" fill="#2f7fd6"/><rect x="114" y="50" width="30" height="30" rx="8" fill="#2f7fd6"/><rect x="95" y="84" width="30" height="30" rx="8" fill="#2f7fd6"/></svg>` },
  { t: 'Sola, por turnos u online', d: 'Por turnos en el mismo móvil: primero juega una y después la otra; al final se comparan los puntos. Online (cada una en su móvil): las dos a la vez en el mismo tablero; quien crea la partida espera y a la otra le sale «… te espera» para entrar con un toque. Arriba ves siempre los puntos de tu contrincante. Antes de empezar eliges: ⏱ contra reloj (gana quien tenga más puntos al acabar) o 🎯 llegar a unos puntos (gana quien llegue primero). Al acabar las migas se pasa al tablero 2 y luego a uno más grande.', img: `<svg viewBox="0 0 220 130"><g transform="translate(40 30)">${BIRD_SVG(PCOL[0].b, PCOL[0].w).replace(/<\/?svg[^>]*>/g, '')}</g><text x="110" y="70" font-size="20" font-weight="900" text-anchor="middle" fill="#6b4a22" font-family="sans-serif">VS</text><g transform="translate(120 30)">${BIRD_SVG(PCOL[1].b, PCOL[1].w).replace(/<\/?svg[^>]*>/g, '')}</g></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .cc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;overflow:hidden;background:var(--bg);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .cc .menu{width:min(480px,100%);display:grid;gap:12px;padding:12px;overflow:auto;max-height:100%}
  .cc .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .cc .opt h3{font-size:19px;margin:0}.cc .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .cc .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  .chud .pc.rv{opacity:.92;border-style:dashed}
  .cc .lobby{display:grid;gap:8px}.cc .lobbyb{display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;min-height:64px;background:#2f86b3;color:#fff}
  .cc .lobbyb span{display:flex;flex-direction:column;font-size:17px}.cc .lobbyb small{font-weight:700;opacity:.85;font-size:13px}.cc .lobbyb em{font-style:normal;background:#fff;color:#1d5f86;border-radius:99px;padding:8px 16px;font-weight:900}
  .cwait{position:absolute;inset:0;z-index:4;display:grid;place-items:center;padding:14px;background:#0b0f22dd}
  .cwait .cendc p{margin:6px 0}.cwait .dots{font-size:34px;letter-spacing:6px;animation:ccDots 1.2s infinite}@keyframes ccDots{50%{opacity:.3}}
  .cc .seg{display:flex;gap:8px;flex-wrap:wrap}.cc .seg .btn{flex:1}.cc .seg .btn.on{background:var(--acc);color:var(--onacc)}.cc .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .cc .hero{border-radius:22px;background:linear-gradient(#1a2348,#121a33);padding:12px;display:flex;justify-content:center;align-items:center;gap:6px;box-shadow:var(--sh);overflow:hidden}
  .cc .hero span svg{width:54px;height:54px;overflow:visible}.cc .hero .k svg{transform:scaleX(-1)}.cc .hero>svg{margin:0 2px}.cc .hero>svg:nth-of-type(3){margin-right:26px}.cc .hero .b{animation:ccRun 2.4s ease-in-out infinite alternate}.cc .hero .k{animation:ccRun 2.4s .3s ease-in-out infinite alternate}
  @keyframes ccRun{from{transform:translateX(-26px)}to{transform:translateX(26px)}}
  .cc .hero i{width:8px;height:8px;border-radius:50%;background:#ffe6b0;display:inline-block}
  .cc .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cc .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.cc .recs b{display:block;font:800 20px var(--fh);color:var(--acc)}.cc .recs small{font-weight:800;color:var(--soft);font-size:12px}
  .cc.play{background:#0d1226}
  .chud{width:100%;display:flex;gap:6px;padding:6px 8px 4px}
  .chud .pc{flex:1;background:#18204a;border:2px solid #2c3a78;border-radius:14px;padding:4px 8px;color:#fff;display:flex;align-items:center;gap:6px;min-width:0}
  .chud .pc b{font:800 13px var(--fb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--pc);flex:1}.chud .pc .sc{font:900 20px 'Courier New',monospace}.chud .pc .lv{font-size:11px}
  .chud .pc.out{opacity:.45;filter:grayscale(.7)}
  .chud .md{display:flex;flex-direction:column;align-items:center;justify-content:center;color:#c8d0ff;font:800 11px var(--fb);min-width:62px}.chud .md b{font:900 17px 'Courier New',monospace;color:#ffe14a}.chud .md i{font-style:normal;color:#ffe14a}
  .chud .md button{margin-top:2px;background:#2c3a78;color:#fff;border:0;border-radius:9px;font-size:13px;padding:1px 10px}
  .cstage{flex:1;min-height:0;width:100%;display:grid;place-items:center;position:relative;touch-action:none}
  .cstage canvas{display:block;border-radius:12px;box-shadow:0 0 0 2px #2c3a78,0 0 30px #3ccfc133}
  .cmsg{position:absolute;left:0;right:0;top:46%;text-align:center;font:900 26px var(--fh);color:#ffe14a;text-shadow:0 3px 0 #000,0 0 14px #000;pointer-events:none;animation:ccPop .5s}@keyframes ccPop{from{transform:scale(.4);opacity:0}}
  .cpause{position:absolute;inset:0;display:grid;place-items:center;background:#0009;color:#fff;font:900 28px var(--fh);text-align:center;z-index:3}.cpause small{display:block;font:700 15px var(--fb);opacity:.85;margin-top:6px}
  .cpads{width:100%;box-sizing:border-box;display:flex;justify-content:center;align-items:center;padding:16px 12px calc(16px + env(safe-area-inset-bottom));background:linear-gradient(#fbf0e2,#f1dfc6);border-top:3px solid #dcbf93;position:relative;touch-action:none}
  .cpads::before{content:"IQBIRDS";position:absolute;left:50%;top:2px;transform:translateX(-50%);font:900 10px var(--fb);letter-spacing:4px;color:#b08a58}
  .dpad{display:grid;width:100%;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,clamp(58px,8.6vh,78px));column-gap:10px;row-gap:12px}
  .dpad [data-k=u]{grid-column:1/3;grid-row:1;justify-self:center;width:54%}.dpad [data-k=l]{grid-column:1;grid-row:2}.dpad [data-k=r]{grid-column:2;grid-row:2}.dpad [data-k=d]{grid-column:1/3;grid-row:3;justify-self:center;width:54%}
  .ab{--d:9px;width:100%;height:100%;border-radius:999px;border:3px solid #f6be3c;padding:0;display:grid;place-items:center;position:relative;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;
    background:radial-gradient(120% 70% at 25% 10%,#ffffff55 0 18%,#fff0 45%),linear-gradient(#e2782a,#b9500f 55%,#9a3d07);
    box-shadow:0 0 0 2px #b9780f,inset 0 0 0 3px #8c3606,inset 0 3px 2px #ffffff40,0 var(--d) 0 #8a5a0c,0 calc(var(--d) + 4px) 12px #6b3a0a55;transform:translateY(calc(var(--d) * -1));transition:transform .06s cubic-bezier(.3,1.6,.5,1),box-shadow .06s ease-out,filter .06s}
  .ab svg{height:64%;width:auto;aspect-ratio:1;filter:drop-shadow(0 3px 2px #5a2400aa)}
  .ab.on{transition-duration:.03s;transform:translateY(0) scale(.985);box-shadow:0 0 0 2px #b9780f,inset 0 0 0 3px #8c3606,inset 0 5px 12px #0006,0 0 0 #8a5a0c,0 1px 3px #6b3a0a66;filter:brightness(.88)}
  .ab.pink{filter:hue-rotate(-28deg) saturate(1.1)}.ab.pink.on{filter:hue-rotate(-28deg) saturate(1.1) brightness(.88)} /* turno del pajarito rosa: botones algo más rosados */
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
  let prog = { best: 0, lvl: 0, n: 0 }, sel = { mode: 'solo', p2: 'Jugador 2', goal: 't', mins: 3, pts: 2000 }, G = null, raf = 0, cv, ctx, T = 20, dpr = 1, unsubs = [], sendT = 0, DUO = null, lobbyUn = null;
  const cloud = api.store?.cloud;
  (async () => { let p = await api.getProg('comepanes'); if (!p || !Object.keys(p).length) p = await api.getProg('comecocos'); /* récords de antes del cambio de nombre */ if (p) { prog = Object.assign(prog, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;

  /* ---------- sonidos propios ---------- */
  let ac = null;
  const A = () => { if (!api.soundOn()) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { return null; } return ac; };
  function tone(f, d, type = 'square', v = .05, f2) { const a = A(); if (!a) return; const t = a.currentTime, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02); }
  // clic de botón de verdad: un golpecito seco (ruido corto filtrado) y un «toc» grave al hundirlo; al soltarlo, un clic más fino
  let noiseBuf = null;
  function click(press) { const a = A(); if (!a) return; const t = a.currentTime;
    if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate * .05, a.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; }
    const n = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); n.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = press ? 1800 : 3600; f.Q.value = press ? 1.2 : 2.5;
    g.gain.setValueAtTime(press ? .5 : .22, t); g.gain.exponentialRampToValueAtTime(.001, t + (press ? .045 : .025)); n.connect(f).connect(g).connect(a.destination); n.start(t); n.stop(t + .05);
    if (press) { const o = a.createOscillator(), og = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(70, t + .07); og.gain.setValueAtTime(.28, t); og.gain.exponentialRampToValueAtTime(.001, t + .08); o.connect(og).connect(a.destination); o.start(t); o.stop(t + .09); } }
  let pipN = 0;
  const sfx = { pip: () => tone(pipN++ % 2 ? 660 : 880, .05, 'triangle', .05), power: () => [523, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .12, 'square', .05), i * 70)), cat: () => tone(300, .3, 'sawtooth', .06, 1400), die: () => tone(900, 1, 'triangle', .08, 90), berry: () => [880, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, .1, 'sine', .07), i * 60)), level: () => [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => tone(f, .14, 'square', .05), i * 100)), down: () => click(true), up: () => click(false) };

  const goalTxt = g => g.t === 't' ? `⏱ Contra reloj · ${g.mins} min` : `🎯 Hasta ${g.pts} puntos`;
  function menu() {
    stop(); leave(); G = null; DUO = null; api.clearReport(); box.classList.remove('play', 'duo');
    const on = sel.mode === 'online', b = (k, v, txt) => `<button class="btn sm ${sel[k] === v ? 'on' : ''}" data-${k}="${v}">${txt}</button>`;
    box.innerHTML = `<div class="menu"><div class="hero"><span class="b">${BIRD_SVG(PCOL[0].b, PCOL[0].w)}</span>${CRUMB_SVG(6)}${CRUMB_SVG(6)}${CRUMB_SVG(10, 1)}<span class="k">${CAT_SVG('#2e6bd6')}</span><span class="k">${CAT_SVG('#2fae7a')}</span></div>
      <div class="opt"><h3>🎮 ¿Quién juega?</h3><div class="seg">${b('mode', 'solo', '🐦 Yo sola')}${b('mode', 'duo', '👯 Por turnos')}${b('mode', 'online', '🌍 Online')}</div>
        ${on ? `<p>${cloud ? 'Cada una en su móvil y <b>las dos a la vez en el mismo tablero</b>: os coméis las mismas migas y os persiguen las mismas urracas. Arriba ves siempre los puntos de tu contrincante. Al final gana quien tenga más puntos.' : '📶 Para jugar online hace falta internet.'}</p>`
          : sel.mode === 'duo' ? `<p>En este móvil, una detrás de otra: primero juega <b>${esc(api.me.name)}</b> y después le pasas el móvil a la otra persona, que juega su partida. Al final salen los puntos de las dos y quién ha ganado.</p><label class="f">¿Quién juega después?<input class="in" id="ccP2" maxlength="14" value="${esc(sel.p2)}"></label>` : '<p>Cómete todas las migas sin que te pillen las urracas.</p>'}</div>
      <div class="opt"><h3>🏁 ¿Cómo se gana?</h3><div class="seg">${b('goal', 't', '⏱ Contra reloj')}${b('goal', 'p', '🎯 Llegar a unos puntos')}</div>
        ${sel.goal === 't' ? `<p>¿Cuánto tiempo hay? Al acabar, gana quien tenga más puntos.</p><div class="seg">${[1, 2, 3, 5, 10].map(m => b('mins', m, m + ' min')).join('')}</div>`
          : `<p>¿A cuántos puntos hay que llegar? ${sel.mode === 'solo' ? 'Cuanto antes llegues, mejor.' : sel.mode === 'duo' ? 'Gana quien llegue en menos tiempo.' : 'Gana quien llegue primero.'}</p><div class="seg">${[1000, 2000, 3000, 5000, 10000].map(n => b('pts', n, n)).join('')}</div>`}
        <p class="note" style="margin:0">🗺️ Al comeros todas las migas se pasa al tablero 2, y después a un tablero más grande.</p></div>
      ${on ? `<div class="opt"><h3>🌍 Jugar online</h3>
          <button class="btn" data-on="new" style="min-height:62px;font-size:20px" ${cloud ? '' : 'disabled'}>🐦 Crear partida y esperar</button>
          <h3 style="margin-top:4px">👀 Te están esperando</h3><div class="lobby" id="ibLobby"><p class="note" style="margin:0">${cloud ? 'Buscando partidas…' : '📶 Sin internet'}</p></div>
          <button class="btn ghost sm" data-on="join" ${cloud ? '' : 'disabled'}>🔑 Tengo un código</button></div>`
        : `<button class="btn" data-go style="min-height:62px;font-size:20px">🐦 ¡A jugar${sel.mode === 'duo' ? `! Empieza ${esc(api.me.name)}` : '!'}</button>`}
      <div class="opt"><h3>🏆 Mis récords</h3><div class="recs"><div><b>${prog.best || 0}</b><small>mejor puntuación</small></div><div><b>${prog.lvl || 0}</b><small>tablero más alto</small></div><div><b>${prog.n || 0}</b><small>partidas</small></div></div></div></div>`;
    if (on && cloud) watchLobby();
  }

  /* ---------- laberinto: tablero 1, tablero 2 y luego uno más grande ---------- */
  function useBoard(lv) { // nivel 1 → tablero 1, nivel 2 → tablero 2, nivel 3 → el grande; luego vuelven a salir, cada vez más rápidos
    const b = BOARDS[(lv - 1) % BOARDS.length]; MAP = b; H = b.length; W = b[0].length;
    TUN = b.findIndex(r => r[0] !== '#' && r[0] !== ' ');
    const dy = b.findIndex(r => r.includes('-')); DOOR = { x: b[dy].indexOf('-'), y: dy }; OUT = { x: DOOR.x, y: dy - 1 }; HOME = { x: DOOR.x, y: dy + 1 }; BER = { x: DOOR.x, y: dy + 3 };
    const py = b.findIndex(r => r.includes('P')); PST = { x: b[py].indexOf('P'), y: py };
  }
  const boardName = lv => ['', 'Tablero 1', 'Tablero 2', 'Tablero grande'][(lv - 1) % BOARDS.length + 1];
  const at = (x, y) => { if (y === TUN && (x < 0 || x >= W)) return ' '; return (MAP[y] || '')[x] || '#'; };
  const wall = (x, y, cat) => { const c = at(x, y); return c === '#' || (c === '-' && !cat); };
  function start(on) {
    prog.sel = sel; api.setProg('comepanes', prog); api.clearReport();
    const duo = !on && sel.mode === 'duo', goal = on ? on.goal : { t: sel.goal, mins: sel.mins, pts: sel.pts };
    if (duo && !DUO) DUO = { turn: 0, names: [api.me.name, sel.p2], res: [] };
    const me = duo ? DUO.turn : 0; // por turnos: primero el pajarito azul y luego el rosa
    box.classList.add('play'); box.classList.remove('duo');
    const card = i => `<div class="pc ${on && i ? 'rv' : ''}" id="pc${i}" style="--pc:${PCOL[i].b}"><b>${esc(duo ? DUO.names[i] : i ? on.rival || '…' : api.me.name)}</b><span class="lv">❤️❤️❤️</span><span class="sc">0</span></div>`;
    const done = r => `<div class="pc rv" style="--pc:${PCOL[0].b}"><b>${esc(r.name)}</b><span class="lv">✅</span><span class="sc">${r.score}</span></div>`; // por turnos: lo que hizo la primera
    const pad = c => `<div class="dpad">${['u', 'l', 'r', 'd'].map(k => `<button class="ab ${c ? 'pink' : 'blue'}" data-p="0" data-k="${k}">${AR(k)}</button>`).join('')}</div>`;
    box.innerHTML = `<div class="chud">${card(me)}<div class="md"><span>${goal.t === 't' ? '⏱ TIEMPO' : '🎯 META'}</span><b id="ccGv">${goal.t === 't' ? mmss(goal.mins * 60) : goal.pts}</b><span>TABLERO <i id="ccLv">1</i></span>${on ? '' : '<button data-a="pause">⏸</button>'}</div>${on ? card(1) : duo && DUO.turn ? done(DUO.res[0]) : ''}</div>
      <div class="cstage" id="ccS"><canvas id="ccC"></canvas></div><div class="cpads">${pad(me)}</div>`;
    cv = box.querySelector('#ccC'); ctx = cv.getContext('2d');
    G = { mode: on ? 'online' : sel.mode, goal, left: goal.t === 't' ? goal.mins * 60 : 0, play: 0, level: 1, t: 0, over: false, paused: false, ready: 2, P: [me].map(i => ({ i, name: duo ? DUO.names[i] : api.me.name, lives: 3, score: 0, out: false, eaten: 0, catsEaten: 0 })), msg: '¡Preparados!', ate: [] };
    if (on) Object.assign(G, { on, host: on.role === 'a', wait: !on.rival, O: { i: 1, name: on.rival || '', score: 0, lives: 3, out: false, x: null, y: null, dir: 'l', mouth: 0, dead: 0, safe: 0 }, kc: [0, 0, 0, 0], bz: 0, seenKc: [0, 0, 0, 0], seenBz: 0 });
    newLevel(); hud(); goalHud(); if (on && G.wait) { G.msg = 'Esperando…'; waitBox(); }
    if (duo) G.msg = `¡Turno de ${DUO.names[me]}!`;
    let last = performance.now(); const loop = now => { const dt = Math.min(.035, (now - last) / 1000); last = now; if (!G.paused) update(dt); draw(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  }
  function size() { const st = box.querySelector('#ccS'); if (!st || !cv) return; T = Math.floor(Math.min((st.clientWidth - 10) / W, (st.clientHeight - 6) / H)); dpr = Math.min(2.5, devicePixelRatio || 1); cv.style.width = T * W + 'px'; cv.style.height = T * H + 'px'; cv.width = T * W * dpr; cv.height = T * H * dpr; }
  function newLevel() {
    useBoard(G.level); size();
    G.seeds = new Set(); G.power = new Set(); G.mine = new Set(); // mine: lo que me he comido yo en este tablero (online se lo cuento a la otra)
    MAP.forEach((r, y) => [...r].forEach((c, x) => { if (c === '.') G.seeds.add(y * W + x); if (c === 'o') G.power.add(y * W + x); }));
    G.total = G.seeds.size + G.power.size; G.berry = null; G.berryDone = 0; resetActors(); G.ready = 2; G.msg = G.level === 1 ? '¡Preparados!' : `¡${boardName(G.level)}!`;
    if (G.O) Object.assign(G.O, { x: null, y: null });
    const lv = box.querySelector('#ccLv'); if (lv) lv.textContent = G.level;
  }
  // dónde sale cada pajarito: a dos (o online) uno a cada lado de la salida
  const spawn = p => { const side = G.P.length > 1 ? (p.i ? 1 : -1) : G.on ? (G.host ? -1 : 1) : 0, d = side > 0 ? 'r' : 'l'; return { x: PST.x + side, y: PST.y, dir: d, want: d, wantT: 0 }; };
  function resetActors() {
    G.P.forEach(p => Object.assign(p, spawn(p), { mouth: 0, dead: 0, k: {} }));
    const corners = [[W - 2, 0], [1, 0], [W - 2, H - 1], [1, H - 1]];
    G.cats = CATS.map((c, i) => ({ ...c, corner: corners[i], i, x: i === 0 ? OUT.x : HOME.x - 2 + i, y: i === 0 ? OUT.y : HOME.y, dir: 'l', mode: i === 0 ? 'out' : 'home', rel: [0, 2.5, 6, 9.5][i], scared: 0, eyes: false }));
    G.cats.forEach(c => { c.tx = c.x; c.ty = c.y; });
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
  const choosePlayer = p => { const cx = Math.round(p.x), cy = Math.round(p.y); if (p.want && !wall(cx + DIRS[p.want][0], cy + DIRS[p.want][1])) p.dir = p.want; };
  const near = (c) => { const al = G.P.filter(p => !p.out && !p.dead); if (G.O && !G.O.out && G.O.x != null && !G.O.dead) al.push(G.O); if (!al.length) return null; return al.reduce((a, b) => Math.hypot(a.x - c.x, a.y - c.y) < Math.hypot(b.x - c.x, b.y - c.y) ? a : b); };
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
  const boss = () => !G.on || G.host; // quien manda en las urracas, la fresa y el cambio de tablero
  function scare() { sfx.power(); G.fright = frightT(); G.combo = 0; G.cats.forEach(c => { if (!c.eyes && c.mode !== 'home') { c.scared = 1; if (boss()) c.dir = OPP[c.dir] || c.dir; } }); }
  const glide = (o, k) => { if (o.tx == null) return; if (Math.abs(o.tx - o.x) > 3 || Math.abs(o.ty - o.y) > 3) { o.x = o.tx; o.y = o.ty; } else { o.x += (o.tx - o.x) * k; o.y += (o.ty - o.y) * k; } };
  function update(dt) {
    G.t += dt;
    if (G.wait) return; // online: aún no ha entrado la otra persona
    if (G.on) netTick();
    if (G.on && G.O.tx != null) { glide(G.O, Math.min(1, dt * 12)); G.O.mouth += dt * 14; }
    if (G.ready > 0) { G.ready -= dt; if (G.ready <= 0) G.msg = ''; return; }
    if (G.over) return;
    // reloj
    G.play += dt;
    if (G.goal.t === 't') { G.left -= dt; goalHud(); if (G.left <= 0 && boss()) return finish('time'); if (G.left <= -4) return finish('time'); }
    // fases: esconderse / perseguir
    G.mclock += dt; const ph = G.mclock % 27; G.chase = ph > 7;
    if (G.fright > 0) { G.fright -= dt; if (G.fright <= 0 && boss()) { G.cats.forEach(c => c.scared = 0); G.combo = 0; } }
    for (const p of G.P) {
      if (p.out) { if (p.dead) p.dead = Math.max(0, p.dead - dt); continue; }
      if (p.dead) { p.dead -= dt; if (p.dead <= 0) { p.dead = 0; if (p.lives > 0) Object.assign(p, spawn(p), { safe: 2 }); } continue; }
      p.safe = Math.max(0, (p.safe || 0) - dt);
      if (p.want !== p.dir && (p.wantT ?? Infinity) < G.t) p.want = p.dir; // orden vieja: se olvida para no girar en otra salida
      tryTurn(p); step(p, speedP() * (G.fright > 0 ? 1.08 : 1), dt, choosePlayer, false); p.mouth += dt * (p.moving !== false ? 14 : 0);
      const k = Math.round(p.y) * W + Math.round(p.x);
      if (G.seeds.delete(k)) { G.mine.add(k); add(p, 10); sfx.pip(); p.eaten++; }
      if (G.power.delete(k)) { G.mine.add(k); add(p, 50); scare(); }
      if (G.berry && Math.abs(p.x - G.berry.x) < .6 && Math.abs(p.y - G.berry.y) < .6) { const pts = 100 * G.level; pop(G.berry.x, G.berry.y, '+' + pts, '#ff6b6b'); G.berry = null; sfx.berry(); if (G.on && !G.host) { G.bz++; G.bzT = G.t; } add(p, pts); }
    }
    if (G.over) return;
    // fresa de premio
    if (boss()) { const eatenN = G.total - G.seeds.size - G.power.size; if (!G.berryDone && eatenN >= 70) { G.berryDone = 1; G.berry = { x: BER.x, y: BER.y, t: 9 }; } if (G.berry && (G.berry.t -= dt) <= 0) G.berry = null; }
    // urracas: las mueve quien manda; la otra los ve llegar por internet
    for (const c of G.cats) {
      if (!boss()) { glide(c, Math.min(1, dt * 12)); continue; }
      if (c.mode === 'home') { c.bob = (c.bob || 0) + dt * 4; c.y = HOME.y + Math.sin(c.bob) * .25; if (G.t - G.relBase - 1.6 > c.rel * (G.level > 1 ? .7 : 1) && G.ready <= 0) { c.mode = 'out'; c.x = DOOR.x; c.y = DOOR.y; c.dir = 'u'; } continue; }
      const tun = Math.round(c.y) === TUN && (c.x < 3 || c.x > W - 4);
      const sp = c.eyes ? 12 : c.scared ? 3.8 : tun ? 3.5 : c.mode === 'out' ? 3 : speedC();
      step(c, sp, dt, chooseCat, c.eyes || c.mode === 'out');
    }
    // choques (cada móvil mira los suyos)
    for (const p of G.P) { if (p.out || p.dead || p.safe) continue;
      for (const c of G.cats) { if (c.mode === 'home' || c.eyes || (G.ate[c.i] && G.t - G.ate[c.i] < 1.5)) continue; if (Math.abs(p.x - c.x) + Math.abs(p.y - c.y) > .75) continue;
        if (c.scared) { c.eyes = true; c.scared = 0; G.ate[c.i] = G.t; G.combo++; const pts = 100 * 2 ** Math.min(G.combo, 4); p.catsEaten++; pop(c.x, c.y, '+' + pts, '#7fe3ff'); sfx.cat(); if (G.on && !G.host) G.kc[c.i]++; add(p, pts); }
        else { die(p); break; } } }
    if (G.over) return;
    if (!G.seeds.size && !G.power.size && boss()) nextBoard();
    for (let i = (G.pops || []).length - 1; i >= 0; i--) { const q = G.pops[i]; q.l -= dt; q.y -= dt * .8; if (q.l <= 0) G.pops.splice(i, 1); }
  }
  function nextBoard() { sfx.level(); G.level++; api.toast(`🐦 ¡${boardName(G.level)}!${G.level > 3 ? ' Ahora las urracas van más rápido' : ''}`); newLevel(); if (G.on) send(true); }
  function add(p, n) { p.score += n; hud(); if (G.goal.t === 'p' && p.score >= G.goal.pts && !G.over) { if (G.on) send(true); finish('goal'); } }
  function pop(x, y, txt, c) { (G.pops = G.pops || []).push({ x, y, txt, c, l: 1.1 }); }
  function die(p) {
    p.lives--; p.dead = 1.6; sfx.die(); try { navigator.vibrate && navigator.vibrate(150); } catch {}
    if (p.lives <= 0) { p.out = true; const other = G.P.find(q => !q.out) || (G.on && !G.O.out ? G.O : null); if (other) api.toast(`💔 ${G.on ? 'Te has quedado' : p.name + ' se ha quedado'} sin vidas. ¡${other.name} sigue!`); }
    hud(); if (G.on) send(true);
    if (G.P.every(q => q.out) && (!G.on || G.O.out)) return setTimeout(() => finish('out'), 1500);
    if (G.P.length === 1 && !G.on && !p.out) { setTimeout(() => { if (!G || G.over) return; resetActorsKeep(); G.ready = 1.6; G.msg = '¡Otra vez!'; }, 1600); }
  }
  function resetActorsKeep() { const keep = G.P.map(p => ({ lives: p.lives, score: p.score, out: p.out, eaten: p.eaten, catsEaten: p.catsEaten })); resetActors(); G.P.forEach((p, i) => Object.assign(p, keep[i])); }
  const hearts = p => p.out ? '💀' : '❤️'.repeat(Math.max(0, p.lives)) + '🖤'.repeat(Math.max(0, 3 - p.lives));
  function hud() { if (!G) return; const all = G.on ? [G.P[0], G.O] : G.P;
    all.forEach(p => { const c = box.querySelector('#pc' + p.i); if (!c) return; if (G.on && p.i) c.querySelector('b').textContent = p.name || '…'; c.querySelector('.sc').textContent = p.score; c.querySelector('.lv').textContent = hearts(p); c.classList.toggle('out', !!p.out); }); }
  function goalHud() { if (!G || G.goal.t !== 't') return; const v = mmss(Math.max(0, Math.ceil(G.left))); if (v === G.gv) return; G.gv = v; const e = box.querySelector('#ccGv'); if (e) { e.textContent = v; e.style.color = G.left <= 10 ? '#ff6b6b' : ''; } }
  function drawOther() { const o = G.O; if (!o || o.out || o.x == null) return; if (o.dead) ctx.globalAlpha = .4; drawBird({ ...o, dead: 0, safe: 0 }); ctx.globalAlpha = 1; }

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
  function drawBird(p) { // pajarito como el del icono: azul por arriba, barriga crema, rayita blanca sobre el ojo y pico oscuro
    const cx = (p.x + .5) * T, cy = (p.y + .5) * T, s = T * .46, col = PCOL[p.i], open = Math.abs(Math.sin(p.mouth)) * .45;
    if (p.dead) { const k = p.dead / 1.6; ctx.globalAlpha = k; ctx.save(); ctx.translate(cx, cy); ctx.rotate((1 - k) * 8); ctx.scale(k, k); ctx.translate(-cx, -cy); }
    if (p.safe && (G.t * 10 | 0) % 2) { if (p.dead) ctx.restore(); ctx.globalAlpha = 1; return; }
    ctx.save(); ctx.translate(cx, cy); if (p.dir === 'l') ctx.scale(-1, 1); if (p.dir === 'u') ctx.rotate(-Math.PI / 2); if (p.dir === 'd') ctx.rotate(Math.PI / 2);
    ctx.fillStyle = col.w; ctx.beginPath(); ctx.moveTo(-s * .7, -s * .1); ctx.lineTo(-s * 1.35, -s * .55); ctx.lineTo(-s * 1.25, s * .25); ctx.closePath(); ctx.fill(); // cola
    ctx.fillStyle = col.b; ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, s, 0, 7); ctx.clip(); ctx.fillStyle = '#f6ecd4'; ctx.beginPath(); ctx.ellipse(s * .1, s * .62, s * 1.05, s * .62, 0, 0, 7); ctx.fill(); ctx.restore(); // barriga
    const fl = Math.sin(G.t * 18) * .25; ctx.save(); ctx.translate(-s * .25, s * .02); ctx.rotate(-.25 + fl);
    ctx.fillStyle = col.w; ctx.beginPath(); ctx.ellipse(0, 0, s * .55, s * .32, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1, s * .1); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-s * .35, -s * .02); ctx.quadraticCurveTo(0, s * .12, s * .32, 0); ctx.moveTo(-s * .25, s * .16); ctx.quadraticCurveTo(0, s * .26, s * .2, s * .16); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = '#f6ecd4'; ctx.lineWidth = Math.max(1, s * .14); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s * .05, -s * .58); ctx.quadraticCurveTo(s * .45, -s * .72, s * .8, -s * .45); ctx.stroke(); // ceja crema
    ctx.fillStyle = '#16181c'; ctx.beginPath(); ctx.arc(s * .45, -s * .3, s * .17, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s * .5, -s * .36, s * .06, 0, 7); ctx.fill();
    ctx.fillStyle = '#3c3f44'; ctx.beginPath(); ctx.moveTo(s * .85, -s * .2); ctx.lineTo(s * 1.4, -s * (.05 + open * .5)); ctx.lineTo(s * .9, s * .02); ctx.fill();
    ctx.fillStyle = '#5a5e64'; ctx.beginPath(); ctx.moveTo(s * .88, s * .05); ctx.lineTo(s * 1.3, s * (.1 + open * .5)); ctx.lineTo(s * .85, s * .22); ctx.fill();
    ctx.restore(); if (p.dead) ctx.restore(); ctx.globalAlpha = 1;
  }
  function drawCat(c) { // urraca (negra y blanca con brillo de color en las alas); asustada es un gusano; comida, solo vuelven sus ojitos al nido
    const cx = (c.x + .5) * T, cy = (c.y + .5) * T, s = T * .46, [dx, dy] = DIRS[c.dir] || [0, 0];
    if (dx) c.face = dx; const f = c.face || -1;
    if (c.eyes) { [-1, 1].forEach(k => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(cx + k * s * .3, cy, s * .22, s * .28, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#2b6cff'; ctx.beginPath(); ctx.arc(cx + k * s * .3 + dx * s * .1, cy + dy * s * .12, s * .11, 0, 7); ctx.fill(); }); return; }
    if (c.scared) { // gusano rosita que se menea; parpadea en blanco cuando va a volver a ser urraca
      const flash = G.fright < 2 && (G.t * 6 | 0) % 2, w = G.t * 10;
      for (let i = 0; i < 5; i++) { const x = cx - f * s * (.8 - i * .4), y = cy + Math.sin(w + i * 1.2) * s * .22; ctx.fillStyle = flash ? '#ffffff' : i % 2 ? '#f2a6a6' : '#e88d93'; ctx.beginPath(); ctx.arc(x, y, s * (i === 4 ? .42 : .34), 0, 7); ctx.fill(); }
      const hx = cx + f * s * .8, hy = cy + Math.sin(w + 4.8) * s * .22; ctx.fillStyle = '#222'; [-.13, .13].forEach(k => { ctx.beginPath(); ctx.arc(hx + k * s, hy - s * .1, s * .08, 0, 7); ctx.fill(); });
      ctx.strokeStyle = '#8a3a44'; ctx.lineWidth = Math.max(1, s * .06); ctx.beginPath(); ctx.arc(hx, hy + s * .02, s * .14, .2, Math.PI - .2); ctx.stroke(); return;
    }
    ctx.save(); ctx.translate(cx, cy); ctx.scale(f, 1); const bob = Math.sin(G.t * 12 + c.i) * s * .06;
    ctx.fillStyle = c.c + '55'; ctx.beginPath(); ctx.arc(0, 0, s * 1.15, 0, 7); ctx.fill(); // aura de color para que se vea en el fondo oscuro
    ctx.shadowColor = '#ffffffaa'; ctx.shadowBlur = s * .5;
    ctx.fillStyle = '#16181e'; ctx.beginPath(); ctx.moveTo(-s * .5, s * .05); ctx.lineTo(-s * 1.4, s * .55 + bob); ctx.lineTo(-s * 1.2, s * .8 + bob); ctx.lineTo(-s * .35, s * .35); ctx.closePath(); ctx.fill(); // cola larga
    ctx.strokeStyle = c.c; ctx.lineWidth = Math.max(1, s * .08); ctx.beginPath(); ctx.moveTo(-s * .55, s * .2); ctx.lineTo(-s * 1.25, s * .62 + bob); ctx.stroke();
    ctx.fillStyle = '#16181e'; ctx.beginPath(); ctx.ellipse(-s * .05, s * .2, s * .68, s * .52, 0, 0, 7); ctx.fill(); ctx.shadowBlur = 0; // cuerpo
    ctx.fillStyle = '#f4f4f0'; ctx.beginPath(); ctx.ellipse(s * .05, s * .42, s * .45, s * .28, 0, 0, 7); ctx.fill(); // barriga blanca
    ctx.beginPath(); ctx.ellipse(-s * .25, s * .05, s * .38, s * .18, -.3, 0, 7); ctx.fill(); // mancha blanca del ala
    ctx.strokeStyle = c.c; ctx.beginPath(); ctx.moveTo(-s * .55, s * .22); ctx.quadraticCurveTo(-s * .2, s * .32, s * .15, s * .2); ctx.stroke();
    ctx.fillStyle = '#16181e'; ctx.beginPath(); ctx.arc(s * .45, -s * .38, s * .42, 0, 7); ctx.fill(); // cabeza
    ctx.fillStyle = '#2a2a2e'; ctx.beginPath(); ctx.moveTo(s * .8, -s * .48); ctx.lineTo(s * 1.35, -s * .34); ctx.lineTo(s * .8, -s * .22); ctx.fill(); // pico
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(s * .55, -s * .45, s * .15, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(s * .6 + Math.abs(dx) * s * .03, -s * .45 + dy * s * .05, s * .08, 0, 7); ctx.fill();
    ctx.restore();
  }
  // migas de pan: pequeñitas (las de siempre) y grandotas (las de las esquinas)
  const CRUMB = [[-1, -.35], [-.55, -.9], [.2, -1], [.9, -.55], [1, .2], [.55, .9], [-.3, 1], [-.9, .55]];
  function crumb(x, y, r, big, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); CRUMB.forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](a * r, b * r)); ctx.closePath(); ctx.fillStyle = '#e2a24c'; ctx.fill();
    if (big) { ctx.beginPath(); CRUMB.forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](a * r * .68, b * r * .68)); ctx.closePath(); ctx.fillStyle = '#f7e2b3'; ctx.fill(); ctx.fillStyle = '#e2b874'; [[-.15, -.15, .14], [.25, .2, .11], [-.2, .3, .09]].forEach(([a, b, q]) => { ctx.beginPath(); ctx.arc(a * r, b * r, q * r, 0, 7); ctx.fill(); }); }
    else { ctx.fillStyle = '#f5d699'; ctx.beginPath(); ctx.arc(-r * .2, -r * .2, r * .35, 0, 7); ctx.fill(); }
    ctx.restore(); }
  function star(x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
  function draw() {
    if (!ctx || !G) return; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, H * T); g.addColorStop(0, '#0f1530'); g.addColorStop(1, '#141b3e'); ctx.fillStyle = g; ctx.fillRect(0, 0, W * T, H * T);
    drawWalls();
    G.seeds.forEach(k => { const x = k % W, y = k / W | 0; crumb((x + .5) * T, (y + .5) * T, T * .17, false, (k * 1.7) % 6.28); });
    const pulse = .85 + Math.sin(G.t * 6) * .15; ctx.save(); ctx.shadowColor = '#ffd27a'; ctx.shadowBlur = T * .5; G.power.forEach(k => crumb((k % W + .5) * T, ((k / W | 0) + .5) * T, T * .42 * pulse, true, k % 3)); ctx.restore();
    if (G.berry) { const x = (G.berry.x + .5) * T, y = (G.berry.y + .5) * T + Math.sin(G.t * 5) * T * .06; ctx.fillStyle = '#e8303f'; ctx.beginPath(); ctx.moveTo(x, y + T * .38); ctx.bezierCurveTo(x - T * .45, y + T * .1, x - T * .35, y - T * .3, x, y - T * .2); ctx.bezierCurveTo(x + T * .35, y - T * .3, x + T * .45, y + T * .1, x, y + T * .38); ctx.fill(); ctx.fillStyle = '#3fae4f'; ctx.beginPath(); ctx.ellipse(x, y - T * .25, T * .22, T * .08, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe14a'; [[-.12, 0], [.12, .02], [0, .15], [-.08, -.1], [.1, -.12]].forEach(([a, b]) => ctx.fillRect(x + a * T, y + b * T, 2, 2)); }
    G.cats.forEach(drawCat); if (G.on) drawOther(); G.P.forEach(p => { if (!p.out || p.dead) drawBird(p); });
    (G.pops || []).forEach(q => { ctx.globalAlpha = Math.min(1, q.l * 2); ctx.fillStyle = q.c; ctx.font = `900 ${T * .7}px 'Courier New',monospace`; ctx.textAlign = 'center'; ctx.fillText(q.txt, (q.x + .5) * T, (q.y + .5) * T); }); ctx.globalAlpha = 1;
    if (G.msg) { ctx.fillStyle = '#ffe14a'; ctx.font = `900 ${T * .9}px ${getComputedStyle(document.body).getPropertyValue('--fh') || 'sans-serif'}`; ctx.textAlign = 'center'; ctx.shadowColor = '#000'; ctx.shadowBlur = 6; ctx.fillText(G.msg, W * T / 2, (BER.y + .75) * T); ctx.shadowBlur = 0; }
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  /* ---------- final ---------- */
  function finish(why) { // why: 'time' (se acabó el tiempo) · 'goal' (alguien llega a los puntos) · 'out' (sin vidas)
    if (!G || G.over) return; G.over = true; G.why = why; if (G.on) send(true);
    if (G.mode === 'duo') return turnEnd(why);
    const me = G.P[0], other = G.on ? G.O : G.P[1] || null, vs = !!other;
    const prevBest = prog.best || 0, rec = !vs && me.score > prevBest; prog.n = (prog.n || 0) + 1;
    prog.best = Math.max(prevBest, vs ? Math.max(prevBest, me.score) : me.score); prog.lvl = Math.max(prog.lvl || 0, G.level);
    const fastKey = 'p' + G.goal.pts, reached = G.goal.t === 'p' && me.score >= G.goal.pts, prevFast = (prog.fast || {})[fastKey], fastRec = !vs && reached && (!prevFast || G.play < prevFast);
    if (fastRec) prog.fast = Object.assign(prog.fast || {}, { [fastKey]: Math.round(G.play) });
    api.setProg('comepanes', prog);
    let win = null;
    if (vs) { const P = [me, other];
      if (G.goal.t === 'p') { const r = P.map(p => p.score >= G.goal.pts); win = r[0] && !r[1] ? 0 : r[1] && !r[0] ? 1 : null; }
      if (win == null) win = me.score === other.score ? -1 : me.score > other.score ? 0 : 1; }
    const outcome = vs ? (win === -1 ? 'draw' : win === 0 ? 'win' : 'lose') : 'end';
    api.finish({ game: 'comepanes', mode: G.mode, score: me.score, score2: vs ? other.score : 0, opponent: vs ? other.name : '', outcome, level: G.level, secs: Math.round(G.play), cats: me.catsEaten, record: rec, prev: prevBest });
    const myWin = vs ? (G.on ? win === 0 : win >= 0) : (rec || fastRec || reached);
    if (myWin) { api.sound('win'); api.cheer('win', vs ? `¡Gana ${[me, other][win].name}!` : reached ? '¡Meta conseguida!' : '¡Nuevo récord!'); } else api.sound('star');
    const head = why === 'time' ? '⏱ ¡SE ACABÓ EL TIEMPO!' : why === 'goal' ? '🎯 ¡META ALCANZADA!' : '🏁 PARTIDA TERMINADA';
    setTimeout(() => {
      if (!G) return; let html;
      if (vs) { const P = [me, other], w = win >= 0 ? P[win] : null, l = win >= 0 ? P[1 - win] : null;
        html = `<div style="font-size:56px">${w ? '🏆' : '🤝'}</div>${w ? `<div class="ribbon">¡Gana ${esc(w.name)}!</div>` : '<h2>¡Empate!</h2>'}<div class="vs">${P.map((p, i) => `<div style="background:${PCOL[i].w}"><small>${esc(p.name)}</small><b>${p.score}</b></div>`).join('')}</div>
          <p>${other.left ? `🚪 ${esc(other.name)} salió de la partida.<br>` : ''}${w ? `🎉 ¡Felicidades, <b>${esc(w.name)}</b>!<br>💪 Otra vez será, <b>${esc(l.name)}</b>.` : 'Los dos con los mismos puntos.'}</p><p class="note" style="margin:0">Habéis llegado al ${boardName(G.level).toLowerCase()} (nivel ${G.level}).</p>`; }
      else { const txt = reached ? `🐦 ¡He llegado a ${G.goal.pts} puntos en ${mmss(G.play)} en IQbirds, de IQMe! ¿Me superas? ${URL_IQME}` : `🐦 ¡He hecho ${me.score} puntos en IQbirds, de IQMe! ¿Me superas? ${URL_IQME}`;
        html = `<div style="font-size:56px">${reached ? '🎯' : why === 'time' ? '⏱' : '🐦'}</div><h2>${reached ? `¡Has llegado a ${G.goal.pts} puntos!` : why === 'time' ? '¡Se acabó el tiempo!' : '¡Te han pillado las urracas!'}</h2>
          <div class="big">${reached ? mmss(G.play) : me.score}</div><p style="margin:0">${reached ? 'tu tiempo' : 'puntos'}</p>
          ${fastRec ? `<div class="rec">🏆 ${prevFast ? `¡Más rápida que nunca! Antes: ${mmss(prevFast)}` : '¡Tu primer récord de tiempo!'}</div>` : reached && prevFast ? `<p class="note" style="margin:4px 0">Tu mejor tiempo: <b>${mmss(prevFast)}</b></p>`
            : rec ? `<div class="rec">🏆 ${prevBest ? `¡Nuevo récord! Antes: ${prevBest}` : '¡Tu primer récord!'}</div>` : prevBest && !reached ? `<p class="note" style="margin:4px 0">Tu récord: <b>${prevBest}</b></p>` : ''}
          <div class="st"><div><b>${G.level}</b><small>tablero</small></div><div><b>${mmss(G.play)}</b><small>tiempo</small></div><div><b>${me.catsEaten}</b><small>gusanos comidos</small></div></div>
          <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Enviar por WhatsApp</a></div>`; }
      const E = document.createElement('div'); E.className = 'cend'; E.innerHTML = `<div class="cendc"><div class="mfin">${head}</div>${html}<p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>${api.END_BAR || ''}</div>`; box.appendChild(E);
    }, why === 'out' ? 900 : 1200);
  }

  /* ---------- por turnos en el mismo móvil: juega una, luego la otra, y al final se comparan ---------- */
  function turnEnd(why) {
    const p = G.P[0], reached = G.goal.t === 'p' && p.score >= G.goal.pts;
    DUO.res[DUO.turn] = { name: p.name, score: p.score, secs: G.play, reached, level: G.level, cats: p.catsEaten, why };
    const how = r => r.reached ? `🎯 ha llegado a ${G.goal.pts} puntos en <b>${mmss(r.secs)}</b>` : r.why === 'time' ? '⏱ se acabó el tiempo' : '💔 la pillaron las urracas';
    if (DUO.turn === 0) { // pasa el móvil
      api.sound('star'); const r = DUO.res[0], next = DUO.names[1];
      setTimeout(() => { if (!G) return; const E = document.createElement('div'); E.className = 'cend';
        E.innerHTML = `<div class="cendc"><div class="mfin">🏁 TURNO 1 TERMINADO</div><div style="font-size:50px">🐦</div><h2>${esc(r.name)}: ${r.score} puntos</h2><p>${how(r)} · ${mmss(r.secs)}</p>
          <p style="font-size:19px;margin:14px 0 6px">📱 Ahora le toca a <b>${esc(next)}</b>.<br>Pásale el móvil.</p><div class="acts"><button class="btn" data-a="turn2" style="min-height:60px;font-size:19px;background:#e2679b">▶️ ¡Empieza ${esc(next)}!</button></div></div>`;
        box.appendChild(E); }, why === 'out' ? 900 : 1200);
      return;
    }
    // los dos han jugado: ¿quién gana?
    const [a, b] = DUO.res; let win;
    if (G.goal.t === 'p' && (a.reached || b.reached)) win = a.reached && b.reached ? (Math.abs(a.secs - b.secs) < .5 ? -1 : a.secs < b.secs ? 0 : 1) : a.reached ? 0 : 1;
    else win = a.score === b.score ? -1 : a.score > b.score ? 0 : 1;
    prog.n = (prog.n || 0) + 1; prog.best = Math.max(prog.best || 0, a.score); prog.lvl = Math.max(prog.lvl || 0, a.level); api.setProg('comepanes', prog);
    api.finish({ game: 'comepanes', mode: 'duo', score: a.score, score2: b.score, opponent: b.name, outcome: win === -1 ? 'draw' : win === 0 ? 'win' : 'lose', level: a.level, secs: Math.round(a.secs), cats: a.cats, record: false, prev: 0 });
    const w = win >= 0 ? DUO.res[win] : null, l = win >= 0 ? DUO.res[1 - win] : null;
    if (w) { api.sound('win'); api.cheer('win', `¡Enhorabuena, ${w.name}!`); } else api.sound('star');
    setTimeout(() => { if (!G) return; const E = document.createElement('div'); E.className = 'cend';
      E.innerHTML = `<div class="cendc"><div class="mfin">🏁 RESULTADO FINAL</div><div style="font-size:56px">${w ? '🏆' : '🤝'}</div>${w ? `<div class="ribbon">¡Gana ${esc(w.name)}!</div>` : '<h2>¡Empate!</h2>'}
        <div class="vs">${DUO.res.map((r, i) => `<div style="background:${PCOL[i].w}"><small>${esc(r.name)}</small><b>${r.score}</b><small>${r.reached ? '🎯 ' : '⏱ '}${mmss(r.secs)}</small></div>`).join('')}</div>
        <p>${w ? `🎉 ¡Enhorabuena, <b>${esc(w.name)}</b>!${G.goal.t === 'p' && w.reached ? ` Llegó a ${G.goal.pts} puntos en ${mmss(w.secs)}.` : ''}<br>💪 Otra vez será, <b>${esc(l.name)}</b>.` : 'Las dos con el mismo resultado.'}</p>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>${api.END_BAR || ''}</div>`;
      box.appendChild(E); }, why === 'out' ? 900 : 1200);
  }

  /* ---------- online: las dos en el mismo tablero ----------
     Cada móvil manda su pajarito, sus puntos y las migas que se ha comido. Quien crea la partida (la anfitriona)
     además mueve las urracas, la fresa, el reloj y decide cuándo se pasa al tablero siguiente. */
  const r2 = v => Math.round(v * 100) / 100;
  function netTick() { if (G.over && (G.finN = (G.finN || 0) + 1) > 40) return; if (performance.now() - sendT > (G.host ? 170 : 200)) send(); }
  function send() {
    if (!G?.on) return; sendT = performance.now(); const p = G.P[0];
    const d = { name: api.me.name, sc: p.score, lv: Math.max(0, p.lives), out: p.out ? 1 : 0, L: G.level, x: r2(p.x), y: r2(p.y), d: p.dir || 'l', dd: p.dead ? 1 : 0, e: [...G.mine].join(','), fin: G.over ? G.why : '', at: Date.now() };
    if (G.host) Object.assign(d, { c: G.cats.map(c => [r2(c.x), r2(c.y), c.dir, c.mode[0], c.scared ? 1 : 0, c.eyes ? 1 : 0].join(',')).join('|'), fr: r2(G.fright), b: G.berry ? 1 : 0, cl: r2(G.left), rd: r2(G.ready) });
    else Object.assign(d, { kc: G.kc, bz: G.bz });
    api.store.db.doc(G.on.me).set(d).catch(() => {});
  }
  function recv(d) {
    const o = G.O, wasOut = o.out;
    Object.assign(o, { name: d.name || o.name, score: d.sc || 0, lives: d.lv ?? o.lives, out: !!(d.out || d.left), left: !!d.left, dead: d.dd ? 1 : 0 });
    if (!G.host && d.L > G.level) { G.level = d.L; newLevel(); api.toast(`🐦 ¡${boardName(G.level)}!`); }
    if (d.L === G.level) {
      if (d.x != null) { if (o.x == null) { o.x = d.x; o.y = d.y; } o.tx = d.x; o.ty = d.y; o.dir = d.d || o.dir; }
      (d.e ? d.e.split(',') : []).forEach(k => { k = +k; G.seeds.delete(k); if (G.power.delete(k) && G.host) scare(); }); // las migas que se ha comido la otra desaparecen aquí también
      if (G.host) { // la anfitriona aplica los gusanos que se ha comido la invitada y la fresa que se ha comido
        (d.kc || []).forEach((n, i) => { if (n > G.seenKc[i]) { G.seenKc[i] = n; const c = G.cats[i]; if (c) { c.eyes = true; c.scared = 0; } } });
        if ((d.bz || 0) > G.seenBz) { G.seenBz = d.bz; G.berry = null; }
      } else { // la invitada sigue a la anfitriona: urracas, gusanos, fresa, reloj y cuenta atrás
        if (d.c) d.c.split('|').forEach((s, i) => { const c = G.cats[i]; if (!c) return; const [x, y, dir, m, sc, ey] = s.split(','); c.tx = +x; c.ty = +y; c.dir = dir; c.mode = { h: 'home', o: 'out', r: 'run' }[m] || c.mode;
          const mine = G.ate[i] && G.t - G.ate[i] < 1.2; c.scared = mine ? 0 : +sc; c.eyes = mine ? true : ey === '1'; });
        if (d.fr != null) G.fright = d.fr;
        if (!(G.bzT && G.t - G.bzT < 1.5)) G.berry = d.b ? { x: BER.x, y: BER.y, t: 9 } : null;
        if (G.goal.t === 't' && d.cl != null && !G.over) { G.left = d.cl; goalHud(); }
        if (d.rd != null && G.ready > 0 && d.rd <= 0) { G.ready = 0; G.msg = ''; }
      }
    }
    hud();
    if (o.out && !wasOut && !G.over) { if (o.left) api.toast(`🚪 ${o.name} ha salido de la partida`); else if (!G.P[0].out) api.toast(`💔 ${o.name} se ha quedado sin vidas con ${o.score} puntos. ¡Sigue tú!`); }
    if (G.over) return;
    if (d.fin) finish(d.fin);
    else if (G.goal.t === 'p' && o.score >= G.goal.pts) finish('goal');
    else if (o.out && G.P[0].out && !G.P[0].dead) finish('out');
    else if (o.left && G.P[0].out) finish('out');
  }
  function listen() {
    const g = G, on = g.on;
    unsubs.push(api.store.db.doc(on.id).onSnapshot(s => {
      if (!s.exists || G !== g) return; const d = s.data();
      if (on.role === 'a' && d.b && g.wait) { on.rival = g.O.name = d.b; document.getElementById('modal')?.classList.add('hide'); api.toast('🐦 ' + d.b + ' ha entrado. ¡Preparados!'); go(); }
    }, () => api.toast('Se perdió la conexión con la partida')));
    unsubs.push(api.store.db.doc(on.other).onSnapshot(s => { if (!s.exists || G !== g) return; recv(s.data()); }));
  }
  function go() { if (!G) return; G.wait = false; G.ready = 3; G.msg = '¡Preparados!'; box.querySelector('.cwait')?.remove(); hud(); sfx.level(); send(); api.toast(`🐦 Tú eres el pajarito azul y ${G.O.name || 'tu amiga'} el rosa. ¡A comer migas!`); }
  function leave() { // si salgo a medias, la otra persona lo sabe
    if (G?.on && G.wait) lobbyEdit(o => { delete o[G.on.code]; });
    else if (G?.on && !G.over) { try { api.store.db.doc(G.on.me).set({ name: api.me.name, sc: G.P[0].score, lv: 0, out: 1, left: 1, L: G.level, at: Date.now() }); } catch {} }
    unsubs.forEach(u => { try { u(); } catch {} }); unsubs = []; if (lobbyUn) { try { lobbyUn(); } catch {} lobbyUn = null; }
  }
  // sala de espera: una lista con las partidas que esperan a alguien. Se entra con un toque, sin escribir códigos
  const LOBBY = 'games/IBLOBBY', FRESH = 20 * 60e3;
  async function lobbyEdit(fn) { try { const s = await api.store.db.doc(LOBBY).get(); const d = s.exists ? s.data() : {}; const o = d.open || {}; for (const [c, g] of Object.entries(o)) if (Date.now() - g.at > FRESH) delete o[c]; fn(o); await api.store.db.doc(LOBBY).set({ open: o, at: Date.now() }); } catch {} }
  function watchLobby() {
    if (lobbyUn) { try { lobbyUn(); } catch {} }
    lobbyUn = api.store.db.doc(LOBBY).onSnapshot(s => { const el = box.querySelector('#ibLobby'); if (!el) return;
      const L = Object.entries((s.exists && s.data().open) || {}).filter(([, g]) => Date.now() - g.at < FRESH && g.a !== api.me.name).sort((x, y) => y[1].at - x[1].at);
      el.innerHTML = L.length ? L.map(([c, g]) => `<button class="btn lobbyb" data-lob="${c}"><span><b>🐦 ${esc(g.a)} te espera</b><small>${goalTxt(g.goal || {})}</small></span><em>¡Jugar!</em></button>`).join('')
        : '<p class="note" style="margin:0">Ahora no hay nadie esperando. Crea una partida y avisa a tu amiga: le saldrá aquí tu nombre y solo tendrá que tocarlo.</p>'; }, () => {});
  }
  function waitBox() { // mientras espero a que entre alguien
    const on = G.on, txt = `🐦 ¡Juega conmigo a IQbirds! Entra en IQMe → IQbirds → 🌍 Online y toca «${api.me.name} te espera». (Código: ${on.code}) ${URL_IQME}`;
    const E = document.createElement('div'); E.className = 'cwait';
    E.innerHTML = `<div class="cendc"><div class="mfin">🌍 PARTIDA ONLINE</div><div class="dots">🐦 • • •</div><h2>Esperando a tu amiga…</h2>
      <p>Cuando entre en <b>IQbirds → 🌍 Online</b> le saldrá <b>«${esc(api.me.name)} te espera»</b>: solo tiene que tocarlo.</p><p class="note">${goalTxt(on.goal)} · código <b style="letter-spacing:3px">${on.code}</b></p>
      <div class="acts" style="display:grid;gap:8px"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Avisar por WhatsApp</a><button class="btn ghost" data-a="cancel">Cancelar</button></div></div>`;
    box.querySelector('#ccS').appendChild(E);
  }
  async function create() {
    const code = code4(), id = 'games/IB' + code, goal = { t: sel.goal, mins: sel.mins, pts: sel.pts };
    try { await api.wait(api.store.db.doc(id).set({ kind: 'iqbirds', code, a: api.me.name, b: '', goal, at: Date.now() }), 'Creando la partida…'); } catch { return api.toast('No he podido crear la partida'); }
    lobbyEdit(o => { o[code] = { a: api.me.name, at: Date.now(), goal }; });
    if (lobbyUn) { try { lobbyUn(); } catch {} lobbyUn = null; }
    A(); start({ id, code, role: 'a', me: id + 'a', other: id + 'b', rival: '', goal }); send(); listen();
  }
  async function joinCode(code, msg) {
    const id = 'games/IB' + code;
    try { const s = await api.wait(api.store.db.doc(id).get(), 'Entrando…'); if (!s.exists || s.data().kind !== 'iqbirds') { msg('No encuentro esa partida'); return; }
      const d = s.data(); if (d.b && d.b !== api.me.name) { msg('Esa partida ya ha empezado con otra persona'); lobbyEdit(o => { delete o[code]; }); return; }
      d.b = api.me.name; d.go = Date.now(); await api.store.db.doc(id).set(d); lobbyEdit(o => { delete o[code]; });
      document.getElementById('modal')?.classList.add('hide'); if (lobbyUn) { try { lobbyUn(); } catch {} lobbyUn = null; }
      const goal = d.goal || { t: 't', mins: 3, pts: 2000 };
      A(); start({ id, code, role: 'b', me: id + 'b', other: id + 'a', rival: d.a, goal }); listen(); go();
      api.toast(goal.t === 't' ? `⏱ Contra reloj: ${goal.mins} min` : `🎯 Gana quien llegue antes a ${goal.pts} puntos`);
    } catch { msg('No he podido conectar'); }
  }
  function join() {
    api.modal(`<h2>Unirme con código</h2><label class="f">Código de 4 letras<input class="in" id="ibcode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="ibmsg"></div><div class="acts"><button class="btn" id="ibgo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('ibgo').onclick = () => joinCode(document.getElementById('ibcode').value.trim().toUpperCase(), t => { document.getElementById('ibmsg').textContent = t; });
  }
  function pause(on) { if (!G || G.over || G.on) return; G.paused = on; box.querySelector('.cpause')?.remove(); if (on) { const d = document.createElement('div'); d.className = 'cpause'; d.innerHTML = '<div>⏸ Pausa<small>Toca para seguir</small></div>'; d.onclick = () => pause(false); box.querySelector('#ccS').appendChild(d); } }

  /* ---------- controles: flechas de recreativa, deslizar y teclado ---------- */
  const press = (el, on) => { el.classList.toggle('on', on); const p = G?.P[+el.dataset.p]; if (on) { A(); sfx.down(); setWant(p, el.dataset.k, true); try { navigator.vibrate && navigator.vibrate(15); } catch {} } else { sfx.up(); try { navigator.vibrate && navigator.vibrate(6); } catch {} if (p && G && p.want === el.dataset.k) p.wantT = G.t + .35; } };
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
    const t = e.target.closest('[data-mode],[data-goal],[data-mins],[data-pts],[data-go],[data-a],[data-on],[data-lob]'); if (!t) return;
    const p2 = box.querySelector('#ccP2'); if (p2) sel.p2 = p2.value.trim().slice(0, 14) || 'Jugador 2';
    if (t.dataset.mode) { sel.mode = t.dataset.mode; api.sound('tap'); menu(); }
    else if (t.dataset.goal) { sel.goal = t.dataset.goal; api.sound('tap'); menu(); }
    else if (t.dataset.mins) { sel.mins = +t.dataset.mins; api.sound('tap'); menu(); }
    else if (t.dataset.pts) { sel.pts = +t.dataset.pts; api.sound('tap'); menu(); }
    else if ('go' in t.dataset) { A(); api.sound('star'); start(); }
    else if (t.dataset.on === 'new') { prog.sel = sel; api.setProg('comepanes', prog); create(); }
    else if (t.dataset.on === 'join') { prog.sel = sel; api.setProg('comepanes', prog); join(); }
    else if (t.dataset.a === 'pause') pause(!G?.paused);
    else if (t.dataset.a === 'turn2') { DUO.turn = 1; A(); api.sound('star'); start(); }
    else if (t.dataset.a === 'cancel') menu();
    else if (t.dataset.lob) { prog.sel = sel; api.setProg('comepanes', prog); joinCode(t.dataset.lob, m => api.toast(m)); }
  });
  const onVis = () => { if (document.visibilityState === 'hidden' && !G?.on) pause(true); }; document.addEventListener('visibilitychange', onVis);
  const onR = () => { if (G && cv) size(); }; addEventListener('resize', onR);
  menu();
  return { busy: () => !!(G && !G.over && G.P.some(p => p.score > 0)), unmount() { stop(); leave(); removeEventListener('keydown', kd); removeEventListener('resize', onR); document.removeEventListener('visibilitychange', onVis); try { ac && ac.close(); } catch {} } };
}
