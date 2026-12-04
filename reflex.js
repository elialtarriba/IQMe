// IQMe · REFLEJOS: toca en cuanto la pantalla se ponga verde
const ROUNDS = 5;
const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
const zone = (c, t, tc = '#fff') => `<svg viewBox="0 0 220 130"><rect x="40" y="12" width="140" height="106" rx="16" fill="${c}"/><text x="110" y="74" font-size="22" font-weight="900" text-anchor="middle" fill="${tc}" font-family="'Fredoka',sans-serif">${t}</text></svg>`;
export const HELP = { title: 'Reflejos', steps: [
  { t: 'Espera el verde', d: 'Con el dedo preparado. Mientras esté en rojo, no toques.', img: zone('#e63946', 'Espera…') },
  { t: '¡Verde! Toca ya', d: 'Toca lo más rápido que puedas. Son 5 rondas.', pic: 'icono-reflejos.webp' },
  { t: 'Sin trampas', d: 'Si tocas antes de tiempo, la ronda no cuenta y se repite.', img: zone('#f4b80d', '¡Demasiado pronto!', '#3b2a1e') },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .rx{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;padding:14px 14px calc(16px + env(safe-area-inset-bottom));align-items:center}
  .rx .zone{flex:1;width:min(520px,100%);border-radius:var(--r);display:grid;place-items:center;text-align:center;color:#fff;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation;box-shadow:var(--sh);transition:background .05s;padding:16px}
  .rx .zone b{display:block;font-family:var(--fh);font-size:clamp(34px,10vw,56px);line-height:1.05}
  html[data-skin=arcade] .rx .zone b{font-size:22px;line-height:1.5}
  .rx .zone span{display:block;font-weight:800;font-size:17px;margin-top:8px;opacity:.95}
  .rx .z-idle{background:var(--acc4)}.rx .z-wait{background:#e63946}.rx .z-go{background:#2a9d47}.rx .z-early{background:#f4b80d;color:#3a2340}.rx .z-done{background:var(--acc)}
  .rx .dots{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;min-height:34px}
  .rx .dots i{font-style:normal;font-weight:800;font-size:14px;padding:5px 10px;border-radius:99px;background:var(--card);border:2px solid var(--line);white-space:nowrap}
  .rx .best{font-weight:800;color:var(--soft);text-align:center;font-size:14px}
  </style><div class="rx"><div class="dots" id="rxD"></div><div class="zone z-idle" id="rxZ"></div><div class="best" id="rxB"></div></div>`;
  const Z = root.querySelector('#rxZ'), D = root.querySelector('#rxD'), B = root.querySelector('#rxB');
  let st = 'idle', times = [], early = 0, timer, goAt = 0, t0 = 0, prog = {};
  const set = (cls, big, small = '') => { Z.className = 'zone ' + cls; Z.innerHTML = `<div><b>${big}</b><span>${small}</span></div>`; };
  const dots = () => { D.innerHTML = Array.from({ length: ROUNDS }, (_, i) => `<i>${times[i] ? times[i] + ' ms' : (i + 1) + 'ª'}</i>`).join(''); };
  const bestLine = () => { B.textContent = prog.best ? `Tu mejor media: ${prog.best} ms · récord de un toque: ${prog.top} ms` : 'Tu primera vez: ¡a ver esos reflejos!'; };
  function idle(msg) { st = 'idle'; set('z-idle', msg || 'Toca para empezar', '5 rondas · espera al verde'); }
  function arm() {
    st = 'wait'; set('z-wait', 'Espera…', 'Toca cuando se ponga verde');
    timer = setTimeout(() => { st = 'go'; goAt = performance.now(); set('z-go', '¡YA!', ''); }, 1300 + Math.random() * 2700);
  }
  function tap() {
    if (st === 'idle') { times = []; early = 0; t0 = Date.now(); dots(); api.sound('tap'); arm(); }
    else if (st === 'wait') { clearTimeout(timer); early++; st = 'early'; api.sound('bump'); set('z-early', '¡Demasiado pronto!', 'Salida nula. Toca para repetir la ronda'); }
    else if (st === 'early') arm();
    else if (st === 'go') {
      const ms = Math.round(performance.now() - goAt); times.push(ms); dots(); api.sound('star');
      if (times.length < ROUNDS) { st = 'between'; set('z-done', ms + ' ms', 'Toca para la siguiente ronda'); }
      else finish();
    } else if (st === 'between') arm();
  }
  function finish() {
    st = 'idle'; const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length), best = Math.min(...times), worst = Math.max(...times);
    const sd = Math.round(Math.sqrt(times.reduce((a, b) => a + (b - avg) ** 2, 0) / times.length));
    const record = !prog.best || avg < prog.best; const prevBest = prog.best || 0;
    prog = { best: Math.min(prog.best || 9999, avg), top: Math.min(prog.top || 9999, best), last: avg, plays: (prog.plays || 0) + 1 }; api.setProg('reflex', prog);
    set('z-done', avg + ' ms', record && prevBest ? '¡Nuevo récord! Toca para jugar otra vez' : 'de media · toca para jugar otra vez'); bestLine();
    api.sound('win'); api.cheer('win', record ? `¡Nuevo récord! Media de ${avg} ms` : `Media de ${avg} ms`);
    api.finish({ game: 'reflex', avg, best, worst, sd, early, times: times.slice(), prevBest, record, plays: prog.plays, secs: (Date.now() - t0) / 1000 });
    api.toast('💡 Tu informe está listo: pulsa la bombilla');
  }
  Z.addEventListener('pointerdown', e => { e.preventDefault(); tap(); });
  (async () => { prog = await api.getProg('reflex'); bestLine(); })();
  dots(); idle();
  return { busy: () => st !== 'idle', unmount() { clearTimeout(timer); } };
}
