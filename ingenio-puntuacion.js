// IQMe · RETO DE INGENIO · cálculo de resultados
// Solo cuenta aciertos por bloque. El tiempo se guarda aparte para el análisis del piloto y NO puntúa.
// No hay CI, ni percentiles, ni etiquetas de inteligencia.
import { BLOQUES, EVAL_VERSION, EVAL_ITEMS, EVAL_HUELLA, huella } from './ingenio-banco.js';

export const corregir = (item, eleccion) => eleccion === item.resp;

// respuestas: [{ id, eleccion, ms }]  →  resultado listo para guardar
export function resultadoEvaluacion(respuestas, items = EVAL_ITEMS) {
  const porId = Object.fromEntries(items.map(i => [i.id, i]));
  const bloques = {};
  for (const t of Object.keys(BLOQUES)) bloques[t] = { aciertos: 0, total: items.filter(i => i.tipo === t).length };
  const detalle = respuestas.map(r => { const it = porId[r.id], ok = !!it && corregir(it, r.eleccion); if (ok) bloques[it.tipo].aciertos++; return { id: r.id, eleccion: r.eleccion, ok, ms: r.ms }; });
  const tiempos = { totalMs: respuestas.reduce((s, r) => s + (r.ms || 0), 0) }; // solo para análisis
  return { version: EVAL_VERSION, huella: huella(items), huellaOk: huella(items) === EVAL_HUELLA, completa: respuestas.length === items.length, bloques, detalle, tiempos, fecha: Date.now() };
}

// Texto que se enseña: «Patrones: 8 de 10»
export const lineas = res => Object.entries(res.bloques).map(([t, b]) => `${BLOQUES[t]}: ${b.aciertos} de ${b.total}`);

/* ---------- Percentiles: DESACTIVADOS ----------
   Solo se activarán cuando existan baremos adecuados para ESA versión y ESE público.
   Formato previsto: BAREMOS['EV2'] = { publico: 'adultos 18-65 · España', n: 600, fecha: '…', tablas: { patron: [[aciertos, percentil], …], … } }
*/
export const BAREMOS = {};
export function percentil(version, publico, bloque, aciertos) {
  const b = BAREMOS[version]; if (!b || b.publico !== publico || !b.tablas?.[bloque]) return null; // sin baremo válido no hay percentil
  const fila = b.tablas[bloque].find(([a]) => a === aciertos); return fila ? fila[1] : null;
}

// Datos del piloto en CSV (una fila por pregunta) para que un especialista los analice
export function csv(evaluaciones, jugador = '') {
  const h = 'jugador,version,huella,fecha,intento,item,bloque,nivel,eleccion,correcta,acierto,ms';
  const porId = Object.fromEntries(EVAL_ITEMS.map(i => [i.id, i]));
  const filas = evaluaciones.flatMap((e, n) => e.detalle.map(d => { const it = porId[d.id] || {}; return [jugador, e.version, e.huella, new Date(e.fecha).toISOString(), n + 1, d.id, it.tipo, it.nivel, d.eleccion, it.resp, d.ok ? 1 : 0, d.ms].join(','); }));
  return [h, ...filas].join('\n');
}
