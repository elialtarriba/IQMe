// IQMe · IQCARAS: adivina la cara escondida haciendo preguntas. Sola contra IQMe u online contra alguien (cada uno esconde una cara)
const LV = {
  facil: { t: 'Fácil', n: 0, txt: 'Todas las caras en el tablero' },
  medio: { t: 'Intermedio', n: 0, txt: 'Todas las caras en el tablero' },
  dificil: { t: 'Difícil', n: 0, txt: 'Todas las caras en el tablero' },
};
// Preguntas ya preparadas: el juego las contesta solo mirando la cara escondida
const QS = [
  { g: 'Persona', i: '👤', l: [
    ['¿Es un hombre o un niño?', 's', 'h'], ['¿Es una mujer o una niña?', 's', 'm'], ['¿Es un niño o una niña?', 'e', 'n'],
    ['¿Es joven?', 'e', 'j'], ['¿Es adulto/a?', 'e', 'a'], ['¿Es una persona mayor?', 'e', 'm']] },
  { g: 'Pelo', i: '💇', l: [
    ['¿Tiene el pelo castaño?', 'p', 'c'], ['¿Tiene el pelo negro?', 'p', 'n'], ['¿Tiene el pelo canoso o blanco?', 'p', 'g'], ['¿Es rubio/a?', 'p', 'r'],
    ['¿Es pelirrojo/a?', 'p', 'o'], ['¿Tiene el pelo rosa?', 'p', 'x'], ['¿Es calvo/a?', 'p', 'k'], ['¿Tiene el pelo rizado u ondulado?', 'f', 'R'],
    ['¿Tiene el pelo largo?', 'f', 'L'], ['¿Lleva trenzas?', 'f', 'T'], ['¿Lleva el pelo recogido (moño, coletas…)?', 'f', 'M'], ['¿Tiene el pelo corto?', 'f', 'J'], ['¿Tiene el pelo liso?', 'f', 'l'], ['¿Lleva algo en la cabeza?', 'f', 'C']] },
  { g: 'Cara', i: '👀', l: [
    ['¿Lleva gafas?', 'f', 'G'], ['¿Lleva pendientes?', 'f', 'P'], ['¿Lleva un piercing en la nariz?', 'f', 'N'], ['¿Tiene barba?', 'f', 'B'],
    ['¿Tiene bigote?', 'f', 'V'], ['¿Tiene pecas?', 'f', 'F'], ['¿Se le ven los dientes?', 'f', 'D'], ['¿Se le ve bien el color de los ojos?', 'f', 'o'], ['¿Tiene los ojos claros (azules, verdes, grises)?', 'f', 'O'], ['¿Tiene los ojos oscuros?', 'f', 'e'], ['¿Tiene arrugas?', 'f', 'Z'], ['¿Tiene la piel morena?', 'f', 'm'], ['¿Tiene la piel blanca?', 'f', 'b'], ['¿Lleva brackets?', 'f', 'A']] },
  { g: 'Ropa', i: '👕', l: [
    ['¿Lleva ropa verde?', 'r', 'v'], ['¿Lleva ropa azul?', 'r', 'a'], ['¿Lleva ropa roja o granate?', 'r', 'r'], ['¿Lleva ropa naranja?', 'r', 'n'],
    ['¿Lleva ropa marrón?', 'r', 'm'], ['¿Lleva ropa blanca o beige?', 'r', 'b'], ['¿Lleva ropa gris o negra?', 'r', 'g'], ['¿Lleva ropa rosa o lila?', 'r', 'l'],
    ['¿Lleva ropa amarilla?', 'r', 'y'], ['¿Lleva ropa con dibujos o rayas?', 'f', 'E'], ['¿Lleva camisa o polo con cuello?', 'f', 'u'], ['¿Lleva jersey de cuello alto?', 'f', 't'], ['¿Lleva collar o cadena?', 'f', 'c'], ['¿Lleva uniforme?', 'f', 'w']] },
  { g: 'Más', i: '✨', l: [
    ['¿Sonríe?', 'f', 'S'], ['¿Tiene flequillo?', 'f', 'Q'], ['¿Lleva sombrero o gorra?', 'f', 'H'], ['¿Lleva turbante o pañuelo en la cabeza?', 'f', 'W'],
    ['¿Tiene un puntito en la frente?', 'f', 'I'], ['¿Lleva aros grandes en las orejas?', 'f', 'K'], ['¿Lleva sudadera con capucha o capucha?', 'f', 'U'], ['¿Tiene la barba larga?', 'f', 'Y']] },
];
const QL = QS.flatMap(g => g.l); // índice global de cada pregunta
const parse = t => { let [s, e, p, r, f = ''] = t.split(' '); f = f === '-' ? '' : f; if (/[Oe]/.test(f)) f += 'o'; return { s, e, p, r, f }; }; // o = se le ve el color de los ojos
const answer = (face, q) => { const [, k, v] = QL[q], a = face.a; return k === 'f' || k === 'r' ? a[k].includes(v) : a[k] === v; }; // la ropa puede tener varios colores
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
const points = (q, w, h = 0) => Math.max(50, 1000 - q * 60 - w * 150 - h * 40); // una pista cuesta 100 (60 de pregunta + 40)

// instrucciones con caras de verdad (las fotos ya están cargadas al abrir el juego)
const HF = i => (window.IQCARAS || [])[i]?.i || '';
const hFace = (i, x, y, w = 40, out = false, ring = false) => `<g transform="translate(${x} ${y})"><clipPath id="hc${i}${x}${y}"><rect width="${w}" height="${w * 1.25}" rx="8"/></clipPath>${ring ? `<rect x="-4" y="-4" width="${w + 8}" height="${w * 1.25 + 8}" rx="11" fill="#f0a500"/>` : ''}<image href="${HF(i)}" width="${w}" height="${w * 1.25}" clip-path="url(#hc${i}${x}${y})" preserveAspectRatio="xMidYMid slice" opacity="${out ? .3 : 1}"/>${out ? `<path d="M4 4L${w - 4} ${w * 1.25 - 4}" stroke="#e8452c" stroke-width="5" stroke-linecap="round"/>` : ''}</g>`;
const chip = (x, y, w, t, fill = '#fff', col = '#333') => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="${fill}" stroke="#e0cfb4" stroke-width="2"/><text x="${x + w / 2}" y="${y + 20}" font-size="13" font-weight="800" text-anchor="middle" fill="${col}" font-family="sans-serif">${t}</text>`;
export const HELP = { title: 'IQCaras', steps: [
  { t: 'Una cara está escondida', d: 'En el tablero hay muchas caras. Una de ellas es la secreta (en «Yo sola», la esconde IQMe). Tu misión: descubrir cuál es.', img: `<svg viewBox="0 0 220 130"><rect x="4" y="6" width="212" height="118" rx="16" fill="#f3e6d3"/>${[2, 20, 12, 23].map((f, k) => hFace(f, 14 + k * 44, 22)).join('')}<rect x="190" y="22" width="22" height="50" rx="8" fill="#2b2238"/><text x="201" y="55" font-size="24" font-weight="900" text-anchor="middle" fill="#ffe14a" font-family="sans-serif">?</text><text x="110" y="105" font-size="15" font-weight="900" text-anchor="middle" fill="#7a5a32" font-family="sans-serif">¿Quién será? 🤔</text></svg>` },
  { t: 'Toca una pregunta', d: 'Abajo tienes las preguntas ya hechas, en 5 pestañas: 👤 Persona, 💇 Pelo, 👀 Cara, 👕 Ropa y ✨ Más. Tocas una y el juego contesta solo «Sí» o «No», mirando bien la cara escondida. Online, además, puedes escribir tu propia pregunta en la línea de abajo y tu rival te contesta a mano.', img: `<svg viewBox="0 0 220 130">${chip(18, 14, 42, '👤', '#0b4a5c', '#fff')}${chip(68, 14, 42, '💇')}${chip(118, 14, 42, '👀')}${chip(168, 14, 42, '👕')}${chip(40, 56, 140, '👆 ¿Lleva gafas?')}<rect x="70" y="94" width="80" height="30" rx="15" fill="#3fae4f"/><text x="110" y="114" font-size="15" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">✅ Sí</text></svg>` },
  { t: 'Tú tachas las que no encajan', d: 'Si la respuesta es «Sí, lleva gafas», eres tú quien tacha todas las caras SIN gafas: toca una cara una vez para tacharla (otra vez para recuperarla), o usa «✂️ Tachar varias». La máquina no tacha nada: ¡fíjate bien! Así cada vez quedan menos.', img: `<svg viewBox="0 0 220 130">${hFace(2, 12, 14, 44)}${hFace(20, 62, 14, 44, true)}${hFace(17, 112, 14, 44)}${hFace(12, 162, 14, 44, true)}<text x="110" y="100" font-size="14" font-weight="900" text-anchor="middle" fill="#3fae4f" font-family="sans-serif">👓 con gafas: se quedan</text><text x="110" y="120" font-size="14" font-weight="900" text-anchor="middle" fill="#e8452c" font-family="sans-serif">❌ sin gafas: tachadas</text></svg>` },
  { t: 'Mira de cerca', d: 'Toca dos veces seguidas una cara para verla en grande. Toca dos veces la foto grande y vuelve a su tamaño. Desliza el dedo (o usa las flechas ‹ ›) para pasar a la siguiente. Desde ahí también puedes tacharla o recuperarla.', img: `<svg viewBox="0 0 220 130">${hFace(33, 80, 8, 60)}<circle cx="40" cy="48" r="18" fill="#2b2238"/><text x="40" y="56" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">‹</text><circle cx="180" cy="48" r="18" fill="#2b2238"/><text x="180" y="56" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">›</text>${chip(40, 96, 66, '❌ Tachar')}${chip(114, 96, 72, '🎯 ¡Es esta!', '#0b4a5c', '#fff')}</svg>` },
  { t: '¡Es esta!', d: 'Cuando solo quede una (o lo tengas claro), tócala dos veces y pulsa «🎯 ¡Es esta!». Si aciertas, ¡fuegos artificiales! Si no, se tacha y pierdes puntos.', img: `<svg viewBox="0 0 220 130">${hFace(17, 82, 10, 56, false, true)}<text x="110" y="108" font-size="22" text-anchor="middle">🎉 🎯 🎉</text></svg>` },
  { t: 'Los puntos', d: 'Empiezas con 1000 puntos. Cada pregunta resta 60 y cada vez que dices una cara que no es, resta 150. ¡Cuantas menos preguntas, más puntos! ¿Atascada? «💡 Pista» te da una buena pregunta ya contestada (resta 100). «🏳️ Me rindo» te enseña cuál era. Truco: pregunta cosas que tengan más o menos la mitad de las caras.', img: `<svg viewBox="0 0 220 130"><text x="110" y="44" font-size="30" font-weight="900" text-anchor="middle" fill="#b77a00" font-family="sans-serif">⭐ 1000</text>${chip(14, 64, 92, '❓ −60')}${chip(114, 64, 92, '❌ −150')}<text x="110" y="120" font-size="13" font-weight="800" text-anchor="middle" fill="#7a5a32" font-family="sans-serif">menos preguntas = más puntos</text></svg>` },
  { t: 'Online con alguien', d: 'Una crea la partida y le da el código de 4 letras a la otra. Cada una escoge su cara secreta tocando una cara del tablero. Os turnáis: podéis usar las preguntas preparadas o escribir una pregunta a mano (la otra contesta Sí, No o lo que quiera escribir). Arriba pone «👉 ¡Te toca!». Las dos veis todas las preguntas y respuestas. ¡Quien acierte primero gana!', img: `<svg viewBox="0 0 220 130">${hFace(20, 20, 16, 48, false, true)}${hFace(0, 152, 16, 48, false, true)}<text x="110" y="52" font-size="26" text-anchor="middle">🔁</text><rect x="46" y="94" width="128" height="28" rx="14" fill="#3fae4f"/><text x="110" y="113" font-size="13" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">👉 ¡Te toca!</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .cf{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 12px calc(14px + env(safe-area-inset-bottom));-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .cf .menu{width:min(520px,100%);display:grid;gap:12px}
  .cf .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .cf .opt h3{font-size:19px;margin:0}.cf .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .cf .seg{display:flex;gap:8px;flex-wrap:wrap}.cf .seg .btn{flex:1}
  .cf .seg .btn.on{background:var(--acc);color:var(--onacc)}.cf .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .cf .seg .btn[data-lv]{flex-direction:column;gap:0;line-height:1.15}.cf .seg .btn small{font-size:12px;opacity:.8}
  .cfgal{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 10px;-webkit-overflow-scrolling:touch}
  .cfgal img{flex:none;width:96px;height:120px;border-radius:16px;object-fit:cover;scroll-snap-align:start;box-shadow:0 4px 10px #0002;cursor:pointer;background:#eee}
  .cf .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cf .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.cf .recs b{display:block;font:800 18px var(--fh);color:var(--acc)}.cf .recs small{font-weight:800;color:var(--soft);font-size:12px}
  .cf.playing{overflow:hidden;gap:7px}
  .cf .top{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;align-items:center}
  .cf .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 11px;font-weight:800;font-size:14px;white-space:nowrap}
  .cf .pill.clk{background:var(--acc);color:var(--onacc);border-color:transparent}
  .cf .pill.pts{background:#fff1c9;border-color:#e3bd5c;color:#6b5420}
  .cfinfo{width:min(620px,100%);display:grid;gap:6px}
  .cflast{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:7px 12px;display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px;min-height:42px}
  .cflast .q{flex:1}.cflast .a{padding:3px 12px;border-radius:99px;color:#fff;font-weight:900;flex:none}
  .cflast .a.si{background:#3fae4f}.cflast .a.no{background:#e8452c}.cflast.pop{animation:cfPop .4s}
  @keyframes cfPop{40%{transform:scale(1.04)}}
  .cfturn{border-radius:14px;padding:7px 12px;font-weight:900;text-align:center;font-size:15px}
  .cfturn.me{background:#3fae4f;color:#fff;animation:cfGlow 1.4s ease-in-out infinite alternate}.cfturn.wait{background:var(--bg2);color:var(--soft)}
  @keyframes cfGlow{to{box-shadow:0 0 0 4px #3fae4f55}}
  .cfrow{display:flex;gap:6px}.cfrow .btn{flex:1;min-height:40px;font-size:14px}.cfrow .btn.on{background:var(--acc);color:var(--onacc)}
  .cfhint{text-align:center;font-weight:800;font-size:13px;color:var(--soft)}
  .cfb.multi{touch-action:pan-y}
  .cfb{width:min(620px,100%);flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--cw,64px),1fr));grid-auto-rows:max-content;gap:6px;align-content:start;-webkit-overflow-scrolling:touch;padding:6px;background:linear-gradient(#f6ead7,#ecd9bd);border-radius:20px;box-shadow:inset 0 0 0 3px #d9bf98}
  .cfc{position:relative;height:0;padding-bottom:125%;border-radius:12px;overflow:hidden;background:#ddd;box-shadow:0 2px 5px #0003;cursor:pointer;transition:transform .35s,opacity .35s,filter .35s}
  .cfc{background-size:100% 100%;background-position:center;background-repeat:no-repeat;background-color:#f1ece4}
  .cfc.out{opacity:.28;filter:grayscale(1);transform:scale(.92)}
  .cfc.out::after{content:'';position:absolute;inset:0;background:linear-gradient(45deg,transparent 46%,#e8452c 46%,#e8452c 54%,transparent 54%)}
  .cfc{touch-action:manipulation}.cfc.ans{opacity:1;filter:none;transform:scale(1.06);box-shadow:0 0 0 4px #3fae4f,0 4px 12px #0005;z-index:1}.cfc.ans::after{display:none}
  .cfc.mine{box-shadow:0 0 0 3px #f0a500,0 2px 5px #0003}
  .cfq{width:min(620px,100%);background:var(--card);border:2px solid var(--line);border-radius:20px;padding:8px;box-shadow:var(--sh);display:grid;gap:7px;flex:none}
  .cftabs{display:flex;gap:6px}.cftabs button{flex:1;border:0;border-radius:12px;padding:7px 4px;font:800 14px var(--fb);background:var(--bg2);color:var(--ink)}
  .cftabs button.on{background:var(--acc);color:var(--onacc)}
  .cfchips{display:flex;gap:6px;overflow-x:auto;padding-bottom:3px;-webkit-overflow-scrolling:touch}
  .cfchips button{flex:none;border:2px solid var(--line);background:var(--bg);border-radius:14px;padding:8px 11px;font:700 14px var(--fb);color:var(--ink);max-width:190px;white-space:normal;text-align:left;line-height:1.15}
  .cfchips button:active{transform:scale(.95)}
  .cfchips button.done{opacity:.55;border-style:dashed}.cfchips button.done b{color:var(--acc)}
  .cfchips button:disabled{opacity:.4}
  .cfman{display:flex;gap:6px}.cfman input,.cfans input{flex:1;min-width:0;border:2px solid var(--line);border-radius:14px;padding:9px 11px;font:700 15px var(--fb);background:var(--bg);color:var(--ink);-webkit-user-select:text;user-select:text}
  .cfman .btn,.cfans .btn{min-height:42px;font-size:14px}
  .cfans{background:#fff4d6;border:3px solid #f0a500;border-radius:18px;padding:9px;display:grid;gap:7px;animation:cfGlow2 1.2s ease-in-out infinite alternate}
  @keyframes cfGlow2{to{box-shadow:0 0 0 5px #f0a50055}}
  .cfans .hd{display:flex;gap:9px;align-items:center;font-weight:800}.cfans .hd img{width:46px;height:58px;object-fit:cover;border-radius:10px;box-shadow:0 0 0 2px #f0a500;flex:none}
  .cfans .qq{font:800 17px var(--fh)}.cfans .cfrow .btn{flex:1}
  .cflast .a.mx,.cflog .mx b{background:#6b5bd2}.cflast .a.wt,.cflog .wt b{background:#999}
  .cfz{position:fixed;inset:0;z-index:900;background:#120d18ee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;animation:cfIn .2s}
  @keyframes cfIn{from{opacity:0}}
  .cfz img{max-width:min(92vw,440px);max-height:62vh;border-radius:22px;box-shadow:0 10px 40px #000a;touch-action:pan-y}
  .cfz .nav{display:flex;gap:10px;align-items:center;color:#fff;font-weight:800}
  .cfz .nav button{width:52px;height:52px;border-radius:50%;border:0;background:#ffffff22;color:#fff;font-size:24px}
  .cfz .acts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
  .cfz .x{position:absolute;top:calc(10px + env(safe-area-inset-top));right:12px;width:46px;height:46px;border-radius:50%;border:0;background:#ffffff22;color:#fff;font-size:22px}
  .cflog{max-height:46vh;overflow:auto;display:grid;gap:5px;text-align:left}
  .cflog div{background:var(--bg);border-radius:12px;padding:6px 10px;font-size:14.5px;display:flex;gap:8px;align-items:center}
  .cflog div b{margin-left:auto;padding:1px 9px;border-radius:99px;color:#fff;font-size:13px}.cflog .si b{background:#3fae4f}.cflog .no b{background:#e8452c}
  .cflog .who{font-weight:800;color:var(--acc);flex:none}
  .cfw{text-align:center}.cfw .big{font:800 50px/1 var(--fh);color:var(--acc);margin:6px 0 2px}
  .cfw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0;color:#6b5420}
  .cfw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.cfw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.cfw .st b{display:block;font:800 21px var(--fh);color:var(--acc)}.cfw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .cfw .face{width:130px;height:162px;object-fit:cover;border-radius:20px;box-shadow:0 0 0 4px #f0a500,0 8px 20px #0004;margin:6px auto;display:block;animation:cfFace .7s cubic-bezier(.3,1.6,.5,1)}
  @keyframes cfFace{from{transform:scale(.3) rotate(-12deg);opacity:0}}
  .cfw .faces{display:flex;gap:12px;justify-content:center}.cfw .faces small{display:block;font-weight:800;color:var(--soft)}.cfw .faces .face{width:100px;height:125px}
  .cfw .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .cf .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="cf" id="cf"></div>`;
  const box = root.querySelector('#cf'), esc = api.esc, cloud = api.store.cloud;
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;
  let F = [], prog = { best: {}, n: {} }, sel = { lv: 'facil', auto: false }, G = null, tick = null, unsubs = [], tab = 0, zoom = null, multi = false;
  const loadFaces = () => { F = (window.IQCARAS || []).map((x, i) => ({ i, img: x.i, a: parse(x.t) })); };
  loadFaces();
  (async () => { const p = await api.getProg('caras'); if (p) { prog = Object.assign({ best: {}, n: {} }, p); if (p.sel) sel = Object.assign(sel, p.sel, { auto: false }); } if (box.querySelector('.menu')) menu(); })();
  if (!F.length) { const w = setInterval(() => { if (window.IQCARAS) { clearInterval(w); loadFaces(); if (box.querySelector('.menu')) menu(); } }, 300); unsubs.push(() => clearInterval(w)); }
  function cleanup() { clearInterval(tick); tick = null; unsubs.forEach(u => { try { u(); } catch {} }); unsubs = []; closeZoom(); }
  const sample = lv => { const n = LV[lv].n || F.length, a = F.map(f => f.i); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };

  /* ---------- menú con galería ---------- */
  function menu() {
    cleanup(); G = null; api.clearReport(); box.classList.remove('playing');
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🧑‍🤝‍🧑 Las caras <small style="color:var(--soft);font-size:14px">(${F.length})</small></h3><p>Desliza para verlas todas. Toca una para verla en grande.</p><div class="cfgal">${F.map(f => `<img src="${f.img}" data-gal="${f.i}" loading="lazy" alt="">`).join('') || '<p class="note">Cargando caras…</p>'}</div></div>
      <div class="opt"><h3>🎯 Nivel</h3><div class="seg">${Object.entries(LV).map(([k, v]) => `<button class="btn sm ${sel.lv === k ? 'on' : ''}" data-lv="${k}">${v.t}<small>${v.n || F.length} caras</small></button>`).join('')}</div></div>
      <div class="opt"><h3>⏱ Yo sola, contra IQMe</h3><p>IQMe esconde una cara. ¿Con cuántas preguntas la descubres?</p><button class="btn" data-m="solo" ${F.length ? '' : 'disabled'}>Jugar</button></div>
      <div class="opt"><h3>🌍 Online con alguien</h3><p>${cloud ? 'Cada una esconde una cara para la otra y os turnáis para preguntar. Las dos veis todas las preguntas y respuestas. ¡Quien acierte primero gana!' : '📶 Para jugar online hace falta internet.'}</p><div class="seg"><button class="btn sm" data-m="new" ${cloud && F.length ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-m="join" ${cloud && F.length ? '' : 'disabled'}>Unirme con código</button></div></div>
      <div class="opt"><h3>🏆 Mis mejores partidas</h3><div class="recs">${Object.entries(LV).map(([k, v]) => { const b = prog.best[k]; return `<div><b>${b ? b.p : '—'}</b><small>${v.t}${b ? ` · ${b.q} preg.` : ''}</small></div>`; }).join('')}</div></div></div>`;
  }

  /* ---------- ver una cara en grande (con flechas y deslizar) ---------- */
  function closeZoom() { zoom?.el.remove(); zoom = null; }
  function openZoom(list, k, inGame) {
    closeZoom(); const el = document.createElement('div'); el.className = 'cfz'; document.body.appendChild(el); zoom = { el, list, k, inGame };
    let sx = null; el.addEventListener('pointerdown', e => { if (e.target.tagName === 'IMG') sx = e.clientX; });
    let swiped = false; el.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; swiped = Math.abs(dx) > 10; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); });
    const step = d => { zoom.k = (zoom.k + d + zoom.list.length) % zoom.list.length; api.sound('tap'); draw(); };
    const draw = () => {
      const idx = zoom.list[zoom.k], out = G?.out.has(idx), canPlay = inGame && G && !G.over;
      const pick = canPlay && G.mode === 'online' && G.sec < 0, guess = canPlay && !pick && (G.mode === 'solo' || myTurn());
      el.innerHTML = `<button class="x" data-z="x">✕</button><img src="${F[idx].img}" alt="">
        <div class="nav"><button data-z="p">‹</button><span>${zoom.k + 1} / ${zoom.list.length}</span><button data-z="n">›</button></div>
        ${pick ? `<div class="acts"><button class="btn" data-z="pick">🤫 Esta es mi cara secreta</button></div>` : canPlay ? `<div class="acts">
          <button class="btn ghost" data-z="out">${out ? '↩ Recuperar' : '❌ Tachar'}</button>
          <button class="btn" data-z="go" ${guess ? '' : 'disabled'}>🎯 ¡Es esta!</button></div>${!guess && G.mode === 'online' ? '<p style="color:#fff;margin:0;font-weight:700">Espera tu turno para decir «¡Es esta!»</p>' : ''}` : ''}`;
    };
    el.onclick = e => { const z = e.target.closest('[data-z]')?.dataset.z; if (!z && e.target.tagName === 'IMG') { e.preventDefault(); e.stopPropagation(); if (swiped) { swiped = false; return; } const now = Date.now(); if (now - (zoom.lt || 0) < 350) return closeZoom(); zoom.lt = now; return; } if (!z && e.target === el) return closeZoom(); const idx = zoom.list[zoom.k];
      if (z === 'x') closeZoom(); else if (z === 'p') step(-1); else if (z === 'n') step(1);
      else if (z === 'out') { toggleOut(idx); draw(); }
      else if (z === 'go') { closeZoom(); guessFace(idx); }
      else if (z === 'pick') { closeZoom(); pickSecret(idx); } };
    zoom.draw = draw; draw();
  }

  /* ---------- partida ---------- */
  function start(mode, extra = {}) {
    cleanup(); api.clearReport(); multi = false;
    const lv = extra.lv || sel.lv;
    G = Object.assign({ mode, lv, L: LV[lv], ids: extra.ids || sample(lv), out: new Set(), asked: [], wrong: 0, t0: 0, secs: 0, over: false, win: false, sec: -1, rival: '', opp: null, n: 0, man: [], ans: [], hints: 0, reveal: -1 }, extra);
    if (mode === 'solo') G.sec = G.ids[Math.random() * G.ids.length | 0];
    G.target = mode === 'solo' ? G.sec : -1; // la cara que tengo que adivinar (online: la del rival)
    build(); if (mode === 'solo') startClock();
    if (mode === 'online') setTimeout(() => G && G.sec < 0 && api.toast('Primero elige tu cara secreta: toca una cara del tablero'), 400);
  }
  const clockTxt = () => mmss(G.t0 ? (G.over ? G.secs : (Date.now() - G.t0) / 1000) : 0);
  function startClock() { if (G.t0) return; G.t0 = Date.now(); clearInterval(tick); tick = setInterval(() => { const c = box.querySelector('.clk'); if (c) c.textContent = '⏱ ' + clockTxt(); }, 500); }
  const left = () => G.ids.filter(i => !G.out.has(i)).length;
  const oppLog = () => (G.opp?.log || '').split(',').filter(Boolean).map(x => { if (x[0] === 'm') return { m: +x.slice(1) }; const [q, a, h] = x.split(':'); return { q: +q, a: a === '1', h: h === 'h' }; });
  // preguntas escritas a mano (online): {m: n}. mine = la he hecho yo
  const qTxt = (x, mine) => x.m != null ? '✍️ «' + esc(((mine ? G.man : G.opp?.man) || [])[x.m] || '') + '»' : (x.h ? '💡 ' : '') + QL[x.q][0];
  const aTxt = (x, mine) => x.m != null ? ((mine ? G.opp?.ans : G.ans) || [])[x.m] : (x.a ? 'Sí' : 'No');
  const aCls = t => t == null ? 'wt' : t === 'Sí' ? 'si' : t === 'No' ? 'no' : 'mx';
  const aShow = t => t == null ? '⏳ …' : esc(t);
  const owe = () => G.mode === 'online' && (G.opp?.man || []).length > G.ans.length; // me han preguntado a mano y aún no he contestado
  const keep = fn => { const v = {}, f = document.activeElement?.id; ['cfManT', 'cfAnsT'].forEach(id => { const el = box.querySelector('#' + id); if (el) v[id] = el.value; }); fn(); Object.entries(v).forEach(([id, t]) => { const el = box.querySelector('#' + id); if (el) el.value = t; }); if (f) box.querySelector('#' + f)?.focus(); };
  function myTurn() { if (G.mode !== 'online') return true; const o = G.opp; if (!o || G.sec < 0 || !(o.sec >= 0) || G.over) return false; return G.host ? G.n === (o.n || 0) : G.n < (o.n || 0); }
  function build() {
    const cw = G.ids.length > 60 ? 54 : G.ids.length > 30 ? 62 : 74;
    box.classList.add('playing');
    box.innerHTML = `<div class="top" id="cfTop"></div><div class="cfinfo" id="cfInfo"></div>
      <div class="cfb ${multi ? 'multi' : ''}" style="--cw:${cw}px">${G.ids.map(i => `<div class="cfc" data-f="${i}" style="background-image:url(${F[i].img})"></div>`).join('')}</div>
      <div class="cfq" id="cfQ"></div>`;
    paint();
  }
  function paint() { if (G) keep(paint0); }
  function paint0() {
    if (!G) return; const online = G.mode === 'online', score = points(G.asked.length, G.wrong, G.hints);
    box.querySelector('#cfTop').innerHTML = `<span class="pill">🎯 ${G.L.t}</span>${online ? '' : `<span class="pill clk">⏱ ${clockTxt()}</span>`}<span class="pill">❓ ${G.asked.length} pregunta${G.asked.length === 1 ? '' : 's'}</span><span class="pill">🧑 Quedan ${left()}</span><span class="pill pts">⭐ ${score}</span>`;
    const last = G.asked.at(-1), info = [];
    if (online) {
      const o = G.opp;
      if (G.sec < 0) info.push(`<div class="cfturn me">🤫 Toca una cara y elígela como tu cara secreta</div>`);
      else if (!o || !G.rival) info.push(`<div class="cfturn wait">⏳ Esperando a tu rival… Código <b>${esc(G.code)}</b></div>`);
      else if (!(o.sec >= 0)) info.push(`<div class="cfturn wait">⏳ ${esc(G.rival)} está eligiendo su cara secreta…</div>`);
      else if (!G.over && owe()) { const k = G.ans.length; info.push(`<div class="cfans"><div class="hd"><img src="${F[G.sec].img}" alt=""><span>✍️ <b>${esc(G.rival)}</b> te pregunta sobre tu cara:<div class="qq">«${esc(G.opp.man[k])}»</div></span></div>
        <div class="cfrow"><button class="btn sm" data-ans="Sí">✅ Sí</button><button class="btn sm" data-ans="No">❌ No</button><button class="btn ghost sm" data-ans="No lo sé">🤷 No sé</button></div>
        <div class="cfman"><input id="cfAnsT" maxlength="80" placeholder="…o escribe tu respuesta" enterkeyhint="send"><button class="btn sm" data-a="ansT">Enviar</button></div></div>`); }
      else if (!G.over) info.push(myTurn() ? `<div class="cfturn me">👉 ¡Te toca! Haz una pregunta o di «¡Es esta!»</div>` : `<div class="cfturn wait">⏳ Le toca a ${esc(G.rival)}</div>`);
      const ol = oppLog().at(-1);
      if (ol && !(ol.m != null && owe())) { const t = aTxt(ol, false); info.push(`<div class="cflast"><span class="q">🙋 <b>${esc(G.rival)}</b>: ${qTxt(ol, false)}</span><span class="a ${aCls(t)}">${aShow(t)}</span></div>`); }
    }
    if (last) { const t = aTxt(last, true); info.push(`<div class="cflast ${G.justNow ? 'pop' : ''}"><span class="q">${online ? '🙋 <b>Tú</b>: ' : ''}${qTxt(last, true)}</span><span class="a ${aCls(t)}">${t === 'Sí' ? '✅ Sí' : t === 'No' ? '❌ No' : aShow(t)}</span></div>`); }
    else if (!online) info.push(`<div class="cflast"><span class="q">🤔 IQMe ha escondido una cara. ¡Haz tu primera pregunta!</span></div>`);
    info.push(`<div class="cfhint">↕ Desliza para ver las ${G.ids.length} caras · ${multi ? 'arrastra el dedo de lado para tachar varias' : 'toca una para verla en grande'}</div>`);
    info.push(`<div class="cfrow"><button class="btn ghost sm" data-a="log">📜 Preguntas</button><button class="btn ghost sm ${multi ? 'on' : ''}" data-a="multi">✂️ ${multi ? 'Tachando…' : 'Tachar varias'}</button>${online && G.sec >= 0 ? '<button class="btn ghost sm" data-a="mine">🤫 Mi cara</button>' : ''}<button class="btn ghost sm" data-a="${online ? 'quit' : 'menu'}">${online ? '🏳️ Salir' : 'Menú'}</button></div>`);
    box.querySelector('#cfInfo').innerHTML = info.join(''); G.justNow = false;
    box.querySelectorAll('.cfc').forEach(c => { const i = +c.dataset.f; c.classList.toggle('out', G.out.has(i)); c.classList.toggle('mine', i === G.sec && online); c.classList.toggle('ans', i === G.reveal); });
    const can = !G.over && (G.mode === 'solo' || (myTurn() && !owe())), done = new Map(G.asked.filter(x => x.m == null).map(x => [x.q, x.a]));
    let base = 0; for (let t = 0; t < tab; t++) base += QS[t].l.length;
    box.querySelector('#cfQ').innerHTML = G.over ? `<div class="cfrow"><button class="btn" data-a="again">🔁 Otra partida</button></div>` : `<div class="cfrow"><button class="btn ghost sm" data-a="hint" ${can ? '' : 'disabled'}>💡 Pista <small>(−100)</small></button><button class="btn ghost sm" data-a="giveup" ${online && !(G.opp?.sec >= 0) ? 'disabled' : ''}>🏳️ Me rindo</button></div><div class="cftabs">${QS.map((g, t) => `<button class="${t === tab ? 'on' : ''}" data-tab="${t}">${g.i} ${g.g}</button>`).join('')}</div>
      <div class="cfchips">${QS[tab].l.map((q, j) => { const k = base + j, d = done.has(k); return `<button data-q="${k}" ${can && !d ? '' : 'disabled'} class="${d ? 'done' : ''}">${q[0]}${d ? ` <b>${done.get(k) ? 'Sí' : 'No'}</b>` : ''}</button>`; }).join('')}</div>
      ${online ? `<div class="cfman"><input id="cfManT" maxlength="100" placeholder="✍️ O escribe tu propia pregunta…" enterkeyhint="send" ${can ? '' : 'disabled'}><button class="btn sm" data-a="manQ" ${can ? '' : 'disabled'}>Preguntar</button></div>` : ''}`;
  }
  function ask(q, hint) {
    if (!G || G.over || G.asked.some(x => x.m == null && x.q === q)) return;
    if (G.mode === 'online' && !myTurn()) return api.toast('Espera tu turno');
    if (owe()) return api.toast('Primero contesta la pregunta de ' + G.rival);
    const target = G.mode === 'solo' ? G.sec : G.opp.sec, a = answer(F[target], q);
    G.asked.push(hint ? { q, a, h: true } : { q, a }); if (hint) G.hints++; G.justNow = true; api.sound(a ? 'star' : 'tap');
    // la máquina solo contesta: las caras las tacha la jugadora
    if (G.mode === 'online') { G.n++; send(); }
    paint();
  }
  /* ---------- pista: la pregunta que mejor parte las caras que quedan, ya contestada ---------- */
  function hint() {
    if (!G || G.over) return; if (G.mode === 'online' && !myTurn()) return api.toast('Espera tu turno'); if (owe()) return api.toast('Primero contesta la pregunta de ' + G.rival);
    const target = G.mode === 'solo' ? G.sec : G.opp.sec;
    if (G.out.has(target)) return api.modal(`<div class="cfw"><h2>💡 Pista</h2><p>¡Ojo! Has tachado la cara buena sin querer. Revisa las caras tachadas 🔎</p><div class="acts"><button class="btn" data-close>Vale</button></div></div>`);
    const pre = G.asked.filter(x => x.m == null), asked = new Set(pre.map(x => x.q)), live = G.ids.filter(i => pre.every(x => answer(F[i], x.q) === x.a)); // caras que encajan con lo ya contestado
    if (live.length <= 1) return api.toast('💡 Con lo que ya sabes solo encaja una cara: busca la que cumple todo, tócala dos veces y di «¡Es esta!»');
    let best = -1, bd = 1e9;
    QL.forEach((_, q) => { if (asked.has(q)) return; const y = live.filter(i => answer(F[i], q)).length; if (!y || y === live.length) return; const d = Math.abs(live.length - 2 * y); if (d < bd) { bd = d; best = q; } });
    if (best < 0) return api.toast('💡 Con las preguntas que hay ya no se puede separar más: ¡prueba a decir una cara!');
    ask(best, true); api.toast('💡 Pista: ' + QL[best][0] + ' → ' + (answer(F[target], best) ? 'Sí' : 'No'));
  }
  /* ---------- me rindo: te enseña cuál era ---------- */
  function giveUp() {
    if (!G || G.over) return;
    api.modal(`<div style="text-align:center"><h2>🏳️ ¿Te rindes?</h2><p class="note">Te enseñaré cuál era la cara${G.mode === 'online' ? ` y ${esc(G.rival)} ganará la partida` : ''}.</p><div class="acts"><button class="btn" data-close>Sigo jugando</button><button class="btn ghost" data-close id="cfGU">Me rindo</button></div></div>`);
    document.getElementById('cfGU').onclick = () => {
      if (!G || G.over) return; const target = G.mode === 'solo' ? G.sec : G.opp.sec;
      G.over = true; G.gu = true; G.reveal = target; G.secs = G.t0 ? (Date.now() - G.t0) / 1000 : 0; clearInterval(tick);
      if (G.mode === 'online') send(); paint(); report('giveup'); api.sound('lose');
      box.querySelector(`.cfc[data-f="${target}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      setTimeout(() => { api.modal(`<div class="cfw"><h2>🏳️ Era esta</h2>${faceImg(target)}<p>${G.mode === 'online' ? `La cara secreta de <b>${esc(G.rival)}</b>.` : 'La cara que había escondido IQMe.'} Llevabas ${G.asked.length} pregunta${G.asked.length === 1 ? '' : 's'}.</p>
        <p class="note">La tienes marcada en verde en el tablero.</p><div class="acts">${G.mode === 'online' ? '<button class="btn" data-close data-re>🔁 Revancha</button>' : '<button class="btn" data-close>Ver el tablero</button>'}</div></div>`); hookRe(); }, 500);
    };
  }
  function rivalGaveUp() {
    if (!G || G.over) return; G.over = true; G.win = true; G.rgu = true; G.reveal = G.opp.sec; clearInterval(tick); G.secs = G.t0 ? (Date.now() - G.t0) / 1000 : 0; send(); paint();
    report('win'); api.sound('win'); api.cheer('win', `${G.rival} se ha rendido`);
    setTimeout(() => { api.modal(`<div class="cfw"><div class="ribbon">🏆 ¡Has ganado!</div><p>🏳️ <b>${esc(G.rival)}</b> se ha rendido. Esta era su cara:</p>
      <div class="faces"><div>${faceImg(G.opp.sec)}<small>la de ${esc(G.rival)}</small></div><div>${faceImg(G.sec)}<small>la tuya</small></div></div>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div></div>`); hookRe(); }, 600);
  }
  function askMan() {
    const el = box.querySelector('#cfManT'), t = (el?.value || '').trim().replace(/\s+/g, ' ').slice(0, 100);
    if (!G || G.over || G.mode !== 'online') return; if (!myTurn()) return api.toast('Espera tu turno'); if (owe()) return api.toast('Primero contesta la pregunta de ' + G.rival);
    if (t.length < 3) return api.toast('Escribe tu pregunta en la línea');
    el.value = ''; el.blur(); G.man.push(t); G.asked.push({ m: G.man.length - 1 }); G.justNow = true; G.n++; api.sound('pick'); send(); paint();
    api.toast(`✍️ Pregunta enviada. ${G.rival} te contestará a mano`);
  }
  function answerMan(t) {
    t = String(t || '').trim().replace(/\s+/g, ' ').slice(0, 80); if (!G || !owe()) return; if (!t) return api.toast('Escribe tu respuesta o toca Sí / No');
    G.ans.push(t); api.sound('tap'); send(); paint();
  }
  function toggleOut(i) { if (!G || G.over) return; G.out.has(i) ? G.out.delete(i) : G.out.add(i); api.sound('tap'); paint(); }
  function guessFace(i) {
    if (!G || G.over) return; if (G.mode === 'online' && !myTurn()) return api.toast('Espera tu turno'); if (owe()) return api.toast('Primero contesta la pregunta de ' + G.rival);
    const target = G.mode === 'solo' ? G.sec : G.opp.sec;
    if (i === target) { G.over = true; G.win = true; G.secs = G.t0 ? (Date.now() - G.t0) / 1000 : 0; clearInterval(tick); if (G.mode === 'online') send(); paint(); return ganar(); }
    G.wrong++; G.out.add(i); api.sound('bump'); api.toast('❌ ¡No es esa! −150 puntos');
    if (G.mode === 'online') { G.n++; G.bad = (G.bad ? G.bad + ',' : '') + i; send(); }
    paint();
  }

  /* ---------- final ---------- */
  function report(outcome) {
    api.finish({ game: 'caras', mode: G.mode, lv: G.lv, level: G.L.t, faces: G.ids.length, qs: G.asked.length, wrong: G.wrong, pts: outcome === 'win' ? points(G.asked.length, G.wrong, G.hints) : 0, hints: G.hints, rgu: !!G.rgu, secs: Math.round(G.secs), outcome, opponent: G.rival || '', rqs: oppLog().length, record: !!G.record, prev: G.prev || 0 });
  }
  const faceImg = i => `<img class="face" src="${F[i].img}" alt="">`;
  function ganar() {
    const pts = points(G.asked.length, G.wrong, G.hints), q = G.asked.length;
    if (G.mode === 'solo') {
      const p = prog.best[G.lv], better = !p || pts > p.p; G.record = better && !!p; G.prev = p ? p.p : 0;
      if (better) prog.best[G.lv] = { p: pts, q, s: Math.round(G.secs) }; prog.n[G.lv] = (prog.n[G.lv] || 0) + 1; prog.sel = sel; api.setProg('caras', prog);
      report('win'); api.sound('win'); api.cheer('win', '¡La has encontrado!');
      const txt = `🕵️‍♀️ ¡He descubierto la cara escondida en IQCaras (${G.L.t}) de IQMe con ${q} preguntas y ${pts} puntos! ¿Lo mejoras? ${URL_IQME}`;
      return setTimeout(() => api.modal(`<div class="cfw"><h2>🎉 ¡Era esta! 🎉</h2>${faceImg(G.sec)}<div class="big">${pts} <small style="font-size:20px">puntos</small></div>
        ${better ? `<div class="rec">🏆 ${p ? `¡Nuevo récord! Antes: ${p.p} puntos` : '¡Tu primer récord en este nivel!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord en ${G.L.t}: <b>${p.p} puntos</b></p>`}
        <div class="st"><div><b>${q}</b><small>preguntas</small></div><div><b>${G.wrong}</b><small>fallos</small></div><div><b>${mmss(G.secs)}</b><small>tiempo</small></div></div>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Enviar por WhatsApp</a></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`), 900);
    }
    report('win'); api.sound('win'); api.cheer('win', `¡Has ganado a ${G.rival}!`);
    const txt = `🏆 ¡He ganado a ${G.rival} a IQCaras en IQMe! Adiviné su cara con ${q} preguntas. ${URL_IQME}`;
    setTimeout(() => { api.modal(`<div class="cfw"><div class="ribbon">🏆 ¡Has ganado!</div><p>🎉 ¡Felicidades, <b>${esc(api.me.name)}</b>! Has descubierto la cara de <b>${esc(G.rival)}</b>.</p>
      <div class="faces"><div>${faceImg(G.opp.sec)}<small>la de ${esc(G.rival)}</small></div><div>${faceImg(G.sec)}<small>la tuya</small></div></div>
      <div class="st"><div><b>${q}</b><small>tus preguntas</small></div><div><b>${pts}</b><small>puntos</small></div><div><b>${oppLog().length}</b><small>preguntas de ${esc(G.rival)}</small></div></div>
      <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Presumir por WhatsApp</a></div>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`); hookRe(); }, 900);
  }
  function perder() {
    if (G.lost) return; G.lost = true; G.over = true; paint();
    report('lose'); api.sound('lose'); api.cheer('lose', `${G.rival} ha acertado antes`);
    setTimeout(() => { api.modal(`<div class="cfw"><h2>Otra vez será 💪</h2><p><b>${esc(G.rival)}</b> ha adivinado tu cara con ${oppLog().length} preguntas.</p>
      <div class="faces"><div>${faceImg(G.opp.sec)}<small>la de ${esc(G.rival)}</small></div><div>${faceImg(G.sec)}<small>la tuya</small></div></div>
      <p class="note">Tú llevabas ${G.asked.length} pregunta${G.asked.length === 1 ? '' : 's'}. Truco: las mejores preguntas son las que dejan más o menos la mitad de caras a cada lado.</p>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`); hookRe(); }, 900);
  }
  function hookRe() { const re = document.querySelector('#sheet [data-re]'); if (re) re.onclick = revancha; }
  function showLog() {
    const mine = G.asked.map(x => ({ ...x, w: 'Tú' })), theirs = oppLog().map(x => ({ ...x, w: G.rival }));
    const rows = G.mode === 'online' ? `<h3 style="margin:4px 0">Tus preguntas (sobre la cara de ${esc(G.rival || 'tu rival')})</h3>${mine.map(r => { const t = aTxt(r, true); return `<div class="${aCls(t)}">${qTxt(r, true)}<b>${aShow(t)}</b></div>`; }).join('') || '<p class="note">Todavía ninguna</p>'}
      <h3 style="margin:8px 0 4px">Preguntas de ${esc(G.rival || 'tu rival')} (sobre tu cara)</h3>${theirs.map(r => { const t = aTxt(r, false); return `<div class="${aCls(t)}">${qTxt(r, false)}<b>${aShow(t)}</b></div>`; }).join('') || '<p class="note">Todavía ninguna</p>'}`
      : mine.map((r, k) => `<div class="${r.a ? 'si' : 'no'}"><span class="who">${k + 1}.</span>${QL[r.q][0]}<b>${r.a ? 'Sí' : 'No'}</b></div>`).join('') || '<p class="note">Todavía no has hecho ninguna pregunta.</p>';
    api.modal(`<h2>📜 Preguntas</h2><div class="cflog">${rows}</div><div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
  }

  /* ---------- online ---------- */
  function send() { api.store.db.doc(G.me).set({ name: api.me.name, sec: G.sec, n: G.n, log: G.asked.map(x => x.m != null ? 'm' + x.m : `${x.q}:${x.a ? 1 : 0}${x.h ? ':h' : ''}`).join(','), man: G.man, ans: G.ans, gu: G.gu ? 1 : 0, bad: G.bad || '', won: G.win ? 1 : 0, round: G.round, at: Date.now() }).catch(() => {}); }
  function pickSecret(i) { if (!G || G.sec >= 0) return; G.sec = i; api.sound('star'); api.toast('🤫 ¡Cara secreta elegida! No se la enseñes a nadie'); send(); paint(); }
  async function create() {
    const code = code4(), id = 'games/CF' + code, lv = sel.lv, ids = sample(lv);
    try { await api.wait(api.store.db.doc(id).set({ kind: 'caras', code, a: api.me.name, b: '', lv, ids: ids.join(','), round: 1, at: Date.now() }), 'Creando la partida…'); } catch { return api.toast('No he podido crear la partida'); }
    prog.sel = sel; api.setProg('caras', prog);
    start('online', { lv, ids, code, id, me: id + 'a', other: id + 'b', round: 1, host: true }); send(); listen();
    api.modal(`<h2>Tu código</h2><div class="codebox" style="font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px">${code}</div><p>Dile a tu rival que entre en IQMe → IQCaras → «Unirme con código» y escriba estas letras. Mientras, elige tu cara secreta.</p><div class="acts"><button class="btn" data-close>Entendido</button></div>`);
  }
  function join() {
    api.modal(`<h2>Unirme a una partida</h2><label class="f">Código de 4 letras<input class="in" id="cfcode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="cfmsg"></div><div class="acts"><button class="btn" id="cfgo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('cfgo').onclick = async () => {
      const code = document.getElementById('cfcode').value.trim().toUpperCase(), m = document.getElementById('cfmsg'), id = 'games/CF' + code;
      try { const s = await api.store.db.doc(id).get(); if (!s.exists || s.data().kind !== 'caras') { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); if (d.b && d.b !== api.me.name) { m.textContent = 'Esa partida ya está completa'; return; }
        d.b = api.me.name; d.at = Date.now(); await api.store.db.doc(id).set(d);
        document.getElementById('modal').classList.add('hide');
        start('online', { lv: d.lv, ids: d.ids.split(',').map(Number), code, id, me: id + 'b', other: id + 'a', rival: d.a, round: d.round || 1, host: false }); send(); listen();
        api.modal(`<h2>🤫 Elige tu cara secreta</h2><p>Toca una cara del tablero y pulsa «Esta es mi cara secreta». ${esc(d.a)} tendrá que adivinarla.</p><div class="acts"><button class="btn" data-close>¡Vamos!</button></div>`);
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  function listen() {
    const g = G;
    unsubs.push(api.store.db.doc(g.id).onSnapshot(s => {
      if (!s.exists || G !== g) return; const d = s.data();
      if (g.host && d.b && !g.rival) { g.rival = d.b; api.toast(d.b + ' se ha unido. ¡A elegir caras!'); api.sound('tweet'); paint(); }
      if ((d.round || 1) > g.round) { // revancha
        cleanup(); start('online', { lv: d.lv, ids: d.ids.split(',').map(Number), code: g.code, id: g.id, me: g.me, other: g.other, rival: g.rival, round: d.round, host: g.host }); send(); listen();
      }
    }, () => api.toast('Se perdió la conexión con la partida')));
    unsubs.push(api.store.db.doc(g.other).onSnapshot(s => {
      if (!s.exists || G !== g) return; const r = s.data(); if ((r.round || 1) !== g.round) return;
      const prevN = g.opp?.n || 0, prevQ = oppLog().length, prevA = (g.opp?.ans || []).length, wasTurn = myTurn(); g.opp = r; if (r.name && !g.rival) g.rival = r.name;
      if (r.won && !g.win) return perder();
      if (r.gu && !g.over) return rivalGaveUp();
      const nq = oppLog().length;
      const na = (r.ans || []).length;
      if (na > prevA) { api.toast(`💬 ${g.rival} contesta: «${r.ans[na - 1]}»`); api.sound('star'); G.justNow = true; }
      if (nq > prevQ) { const l = oppLog().at(-1); if (l.m != null) { api.toast(`✍️ ${g.rival} te ha escrito una pregunta. ¡Contéstale!`); api.sound('pick'); } else { api.toast(`🙋 ${g.rival}: ${QL[l.q][0]} → ${l.a ? 'Sí' : 'No'}`); api.sound('tweet'); } }
      else if ((r.n || 0) > prevN) { api.toast(`❌ ${g.rival} ha dicho una cara y ha fallado`); api.sound('tweet'); }
      if (!g.t0 && g.sec >= 0 && r.sec >= 0) startClock();
      paint(); if (!wasTurn && myTurn()) api.sound('pick');
    }));
  }
  async function revancha() {
    const g = G, ids = sample(g.lv);
    try { const s = await api.store.db.doc(g.id).get(); const d = s.data(); Object.assign(d, { ids: ids.join(','), round: (d.round || 1) + 1, at: Date.now() }); await api.store.db.doc(g.id).set(d); } catch { api.toast('No he podido avisar a tu rival'); }
  }

  /* ---------- toques ---------- */
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-auto],[data-lv],[data-m],[data-a],[data-q],[data-tab],[data-f],[data-gal],[data-ans]'); if (!t) return;
    const d = t.dataset;
    if (d.gal != null) return openZoom(F.map(f => f.i), +d.gal, false);
    if (d.auto != null) { sel.auto = d.auto === '1'; prog.sel = sel; api.setProg('caras', prog); api.sound('tap'); return menu(); }
    if (d.lv) { sel.lv = d.lv; api.sound('tap'); return menu(); }
    if (d.tab != null) { tab = +d.tab; api.sound('tap'); return paint(); }
    if (d.q != null) return ask(+d.q);
    if (d.ans != null) return answerMan(d.ans);
    if (d.f != null) { if (multi) return; return tapFace(+d.f); }
    const m = d.m, a = d.a;
    if (m === 'solo') { prog.sel = sel; api.setProg('caras', prog); start('solo'); }
    else if (m === 'new') create();
    else if (m === 'join') join();
    else if (a === 'log') showLog();
    else if (a === 'hint') hint();
    else if (a === 'giveup') giveUp();
    else if (a === 'manQ') askMan();
    else if (a === 'ansT') answerMan(box.querySelector('#cfAnsT')?.value);
    else if (a === 'multi') { multi = !multi; api.sound('tap'); paint(); box.querySelector('.cfb')?.classList.toggle('multi', multi); }
    else if (a === 'mine') api.modal(`<div class="cfw"><h2>🤫 Tu cara secreta</h2>${faceImg(G.sec)}<p class="note">Tu rival tiene que adivinar esta.</p><div class="acts"><button class="btn" data-close>Cerrar</button></div></div>`);
    else if (a === 'again') api.restart ? api.restart() : menu();
    else if (a === 'menu') { if (G && !G.over && G.asked.length) return api.modal(`<div style="text-align:center"><h2>¿Dejar la partida?</h2><p class="note">Si sales, no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="cfQ2">Salir</button></div></div>`), document.getElementById('cfQ2').onclick = menu; menu(); }
    else if (a === 'quit') { if (G && !G.over && G.asked.length) return api.modal(`<div style="text-align:center"><h2>¿Salir de la partida?</h2><p class="note">Si sales ahora, la partida se queda a medias.</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="cfQ2">Salir</button></div></div>`), document.getElementById('cfQ2').onclick = menu; menu(); }
  });
  // un toque: tacha/recupera · dos toques seguidos: la cara en grande
  let tap = null;
  function tapFace(i) {
    if (!G) return; const big = () => openZoom(G.ids, G.ids.indexOf(i), true);
    if (tap && tap.i === i) { clearTimeout(tap.t); tap = null; return big(); }
    if (tap) { clearTimeout(tap.t); tap.go(); }
    const go = () => { tap = null; if (!G) return; if (G.over || (G.mode === 'online' && G.sec < 0)) return big(); toggleOut(i); };
    tap = { i, go, t: setTimeout(go, 280) };
  }
  box.addEventListener('keydown', e => { if (e.key !== 'Enter') return; if (e.target.id === 'cfManT') { e.preventDefault(); askMan(); } else if (e.target.id === 'cfAnsT') { e.preventDefault(); answerMan(e.target.value); } });
  let drag = null;
  const cardAt = (x, y) => document.elementFromPoint(x, y)?.closest?.('.cfc');
  const strike = (c, act) => { if (!c || !G || G.over) return; const i = +c.dataset.f; if (act === 'out' ? G.out.has(i) : !G.out.has(i)) return; act === 'out' ? G.out.add(i) : G.out.delete(i); c.classList.toggle('out', act === 'out'); };
  box.addEventListener('pointerdown', e => { if (e.target.closest('input')) return; if (!multi || !G || G.over) return; const c = e.target.closest('.cfc'); if (!c) return; drag = { x: e.clientX, y: e.clientY, c, act: G.out.has(+c.dataset.f) ? 'in' : 'out', on: false }; });
  box.addEventListener('pointermove', e => { if (!drag) return;
    if (!drag.on) { const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y); if (dy > 10 && dy > dx) { drag = null; return; } if (dx > 8) { drag.on = true; strike(drag.c, drag.act); } else return; }
    strike(cardAt(e.clientX, e.clientY), drag.act); });
  const endDrag = e => { if (!drag) return; const d = drag; drag = null;
    if (e.type === 'pointercancel') { if (d.on) paint(); return; }
    if (!d.on) { const c = cardAt(e.clientX, e.clientY); if (c === d.c && Math.abs(e.clientY - d.y) < 10) { toggleOut(+c.dataset.f); } return; }
    api.sound('tap'); paint(); };
  box.addEventListener('pointerup', endDrag); box.addEventListener('pointercancel', endDrag);
  box.addEventListener('contextmenu', e => e.preventDefault());
  menu();
  return { busy: () => !!(G && !G.over && G.asked.length > 0), unmount() { cleanup(); } };
}
