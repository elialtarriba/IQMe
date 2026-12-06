// IQMe · SOPA DE LETRAS: temas, tres niveles, sola contra el reloj u online contra amigos (hasta 4)
const TEMAS = {
  animales: { t: 'Animales', e: '🐾', w: 'GATO PERRO LEON TIGRE JIRAFA ELEFANTE CEBRA MONO OSO LOBO ZORRO CONEJO CABALLO VACA OVEJA CABRA PATO BUHO AGUILA DELFIN BALLENA TORTUGA RANA PINGUINO CANGURO ARDILLA CIERVO CAMELLO' },
  colores: { t: 'Colores', e: '🎨', w: 'ROJO AZUL VERDE AMARILLO NARANJA ROSA LILA MORADO BLANCO NEGRO GRIS MARRON BEIGE DORADO PLATEADO TURQUESA GRANATE OCRE CELESTE FUCSIA VIOLETA CREMA CORAL MOSTAZA' },
  frutas: { t: 'Frutas', e: '🍓', w: 'MANZANA PERA PLATANO NARANJA LIMON FRESA CEREZA UVA MELON SANDIA KIWI PIÑA MANGO CIRUELA MELOCOTON HIGO GRANADA FRAMBUESA COCO PAPAYA MANDARINA MORA NISPERO ARANDANO' },
  comida: { t: 'Comida', e: '🥘', w: 'PAELLA TORTILLA CROQUETA GAZPACHO PAN QUESO JAMON SOPA ARROZ PASTA PIZZA ENSALADA HUEVO POLLO PESCADO LENTEJAS CHURROS FLAN GALLETA BOCADILLO CALDO PATATA ACEITE MIEL' },
  paises: { t: 'Países', e: '🌍', w: 'ESPAÑA FRANCIA ITALIA PORTUGAL ALEMANIA SUIZA GRECIA JAPON CHINA INDIA PERU CHILE CUBA MEXICO CANADA BRASIL EGIPTO MARRUECOS NORUEGA SUECIA IRLANDA AUSTRIA TURQUIA ANDORRA' },
  oficios: { t: 'Oficios', e: '👩‍🍳', w: 'MEDICO MAESTRA BOMBERO POLICIA COCINERO PANADERO PINTOR ACTOR PILOTO CARTERO ENFERMERA ABOGADO JUEZ MUSICO ESCRITOR CARPINTERO FONTANERO DENTISTA GRANJERO PESCADOR SASTRE PERIODISTA ARQUITECTO PELUQUERA' },
  deportes: { t: 'Deportes', e: '⚽', w: 'FUTBOL TENIS GOLF BALONCESTO NATACION CICLISMO ESQUI BOXEO JUDO KARATE RUGBY VOLEIBOL ATLETISMO REMO SURF VELA YOGA PADEL HOCKEY ESGRIMA GIMNASIA BEISBOL PATINAJE ESCALADA' },
  musica: { t: 'Música', e: '🎻', w: 'PIANO GUITARRA VIOLIN FLAUTA TAMBOR ARPA TROMPETA SAXOFON CLARINETE ACORDEON BATERIA OBOE TUBA MARACAS CASTAÑUELAS ORGANO BANJO UKELELE XILOFONO GAITA TRIANGULO CONTRABAJO PANDERETA CHELO' },
  naturaleza: { t: 'Naturaleza', e: '🌿', w: 'ARBOL FLOR RIO MAR LAGO MONTAÑA BOSQUE PLAYA ISLA VOLCAN NUBE LLUVIA NIEVE VIENTO SOL LUNA ESTRELLA ROCA ARENA HOJA CASCADA PRADO DESIERTO SELVA' },
  casa: { t: 'La casa', e: '🏡', w: 'MESA SILLA SOFA CAMA LAMPARA ESPEJO ALFOMBRA ARMARIO NEVERA HORNO CORTINA PUERTA VENTANA COCINA BAÑO ESCALERA TECHO SUELO ESTANTE COJIN MANTA PLATO VASO TAZA' },
  ropa: { t: 'Ropa', e: '👗', w: 'CAMISA FALDA VESTIDO JERSEY ABRIGO BUFANDA GORRO GUANTES CALCETIN ZAPATO BOTA SANDALIA PANTALON CHAQUETA BLUSA CORBATA PIJAMA CINTURON SOMBRERO CHALECO CAMISETA TACON PAÑUELO ZAPATILLA' },
  transporte: { t: 'Transporte', e: '🚲', w: 'COCHE MOTO TREN AVION BARCO BICICLETA AUTOBUS TAXI METRO TRANVIA CAMION FURGONETA HELICOPTERO GLOBO SUBMARINO VELERO PATINETE COHETE AMBULANCIA TRACTOR CANOA YATE FERRY TELEFERICO' },
};
const DIRS = { E: [0, 1], S: [1, 0], SE: [1, 1], NE: [-1, 1], W: [0, -1], N: [-1, 0], NW: [-1, -1], SW: [1, -1] };
const LV = {
  facil: { t: 'Fácil', n: 8, k: 6, d: ['E', 'S'], txt: 'En horizontal y vertical' },
  medio: { t: 'Intermedio', n: 10, k: 8, d: ['E', 'S', 'SE', 'NE'], txt: 'También en diagonal' },
  dificil: { t: 'Difícil', n: 12, k: 11, d: Object.keys(DIRS), txt: 'En todas direcciones, también al revés' },
};
const COLS = ['#f2b81c', '#4fb3e8', '#e8607a', '#7cc96b', '#b07ce8', '#ff9a4d', '#3ec9b6', '#e86fd0', '#9aa7ff', '#c9b24f', '#ff7f6b', '#62d18f'];
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
const FILL = 'AAAAAAABBCCCDDDEEEEEEEEFGGHIIIIIJLLLLMMMNNNNNÑOOOOOOPPQRRRRRSSSSSTTTTUUUUVYZ';
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

function generar(tema, lv) { // coloca las palabras y rellena el resto con letras al azar
  const L = LV[lv], n = L.n;
  for (let intento = 0; intento < 40; intento++) {
    const g = Array(n * n).fill(''), pool = shuf(TEMAS[tema].w.split(' ').filter(w => w.length <= n)), puestas = [];
    for (const w of pool.slice(0, L.k * 2).sort((a, b) => b.length - a.length)) {
      if (puestas.length >= L.k) break;
      let ok = false;
      for (let t = 0; t < 250 && !ok; t++) {
        const [dr, dc] = DIRS[L.d[Math.random() * L.d.length | 0]], r0 = Math.random() * n | 0, c0 = Math.random() * n | 0, r1 = r0 + dr * (w.length - 1), c1 = c0 + dc * (w.length - 1);
        if (r1 < 0 || r1 >= n || c1 < 0 || c1 >= n) continue;
        let fits = true; for (let i = 0; i < w.length; i++) { const v = g[(r0 + dr * i) * n + c0 + dc * i]; if (v && v !== w[i]) { fits = false; break; } }
        if (!fits) continue;
        for (let i = 0; i < w.length; i++) g[(r0 + dr * i) * n + c0 + dc * i] = w[i];
        puestas.push(w); ok = true;
      }
    }
    if (puestas.length < L.k) continue;
    for (let i = 0; i < g.length; i++) if (!g[i]) g[i] = FILL[Math.random() * FILL.length | 0];
    return { grid: g.join(''), words: puestas.sort() };
  }
  return null;
}

export const HELP = { title: 'Sopa de letras', steps: [
  { t: 'Busca las palabras', d: 'Elige un tema (animales, colores, frutas…) y un nivel. Las palabras están escondidas entre las letras.', img: `<svg viewBox="0 0 220 130"><rect x="40" y="8" width="140" height="114" rx="14" fill="#fbf1df" stroke="#c9a774" stroke-width="3"/>${'GATOLX|RAQUEP|ESPATO|MONOSI'.split('|').map((r, j) => [...r].map((ch, i) => `<text x="${60 + i * 20}" y="${36 + j * 26}" font-size="17" font-weight="900" text-anchor="middle" fill="#6b2a2a" font-family="sans-serif">${ch}</text>`).join('')).join('')}<rect x="48" y="20" width="84" height="22" rx="11" fill="#f2b81c" opacity=".45"/></svg>` },
  { t: 'Desliza el dedo', d: 'Pon el dedo en la primera letra y deslízalo en línea recta hasta la última. Si es una palabra de la lista, se queda marcada de color.', img: `<svg viewBox="0 0 220 130"><rect x="30" y="50" width="160" height="30" rx="15" fill="#4fb3e8" opacity=".45"/><text x="110" y="72" font-size="20" font-weight="900" text-anchor="middle" fill="#3b2a1e" letter-spacing="10" font-family="sans-serif">PERRO</text><path d="M178 92c-7-12-4-23 6-31l2 13 9-6c5 8 3 19-4 25z" fill="#f2c9a5" stroke="#4a3426" stroke-width="2.4" stroke-linejoin="round"/></svg>` },
  { t: 'Tres niveles', d: 'Fácil (8×8, en horizontal y vertical), Intermedio (10×10, también en diagonal) y Difícil (12×12, en todas direcciones y al revés). Con «Misterio» no ves las palabras: solo cuántas letras tienen.', img: `<svg viewBox="0 0 220 130"><text x="110" y="76" font-size="44" text-anchor="middle">➡️ ⬇️ ↘️ ⬅️</text></svg>` },
  { t: 'Sola o con amigos', d: 'Sola juegas contra el reloj y puedes enviar tu tiempo por WhatsApp. Online, hasta 4 en la misma sopa: cada vez que alguien encuentra una palabra, los demás reciben un aviso. ¡Quien termine primero gana!', img: `<svg viewBox="0 0 220 130"><text x="110" y="80" font-size="46" text-anchor="middle">🏆 🔔 💪</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .sp{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 12px calc(16px + env(safe-area-inset-bottom));-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .sp .menu{width:min(480px,100%);display:grid;gap:12px}
  .sp .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .sp .opt h3{font-size:19px;margin:0}.sp .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .sp .seg{display:flex;gap:8px;flex-wrap:wrap}.sp .seg .btn{flex:1}
  .sp .seg .btn.on{background:var(--acc);color:var(--onacc)}.sp .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .sp .seg .btn[data-lv]{flex-direction:column;gap:0;line-height:1.15}.sp .seg .btn small{font-size:12px;opacity:.8}
  .sp .temas{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .sp .temas button{border-radius:16px;border:2px solid var(--line);background:var(--bg2);padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;font:800 13px var(--fb);color:var(--ink);box-shadow:0 3px 0 #0001}
  .sp .temas button i{font-style:normal;font-size:26px;line-height:1.1}.sp .temas button.on{background:var(--acc);color:var(--onacc);border-color:transparent;transform:translateY(-2px)}
  .sp .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.sp .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.sp .recs b{display:block;font:800 20px var(--fh);color:var(--acc)}.sp .recs small{font-weight:800;color:var(--soft);font-size:12px}
  .sp .top{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;align-items:center}
  .sp .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 11px;font-weight:800;font-size:14px;white-space:nowrap}
  .sp .pill.clk{font:800 18px var(--fh);background:var(--acc);color:var(--onacc);border-color:transparent;min-width:84px;text-align:center}
  .spframe{padding:10px;border-radius:24px;background:linear-gradient(#2b6e6a,#1d4f4c);box-shadow:inset 0 0 0 3px #e2c27a,0 8px 0 #143836,0 14px 26px #0004;position:relative}
  .spg{position:relative;border-radius:16px;background:linear-gradient(#fffaf0,#f6e9cf);touch-action:none;box-shadow:inset 0 2px 6px #0002}
  .spg svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
  .spg .lt{position:absolute;inset:0;display:grid;pointer-events:none}
  .spg .lt span{display:grid;place-items:center;font:900 calc(var(--c) * .52)/1 var(--fh);color:#6b2a2a;transition:transform .15s}
  .spg .lt span.hint{animation:spHint .6s ease-in-out 4}@keyframes spHint{50%{transform:scale(1.5);color:#e8452c}}
  .spg.lock{opacity:.6}
  .sp .words{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;width:min(500px,100%)}
  .sp .words span{background:var(--card);border:2px solid var(--line);border-radius:12px;padding:4px 10px;font:800 14px var(--fb);letter-spacing:1px;color:var(--ink);transition:all .25s}
  .sp .words span.ok{background:var(--wc);border-color:transparent;color:#3b2a1e;text-decoration:line-through;text-decoration-thickness:2px}
  .sp .words span.mys{border-style:dashed;color:#c0392b;letter-spacing:3px}.sp .words span.mys.ok{border-style:solid;color:#3b2a1e;letter-spacing:1px}
  .sp .words span.pop{animation:spPop .45s}@keyframes spPop{40%{transform:scale(1.25)}}
  .sp .cnt{font:800 17px var(--fh);color:var(--acc)}
  .sp .tools{display:flex;gap:8px;width:min(480px,100%)}.sp .tools .btn{flex:1;font-size:14.5px;padding:6px 8px;min-height:46px}
  .sp .rivals{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;width:min(480px,100%)}
  .sp .rivals div{flex:1;min-width:120px;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:5px 9px}
  .sp .rivals b{font:800 14px var(--fb)}.sp .rivals small{float:right;font-weight:800;color:var(--soft)}.sp .rivals i{display:block;height:6px;border-radius:9px;background:var(--bg2);margin-top:4px;overflow:hidden}.sp .rivals u{display:block;height:100%;background:var(--acc);transition:width .3s}
  .sp .rivals div.me{border-color:var(--acc)}
  .sp .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  .sp .lobby{display:grid;gap:6px}.sp .lobby span{background:var(--bg2);border-radius:12px;padding:6px 12px;font-weight:800}
  .spcd{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:#0006;border-radius:16px;font:900 64px var(--fh);color:#fff;text-shadow:0 4px 0 #0005}
  .spcd span{animation:spPop2 .9s ease-out both}@keyframes spPop2{from{transform:scale(2.2);opacity:0}30%{transform:scale(1);opacity:1}}
  .spw{text-align:center}.spw .big{font:800 54px/1 var(--fh);color:var(--acc);margin:6px 0 2px}.spw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0;color:#6b5420}
  .spw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.spw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.spw .st b{display:block;font:800 20px var(--fh);color:var(--acc)}.spw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .spw .trofeo{font-size:64px;line-height:1;animation:spB 1s ease-in-out infinite alternate}@keyframes spB{to{transform:translateY(-8px) rotate(6deg)}}
  .spw .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .spw .rank{display:grid;gap:6px;margin:8px 0}.spw .rank div{display:flex;justify-content:space-between;background:var(--bg);border:2px solid var(--line);border-radius:12px;padding:6px 12px;font-weight:800}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="sp" id="sp"></div>`;
  const box = root.querySelector('#sp'), esc = api.esc, cloud = api.store.cloud;
  let prog = { best: {}, n: 0 }, sel = { tema: 'animales', lv: 'facil', mys: false }, G = null, tick = null, unsubs = [], onR = null;
  (async () => { const p = await api.getProg('sopa'); if (p) { prog = Object.assign({ best: {}, n: 0 }, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;
  const temaDe = k => TEMAS[k] || TEMAS.animales;
  function cleanup() { clearInterval(tick); tick = null; unsubs.forEach(u => { try { u(); } catch {} }); unsubs = []; if (onR) { removeEventListener('resize', onR); onR = null; } }

  function menu() {
    cleanup(); G = null; api.clearReport();
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🔤 Elige el tema</h3><div class="temas">${Object.entries(TEMAS).map(([k, v]) => `<button class="${sel.tema === k ? 'on' : ''}" data-tema="${k}"><i>${v.e}</i>${v.t}</button>`).join('')}</div></div>
      <div class="opt"><h3>📏 Nivel</h3><div class="seg">${Object.entries(LV).map(([k, v]) => `<button class="btn sm ${sel.lv === k ? 'on' : ''}" data-lv="${k}">${v.t}<small>${v.n}×${v.n} · ${v.k} palabras</small></button>`).join('')}</div><p>${LV[sel.lv].txt}.</p>
        <div class="seg"><button class="btn sm ${!sel.mys ? 'on' : ''}" data-mys="0">👀 Ver las palabras</button><button class="btn sm ${sel.mys ? 'on' : ''}" data-mys="1">❓ Misterio</button></div></div>
      <div class="opt"><h3>⏱ Yo sola, contra el reloj</h3><p>El reloj empieza en cuanto ves la sopa. Al terminar puedes enviar tu tiempo por WhatsApp.</p><button class="btn" data-m="solo">Jugar</button></div>
      <div class="opt"><h3>🌍 Con amigos (online)</h3><p>${cloud ? 'Hasta 4 jugadores, cada uno en su móvil, con la misma sopa. ¡Quien la termine primero gana!' : '📶 Para jugar con amigos hace falta internet.'}</p><div class="seg"><button class="btn sm" data-m="new" ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-m="join" ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div>
      <div class="opt"><h3>🏆 Mis mejores tiempos</h3><div class="recs">${Object.entries(LV).map(([k, v]) => `<div><b>${prog.best[k] ? mmss(prog.best[k]) : '—'}</b><small>${v.t}</small></div>`).join('')}</div></div></div>`;
  }

  /* ---------- partida ---------- */
  function start(mode, extra = {}) {
    cleanup(); api.clearReport();
    const tema = extra.tema || sel.tema, lv = extra.lv || sel.lv, mys = extra.mys ?? sel.mys, gen = extra.grid ? { grid: extra.grid, words: extra.words } : generar(tema, lv);
    G = Object.assign({ mode, tema, lv, mys, n: LV[lv].n, grid: gen.grid, words: gen.words, found: [], t0: 0, secs: 0, over: false, live: mode === 'solo', hints: 0, misses: 0, rivals: {} }, extra);
    render(); onR = () => G && render(); addEventListener('resize', onR);
    if (mode === 'solo') startClock();
  }
  const clockTxt = () => mmss(G.t0 ? (G.over ? G.secs : (Date.now() - G.t0) / 1000) : 0);
  function startClock() { if (G.t0) return; G.t0 = Date.now(); clearInterval(tick); tick = setInterval(() => { const c = box.querySelector('.clk'); if (c) c.textContent = '⏱ ' + clockTxt(); }, 250); }
  function render() {
    const n = G.n, online = G.mode === 'online', W = Math.min(box.clientWidth - 44, 500), H = box.clientHeight - (online ? 330 : 270), s = Math.max(200, Math.min(W, H + 60)), c = s / n;
    box.innerHTML = `<div class="top"><span class="pill">${temaDe(G.tema).e} ${temaDe(G.tema).t} · ${LV[G.lv].t}</span><span class="pill clk">⏱ ${clockTxt()}</span></div>
      ${online ? `<div class="rivals" id="spR"></div>` : ''}
      <div class="spframe"><div class="spg ${G.live && !G.over ? '' : 'lock'}" id="spG" style="width:${s}px;height:${s}px;--c:${c}px"><svg viewBox="0 0 ${n} ${n}" id="spS"></svg><div class="lt" style="grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr)">${[...G.grid].map(ch => `<span>${ch}</span>`).join('')}</div></div></div>
      <div class="cnt" id="spC"></div><div class="words" id="spW"></div>
      <div class="tools"><button class="btn ghost" data-a="hint">🆘 Pista</button><button class="btn ghost" data-a="${online ? 'quit' : 'menu'}">${online ? '🏳️ Salir' : 'Menú'}</button></div>`;
    G.cell = c; paint(); words(); rivals();
  }
  function lineSVG(a, b, col, w = .78, op = .5) { const n = G.n, r0 = a / n | 0, c0 = a % n, r1 = b / n | 0, c1 = b % n; return `<line x1="${c0 + .5}" y1="${r0 + .5}" x2="${c1 + .5}" y2="${r1 + .5}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`; }
  function paint(cur) { const s = box.querySelector('#spS'); if (!s) return; s.innerHTML = G.found.map(f => lineSVG(f.a, f.b, f.col)).join('') + (cur ? lineSVG(cur[0], cur[1], 'var(--acc)', .82, .35) : ''); }
  function words(popW) {
    const W = box.querySelector('#spW'); if (!W) return; const got = new Map(G.found.map(f => [f.w, f.col]));
    W.innerHTML = G.words.map(w => { const ok = got.has(w); return `<span class="${G.mys ? 'mys' : ''} ${ok ? 'ok' : ''} ${w === popW ? 'pop' : ''}" style="--wc:${got.get(w) || ''}">${ok || !G.mys ? w : '?' + ' ·'.repeat(w.length)}</span>`; }).join('');
    box.querySelector('#spC').textContent = `${temaDe(G.tema).e} Encontradas: ${G.found.length} de ${G.words.length}`;
  }
  function rivals() {
    const R = box.querySelector('#spR'); if (!R || G.mode !== 'online') return; const N = G.words.length;
    const all = [{ name: api.me.name, n: G.found.length, me: 1 }, ...Object.values(G.rivals).map(r => ({ name: r.name, n: r.n || 0 }))];
    R.innerHTML = all.map(p => `<div class="${p.me ? 'me' : ''}"><b>${esc(p.name)}${p.me ? ' (tú)' : ''}</b><small>${p.n}/${N}</small><i><u style="width:${p.n / N * 100}%"></u></i></div>`).join('');
  }

  /* ---------- seleccionar con el dedo ---------- */
  let D = null;
  const cellAt = (x, y) => { const g = box.querySelector('#spG'); if (!g) return null; const r = g.getBoundingClientRect(), n = G.n; const c = Math.floor((x - r.left) / r.width * n), rr = Math.floor((y - r.top) / r.height * n); return { r: Math.max(0, Math.min(n - 1, rr)), c: Math.max(0, Math.min(n - 1, c)), inside: x >= r.left && x <= r.right && y >= r.top && y <= r.bottom }; };
  function snap(a, p) { // línea recta desde la primera letra: horizontal, vertical o diagonal
    const n = G.n, r0 = a / n | 0, c0 = a % n; let dr = p.r - r0, dc = p.c - c0; if (!dr && !dc) return [a, a];
    const ang = Math.atan2(dr, dc), k = Math.round(ang / (Math.PI / 4)), ux = Math.round(Math.cos(k * Math.PI / 4)), uy = Math.round(Math.sin(k * Math.PI / 4));
    let len = Math.max(Math.abs(dr), Math.abs(dc)); while (len > 0) { const r1 = r0 + uy * len, c1 = c0 + ux * len; if (r1 >= 0 && r1 < n && c1 >= 0 && c1 < n) break; len--; }
    return [a, (r0 + uy * len) * n + c0 + ux * len];
  }
  const cellsOf = (a, b) => { const n = G.n, r0 = a / n | 0, c0 = a % n, r1 = b / n | 0, c1 = b % n, len = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0)), ur = Math.sign(r1 - r0), uc = Math.sign(c1 - c0); return Array.from({ length: len + 1 }, (_, i) => (r0 + ur * i) * n + c0 + uc * i); };
  box.addEventListener('pointerdown', e => {
    const g = e.target.closest('#spG'); if (!g || !G || !G.live || G.over) return; e.preventDefault();
    const p = cellAt(e.clientX, e.clientY); if (!p?.inside) return; D = { id: e.pointerId, a: p.r * G.n + p.c, cur: null }; D.cur = [D.a, D.a];
    try { g.setPointerCapture(e.pointerId); } catch {} paint(D.cur); api.sound('pick');
  });
  box.addEventListener('pointermove', e => { if (!D || e.pointerId !== D.id) return; e.preventDefault(); const p = cellAt(e.clientX, e.clientY); const s = snap(D.a, p); if (s[1] !== D.cur[1]) { D.cur = s; paint(s); api.sound('tap'); } });
  const end = e => { if (!D || e.pointerId !== D.id) return; const [a, b] = D.cur; D = null; check(a, b); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', e => { if (D && e.pointerId === D.id) { D = null; paint(); } });
  function check(a, b) {
    if (a === b) return paint();
    const s = cellsOf(a, b).map(i => G.grid[i]).join(''), r = [...s].reverse().join(''), done = new Set(G.found.map(f => f.w));
    const w = G.words.find(x => !done.has(x) && (x === s || x === r));
    if (!w) { G.misses++; api.sound('bump'); paint(); return; }
    G.found.push({ w, a, b, col: COLS[G.found.length % COLS.length] }); api.sound('star'); paint(); words(w); rivals();
    if (G.mode === 'online') send();
    if (G.found.length === G.words.length) win();
  }

  /* ---------- final ---------- */
  function stopAll() { G.over = true; G.secs = (Date.now() - G.t0) / 1000; clearInterval(tick); const c = box.querySelector('.clk'); if (c) c.textContent = '⏱ ' + mmss(G.secs); box.querySelector('#spG')?.classList.add('lock'); }
  function report(outcome, winner) {
    if (G.mode !== 'solo' && !G.found.length) return;
    api.finish({ game: 'sopa', mode: G.mode, lv: G.lv, level: LV[G.lv].t, tema: temaDe(G.tema).t, n: G.n, words: G.words.length, found: G.found.length, secs: Math.round(G.secs), hints: G.hints, misses: G.misses, mys: G.mys, outcome, winner: winner || '', players: G.mode === 'online' ? Object.keys(G.rivals).length + 1 : 1, record: !!G.record, prev: G.prev || 0 });
  }
  function win() {
    if (G.over) return; stopAll();
    if (G.mode === 'online') { send(true); report('win'); api.sound('win'); api.cheer('win', '¡Has encontrado todas las palabras!'); return setTimeout(winnerPopup, 1600); }
    const prev = prog.best[G.lv], rec = !prev || G.secs < prev; G.record = rec && !!prev; G.prev = prev || 0;
    prog.best[G.lv] = Math.min(prev || 1e9, Math.round(G.secs)); prog.n = (prog.n || 0) + 1; prog.sel = sel; api.setProg('sopa', prog);
    report('win'); api.sound('win'); api.cheer('win', '¡Sopa resuelta!');
    const T = temaDe(G.tema), txt = `🔤 ¡He resuelto la sopa de letras de ${T.t} (${LV[G.lv].t}) de IQMe en ${mmss(G.secs)}! ¿Lo mejoras? ${URL_IQME}`;
    setTimeout(() => {
      api.modal(`<div class="spw"><h2>🎉 ¡Sopa resuelta! 🎉</h2><div style="font-size:40px">${T.e}</div><p style="margin:0">Has encontrado las ${G.words.length} palabras en</p><div class="big">${mmss(G.secs)}</div>
        ${rec ? `<div class="rec">🏆 ${prev ? `¡Nuevo récord! Antes: ${mmss(prev)}` : '¡Tu primer récord en este nivel!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord en ${LV[G.lv].t}: <b>${mmss(prev)}</b></p>`}
        <div class="st"><div><b>${G.words.length}</b><small>palabras</small></div><div><b>${G.hints}</b><small>pistas</small></div><div><b>${prog.n}ª</b><small>sopa</small></div></div>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Enviar por WhatsApp</a></div>
        <div class="acts"><button class="btn" data-close data-re>Otra sopa</button></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      hookEnd();
    }, 1500);
  }
  function rank() { return [{ name: api.me.name, n: G.found.length }, ...Object.values(G.rivals).map(r => ({ name: r.name, n: r.n || 0 }))].sort((a, b) => b.n - a.n).map(p => `<div><span>${esc(p.name)}</span><span>${p.n}/${G.words.length}</span></div>`).join(''); }
  function winnerPopup() {
    const txt = `🏆 ¡He ganado la sopa de letras de ${temaDe(G.tema).t} en IQMe en ${mmss(G.secs)}! ${URL_IQME}`;
    api.modal(`<div class="spw"><div class="trofeo">🏆</div><div class="ribbon">¡Has ganado!</div><p>🎉 ¡Felicidades, <b>${esc(api.me.name)}</b>! Has encontrado todas las palabras antes que nadie.</p><div class="big">${mmss(G.secs)}</div><div class="rank">${rank()}</div>
      <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Presumir por WhatsApp</a></div>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
    hookEnd();
  }
  function lose(who, secs) {
    if (G.over) return; stopAll(); report('lose', who); api.sound('lose'); api.cheer('lose', `${who} ha terminado antes`);
    setTimeout(() => { api.modal(`<div class="spw"><div class="trofeo">💪</div><h2>Otra vez será</h2><p><b>${esc(who)}</b> ha encontrado todas las palabras${secs ? ` en <b>${mmss(secs)}</b>` : ''}.</p><div class="rank">${rank()}</div><p class="note">¡La próxima es tuya!</p>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`); hookEnd(); }, 1600);
  }
  function hookEnd() {
    const sh = document.querySelector('#sheet'); if (sh && api.END_BAR && !sh.querySelector('[data-endagain]')) (sh.querySelector('.spw') || sh).insertAdjacentHTML('beforeend', api.END_BAR); // siempre: Volver a jugar / Salir al inicio
    const re = document.querySelector('#sheet [data-re]'), mn = document.querySelector('#sheet [data-mn]');
    if (re) re.onclick = () => { if (G.mode === 'online') revancha(); else start('solo', { tema: G.tema, lv: G.lv, mys: G.mys }); };
    if (mn) mn.onclick = () => menu();
  }

  /* ---------- online ---------- */
  let sendT = 0, sendLater = null;
  function send(now) {
    const go = () => { sendT = Date.now(); sendLater = null; api.store.db.doc(G.me).set({ name: api.me.name, n: G.found.length, last: G.found.at(-1)?.w || '', done: G.found.length === G.words.length ? 1 : 0, secs: G.over ? G.secs : 0, round: G.round, at: Date.now() }).catch(() => {}); };
    clearTimeout(sendLater); if (now || Date.now() - sendT > 300) go(); else sendLater = setTimeout(go, 320);
  }
  async function create() {
    const code = code4(), id = 'games/SP' + code, gen = generar(sel.tema, sel.lv);
    const meta = { kind: 'sopa', code, host: api.me.name, players: [api.me.name], tema: sel.tema, lv: sel.lv, mys: sel.mys, grid: gen.grid, words: gen.words.join(','), started: 0, round: 1, at: Date.now() };
    try { await api.wait(api.store.db.doc(id).set(meta), 'Creando la partida…'); } catch { return api.toast('No he podido crear la partida'); }
    prog.sel = sel; api.setProg('sopa', prog);
    G = null; lobby({ id, code, idx: 0, host: true });
  }
  function join() {
    api.modal(`<h2>Unirme a una partida</h2><label class="f">Código de 4 letras<input class="in" id="spcode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="spmsg"></div><div class="acts"><button class="btn" id="spgo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('spgo').onclick = async () => {
      const code = document.getElementById('spcode').value.trim().toUpperCase(), m = document.getElementById('spmsg'), id = 'games/SP' + code;
      try { const s = await api.store.db.doc(id).get(); if (!s.exists || s.data().kind !== 'sopa') { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); let idx = d.players.indexOf(api.me.name);
        if (idx < 0) { if (d.started) { m.textContent = 'Esa partida ya ha empezado'; return; } if (d.players.length >= 4) { m.textContent = 'Esa partida ya está llena (4 jugadores)'; return; } d.players.push(api.me.name); idx = d.players.length - 1; d.at = Date.now(); await api.store.db.doc(id).set(d); }
        document.getElementById('modal').classList.add('hide'); lobby({ id, code, idx, host: false });
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  function lobby(L) { // sala de espera: la anfitriona pulsa «Empezar» cuando estén todos
    cleanup(); let lastRound = 0;
    const paintLobby = d => { box.innerHTML = `<div class="menu"><div class="opt" style="text-align:center"><h3>${temaDe(d.tema).e} Sopa de ${temaDe(d.tema).t} · ${LV[d.lv].t}</h3><p>Código de la partida</p><div class="codebox">${L.code}</div><p>${L.host ? 'Dile a tus amigos que entren en IQMe → Sopa de letras → «Unirme con código» y escriban estas letras.' : 'Esperando a que la anfitriona empiece…'}</p></div>
      <div class="opt"><h3>👥 Jugadores (${d.players.length}/4)</h3><div class="lobby">${d.players.map((p, i) => `<span>${i ? '🙂' : '👑'} ${esc(p)}</span>`).join('')}</div>
      ${L.host ? `<button class="btn" data-a="go" ${d.players.length < 2 ? 'disabled' : ''}>${d.players.length < 2 ? 'Esperando jugadores…' : '🚀 ¡Empezar!'}</button>` : ''}<button class="btn ghost" data-a="menu">Salir</button></div></div>`; };
    unsubs.push(api.store.db.doc(L.id).onSnapshot(s => {
      if (!s.exists) return; const d = s.data(); L.d = d;
      if (d.started && d.round !== lastRound) { lastRound = d.round; play(L, d); return; }
      if (!d.started && !G) paintLobby(d);
    }, () => api.toast('Se perdió la conexión con la partida')));
    L.go = async () => { const d = L.d; d.started = Date.now(); await api.store.db.doc(L.id).set(d).catch(() => api.toast('No he podido empezar')); };
    box.onLobbyGo = L.go;
  }
  function play(L, d) { // empieza (o vuelve a empezar) la sopa para todos
    unsubs.slice(1).forEach(u => { try { u(); } catch {} }); unsubs.splice(1);
    clearInterval(tick); if (onR) removeEventListener('resize', onR);
    const me = L.id + 'p' + L.idx;
    G = Object.assign({ mode: 'online', tema: d.tema, lv: d.lv, mys: d.mys, n: LV[d.lv].n, grid: d.grid, words: d.words.split(','), found: [], t0: 0, secs: 0, over: false, live: false, hints: 0, misses: 0, rivals: {} }, { id: L.id, code: L.code, me, idx: L.idx, host: L.host, round: d.round, players: d.players, L });
    render(); onR = () => G && render(); addEventListener('resize', onR); send(true);
    const g = G;
    d.players.forEach((p, i) => { if (i === L.idx) return; g.rivals[i] = { name: p, n: 0 };
      unsubs.push(api.store.db.doc(L.id + 'p' + i).onSnapshot(s => {
        if (!s.exists || G !== g) return; const r = s.data(); if ((r.round || 1) !== g.round) return; const prev = g.rivals[i].n || 0; g.rivals[i] = Object.assign(g.rivals[i], r); rivals();
        if (r.n > prev && g.live && !g.over && !r.done) { api.toast(`🔔 ${r.name} ya tiene ${g.mys ? 'otra palabra' : '«' + r.last + '»'} (${r.n} de ${g.words.length})`); api.sound('tweet'); }
        if (r.done && g.live && !g.over) lose(r.name, r.secs);
      }));
    });
    countdown();
  }
  function countdown() {
    const f = box.querySelector('.spframe'); let k = 3;
    const show = t => { f?.querySelector('.spcd')?.remove(); if (t && f) { const d = document.createElement('div'); d.className = 'spcd'; d.innerHTML = `<span>${t}</span>`; f.appendChild(d); } };
    const step = () => { if (!G || G.over) return; if (k > 0) { show(k); api.sound('tap'); k--; setTimeout(step, 800); } else { show('¡Ya!'); api.sound('star'); setTimeout(() => show(''), 600); G.live = true; box.querySelector('#spG')?.classList.remove('lock'); startClock(); } };
    step();
  }
  async function revancha() {
    const L = G.L, gen = generar(G.tema, G.lv);
    try { const s = await api.store.db.doc(L.id).get(); const d = s.data(); Object.assign(d, { grid: gen.grid, words: gen.words.join(','), round: (d.round || 1) + 1, started: Date.now() }); await api.store.db.doc(L.id).set(d); } catch { api.toast('No he podido avisar a los demás'); }
  }
  function quit() {
    if (G && !G.over && G.live && G.found.length) return api.modal(`<div style="text-align:center"><h2>¿Salir de la partida?</h2><p class="note">Si sales ahora, los demás siguen sin ti.</p><div class="acts"><button class="btn" data-close>Seguir jugando</button><button class="btn ghost" data-close id="spQ">Salir</button></div></div>`), document.getElementById('spQ').onclick = menu;
    menu();
  }
  function hint() {
    if (!G || G.over || !G.live) return; const done = new Set(G.found.map(f => f.w)), left = G.words.filter(w => !done.has(w)); if (!left.length) return;
    const w = left[Math.random() * left.length | 0], n = G.n;
    for (let a = 0; a < n * n; a++) for (const [dr, dc] of Object.values(DIRS)) { const r0 = a / n | 0, c0 = a % n, r1 = r0 + dr * (w.length - 1), c1 = c0 + dc * (w.length - 1); if (r1 < 0 || r1 >= n || c1 < 0 || c1 >= n) continue;
      let ok = true; for (let i = 0; i < w.length; i++) if (G.grid[(r0 + dr * i) * n + c0 + dc * i] !== w[i]) { ok = false; break; }
      if (ok) { G.hints++; const sp = box.querySelectorAll('.spg .lt span')[a]; sp.classList.remove('hint'); void sp.offsetWidth; sp.classList.add('hint'); api.toast(G.mys ? `🆘 Aquí empieza una palabra de ${w.length} letras` : `🆘 Aquí empieza «${w}»`); return; } }
  }

  /* ---------- botones ---------- */
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-tema],[data-lv],[data-mys],[data-m],[data-a]'); if (!t) return;
    if (t.dataset.tema) { sel.tema = t.dataset.tema; api.sound('tap'); return menu(); }
    if (t.dataset.lv) { sel.lv = t.dataset.lv; api.sound('tap'); return menu(); }
    if (t.dataset.mys) { sel.mys = t.dataset.mys === '1'; api.sound('tap'); return menu(); }
    const m = t.dataset.m, a = t.dataset.a;
    if (m === 'solo') { prog.sel = sel; api.setProg('sopa', prog); start('solo'); }
    else if (m === 'new') create();
    else if (m === 'join') join();
    else if (a === 'go') box.onLobbyGo && box.onLobbyGo();
    else if (a === 'hint') hint();
    else if (a === 'quit') quit();
    else if (a === 'menu') { if (G && !G.over && G.found.length) return api.modal(`<div style="text-align:center"><h2>¿Dejar la sopa?</h2><p class="note">Si sales, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="spQ">Salir</button></div></div>`), document.getElementById('spQ').onclick = menu; menu(); }
  });
  box.addEventListener('contextmenu', e => e.preventDefault());
  menu();
  return { busy: () => !!(G && !G.over && G.found.length > 0), unmount() { cleanup(); } };
}
