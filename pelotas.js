// IQMe · PELOTAS: ordena las pelotas de deporte en sus tubos (una clase por tubo)
let CAP = 4; // bolas por tubo: Fácil 4, Intermedio 5, Difícil 6
const O = '#4a3426';
/* pelotas: ilustraciones de Elisabeth (pelota-*.webp) */
const BALLS = {
  basket: { n: 'baloncesto' }, tenis: { n: 'tenis' }, futbol: { n: 'fútbol azul marino' }, rojo: { n: 'fútbol rojo' },
  tenisrosa: { n: 'tenis rosa' }, morado: { n: 'fútbol lila' }, tenisazul: { n: 'tenis azul' }, verde: { n: 'fútbol verde' },
  basketazul: { n: 'baloncesto azul' }, amarillo: { n: 'fútbol amarillo' }, tenismorado: { n: 'tenis morado' }, futbolnaranja: { n: 'fútbol naranja' },
};
const KEYS = Object.keys(BALLS);
const ball = k => `<img class="bs" src="${IQI(`pelota-${k}.webp`)}" alt="${BALLS[k].n}" draggable="false">`;
const im = (k, x, y, s) => `<image href="${IQI(`pelota-${k}.webp`)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const glass = (x, y, w, h) => `<image href="${IQI('tube.webp')}" x="${x - 2}" y="${y - 6}" width="${w + 4}" height="${h + 8}" preserveAspectRatio="none"/>`;
const tb = (x, ks, up) => `${glass(x, 18, 36, 104)}${ks.map((k, i) => im(k, x + 2, 86 - i * 31, 32)).join('')}${up ? im(up, x + 2, -16, 32) : ''}`;
export const HELP = { title: 'Pelotas', steps: [
  { t: 'Cada deporte en su tubo', d: 'Deja en cada tubo 4 pelotas iguales.', pic: 'icono-pelotas.webp' },
  { t: 'Toca y vuelve a tocar', d: 'Toca un tubo para coger la pelota de arriba, y otro tubo para dejarla.', img: `<svg viewBox="0 0 220 130">${tb(50, ['basket', 'tenis'], 'tenis')}${tb(136, ['tenis'])}<path d="M90 0q35-8 50 14" fill="none" stroke="#e8833a" stroke-width="3" stroke-dasharray="6 4"/></svg>` },
  { t: 'Igual o vacío', d: 'Solo encima de otra igual o en un tubo vacío. Caben 4 en Fácil, 5 en Intermedio y 6 en Difícil.', img: `<svg viewBox="0 0 220 130">${tb(50, ['futbol', 'futbol'])}${tb(136, [])}</svg>` },
] };

/* ---------- niveles ---------- */
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kinds = lv => Math.min(3 + Math.floor((lv - 1) / 2), KEYS.length);
const TIERS = [{ k: 'facil', t: 'Fácil', from: 1, to: 4, d: '3 y 4 deportes · 4 por tubo' }, { k: 'medio', t: 'Intermedio', from: 5, to: 10, d: '5, 6 y 7 deportes · 5 por tubo' }, { k: 'dificil', t: 'Difícil', from: 11, to: 30, d: 'de 8 a 12 deportes · 6 por tubo' }];
const capOf = lv => lv >= 11 ? 6 : lv >= 5 ? 5 : 4;
const tierOf = lv => TIERS.find(t => lv >= t.from && lv <= t.to) || TIERS[2];
const points = (k, m) => Math.round(k * k * 3000 / Math.max(m, 1));
const APP_URL = 'https://elialtarriba.github.io/IQMe/';
const fmt = s => { s = Math.round(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const done = T => T.every(t => !t.length || (t.length === CAP && t.every(b => b === t[0])));
const can = (T, a, b) => a !== b && T[a].length && T[b].length < CAP && (!T[b].length || T[b][T[b].length - 1] === T[a][T[a].length - 1]);
function solvable(T0) { // búsqueda en profundidad con memoria (rápida para estos tamaños)
  const seen = new Set(), st = [T0.map(t => t.slice())]; let n = 0;
  while (st.length && n++ < 60000) {
    const T = st.pop(); if (done(T)) return true; const key = T.map(t => t.join('.')).sort().join('|'); if (seen.has(key)) continue; seen.add(key);
    for (let a = 0; a < T.length; a++) { const ta = T[a]; if (!ta.length || (ta.length === CAP && ta.every(b => b === ta[0]))) continue;
      for (let b = 0; b < T.length; b++) { if (!can(T, a, b)) continue; if (!T[b].length && ta.every(x => x === ta[0])) continue; const U = T.map(t => t.slice()); U[b].push(U[a].pop()); st.push(U); } }
  }
  return false;
}
function deal(lv) {
  CAP = capOf(lv);
  const k = kinds(lv), ks = k <= 3 ? KEYS.slice(0, 3) : shuf(KEYS.slice(0, Math.min(KEYS.length, k + 2))).slice(0, k);
  for (let tries = 0; tries < 40; tries++) {
    const all = shuf(ks.flatMap(x => Array(CAP).fill(x))), T = Array.from({ length: k }, (_, i) => all.slice(i * CAP, i * CAP + CAP)).concat([[], []]);
    if (!done(T) && solvable(T)) return T;
  }
  return null;
}

export function mount(root, api) {
  root.innerHTML = `<style>
  .pb{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px 10px calc(16px + env(safe-area-inset-bottom))}
  .pb .top{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .pb .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 12px;font-weight:800;font-size:14px;white-space:nowrap}
  .pb .pill.lv{background:var(--acc);color:var(--onacc);border-color:transparent}
  .pb .snd{cursor:pointer;padding:4px 10px}
  .pb .drag{position:fixed;z-index:80;pointer-events:none;transform:translate(-50%,-50%) scale(1.12);filter:drop-shadow(0 10px 8px #4a2e1270)}.pb .drag .bs{width:100%;height:100%}
  .pb .bl.gone{opacity:0}
  .pb .rack{touch-action:none;flex:1;width:min(560px,100%);display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:var(--gp) calc(var(--b)*.22);padding-top:calc(var(--b)*1.1)}
  .pb .tb{width:calc(var(--b)*1.24);height:calc(var(--b)*(var(--cap)*.99 + .95));position:relative;border-style:solid;border-width:calc(var(--b)*.5) 0 calc(var(--b)*.6);border-color:transparent;border-image:url(${IQI('tube.webp')}) 64 0 78 fill / calc(var(--b)*.5) 0 calc(var(--b)*.6) stretch;box-sizing:border-box;cursor:pointer;transition:transform .15s,filter .3s;isolation:isolate}
  .pb .tb::after{content:"";position:absolute;inset:calc(var(--b)*-.5) 0 calc(var(--b)*-.6);border-style:solid;border-color:transparent;border-image:url(${IQI('tubefront.webp')}) 64 0 78 fill / calc(var(--b)*.5) 0 calc(var(--b)*.6) stretch;z-index:3;pointer-events:none}
  .pb .tb::before{content:"";position:absolute;left:-8%;right:-8%;bottom:-6px;height:14px;border-radius:50%;background:radial-gradient(ellipse,#5a3a1a40,#5a3a1a00 70%);z-index:-1}
  .pb .tb.full{filter:drop-shadow(0 0 10px color-mix(in srgb,var(--acc3) 90%,transparent))}
  .pb .bs{width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}
  .pb .tb.no{animation:pbno .3s}@keyframes pbno{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
  .pb .bl{position:absolute;left:50%;width:var(--b);height:var(--b);transform:translateX(-50%);z-index:2;transition:bottom .22s cubic-bezier(.3,1.4,.5,1),top .22s;filter:drop-shadow(0 4px 3px #4a2e1255)}
  .pb .bl.up{bottom:auto!important;top:calc(var(--b)*-1.65);z-index:4}
  .pb .bar{display:flex;gap:8px;width:min(460px,100%)}.pb .bar .btn{flex:1;font-size:14.5px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;min-height:64px}.pb .bar .btn svg{width:24px;height:24px;color:var(--acc)}
  .pb .score,.pbs .score{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(460px,100%)}
  .pb .score div,.pbs .score div{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:6px 4px;text-align:center;box-shadow:0 3px 0 var(--line)}
  .pb .score b,.pbs .score b{display:block;font:800 24px/1.1 var(--fh);color:var(--acc)}.pb .score small,.pbs .score small{font-weight:800;color:var(--soft);font-size:12px}
  .pb .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:6px}
  .pb .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .pb .opt h3{font-size:19px}.pb .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .pb .tier{display:flex;align-items:center;gap:12px;text-align:left;background:#fbe8c6;border:2px solid #d9bf93;border-radius:16px;padding:10px 14px;box-shadow:0 5px 0 #c9a774}
  .pb .tier:active{transform:translateY(4px);box-shadow:0 1px 0 #c9a774}
  .pb .tier b{font:800 19px var(--fh);color:#3b2a1e}.pb .tier small{display:block;color:#8a6c4d;font-weight:800}.pb .tier em{margin-left:auto;font-style:normal;font-weight:800;color:var(--acc)}
  .hist{display:grid;gap:8px;margin:8px 0}.hist div{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:8px 10px}
  .hist div.top1{background:#fff1c9;border-color:#e3bd5c}.hist i{font-style:normal;font:800 18px var(--fh);text-align:center}.hist b{font-size:15px}.hist small{display:block;color:var(--soft);font-weight:700;font-size:12.5px}.hist strong{font:800 18px var(--fh);color:var(--acc)}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}
  .share svg{width:22px;height:22px}
  </style><div class="pb" id="pb"></div>`;
  const box = root.querySelector('#pb');
  let T = null, sel = -1, lv = 1, moves = 0, undos = 0, bad = 0, hist = [], t0 = 0, prog = {}, start0 = null, won = false;

  function newLevel(n) {
    lv = n; box.innerHTML = '<div class="empty">Colocando las pelotas…</div>';
    setTimeout(() => { T = deal(lv); start0 = T.map(t => t.slice()); sel = -1; moves = undos = bad = 0; hist = []; t0 = Date.now(); won = false; render(); startTick(); }, 30);
  }
  function size() { const n = T.length, perRow = n > 7 ? Math.ceil(n / 2) : n, rows = n > 7 ? 2 : 1, W = Math.min(box.clientWidth - 20, 560), H = box.clientHeight - 190;
    return Math.max(26, Math.min(74, (W / perRow) / 1.6, (H / rows - 34) / (CAP + 2.3))); }
  function render() {
    const b = size();
    const best = prog.best?.[lv];
    box.innerHTML = `<div class="top"><span class="pill lv">Nivel ${lv} · ${tierOf(lv).t}</span><span class="pill">${kinds(lv)} deportes</span><button class="pill snd" data-a="snd" aria-label="Sonido">${api.soundOn() ? '🔊' : '🔇'}</button></div>
      <div class="score"><div><b>${moves}</b><small>movimientos</small></div><div><b>${best ?? '—'}</b><small>récord del nivel</small></div><div><b id="pbT">${fmt((Date.now() - t0) / 1000)}</b><small>tiempo</small></div></div>
      <div class="rack" style="--cap:${CAP};--b:${b}px;--gp:${b * 1.3}px">${T.map((t, i) => `<div class="tb ${t.length === CAP && t.every(x => x === t[0]) ? 'full' : ''}" data-t="${i}">${t.map((k, j) => `<div class="bl ${i === sel && j === t.length - 1 ? 'up' : ''}" style="bottom:${j * b * .99 - b * .5}px">${ball(k)}</div>`).join('')}</div>`).join('')}</div>
      <div class="bar"><button class="btn ghost" data-a="undo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>Deshacer</button><button class="btn ghost" data-a="reset"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>Reiniciar</button><button class="btn ghost" data-a="lv"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V14M10 20V9M16 20V4"/></svg>Niveles</button><button class="btn ghost" data-a="hist"><span style="font-size:26px;line-height:1">🏆</span>Récords</button></div>`;
  }
  function fallIn(i) { // la pelota baja por el tubo
    const el = box.querySelector(`.tb[data-t="${i}"] .bl:last-child`); if (!el) return; const to = el.style.bottom, tb = el.parentElement;
    el.style.transition = 'none'; el.style.bottom = (tb.clientHeight + 6) + 'px'; void el.offsetWidth; el.style.transition = 'bottom .38s cubic-bezier(.45,.05,.55,1.35)'; el.style.bottom = to;
  }
  function tap(i) {
    if (won) return;
    if (sel < 0) { if (!T[i].length) return; sel = i; api.sound('pick'); render(); return; }
    if (sel === i) { sel = -1; render(); return; }
    if (can(T, sel, i)) { hist.push([sel, i]); T[i].push(T[sel].pop()); moves++; sel = -1; api.sound('fall'); render(); fallIn(i); if (T[i].length === CAP && T[i].every(x => x === T[i][0])) api.sound('star'); if (done(T)) win(); }
    else { bad++; api.sound('bump'); const el = box.querySelector(`[data-t="${i}"]`); el?.classList.remove('no'); void el?.offsetWidth; el?.classList.add('no'); if (T[i].length) { sel = i; render(); } }
  }
  function win() {
    won = true; clearInterval(tick); const secs = (Date.now() - t0) / 1000, k = kinds(lv), pts = points(k, moves), prevBest = prog.best?.[lv];
    api.sound('win'); api.cheer('win', '¡Todas las pelotas en su sitio!');
    prog.max = Math.max(prog.max || 0, lv); prog.best = prog.best || {}; const record = !prevBest || moves < prevBest; prog.best[lv] = Math.min(prevBest || 999, moves);
    prog.hist = [...(prog.hist || []), { lv, k, moves, secs: Math.round(secs), pts, at: Date.now() }].sort((a, b) => b.pts - a.pts).slice(0, 100); api.setProg('pelotas', prog);
    const allBest = prog.hist[0].pts === pts;
    api.finish({ game: 'pelotas', level: lv, kinds: k, moves, undos, bad, secs });
    const txt = `⚽🏀🎾 ¡He ordenado todas las pelotas del nivel ${lv} de IQMe en ${moves} movimientos (${fmt(secs)}) y he hecho ${pts} puntos! ¿Lo mejoras? ${APP_URL}`;
    api.modal(`<div style="text-align:center"><h2>¡Todo ordenado! ⚽🏀🎾</h2>${record ? `<p class="tagx ok" style="font-size:14px;display:inline-block">${prevBest ? '¡Nuevo récord del nivel!' : '¡Primer récord del nivel!'}</p>` : ''}
      <div class="pbs"><div class="score" style="margin:10px auto"><div><b>${moves}</b><small>movimientos</small></div><div><b>${fmt(secs)}</b><small>tiempo</small></div><div><b>${pts}</b><small>puntos${allBest ? ' 🏆' : ''}</small></div></div></div>
      <p class="note">Nivel ${lv} · ${tierOf(lv).t} · ${k} deportes${prevBest && !record ? ` · tu récord aquí: ${prevBest}` : ''}</p>
      <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>Compartir por WhatsApp</a></div>
      <div class="acts"><button class="btn" data-close id="pbNext">Nivel ${lv + 1}</button><button class="btn ghost" data-close id="pbAgain">Repetir</button><button class="btn ghost" id="pbHist">🏆 Histórico</button></div>
      <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
    document.getElementById('pbNext').onclick = () => newLevel(lv + 1); document.getElementById('pbAgain').onclick = () => newLevel(lv); document.getElementById('pbHist').onclick = history;
  }
  let drag = null, skipClick = false; // arrastrar una pelota con el dedo
  box.addEventListener('pointerdown', e => {
    const tb = e.target.closest('.tb'); if (!tb || won || !T) return; const i = +tb.dataset.t; if (!T[i].length) return;
    drag = { i, x0: e.clientX, y0: e.clientY, on: false }; try { tb.setPointerCapture(e.pointerId); } catch {}
  });
  box.addEventListener('pointermove', e => {
    if (!drag) return;
    if (!drag.on) { if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 10) return; drag.on = true; sel = -1; render();
      const top = box.querySelector(`.tb[data-t="${drag.i}"] .bl:last-child`), r = top.getBoundingClientRect(); top.classList.add('gone');
      const f = document.createElement('div'); f.className = 'drag'; f.style.width = r.width + 'px'; f.style.height = r.height + 'px'; f.innerHTML = ball(T[drag.i][T[drag.i].length - 1]); box.appendChild(f); drag.f = f; api.sound('pick'); }
    drag.f.style.left = e.clientX + 'px'; drag.f.style.top = e.clientY + 'px';
  });
  const dropEnd = e => {
    if (!drag) return; const d = drag; drag = null; if (!d.on) return; skipClick = true; setTimeout(() => skipClick = false, 50); d.f.remove();
    const tb = document.elementsFromPoint(e.clientX, e.clientY).map(x => x.closest?.('.tb')).find(Boolean) || [...box.querySelectorAll('.tb')].find(t => { const r = t.getBoundingClientRect(); return e.clientX > r.left - 8 && e.clientX < r.right + 8 && e.clientY > r.top - 60 && e.clientY < r.bottom; });
    if (tb && +tb.dataset.t !== d.i) { sel = d.i; tap(+tb.dataset.t); if (sel === +tb.dataset.t) { sel = -1; render(); } } else { sel = -1; render(); }
  };
  box.addEventListener('pointerup', dropEnd); box.addEventListener('pointercancel', () => { if (drag?.f) drag.f.remove(); drag = null; render(); });
  box.addEventListener('click', e => {
    if (skipClick) return;
    if (e.target.closest('[data-a=snd]')) { api.setSound(!api.soundOn()); render(); if (api.soundOn()) api.sound('pick'); return; }
    const tb = e.target.closest('.tb'); if (tb) return tap(+tb.dataset.t);
    const g = e.target.closest("[data-pgo]"); if (g && !g.disabled) return newLevel(+g.dataset.pgo);
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'hist') return history();
    if (a === 'undo') { const h = hist.pop(); if (!h) return; T[h[0]].push(T[h[1]].pop()); moves = Math.max(0, moves - 1); undos++; sel = -1; api.sound('slide'); render(); }
    else if (a === 'reset') { T = start0.map(t => t.slice()); sel = -1; hist = []; moves = 0; api.sound('bump'); render(); }
    else if (a === 'lv') { const mx = (prog.max || 0) + 1; api.modal(`<h2>Elige nivel</h2><p class="note" style="text-align:left">Cada dos niveles entra un deporte más. Se abren a medida que los superas.</p><div class="acts" style="flex-wrap:wrap">${Array.from({ length: Math.max(mx, 1) + 0 }, (_, k) => `<button class="btn sm ${k + 1 === lv ? '' : 'ghost'}" data-close data-plv="${k + 1}">${k + 1}</button>`).join('')}</div>`); document.querySelectorAll('[data-plv]').forEach(b => b.onclick = () => newLevel(+b.dataset.plv)); }
  });
  const onR = () => { if (T && box.querySelector('.rack')) render(); }; addEventListener('resize', onR);
  function menu() {
    clearInterval(tick); won = true; const nx = Math.max(1, (prog.max || 0) + 1);
    box.innerHTML = `<div class="menu"><div class="opt"><h3>▶️ Seguir jugando</h3><p>Te toca el nivel ${nx} (${tierOf(nx).t}, ${kinds(nx)} deportes).</p><button class="btn" data-pgo="${nx}">Jugar nivel ${nx}</button></div>
      <div class="opt"><h3>🎯 Elige dificultad</h3>${TIERS.map(t => { const open = t.from <= nx; return `<button class="tier" data-pgo="${open ? Math.min(Math.max(t.from, Math.min(nx, t.to)), t.to) : t.from}" ${open ? '' : 'disabled style="opacity:.45"'}><span><b>${t.t}</b><small>Niveles ${t.from}–${t.to === 30 ? '…' : t.to} · ${t.d}</small></span><em>${open ? '›' : '🔒'}</em></button>`; }).join('')}<p class="note" style="text-align:left">Las dificultades se abren a medida que superas niveles.</p></div>
      <div class="opt"><h3>🏆 Mis mejores partidas</h3><button class="btn ghost" data-a="hist">Ver el histórico</button></div></div>`;
  }
  function history() {
    const h = (prog.hist || []).slice().sort((a, b) => b.pts - a.pts), df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    api.modal(`<h2>🏆 Mis partidas de Pelotas</h2>${h.length ? `<p class="note" style="text-align:left;margin:0">Ordenadas por puntos: cuantos más deportes y menos movimientos, más puntos.</p><div class="hist">${h.slice(0, 50).map((r, i) => `<div class="${i ? '' : 'top1'}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i><span><b>Nivel ${r.lv} · ${r.moves} movimientos</b><small>${df.format(new Date(r.at))} · ${fmt(r.secs)} · ${r.k} deportes</small></span><strong>${r.pts}</strong></div>`).join('')}</div>` : '<p>Todavía no has terminado ninguna partida. ¡A ordenar pelotas!</p>'}<div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
  }
  let tick; const startTick = () => { clearInterval(tick); tick = setInterval(() => { const e = box.querySelector('#pbT'); if (e && !won) e.textContent = fmt((Date.now() - t0) / 1000); }, 1000); };
  (async () => { prog = await api.getProg('pelotas'); menu(); })();
  return { busy: () => !!(T && !won && moves > 0), unmount() { clearInterval(tick); removeEventListener('resize', onR); } };
}
