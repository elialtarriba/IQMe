// IQMe · RETO DE INGENIO · banco de preguntas
// Aquí solo hay datos y reglas: generadores para Practicar, el conjunto fijo de la Evaluación
// y un verificador que comprueba por código que cada pregunta tiene UNA sola respuesta correcta.
// No dibuja nada ni puntúa (eso está en ingenio.js e ingenio-puntuacion.js).

export const COLORES = { petroleo: '#1d6b73', ocre: '#e2a53a', teja: '#c4553a' };
export const NOMBRE_COLOR = { petroleo: 'azul petróleo', ocre: 'ocre', teja: 'teja' };
export const FORMAS = ['circulo', 'cuadrado', 'triangulo', 'rombo', 'hexagono', 'estrella'];
export const NOMBRE_FORMA = { circulo: 'círculo', cuadrado: 'cuadrado', triangulo: 'triángulo', rombo: 'rombo', hexagono: 'hexágono', estrella: 'estrella' };
export const ART = { circulo: 'el', cuadrado: 'el', triangulo: 'el', rombo: 'el', hexagono: 'el', estrella: 'la' };
export const BLOQUES = { patron: 'Patrones', logica: 'Deducción', giro: 'Giros' };
export const NIVELES = 5;

/* ---------- azar reproducible ---------- */
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pick = (R, a) => a[Math.floor(R() * a.length)];
const shuffle = (R, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const same = (a, b) => a.f === b.f && a.c === b.c && a.n === b.n;

/* =====================================================================
   1. PATRONES VISUALES: cuadrícula 3×3, falta la casilla de abajo a la derecha
   Cada casilla = { f: forma, c: color, n: cuántas figuras (1-3) }
   ===================================================================== */
const PLAN_PATRON = { // qué regla sigue cada rasgo en cada nivel
  1: { f: 'fila', c: 'col', n: 'fijo' },
  2: { f: 'latin', c: 'fila', n: 'fijo' },
  3: { f: 'latin', c: 'latin2', n: 'fijo' },
  4: { f: 'latin', c: 'col', n: 'col' },
  5: { f: 'latin', c: 'latin2', n: 'latin2' },
};
function rejilla(R, regla, valores) { // 3×3 valores según la regla
  const v = shuffle(R, valores).slice(0, 3), g = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    g.push(regla === 'fila' ? v[r] : regla === 'col' ? v[c] : regla === 'latin' ? v[(c + r) % 3] : regla === 'latin2' ? v[(c + 2 * r) % 3] : v[0]);
  }
  return g;
}
// Deduce el valor que falta mirando SOLO las 8 casillas visibles. Si varias reglas encajan y dan valores distintos, es ambiguo.
export function deducir(vis) { // vis: 9 valores, el último null
  const at = (r, c) => vis[r * 3 + c], out = new Set();
  const filas = [0, 1].every(r => at(r, 0) === at(r, 1) && at(r, 1) === at(r, 2)) && at(2, 0) === at(2, 1);
  if (filas) out.add(at(2, 0));
  const cols = [0, 1].every(c => at(0, c) === at(1, c) && at(1, c) === at(2, c)) && at(0, 2) === at(1, 2);
  if (cols) out.add(at(0, 2));
  const tres = r => new Set([at(r, 0), at(r, 1), at(r, 2)]).size === 3;
  const colTres = c => new Set([at(0, c), at(1, c), at(2, c)]).size === 3;
  const vals = new Set(vis.filter(x => x != null));
  if (vals.size === 3 && tres(0) && tres(1) && colTres(0) && colTres(1) && at(2, 0) !== at(2, 1) && at(0, 2) !== at(1, 2)) {
    const falta = [...vals].find(x => x !== at(2, 0) && x !== at(2, 1));
    if (falta !== at(0, 2) && falta !== at(1, 2)) out.add(falta);
  }
  return out.size === 1 ? [...out][0] : undefined;
}
function genPatron(R, nivel) {
  const p = PLAN_PATRON[nivel];
  for (let intento = 0; intento < 200; intento++) {
    const F = rejilla(R, p.f, FORMAS), C = rejilla(R, p.c, Object.keys(COLORES)), N = p.n === 'fijo' ? Array(9).fill(1 + Math.floor(R() * 2)) : rejilla(R, p.n, [1, 2, 3]);
    const celdas = F.map((f, i) => ({ f, c: C[i], n: N[i] })), sol = celdas[8];
    celdas[8] = null;
    // distractores: cambian 1 rasgo (y en niveles altos, también 2)
    const fs = [...new Set(F)], cs = [...new Set(C)], ns = [1, 2, 3];
    let cand = [];
    for (const f of fs) if (f !== sol.f) cand.push({ ...sol, f });
    for (const c of cs) if (c !== sol.c) cand.push({ ...sol, c });
    for (const n of ns) if (n !== sol.n) cand.push({ ...sol, n });
    cand = shuffle(R, cand);
    const dos = shuffle(R, fs.filter(f => f !== sol.f)).flatMap(f => cs.filter(c => c !== sol.c).map(c => ({ ...sol, f, c })));
    const nOp = nivel <= 1 ? 4 : 6, ops = [sol];
    for (const d of [...cand, ...dos]) { if (ops.length >= nOp) break; if (!ops.some(o => same(o, d))) ops.push(d); }
    const opciones = shuffle(R, ops), resp = opciones.findIndex(o => same(o, sol));
    const it = { tipo: 'patron', nivel, celdas, opciones, resp, reglas: p };
    if (verificar(it).ok) return it;
  }
  throw new Error('No se pudo generar un patrón');
}
function explicaPatron(it) {
  const s = it.opciones[it.resp], txt = [];
  const d = { fila: 'cada fila tiene siempre la misma', col: 'cada columna tiene siempre la misma', latin: 'en cada fila y en cada columna aparecen las tres, sin repetir', latin2: 'en cada fila y en cada columna aparecen los tres, sin repetir' };
  const r = it.reglas;
  txt.push(`Forma: ${r.f === 'latin' ? 'en cada fila y en cada columna aparecen las tres formas, sin repetir' : r.f === 'fila' ? 'cada fila tiene una sola forma' : 'cada columna tiene una sola forma'} → ${NOMBRE_FORMA[s.f]}.`);
  txt.push(`Color: ${r.c === 'latin' || r.c === 'latin2' ? 'en cada fila y en cada columna aparecen los tres colores, sin repetir' : r.c === 'fila' ? 'cada fila tiene un solo color' : 'cada columna tiene un solo color'} → ${NOMBRE_COLOR[s.c]}.`);
  txt.push(`Cantidad: ${r.n === 'fijo' ? `siempre hay ${s.n}` : r.n === 'col' ? 'cada columna tiene la misma cantidad' : 'en cada fila y en cada columna hay 1, 2 y 3, sin repetir'} → ${s.n}.`);
  return txt;
}

/* =====================================================================
   2. DEDUCCIÓN LÓGICA: figuras en fila, posiciones 1 (izquierda) a n
   ===================================================================== */
const PLAN_LOGICA = {
  1: { n: 3, tipos: ['pos', 'izq', 'lado', 'extremo'] },
  2: { n: 4, tipos: ['pos', 'izq', 'lado', 'noLado', 'extremo', 'derJ'] },
  3: { n: 4, tipos: ['izq', 'lado', 'noLado', 'extremo', 'noExtremo', 'entre', 'derJ'] },
  4: { n: 5, tipos: ['pos', 'izq', 'lado', 'noLado', 'noExtremo', 'entre', 'derJ'] },
  5: { n: 5, tipos: ['izq', 'lado', 'noLado', 'extremo', 'noExtremo', 'entre', 'derJ'] },
};
function perms(a) { if (a.length <= 1) return [a]; return a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])); }
export function cumple(p, o) { // p: orden (array de figuras), o: pista
  const P = x => p.indexOf(x), n = p.length;
  switch (o.t) {
    case 'pos': return P(o.a) === o.k - 1;
    case 'izq': return P(o.a) < P(o.b);
    case 'derJ': return P(o.a) === P(o.b) + 1;
    case 'lado': return Math.abs(P(o.a) - P(o.b)) === 1;
    case 'noLado': return Math.abs(P(o.a) - P(o.b)) !== 1;
    case 'extremo': return P(o.a) === 0 || P(o.a) === n - 1;
    case 'noExtremo': return P(o.a) !== 0 && P(o.a) !== n - 1;
    case 'entre': return (P(o.b) < P(o.a) && P(o.a) < P(o.c)) || (P(o.c) < P(o.a) && P(o.a) < P(o.b));
  }
  return false;
}
export const soluciones = (figs, pistas) => perms(figs).filter(p => pistas.every(o => cumple(p, o)));
const El = f => (ART[f] === 'la' ? 'La ' : 'El ') + NOMBRE_FORMA[f], el = f => ART[f] + ' ' + NOMBRE_FORMA[f];
export function textoPista(o) {
  switch (o.t) {
    case 'pos': return `${El(o.a)} está en la posición ${o.k}.`;
    case 'izq': return `${El(o.a)} está en algún lugar a la izquierda de ${el(o.b)}.`.replace(' de el ', ' del ');
    case 'derJ': return `${El(o.a)} está justo a la derecha de ${el(o.b)}.`.replace(' de el ', ' del ');
    case 'lado': return `${El(o.a)} está al lado de ${el(o.b)}.`.replace(' de el ', ' del ');
    case 'noLado': return `${El(o.a)} no está al lado de ${el(o.b)}.`.replace(' de el ', ' del ');
    case 'extremo': return `${El(o.a)} está en uno de los dos extremos.`;
    case 'noExtremo': return `${El(o.a)} no está en ningún extremo.`;
    case 'entre': return `${El(o.a)} está en algún lugar entre ${el(o.b)} y ${el(o.c)}.`;
  }
}
function genLogica(R, nivel) {
  const pl = PLAN_LOGICA[nivel];
  for (let intento = 0; intento < 300; intento++) {
    const figs = shuffle(R, FORMAS).slice(0, pl.n), orden = shuffle(R, figs);
    const pool = [];
    for (const a of figs) {
      for (const b of figs) if (a !== b) for (const t of ['izq', 'derJ', 'lado', 'noLado']) pool.push({ t, a, b });
      for (const t of ['extremo', 'noExtremo']) pool.push({ t, a });
      pool.push({ t: 'pos', a, k: orden.indexOf(a) + 1 });
      for (const b of figs) for (const c of figs) if (new Set([a, b, c]).size === 3 && b < c) pool.push({ t: 'entre', a, b, c });
    }
    let verdad = shuffle(R, pool.filter(o => pl.tipos.includes(o.t) && cumple(orden, o) && !(o.t === 'lado' && o.a > o.b) && !(o.t === 'noLado' && o.a > o.b)));
    const pistas = [];
    for (const o of verdad) { if (soluciones(figs, pistas).length === 1) break; if (o.t === 'pos' && pistas.some(x => x.t === 'pos')) continue; pistas.push(o); }
    if (soluciones(figs, pistas).length !== 1) continue;
    for (let i = pistas.length - 1; i >= 0; i--) { const sin = pistas.filter((_, j) => j !== i); if (soluciones(figs, sin).length === 1) pistas.splice(i, 1); } // quita las que sobran
    if (pistas.length < 2) continue;
    const dadas = new Set(pistas.filter(o => o.t === 'pos').map(o => o.k));
    const libres = Array.from({ length: pl.n }, (_, i) => i + 1).filter(k => !dadas.has(k));
    const k = pick(R, libres);
    const opciones = shuffle(R, figs), resp = opciones.indexOf(orden[k - 1]);
    const it = { tipo: 'logica', nivel, figs, pistas: shuffle(R, pistas), k, opciones, resp };
    if (verificar(it).ok) return it;
  }
  throw new Error('No se pudo generar una deducción');
}

/* =====================================================================
   3. ROTACIÓN MENTAL: pieza de casillas; solo una opción es la misma pieza girada
   ===================================================================== */
const PLAN_GIRO = { 1: { n: 4, op: 3, casi: 0 }, 2: { n: 5, op: 4, casi: 0 }, 3: { n: 5, op: 4, casi: 1 }, 4: { n: 6, op: 4, casi: 1 }, 5: { n: 7, op: 5, casi: 2 } };
export const norm = cs => { const mx = Math.min(...cs.map(p => p[0])), my = Math.min(...cs.map(p => p[1])); return cs.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
export const clave = cs => norm(cs).map(p => p.join(',')).join(' ');
export const girar = (cs, k) => { let r = cs; for (let i = 0; i < ((k % 4) + 4) % 4; i++) r = r.map(([x, y]) => [-y, x]); return norm(r); }; // 90° en el sentido del reloj, k veces
export const espejo = cs => norm(cs.map(([x, y]) => [-x, y]));
const giros = cs => [0, 1, 2, 3].map(k => clave(girar(cs, k)));
function pieza(R, n) {
  const cs = [[0, 0]], has = (x, y) => cs.some(p => p[0] === x && p[1] === y);
  while (cs.length < n) { const [x, y] = pick(R, cs), [dx, dy] = pick(R, [[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!has(x + dx, y + dy)) cs.push([x + dx, y + dy]); }
  return norm(cs);
}
const conexa = cs => { const k = new Set(cs.map(p => p.join(','))), seen = new Set([cs[0].join(',')]), st = [cs[0]]; while (st.length) { const [x, y] = st.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const s = (x + dx) + ',' + (y + dy); if (k.has(s) && !seen.has(s)) { seen.add(s); st.push([x + dx, y + dy]); } } } return seen.size === cs.length; };
function casi(R, cs) { // mueve una casilla a otro sitio pegado, sin romper la pieza
  for (let t = 0; t < 60; t++) {
    const i = Math.floor(R() * cs.length), resto = cs.filter((_, j) => j !== i); if (!conexa(resto)) continue;
    const [x, y] = pick(R, resto), [dx, dy] = pick(R, [[1, 0], [-1, 0], [0, 1], [0, -1]]); const nu = [x + dx, y + dy];
    if (cs.some(p => p[0] === nu[0] && p[1] === nu[1])) continue; return norm([...resto, nu]);
  }
  return null;
}
function genGiro(R, nivel) {
  const pl = PLAN_GIRO[nivel];
  for (let intento = 0; intento < 400; intento++) {
    const p = pieza(R, pl.n), G = giros(p), M = giros(espejo(p));
    if (new Set(G).size !== 4 || M.some(m => G.includes(m))) continue; // sin simetrías: así un espejo nunca coincide
    const kOk = 1 + Math.floor(R() * 3), ops = [{ cs: girar(p, kOk), ok: true, k: kOk, por: 'giro' }], usados = new Set([clave(ops[0].cs)]);
    for (let c = 0; c < pl.casi; c++) { const q = casi(R, p); if (!q) continue; const g = giros(q); if (g.some(x => G.includes(x)) || g.some(x => usados.has(x))) continue; const o = girar(q, Math.floor(R() * 4)); ops.push({ cs: o, ok: false, por: 'casi' }); usados.add(clave(o)); }
    for (let t = 0; ops.length < pl.op && t < 20; t++) { const o = girar(espejo(p), Math.floor(R() * 4)); if (usados.has(clave(o))) continue; ops.push({ cs: o, ok: false, por: 'espejo' }); usados.add(clave(o)); }
    if (ops.length < pl.op) continue;
    const opciones = shuffle(R, ops), resp = opciones.findIndex(o => o.ok);
    const it = { tipo: 'giro', nivel, pieza: p, opciones: opciones.map(o => o.cs), por: opciones.map(o => o.por), k: kOk, resp };
    if (verificar(it).ok) return it;
  }
  throw new Error('No se pudo generar un giro');
}

/* ---------- generar y verificar ---------- */
export function generar(tipo, nivel, R = Math.random) { return ({ patron: genPatron, logica: genLogica, giro: genGiro })[tipo](R, Math.max(1, Math.min(NIVELES, nivel))); }
export function verificar(it) { // comprueba por código que hay una sola respuesta correcta
  if (it.tipo === 'patron') {
    const sol = {}; for (const a of ['f', 'c', 'n']) { const v = deducir(it.celdas.map(x => x ? x[a] : null)); if (v === undefined) return { ok: false, motivo: 'rasgo ambiguo: ' + a }; sol[a] = v; }
    const buenas = it.opciones.map((o, i) => same(o, sol) ? i : -1).filter(i => i >= 0);
    const dup = new Set(it.opciones.map(o => o.f + o.c + o.n)).size !== it.opciones.length;
    return buenas.length === 1 && buenas[0] === it.resp && !dup ? { ok: true } : { ok: false, motivo: 'opciones' };
  }
  if (it.tipo === 'logica') {
    const S = soluciones(it.figs, it.pistas); if (S.length !== 1) return { ok: false, motivo: S.length + ' soluciones' };
    return S[0][it.k - 1] === it.opciones[it.resp] && new Set(it.opciones).size === it.opciones.length ? { ok: true } : { ok: false, motivo: 'respuesta' };
  }
  if (it.tipo === 'giro') {
    const G = giros(it.pieza), buenas = it.opciones.map((o, i) => G.includes(clave(o)) ? i : -1).filter(i => i >= 0);
    const dup = new Set(it.opciones.map(clave)).size !== it.opciones.length;
    return buenas.length === 1 && buenas[0] === it.resp && !dup ? { ok: true } : { ok: false, motivo: 'opciones' };
  }
  return { ok: false, motivo: 'tipo' };
}
export function explicacion(it) {
  if (it.tipo === 'patron') return explicaPatron(it);
  if (it.tipo === 'logica') { const s = soluciones(it.figs, it.pistas)[0]; return [`La única forma de colocarlas que cumple todas las pistas es: ${s.map((f, i) => `${i + 1}. ${NOMBRE_FORMA[f]}`).join(' · ')}.`, `En la posición ${it.k} está ${el(s[it.k - 1])}.`]; }
  if (it.tipo === 'giro') { const g = { 1: '90° (un cuarto de vuelta) en el sentido de las agujas del reloj', 2: '180° (media vuelta)', 3: '90° en sentido contrario a las agujas del reloj' }[it.k];
    return [`La correcta es el modelo girado ${g}.`, it.por.includes('casi') ? 'Las demás están reflejadas como en un espejo o tienen una casilla en otro sitio: por mucho que las gires, no coinciden.' : 'Las demás están reflejadas como en un espejo: por mucho que las gires, no coinciden con el modelo.']; }
  return [];
}

/* =====================================================================
   EVALUACIÓN · conjunto fijo y versionado (NO se genera al azar en cada partida)
   ===================================================================== */
export const EVAL_VERSION = 'EV1-piloto';
export const EVAL_FECHA = '2026-12-04';
export const INSTRUCCIONES = {
  general: [
    'Es una versión piloto: sirve para probar las preguntas, no para medir a nadie.',
    'Hay 3 bloques de 10 preguntas: Patrones, Deducción y Giros. Van de más fácil a más difícil.',
    'En cada pregunta, toca la respuesta y después pulsa «Confirmar». No se puede volver atrás.',
    'Durante la prueba no hay pistas ni se dice si has acertado. Al final verás tus aciertos por bloque.',
    'No hay límite de tiempo. Busca un momento tranquilo y hazla de una vez.',
  ],
  patron: 'Mira cómo cambian la forma, el color y la cantidad en las filas y las columnas. Elige la casilla que falta abajo a la derecha.',
  logica: 'Lee todas las pistas. Las posiciones van de 1 (izquierda) a la última (derecha). Elige la figura que va en la posición que se pregunta.',
  giro: 'Elige la única opción que es la misma pieza del modelo, solo girada. Las piezas no se pueden voltear (dar la vuelta como un espejo).',
};
export const EVAL_NIVELES = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5];
// Los ítems se generaron UNA vez con la semilla de abajo y quedan congelados en EVAL_ITEMS (más abajo).
// Para crear una versión nueva: cambia EVAL_VERSION, genera con crearEvaluacion(semillaNueva) y pega el resultado. Nunca modifiques una versión ya usada.
export const EVAL_SEMILLA = 20261204;
export function crearEvaluacion(semilla) {
  const R = rng(semilla), items = [];
  for (const [tipo, pre] of [['patron', 'P'], ['logica', 'L'], ['giro', 'G']]) EVAL_NIVELES.forEach((nv, i) => items.push({ id: pre + String(i + 1).padStart(2, '0'), ...generar(tipo, nv, R) }));
  return items;
}
export const EVAL_HUELLA = '5da8ab52'; // huella de los ítems: si cambia, ya no es la misma versión
export const EVAL_ITEMS = [ // EV1-piloto · 30 ítems congelados · NO EDITAR
  {"id":"P01","tipo":"patron","nivel":1,"celdas":[{"f":"hexagono","c":"petroleo","n":1},{"f":"hexagono","c":"teja","n":1},{"f":"hexagono","c":"ocre","n":1},{"f":"estrella","c":"petroleo","n":1},{"f":"estrella","c":"teja","n":1},{"f":"estrella","c":"ocre","n":1},{"f":"circulo","c":"petroleo","n":1},{"f":"circulo","c":"teja","n":1},null],"opciones":[{"f":"circulo","c":"ocre","n":3},{"f":"circulo","c":"petroleo","n":1},{"f":"circulo","c":"ocre","n":1},{"f":"hexagono","c":"ocre","n":1}],"resp":2,"reglas":{"f":"fila","c":"col","n":"fijo"}},
  {"id":"P02","tipo":"patron","nivel":1,"celdas":[{"f":"estrella","c":"petroleo","n":1},{"f":"estrella","c":"teja","n":1},{"f":"estrella","c":"ocre","n":1},{"f":"cuadrado","c":"petroleo","n":1},{"f":"cuadrado","c":"teja","n":1},{"f":"cuadrado","c":"ocre","n":1},{"f":"rombo","c":"petroleo","n":1},{"f":"rombo","c":"teja","n":1},null],"opciones":[{"f":"rombo","c":"ocre","n":1},{"f":"estrella","c":"ocre","n":1},{"f":"rombo","c":"teja","n":1},{"f":"rombo","c":"ocre","n":3}],"resp":0,"reglas":{"f":"fila","c":"col","n":"fijo"}},
  {"id":"P03","tipo":"patron","nivel":2,"celdas":[{"f":"rombo","c":"teja","n":1},{"f":"cuadrado","c":"teja","n":1},{"f":"triangulo","c":"teja","n":1},{"f":"cuadrado","c":"ocre","n":1},{"f":"triangulo","c":"ocre","n":1},{"f":"rombo","c":"ocre","n":1},{"f":"triangulo","c":"petroleo","n":1},{"f":"rombo","c":"petroleo","n":1},null],"opciones":[{"f":"cuadrado","c":"petroleo","n":1},{"f":"triangulo","c":"petroleo","n":1},{"f":"cuadrado","c":"petroleo","n":3},{"f":"cuadrado","c":"ocre","n":1},{"f":"cuadrado","c":"petroleo","n":2},{"f":"cuadrado","c":"teja","n":1}],"resp":0,"reglas":{"f":"latin","c":"fila","n":"fijo"}},
  {"id":"P04","tipo":"patron","nivel":2,"celdas":[{"f":"estrella","c":"teja","n":1},{"f":"circulo","c":"teja","n":1},{"f":"hexagono","c":"teja","n":1},{"f":"circulo","c":"ocre","n":1},{"f":"hexagono","c":"ocre","n":1},{"f":"estrella","c":"ocre","n":1},{"f":"hexagono","c":"petroleo","n":1},{"f":"estrella","c":"petroleo","n":1},null],"opciones":[{"f":"circulo","c":"petroleo","n":2},{"f":"hexagono","c":"petroleo","n":1},{"f":"circulo","c":"petroleo","n":1},{"f":"circulo","c":"ocre","n":1},{"f":"estrella","c":"petroleo","n":1},{"f":"circulo","c":"teja","n":1}],"resp":2,"reglas":{"f":"latin","c":"fila","n":"fijo"}},
  {"id":"P05","tipo":"patron","nivel":3,"celdas":[{"f":"hexagono","c":"teja","n":2},{"f":"triangulo","c":"petroleo","n":2},{"f":"cuadrado","c":"ocre","n":2},{"f":"triangulo","c":"ocre","n":2},{"f":"cuadrado","c":"teja","n":2},{"f":"hexagono","c":"petroleo","n":2},{"f":"cuadrado","c":"petroleo","n":2},{"f":"hexagono","c":"ocre","n":2},null],"opciones":[{"f":"triangulo","c":"petroleo","n":2},{"f":"cuadrado","c":"teja","n":2},{"f":"hexagono","c":"teja","n":2},{"f":"triangulo","c":"teja","n":2},{"f":"triangulo","c":"teja","n":1},{"f":"triangulo","c":"teja","n":3}],"resp":3,"reglas":{"f":"latin","c":"latin2","n":"fijo"}},
  {"id":"P06","tipo":"patron","nivel":3,"celdas":[{"f":"circulo","c":"teja","n":2},{"f":"triangulo","c":"petroleo","n":2},{"f":"cuadrado","c":"ocre","n":2},{"f":"triangulo","c":"ocre","n":2},{"f":"cuadrado","c":"teja","n":2},{"f":"circulo","c":"petroleo","n":2},{"f":"cuadrado","c":"petroleo","n":2},{"f":"circulo","c":"ocre","n":2},null],"opciones":[{"f":"circulo","c":"teja","n":2},{"f":"triangulo","c":"teja","n":2},{"f":"cuadrado","c":"teja","n":2},{"f":"triangulo","c":"petroleo","n":2},{"f":"triangulo","c":"ocre","n":2},{"f":"triangulo","c":"teja","n":3}],"resp":1,"reglas":{"f":"latin","c":"latin2","n":"fijo"}},
  {"id":"P07","tipo":"patron","nivel":4,"celdas":[{"f":"rombo","c":"teja","n":2},{"f":"cuadrado","c":"ocre","n":1},{"f":"estrella","c":"petroleo","n":3},{"f":"cuadrado","c":"teja","n":2},{"f":"estrella","c":"ocre","n":1},{"f":"rombo","c":"petroleo","n":3},{"f":"estrella","c":"teja","n":2},{"f":"rombo","c":"ocre","n":1},null],"opciones":[{"f":"cuadrado","c":"ocre","n":3},{"f":"cuadrado","c":"teja","n":3},{"f":"estrella","c":"petroleo","n":3},{"f":"cuadrado","c":"petroleo","n":2},{"f":"cuadrado","c":"petroleo","n":3},{"f":"rombo","c":"petroleo","n":3}],"resp":4,"reglas":{"f":"latin","c":"col","n":"col"}},
  {"id":"P08","tipo":"patron","nivel":4,"celdas":[{"f":"circulo","c":"teja","n":1},{"f":"hexagono","c":"petroleo","n":2},{"f":"estrella","c":"ocre","n":3},{"f":"hexagono","c":"teja","n":1},{"f":"estrella","c":"petroleo","n":2},{"f":"circulo","c":"ocre","n":3},{"f":"estrella","c":"teja","n":1},{"f":"circulo","c":"petroleo","n":2},null],"opciones":[{"f":"hexagono","c":"ocre","n":3},{"f":"hexagono","c":"teja","n":3},{"f":"estrella","c":"ocre","n":3},{"f":"circulo","c":"ocre","n":3},{"f":"hexagono","c":"petroleo","n":3},{"f":"hexagono","c":"ocre","n":1}],"resp":0,"reglas":{"f":"latin","c":"col","n":"col"}},
  {"id":"P09","tipo":"patron","nivel":5,"celdas":[{"f":"estrella","c":"ocre","n":1},{"f":"circulo","c":"teja","n":2},{"f":"hexagono","c":"petroleo","n":3},{"f":"circulo","c":"petroleo","n":3},{"f":"hexagono","c":"ocre","n":1},{"f":"estrella","c":"teja","n":2},{"f":"hexagono","c":"teja","n":2},{"f":"estrella","c":"petroleo","n":3},null],"opciones":[{"f":"circulo","c":"teja","n":1},{"f":"circulo","c":"ocre","n":3},{"f":"circulo","c":"petroleo","n":1},{"f":"hexagono","c":"ocre","n":1},{"f":"circulo","c":"ocre","n":1},{"f":"circulo","c":"ocre","n":2}],"resp":4,"reglas":{"f":"latin","c":"latin2","n":"latin2"}},
  {"id":"P10","tipo":"patron","nivel":5,"celdas":[{"f":"circulo","c":"petroleo","n":2},{"f":"triangulo","c":"teja","n":3},{"f":"rombo","c":"ocre","n":1},{"f":"triangulo","c":"ocre","n":1},{"f":"rombo","c":"petroleo","n":2},{"f":"circulo","c":"teja","n":3},{"f":"rombo","c":"teja","n":3},{"f":"circulo","c":"ocre","n":1},null],"opciones":[{"f":"triangulo","c":"teja","n":2},{"f":"rombo","c":"petroleo","n":2},{"f":"triangulo","c":"petroleo","n":2},{"f":"triangulo","c":"petroleo","n":1},{"f":"circulo","c":"petroleo","n":2},{"f":"triangulo","c":"ocre","n":2}],"resp":2,"reglas":{"f":"latin","c":"latin2","n":"latin2"}},
  {"id":"L01","tipo":"logica","nivel":1,"figs":["circulo","hexagono","rombo"],"pistas":[{"t":"pos","a":"rombo","k":1},{"t":"extremo","a":"hexagono"}],"k":2,"opciones":["circulo","hexagono","rombo"],"resp":0},
  {"id":"L02","tipo":"logica","nivel":1,"figs":["rombo","hexagono","estrella"],"pistas":[{"t":"lado","a":"estrella","b":"rombo"},{"t":"pos","a":"estrella","k":1}],"k":2,"opciones":["hexagono","estrella","rombo"],"resp":2},
  {"id":"L03","tipo":"logica","nivel":2,"figs":["estrella","cuadrado","rombo","hexagono"],"pistas":[{"t":"extremo","a":"rombo"},{"t":"izq","a":"rombo","b":"estrella"},{"t":"noLado","a":"estrella","b":"hexagono"},{"t":"derJ","a":"hexagono","b":"cuadrado"}],"k":1,"opciones":["cuadrado","estrella","hexagono","rombo"],"resp":3},
  {"id":"L04","tipo":"logica","nivel":2,"figs":["hexagono","circulo","triangulo","cuadrado"],"pistas":[{"t":"izq","a":"triangulo","b":"hexagono"},{"t":"izq","a":"hexagono","b":"cuadrado"},{"t":"pos","a":"cuadrado","k":3}],"k":1,"opciones":["hexagono","cuadrado","triangulo","circulo"],"resp":2},
  {"id":"L05","tipo":"logica","nivel":3,"figs":["hexagono","cuadrado","estrella","triangulo"],"pistas":[{"t":"derJ","a":"estrella","b":"triangulo"},{"t":"extremo","a":"cuadrado"},{"t":"izq","a":"hexagono","b":"estrella"},{"t":"izq","a":"cuadrado","b":"triangulo"}],"k":1,"opciones":["triangulo","cuadrado","estrella","hexagono"],"resp":1},
  {"id":"L06","tipo":"logica","nivel":3,"figs":["triangulo","circulo","hexagono","estrella"],"pistas":[{"t":"entre","a":"circulo","b":"hexagono","c":"triangulo"},{"t":"izq","a":"estrella","b":"hexagono"},{"t":"lado","a":"estrella","b":"triangulo"},{"t":"entre","a":"estrella","b":"hexagono","c":"triangulo"}],"k":1,"opciones":["circulo","hexagono","triangulo","estrella"],"resp":2},
  {"id":"L07","tipo":"logica","nivel":4,"figs":["hexagono","cuadrado","estrella","circulo","rombo"],"pistas":[{"t":"entre","a":"rombo","b":"estrella","c":"hexagono"},{"t":"pos","a":"circulo","k":2},{"t":"lado","a":"cuadrado","b":"hexagono"},{"t":"entre","a":"cuadrado","b":"estrella","c":"hexagono"}],"k":5,"opciones":["estrella","circulo","rombo","cuadrado","hexagono"],"resp":4},
  {"id":"L08","tipo":"logica","nivel":4,"figs":["cuadrado","rombo","hexagono","triangulo","circulo"],"pistas":[{"t":"pos","a":"circulo","k":4},{"t":"entre","a":"triangulo","b":"cuadrado","c":"rombo"},{"t":"lado","a":"circulo","b":"rombo"},{"t":"lado","a":"rombo","b":"triangulo"}],"k":3,"opciones":["cuadrado","rombo","circulo","hexagono","triangulo"],"resp":1},
  {"id":"L09","tipo":"logica","nivel":5,"figs":["cuadrado","triangulo","rombo","hexagono","estrella"],"pistas":[{"t":"derJ","a":"estrella","b":"triangulo"},{"t":"entre","a":"rombo","b":"hexagono","c":"triangulo"},{"t":"entre","a":"cuadrado","b":"hexagono","c":"rombo"},{"t":"entre","a":"triangulo","b":"cuadrado","c":"estrella"}],"k":5,"opciones":["estrella","rombo","triangulo","hexagono","cuadrado"],"resp":0},
  {"id":"L10","tipo":"logica","nivel":5,"figs":["circulo","estrella","rombo","cuadrado","triangulo"],"pistas":[{"t":"extremo","a":"triangulo"},{"t":"izq","a":"circulo","b":"estrella"},{"t":"noLado","a":"estrella","b":"triangulo"},{"t":"izq","a":"rombo","b":"circulo"},{"t":"entre","a":"rombo","b":"circulo","c":"cuadrado"}],"k":3,"opciones":["circulo","estrella","triangulo","cuadrado","rombo"],"resp":4},
  {"id":"G01","tipo":"giro","nivel":1,"pieza":[[0,0],[1,0],[1,1],[1,2]],"opciones":[[[2,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[1,0],[0,1],[0,2]]],"por":["giro","espejo","espejo"],"k":1,"resp":0},
  {"id":"G02","tipo":"giro","nivel":1,"pieza":[[0,0],[1,0],[0,1],[0,2]],"opciones":[[[0,0],[1,0],[2,0],[2,1]],[[0,0],[1,0],[1,1],[1,2]],[[2,0],[0,1],[1,1],[2,1]]],"por":["giro","espejo","espejo"],"k":1,"resp":0},
  {"id":"G03","tipo":"giro","nivel":2,"pieza":[[0,0],[0,1],[1,1],[2,1],[1,2]],"opciones":[[[1,0],[0,1],[1,1],[2,1],[0,2]],[[2,0],[0,1],[1,1],[2,1],[1,2]],[[1,0],[0,1],[1,1],[2,1],[2,2]],[[0,0],[1,0],[1,1],[2,1],[1,2]]],"por":["espejo","espejo","giro","espejo"],"k":2,"resp":2},
  {"id":"G04","tipo":"giro","nivel":2,"pieza":[[1,0],[1,1],[2,1],[0,2],[1,2]],"opciones":[[[1,0],[0,1],[1,1],[2,1],[0,2]],[[2,0],[0,1],[1,1],[2,1],[1,2]],[[1,0],[2,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[1,1],[2,1],[1,2]]],"por":["espejo","espejo","giro","espejo"],"k":2,"resp":2},
  {"id":"G05","tipo":"giro","nivel":3,"pieza":[[1,0],[1,1],[0,2],[1,2],[1,3]],"opciones":[[[0,0],[1,0],[2,0],[3,0],[1,1]],[[0,0],[0,1],[0,2],[1,2],[0,3]],[[2,0],[0,1],[1,1],[2,1],[3,1]],[[1,0],[0,1],[1,1],[2,1],[3,1]]],"por":["espejo","casi","espejo","giro"],"k":1,"resp":3},
  {"id":"G06","tipo":"giro","nivel":3,"pieza":[[1,0],[1,1],[0,2],[1,2],[1,3]],"opciones":[[[1,0],[0,1],[1,1],[2,1],[3,1]],[[2,0],[0,1],[1,1],[2,1],[3,1]],[[0,0],[1,0],[2,0],[3,0],[1,1]],[[1,0],[0,1],[1,1],[1,2],[1,3]]],"por":["giro","espejo","espejo","espejo"],"k":1,"resp":0},
  {"id":"G07","tipo":"giro","nivel":4,"pieza":[[2,0],[2,1],[1,2],[2,2],[0,3],[1,3]],"opciones":[[[0,0],[0,1],[0,2],[1,2],[1,3],[2,3]],[[0,0],[1,0],[0,1],[1,1],[0,2],[0,3]],[[0,0],[0,1],[1,1],[1,2],[2,2],[3,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[2,3]]],"por":["espejo","casi","giro","espejo"],"k":1,"resp":2},
  {"id":"G08","tipo":"giro","nivel":4,"pieza":[[2,0],[2,1],[0,2],[1,2],[2,2],[0,3]],"opciones":[[[2,0],[3,0],[2,1],[0,2],[1,2],[2,2]],[[2,0],[0,1],[1,1],[2,1],[3,1],[0,2]],[[1,0],[2,0],[3,0],[1,1],[0,2],[1,2]],[[2,0],[0,1],[1,1],[2,1],[0,2],[0,3]]],"por":["espejo","casi","espejo","giro"],"k":2,"resp":3},
  {"id":"G09","tipo":"giro","nivel":5,"pieza":[[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],"opciones":[[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2],[2,2]],[[0,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],[[0,0],[2,0],[0,1],[1,1],[2,1],[0,2],[2,2]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[2,2]],[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2],[1,2]]],"por":["giro","espejo","casi","espejo","casi"],"k":1,"resp":0},
  {"id":"G10","tipo":"giro","nivel":5,"pieza":[[1,0],[0,1],[1,1],[0,2],[1,2],[2,2],[1,3]],"opciones":[[[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[2,2]],[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2],[2,2]],[[0,0],[1,0],[0,1],[1,1],[1,2],[2,2],[1,3]],[[1,0],[0,1],[1,1],[2,1],[1,2],[2,2],[1,3]],[[0,0],[0,1],[0,2],[1,2],[0,3],[1,3],[0,4]]],"por":["espejo","espejo","casi","giro","casi"],"k":2,"resp":3}
];
export function huella(items = EVAL_ITEMS) { const js = JSON.stringify(items); let h = 2166136261; for (let i = 0; i < js.length; i++) { h ^= js.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); }
