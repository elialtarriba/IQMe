// IQMe · RETO DE INGENIO · el juego (pantallas y dibujo)
// Las preguntas están en ingenio-banco.js y la corrección en ingenio-puntuacion.js.
import * as BK from './ingenio-banco.js';
import { corregir, resultadoEvaluacion, lineas, csv } from './ingenio-puntuacion.js';
const { COLORES, NOMBRE_FORMA, BLOQUES, INSTRUCCIONES, EVAL_ITEMS, EVAL_VERSION } = BK;
const INK = '#3b2a1e', PET = COLORES.petroleo, OCRE = COLORES.ocre;
const dark = { petroleo: '#0f4247', ocre: '#a8741c', teja: '#8a3422' };
const LET = 'ABCDEF';

/* ---------- dibujo con geometría exacta ---------- */
function forma(f, cx, cy, s, col) {
  const fill = COLORES[col] || PET, st = `fill="${fill}" stroke="${dark[col] || '#0f4247'}" stroke-width="${Math.max(1.5, s * .045)}" stroke-linejoin="round"`, r = s / 2;
  const poly = pts => `<polygon points="${pts.map(p => p.map(v => v.toFixed(2)).join(',')).join(' ')}" ${st}/>`;
  const reg = (k, rot, rr = r) => Array.from({ length: k }, (_, i) => { const a = rot + i * 2 * Math.PI / k; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  switch (f) {
    case 'circulo': return `<circle cx="${cx}" cy="${cy}" r="${r * .92}" ${st}/>`;
    case 'cuadrado': return `<rect x="${cx - r * .8}" y="${cy - r * .8}" width="${r * 1.6}" height="${r * 1.6}" ${st}/>`;
    case 'triangulo': return poly(reg(3, -Math.PI / 2, r * 1.02).map(([x, y]) => [x, y + r * .16]));
    case 'rombo': return poly([[cx, cy - r], [cx + r * .78, cy], [cx, cy + r], [cx - r * .78, cy]]);
    case 'hexagono': return poly(reg(6, 0, r * .95));
    case 'estrella': return poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r * 1.02; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a) + r * .06]; }));
  }
  return '';
}
const SITIOS = { 1: [[50, 50, 58]], 2: [[29, 50, 36], [71, 50, 36]], 3: [[50, 29, 33], [29, 71, 33], [71, 71, 33]] };
const celda = o => `<svg viewBox="0 0 100 100" class="fg">${(SITIOS[o.n] || SITIOS[1]).map(([x, y, s]) => forma(o.f, x, y, s, o.c)).join('')}</svg>`;
function piezaSVG(cs, color = PET) {
  const w = Math.max(...cs.map(p => p[0])) + 1, h = Math.max(...cs.map(p => p[1])) + 1, m = Math.max(w, h), u = 100 / (m + 1), ox = (100 - w * u) / 2, oy = (100 - h * u) / 2;
  return `<svg viewBox="0 0 100 100" class="fg">${cs.map(([x, y]) => `<rect x="${(ox + x * u + .8).toFixed(2)}" y="${(oy + y * u + .8).toFixed(2)}" width="${(u - 1.6).toFixed(2)}" height="${(u - 1.6).toFixed(2)}" rx="${(u * .12).toFixed(2)}" fill="${color}" stroke="#0f4247" stroke-width="1.4"/>`).join('')}</svg>`;
}
const figSola = f => `<svg viewBox="0 0 100 100" class="fg">${forma(f, 50, 50, 62, 'petroleo')}</svg>`;

export const HELP = { title: 'Reto de ingenio', steps: [
  { t: 'Tres tipos de reto', d: 'Patrones (la figura que falta), Deducción (ordenar con pistas) y Giros (la misma pieza vista girada).', pic: 'icono-ingenio.webp' },
  { t: 'Practicar', d: 'Eliges cuántas preguntas (10, 20 o 30) y el tipo. Arrastra la pieza hasta el hueco y encaja con un clic (o tócala). Después de cada respuesta ves la solución y por qué. Si aciertas, sube la dificultad.', img: `<svg viewBox="0 0 220 130"><rect x="20" y="15" width="80" height="80" rx="12" fill="#fff8ea" stroke="#d9bf93" stroke-width="3"/>${forma('triangulo', 60, 55, 50, 'ocre')}<text x="150" y="68" text-anchor="middle" font-size="34">✔</text></svg>` },
  { t: 'Evaluación piloto', d: '30 preguntas fijas, sin pistas. Al final ves tus aciertos por bloque, por ejemplo «Patrones: 8 de 10». No es un test de CI.', img: `<svg viewBox="0 0 220 130"><text x="110" y="58" text-anchor="middle" font-size="22" font-weight="800" fill="#1d6b73">Patrones: 8 de 10</text><text x="110" y="92" text-anchor="middle" font-size="15" font-weight="700" fill="#a8741c">versión piloto</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .ig{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px 12px calc(20px + env(safe-area-inset-bottom))}
  .ig>*{width:min(480px,100%)}
  .ig .top{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
  .ig .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:3px 9px;font-weight:800;font-size:13px;white-space:nowrap}
  .ig .pill.lv{background:${PET};color:#fff;border-color:transparent}.ig button.pill{cursor:pointer}
  .ig .card{background:#fbf6ea;border:2px solid #e2d2b4;border-radius:22px;padding:14px;box-shadow:0 4px 0 #d9c6a2;display:grid;gap:10px}
  .ig .card h3{font:800 20px var(--fh);color:${INK}}.ig .card p{margin:0;color:#6e5a44;font-size:15px;line-height:1.4}
  .ig .hero{width:130px;height:130px;border-radius:26px;display:block;margin:0 auto;box-shadow:0 6px 0 #d9c6a2}
  .ig .big{display:flex;align-items:center;gap:12px;text-align:left;background:#fff8ea;border:2px solid #d9bf93;border-radius:18px;padding:12px 14px;box-shadow:0 5px 0 #c9a774;cursor:pointer;color:${INK}}
  .ig .big:active{transform:translateY(4px);box-shadow:0 1px 0 #c9a774}
  .ig .big .ic{width:46px;height:46px;flex:none;border-radius:12px;background:#fff;border:2px solid #e2d2b4;display:grid;place-items:center}.ig .big .ic svg{width:38px;height:38px}
  .ig .big b{font:800 18px var(--fh)}.ig .big small{display:block;color:#8a6c4d;font-weight:700;font-size:13px}.ig .big em{margin-left:auto;font-style:normal;font-weight:800;color:${PET}}
  .ig .tag{display:inline-block;background:#fdeccb;color:#8a5a12;border:1.5px solid #e9c27a;border-radius:99px;padding:2px 10px;font-weight:800;font-size:12.5px}
  .ig .board{background:${PET};border-radius:22px;padding:10px;box-shadow:inset 0 0 0 3px #134d53,inset 0 0 0 6px ${OCRE}55,0 6px 0 #0f4247,0 10px 18px #0f424740}
  .ig .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .ig .tile{aspect-ratio:1;background:#fbf4e4;border-radius:14px;box-shadow:inset 0 -3px 0 #e3d2b3,0 2px 0 #0f424760;display:grid;place-items:center;position:relative}
  .ig .tile .fg{width:86%;height:86%}
  .ig .tile.q{background:#fbf4e4 repeating-linear-gradient(45deg,transparent 0 8px,#e2a53a22 8px 10px);border:3px dashed ${OCRE};font:800 38px var(--fh);color:${OCRE}}
  .ig .ask{font:700 16px var(--fb);color:${INK};text-align:center;margin:0}
  .ig .ops{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.ig .ops.o2{grid-template-columns:repeat(2,1fr)}.ig .ops.o4{grid-template-columns:repeat(4,1fr)}.ig .ops.o5{grid-template-columns:repeat(5,1fr)}
  .ig .op{aspect-ratio:1;background:#fbf4e4;border:3px solid #e2d2b4;border-radius:16px;box-shadow:0 4px 0 #d9c6a2;position:relative;display:grid;place-items:center;cursor:pointer;padding:0}
  .ig .op .fg{width:82%;height:82%}.ig .op i{position:absolute;left:6px;top:3px;font:800 13px var(--fh);font-style:normal;color:#9a8466}
  .ig .op.sel{border-color:${PET};box-shadow:0 0 0 3px ${PET}55,0 4px 0 #d9c6a2;transform:translateY(-2px)}
  .ig .op.ok{border-color:#3e9a5a;background:#eaf6e6;box-shadow:0 0 0 3px #3e9a5a55}.ig .op.ko{border-color:#c4553a;background:#fbe9e4}
  .ig .op.nm{aspect-ratio:auto;padding:8px 4px 6px;display:flex;flex-direction:column;gap:2px}.ig .op.nm .fg{width:52px;height:52px}.ig .op.nm span{font-weight:800;font-size:12.5px;color:${INK}}
  .ig .row{display:flex;gap:8px;justify-content:center}.ig .slot{flex:1;max-width:78px;aspect-ratio:1;border-radius:14px;background:#fbf4e4;box-shadow:inset 0 -3px 0 #e3d2b3;display:grid;place-items:center;font:800 26px var(--fh);color:#c9b48f;position:relative}
  .ig .slot.q{border:3px dashed ${OCRE};color:${OCRE}}.ig .slot small{position:absolute;bottom:-22px;font:800 14px var(--fh);color:#f3e6c9}
  .ig .clues{margin:0;padding:12px 14px 12px 34px;background:#fff8ea;border:2px dashed #e2c995;border-radius:16px;display:grid;gap:6px;font-size:15.5px;color:${INK};line-height:1.35}
  .ig .model{display:flex;align-items:center;gap:12px;justify-content:center}.ig .model .tile{width:132px}.ig .model b{font:800 16px var(--fh);color:#f3e6c9}
  .ig .conf{min-height:56px;font-size:19px}
  .ig .fb{border-radius:18px;padding:12px 14px;display:grid;gap:6px;font-size:15px;line-height:1.4}.ig .fb.ok{background:#eaf6e6;border:2px solid #9fd0a8}.ig .fb.ko{background:#fbe9e4;border:2px solid #e7aa9a}
  .ig .fb b{font:800 19px var(--fh)}.ig .fb ul{margin:0;padding-left:18px}
  .ig .prog{height:10px;border-radius:9px;background:#eadbbf;overflow:hidden}.ig .prog i{display:block;height:100%;background:linear-gradient(90deg,${PET},${OCRE});border-radius:9px;transition:width .3s}
  .ig .res{display:grid;gap:8px}.ig .res div{display:flex;justify-content:space-between;align-items:center;background:#fff8ea;border:2px solid #e2d2b4;border-radius:16px;padding:12px 16px;font:800 19px var(--fh);color:${INK}}.ig .res div span{color:${PET}}
  .ig ol.ins{margin:0;padding-left:22px;display:grid;gap:6px;color:${INK};font-size:15px;line-height:1.4}
  .ig .note{color:#8a6c4d;font-size:13.5px;text-align:center;margin:0}
  .ig .op{touch-action:none;-webkit-user-select:none;user-select:none}.ig .op.lift{opacity:.35}
  .ig [data-drop].hov{outline:4px solid #3e9a5a;outline-offset:2px;background:#eaf6e6}
  .ig [data-drop].fill{border:3px solid ${PET};background:#fbf4e4;color:inherit;animation:igPop .35s}.ig .slot.fill .fg{width:78%;height:78%}
  @keyframes igPop{40%{transform:scale(1.12)}}
  .igGhost{position:fixed;z-index:999;pointer-events:none;width:86px;height:86px;margin:-43px 0 0 -43px;border-radius:16px;background:#fbf4e4;border:3px solid ${PET};box-shadow:0 12px 22px #0005;display:grid;place-items:center;transform:rotate(-4deg) scale(1.05)}.igGhost .fg{width:80%;height:80%}
  .ig .cnt{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ig .cnt b{font-size:14.5px;color:#6e5a44}.ig .cnt button{min-width:52px;padding:6px 12px;border-radius:99px;border:2px solid #d9bf93;background:#fff8ea;font:800 15px var(--fh);color:${INK}}.ig .cnt button.on{background:${PET};color:#fff;border-color:${PET}}
  .ig .tip{font-size:13.5px;color:#8a6c4d;text-align:center;margin:-4px 0 0;font-weight:700}
  .ig .pencil{display:block;margin:-6px auto 0;width:120px;height:26px}
  </style><div class="ig" id="ig"></div>`;
  const box = root.querySelector('#ig');
  let prog = {}, modo = null, cur = null, eleccion = -1, t0 = 0, respondido = false;
  let P = { tipo: 'patron', nivel: 1, racha: 0, fallos: 0, hechas: 0, aciertos: 0, log: [] };
  let E = null; // evaluación en curso

  const icono = t => t === 'patron' ? `<svg viewBox="0 0 100 100">${forma('circulo', 30, 30, 34, 'petroleo')}${forma('triangulo', 70, 30, 34, 'ocre')}${forma('cuadrado', 30, 70, 34, 'teja')}<text x="70" y="82" text-anchor="middle" font-size="34" font-weight="800" fill="${OCRE}">?</text></svg>`
    : t === 'logica' ? `<svg viewBox="0 0 100 100">${forma('estrella', 22, 50, 28, 'petroleo')}${forma('rombo', 50, 50, 28, 'petroleo')}${forma('hexagono', 78, 50, 28, 'petroleo')}<path d="M12 78h76" stroke="${OCRE}" stroke-width="5" stroke-linecap="round"/></svg>`
    : t === 'giro' ? `<svg viewBox="0 0 100 100"><path d="M78 30a34 34 0 1 1-30-14" fill="none" stroke="${OCRE}" stroke-width="6" stroke-linecap="round"/><path d="M42 6l10 10-12 8" fill="none" stroke="${OCRE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${[[38, 40], [50, 40], [50, 52], [62, 52]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="2" fill="${PET}"/>`).join('')}</svg>`
    : `<svg viewBox="0 0 100 100">${forma('circulo', 32, 32, 30, 'ocre')}${forma('rombo', 68, 32, 30, 'petroleo')}${forma('triangulo', 32, 70, 30, 'teja')}${forma('hexagono', 68, 70, 30, 'petroleo')}</svg>`;
  const lapiz = `<svg class="pencil" viewBox="0 0 120 26"><path d="M8 13h84" stroke="#c9b48f" stroke-width="1.6" stroke-dasharray="3 4" stroke-linecap="round"/><g transform="rotate(-8 100 13)"><rect x="70" y="8" width="36" height="10" rx="2" fill="${PET}"/><polygon points="106,8 116,13 106,18" fill="#e9c99a"/><polygon points="112,11 116,13 112,15" fill="#0f4247"/></g></svg>`;

  /* ---------- menú ---------- */
  function menu() {
    modo = null; E = null; cur = null;
    const ev = prog.evals || [];
    box.innerHTML = `<div class="card" style="text-align:center"><img class="hero" src="${IQI('icono-ingenio.webp')}" alt=""><h3>Reto de ingenio</h3><p>Patrones, deducción y giros. Practica a tu ritmo o haz la evaluación piloto.</p>${lapiz}</div>
      <div class="card"><h3>🧩 Practicar</h3><p>Ves la solución y la explicación después de cada respuesta.</p><div class="cnt"><b>¿Cuántas preguntas?</b>${[10, 20, 30].map(n => `<button data-n="${n}" class="${(prog.n || 20) === n ? 'on' : ''}">${n}</button>`).join('')}</div>
        ${[['patron', 'Patrones visuales', 'Completa la cuadrícula'], ['logica', 'Deducción lógica', 'Ordena con pistas'], ['giro', 'Rotación mental', 'La misma pieza, girada'], ['mezcla', 'De todo un poco', 'Los tres tipos, alternados']].map(([t, n, d]) => `<button class="big" data-p="${t}"><span class="ic">${icono(t)}</span><span><b>${n}</b><small>${d}${t !== 'mezcla' && prog.nivel?.[t] ? ` · nivel ${prog.nivel[t]}` : ''}</small></span><em>›</em></button>`).join('')}</div>
      <div class="card"><h3>📋 Evaluación <span class="tag">versión piloto</span></h3><p>30 preguntas fijas (10 por bloque), iguales para todos y sin pistas. Al final ves tus aciertos por bloque. No es un test de CI ni te compara con nadie.</p>
        <button class="btn" data-a="ev">Empezar la evaluación</button>${ev.length ? `<button class="btn ghost" data-a="evh">Mis evaluaciones (${ev.length})</button>` : ''}</div>`;
  }

  /* ---------- practicar ---------- */
  function practicar(t) {
    modo = 'p'; P = { total: prog.n || 20, tipo: t, mezcla: t === 'mezcla', nivel: 1, racha: 0, fallos: 0, hechas: 0, aciertos: 0, log: [], t0: Date.now() };
    siguienteP();
  }
  function siguienteP() {
    if (P.mezcla) P.tipo = ['patron', 'logica', 'giro'][P.hechas % 3];
    P.nivel = (prog.nivel?.[P.tipo]) || 1;
    cur = BK.generar(P.tipo, P.nivel); eleccion = -1; respondido = false; t0 = Date.now();
    pintar();
  }
  function cabecera() {
    if (modo === 'p') return `<div class="top"><span class="pill lv">${BLOQUES[cur.tipo]}</span><span class="pill">Pregunta ${Math.min(P.total, P.hechas + (respondido ? 0 : 1))} de ${P.total}</span><span class="pill">Nivel ${cur.nivel} de 5</span><span class="pill">✔ ${P.aciertos}</span><button class="pill" data-a="snd">${api.soundOn() ? '🔊' : '🔇'}</button><button class="pill" data-a="fin">Terminar</button></div><div class="prog"><i style="width:${P.hechas / P.total * 100}%"></i></div>`;
    const n = E.i - E.ini + 1, tot = EVAL_ITEMS.filter(x => x.tipo === cur.tipo).length;
    return `<div class="top"><span class="pill lv">${BLOQUES[cur.tipo]}</span><span class="pill">Pregunta ${n} de ${tot}</span><span class="tag" style="align-self:center">piloto ${EVAL_VERSION}</span><button class="pill" data-a="snd">${api.soundOn() ? '🔊' : '🔇'}</button></div><div class="prog"><i style="width:${E.i / EVAL_ITEMS.length * 100}%"></i></div>`;
  }
  function cuerpo(it) {
    if (it.tipo === 'patron') return `<p class="ask">¿Qué casilla falta?</p><div class="board" style="max-width:310px;margin:0 auto"><div class="grid3">${it.celdas.map(c => c ? `<div class="tile">${celda(c)}</div>` : '<div class="tile q" data-drop>?</div>').join('')}</div></div>`;
    if (it.tipo === 'logica') return `<div class="board"><div class="row" style="padding-bottom:22px">${Array.from({ length: it.figs.length }, (_, i) => `<div class="slot ${i + 1 === it.k ? 'q' : ''}" ${i + 1 === it.k ? 'data-drop' : ''}>${i + 1 === it.k ? '?' : ''}<small>${i + 1}</small></div>`).join('')}</div></div>
      <ol class="clues">${it.pistas.map(o => `<li>${BK.textoPista(o)}</li>`).join('')}</ol><p class="ask">¿Qué figura está en la posición ${it.k}?</p>`;
    if (it.tipo === 'giro') return `<div class="board"><div class="model"><b>Modelo</b><div class="tile">${piezaSVG(it.pieza)}</div><b>→</b><div class="tile q" data-drop>?</div></div></div><p class="ask">¿Cuál es la misma pieza, solo girada?</p>`;
  }
  function opciones(it) {
    const n = it.opciones.length;
    if (it.tipo === 'logica') return `<div class="ops ${n === 3 ? '' : n === 4 ? 'o4' : 'o5'}">${it.opciones.map((f, i) => `<button class="op nm" data-o="${i}">${figSola(f)}<span>${NOMBRE_FORMA[f]}</span></button>`).join('')}</div>`;
    return `<div class="ops ${n === 4 ? 'o4' : n === 5 ? 'o5' : ''}">${it.opciones.map((o, i) => `<button class="op" data-o="${i}"><i>${LET[i]}</i>${it.tipo === 'patron' ? celda(o) : piezaSVG(o)}</button>`).join('')}</div>`;
  }
  function pintar(fb) {
    box.innerHTML = cabecera() + cuerpo(cur) + (fb ? '' : '<p class="tip">👆 Arrastra la pieza hasta el hueco (o tócala)</p>') + opciones(cur) + (fb || `<button class="btn conf" data-a="ok" ${eleccion < 0 ? 'disabled' : ''}>Confirmar</button>`);
    if (eleccion >= 0) { box.querySelector(`[data-o="${eleccion}"]`)?.classList.add('sel'); llenar(false); }
  }
  function llenar(anim = true) { // pone la pieza elegida en el hueco
    const h = box.querySelector('[data-drop]'); if (!h || eleccion < 0) return; const o = cur.opciones[eleccion];
    h.innerHTML = (cur.tipo === 'patron' ? celda(o) : cur.tipo === 'giro' ? piezaSVG(o) : figSola(o)) + (cur.tipo === 'logica' ? `<small>${cur.k}</small>` : '');
    h.classList.add('fill'); if (!anim) h.style.animation = 'none';
  }
  function elegir(i, arrastrada) {
    if (respondido || !cur) return; eleccion = i; box.querySelectorAll('.op').forEach(b => b.classList.toggle('sel', +b.dataset.o === i));
    const c = box.querySelector('[data-a=ok]'); if (c) c.disabled = false; llenar(); api.sound(arrastrada ? 'click' : 'tap');
  }
  function confirmar() {
    if (eleccion < 0 || respondido) return; respondido = true; const ms = Date.now() - t0;
    if (modo === 'e') { E.resp.push({ id: cur.id, eleccion, ms }); api.sound('tap'); E.i++; return E.i >= EVAL_ITEMS.length ? finEval() : itemEval(); }
    const ok = corregir(cur, eleccion); P.hechas++; if (ok) P.aciertos++; P.log.push({ tipo: cur.tipo, nivel: cur.nivel, ok, ms });
    api.sound(ok ? 'star' : 'bump');
    // dificultad progresiva: 2 aciertos seguidos suben un nivel, 2 fallos seguidos lo bajan
    const t = cur.tipo; prog.nivel = prog.nivel || {}; let nv = prog.nivel[t] || 1;
    if (ok) { P.racha++; P.fallos = 0; if (P.racha >= 2 && nv < 5) { nv++; P.racha = 0; api.toast('¡Sube la dificultad! Nivel ' + nv); } } else { P.fallos++; P.racha = 0; if (P.fallos >= 2 && nv > 1) { nv--; P.fallos = 0; } }
    prog.nivel[t] = nv; prog.practica = { hechas: (prog.practica?.hechas || 0) + 1, aciertos: (prog.practica?.aciertos || 0) + (ok ? 1 : 0) }; api.setProg('ingenio', prog);
    const fb = `<div class="fb ${ok ? 'ok' : 'ko'}"><b>${ok ? '✔ ¡Correcto!' : `✘ No es esa. La buena es ${cur.tipo === 'logica' ? BK.ART[cur.opciones[cur.resp]] + ' ' + NOMBRE_FORMA[cur.opciones[cur.resp]] : 'la ' + LET[cur.resp]}.`}</b><ul>${BK.explicacion(cur).map(x => `<li>${x}</li>`).join('')}</ul></div>${P.hechas >= P.total ? '<button class="btn conf" data-a="fin">🏁 Ver mi resultado</button>' : '<button class="btn conf" data-a="next">Siguiente</button>'}`;
    pintar(fb);
    box.querySelectorAll('.op').forEach((b, i) => { b.disabled = true; if (i === cur.resp) b.classList.add('ok'); else if (i === eleccion) b.classList.add('ko'); });
    box.querySelector('.fb')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function finPractica() {
    if (P.hechas >= 3) api.finish({ game: 'ingenio', modo: 'practica', hechas: P.hechas, aciertos: P.aciertos, porTipo: ['patron', 'logica', 'giro'].map(t => { const l = P.log.filter(x => x.tipo === t); return { t, n: l.length, ok: l.filter(x => x.ok).length, nivel: prog.nivel?.[t] || 1 }; }).filter(x => x.n) });
    api.modal(`<div style="text-align:center"><h2>${P.hechas ? '¡Buen entrenamiento! 🧩' : 'Hasta la próxima'}</h2>${P.hechas ? `<p style="font:800 22px var(--fh)">${P.aciertos} de ${P.hechas} aciertos</p><p class="note">La próxima vez sigues en el nivel al que has llegado.</p>` : ''}<div class="acts"><button class="btn" data-close>Volver</button></div>${P.hechas >= 3 ? '<p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>' : ''}</div>`);
    menu();
  }

  /* ---------- evaluación ---------- */
  function intro() {
    modo = 'i';
    box.innerHTML = `<div class="card"><h3>📋 Evaluación · <span class="tag">versión piloto ${EVAL_VERSION}</span></h3><p>Instrucciones (son las mismas para todo el mundo):</p><ol class="ins">${INSTRUCCIONES.general.map(x => `<li>${x}</li>`).join('')}</ol></div>
      <button class="btn conf" data-a="evgo">Empezar</button><button class="btn ghost" data-a="menu">Ahora no</button>`;
  }
  function bloque() { // explicación antes de cada bloque, con un ejemplo resuelto que no puntúa
    const t = cur.tipo, ej = { patron: BK.generar('patron', 1, BK.rng(7)), logica: BK.generar('logica', 1, BK.rng(11)), giro: BK.generar('giro', 1, BK.rng(5)) }[t];
    const ejHtml = t === 'patron' ? `<div class="board" style="max-width:220px;margin:0 auto"><div class="grid3">${ej.celdas.map(c => c ? `<div class="tile">${celda(c)}</div>` : `<div class="tile" style="box-shadow:0 0 0 3px #3e9a5a">${celda(ej.opciones[ej.resp])}</div>`).join('')}</div></div>`
      : t === 'logica' ? `<ol class="clues">${ej.pistas.map(o => `<li>${BK.textoPista(o)}</li>`).join('')}</ol><p class="ask">Solución: ${BK.soluciones(ej.figs, ej.pistas)[0].map((f, i) => `${i + 1}. ${NOMBRE_FORMA[f]}`).join(' · ')}</p>`
      : `<div class="board"><div class="model"><b>Modelo</b><div class="tile" style="width:96px">${piezaSVG(ej.pieza)}</div><b>→</b><div class="tile" style="width:96px;box-shadow:0 0 0 3px #3e9a5a">${piezaSVG(ej.opciones[ej.resp])}</div></div></div>`;
    box.innerHTML = `<div class="top"><span class="pill lv">Bloque ${['patron', 'logica', 'giro'].indexOf(t) + 1} de 3 · ${BLOQUES[t]}</span></div><div class="card"><h3>${BLOQUES[t]}</h3><p>${INSTRUCCIONES[t]}</p><p><b>Ejemplo resuelto</b> (no cuenta):</p>${ejHtml}</div><button class="btn conf" data-a="evb">Empezar el bloque</button>`;
  }
  function itemEval() {
    cur = EVAL_ITEMS[E.i]; eleccion = -1; respondido = false;
    if (!E.visto[cur.tipo]) { E.visto[cur.tipo] = 1; E.ini = E.i; modo = 'b'; return bloque(); }
    modo = 'e'; t0 = Date.now(); pintar();
  }
  function finEval() {
    modo = 'r'; const res = resultadoEvaluacion(E.resp); res.intento = (prog.evals?.length || 0) + 1;
    prog.evals = [...(prog.evals || []), res]; api.setProg('ingenio', prog);
    api.finish({ game: 'ingenio', modo: 'evaluacion', version: res.version, bloques: res.bloques, intento: res.intento });
    api.sound('star'); api.toast('Evaluación terminada. ¡Gracias!');
    box.innerHTML = `<div class="card" style="text-align:center"><h3>Resultados · <span class="tag">versión piloto ${res.version}</span></h3>
      <div class="res">${Object.entries(res.bloques).map(([t, b]) => `<div>${BLOQUES[t]}<span>${b.aciertos} de ${b.total}</span></div>`).join('')}</div>
      <p class="note">Son aciertos por bloque en una prueba piloto. No es un CI, no es un percentil y no te compara con nadie. ${res.intento > 1 ? `Es tu intento n.º ${res.intento}: al repetir, las preguntas ya te suenan, así que no es comparable con el primero.` : ''}</p></div>
      <button class="btn conf" data-a="menu">Volver</button><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>`;
  }
  function historial() {
    const ev = prog.evals || [], df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    api.modal(`<h2>📋 Mis evaluaciones</h2><p class="note" style="text-align:left">Versión piloto: solo aciertos por bloque. El tiempo se guarda aparte para estudiar las preguntas, no puntúa.</p>
      <div class="hist" style="display:grid;gap:8px;margin:8px 0">${ev.slice().reverse().map(e => `<div style="background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:8px 12px"><b>${df.format(new Date(e.fecha))}</b> · <small>${e.version} · intento ${e.intento || 1}</small><div style="font-weight:800;margin-top:4px">${lineas(e).join(' · ')}</div></div>`).join('')}</div>
      <div class="acts"><button class="btn ghost" id="igCsv">📄 Copiar datos del piloto (CSV)</button><button class="btn" data-close>Cerrar</button></div>`);
    document.getElementById('igCsv').onclick = async () => { const t = csv(ev, api.me?.name || ''); try { await navigator.clipboard.writeText(t); api.toast('Datos copiados: pégalos en una hoja de cálculo'); } catch { api.toast('No se ha podido copiar'); } };
  }

  /* ---------- eventos ---------- */
  box.addEventListener('click', e => {
    const p = e.target.closest('[data-p]'); if (p) return practicar(p.dataset.p);
    if (Date.now() - noClick < 350) return;
    const nb = e.target.closest('.cnt [data-n]'); if (nb) { prog.n = +nb.dataset.n; api.setProg('ingenio', prog); box.querySelectorAll('.cnt [data-n]').forEach(b => b.classList.toggle('on', b === nb)); api.sound('tap'); return; }
    const o = e.target.closest('[data-o]'); if (o && !respondido && !o.disabled) return elegir(+o.dataset.o, false);
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'ok') return confirmar();
    if (a === 'next') return siguienteP();
    if (a === 'fin') return finPractica();
    if (a === 'menu') return menu();
    if (a === 'ev') return intro();
    if (a === 'evh') return historial();
    if (a === 'evgo') { E = { i: 0, ini: 0, resp: [], visto: {}, t0: Date.now() }; return itemEval(); }
    if (a === 'evb') { modo = 'e'; t0 = Date.now(); eleccion = -1; respondido = false; return pintar(); }
    if (a === 'snd') { api.setSound(!api.soundOn()); e.target.closest('[data-a]').textContent = api.soundOn() ? '🔊' : '🔇'; }
  });
  /* arrastrar una pieza hasta el hueco: encaja con un clic */
  let D = null, noClick = 0;
  const holeAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest ? el.closest('.ig [data-drop]') : null; };
  box.addEventListener('pointerdown', e => { const o = e.target.closest('.op[data-o]'); if (!o || o.disabled || respondido || !cur || (modo !== 'p' && modo !== 'e')) return; D = { o, i: +o.dataset.o, x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; });
  const mv = e => { if (!D || e.pointerId !== D.id) return;
    if (!D.on) { if (Math.hypot(e.clientX - D.x, e.clientY - D.y) < 8) return; D.on = true; D.o.classList.add('lift'); D.g = document.createElement('div'); D.g.className = 'igGhost'; D.g.innerHTML = D.o.querySelector('svg').outerHTML; document.body.appendChild(D.g); api.sound('pick'); }
    e.preventDefault(); D.g.style.left = e.clientX + 'px'; D.g.style.top = e.clientY + 'px'; const h = holeAt(e.clientX, e.clientY); box.querySelectorAll('[data-drop]').forEach(x => x.classList.toggle('hov', x === h)); };
  const up = e => { if (!D || e.pointerId !== D.id) return; const d = D; D = null; if (!d.on) return; noClick = Date.now(); d.g.remove(); d.o.classList.remove('lift'); box.querySelectorAll('[data-drop]').forEach(x => x.classList.remove('hov'));
    if (e.type === 'pointerup' && holeAt(e.clientX, e.clientY)) elegir(d.i, true); else api.sound('bump'); };
  addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  (async () => { prog = (await api.getProg('ingenio')) || {}; menu(); })();
  return { busy: () => !!(E && (modo === 'e' || modo === 'b') && E.resp.length > 0), unmount() { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); D?.g?.remove(); } };
}
