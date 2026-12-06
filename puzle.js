// IQMe · PUZLE DESLIZANTE: sola contra el reloj, a dos en el mismo móvil u online con código
const FOTOS = [
  { f: 'puzle-banera.webp', t: 'La bañera', r: 1.3333 },
  { f: 'puzle-amigos.webp', t: 'La valla', r: 1.3333 },
  { f: 'puzle-prado.webp', t: 'El prado', r: 0.8003 },
  { f: 'puzle-puente.webp', t: 'El puente', r: 1.3333 },
  { f: 'puzle-nieve.webp', t: 'El muñeco de nieve', r: 1.3333 },
  { f: 'puzle-picnic.webp', t: 'El picnic', r: 1.3333 },
  { f: 'puzle-leon.webp', t: 'El león', r: 1.3333 },
  { f: 'puzle-lavanda.webp', t: 'La lavanda', r: 1.5 },
  { f: 'puzle-schnauzer.webp', t: 'El schnauzer', r: 1.3333 },
  { f: 'puzle-costa.webp', t: 'La costa', r: 1.3333 },
  { f: 'puzle-buho.webp', t: 'El búho', r: 1.3333 },
  { f: 'puzle-cabrita.webp', t: 'La cabrita', r: 1.5 },
  { f: 'puzle-pinguino.webp', t: 'El pingüino', r: 1.3333 },
  { f: 'puzle-mariposa.webp', t: 'La mariposa', r: 1.3333 },
  { f: 'puzle-lago.webp', t: 'El lago', r: 1.3333 },
  { f: 'puzle-gato.webp', t: 'El gato', r: 1.3333 },
  { f: 'puzle-buho2.webp', t: 'La hoja', r: 1.3333 },
  { f: 'puzle-cachorro.webp', t: 'El cachorro', r: 0.9139 },
  { f: 'puzle-cervatillo.webp', t: 'El cervatillo', r: 0.9139 },
  { f: 'puzle-jirafa.webp', t: 'La jirafa', r: 0.6667 },
  { f: 'puzle-lobo.webp', t: 'El lobo', r: 0.9139 },
  { f: 'puzle-pueblo.webp', t: 'El pueblo', r: 1.5 },
  { f: 'puzle-montana.webp', t: 'La montaña', r: 1.5 },
]; // todas las fotos van dentro de imagenes-puzle.js
const LV = { facil: { t: 'Fácil', n: 3, mix: 90 }, medio: { t: 'Intermedio', n: 4, mix: 260 }, dificil: { t: 'Difícil', n: 5, mix: 600 } };
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
const G3 = (hole, extra = '') => `<svg viewBox="0 0 220 130"><rect x="55" y="8" width="110" height="114" rx="14" fill="#1d5f63"/>${Array.from({ length: 9 }, (_, i) => i === hole ? '' : `<rect x="${63 + (i % 3) * 33}" y="${16 + (i / 3 | 0) * 33}" width="30" height="30" rx="6" fill="#f6e3bf" stroke="#c9a774" stroke-width="2"/><text x="${78 + (i % 3) * 33}" y="${37 + (i / 3 | 0) * 33}" font-size="15" font-weight="800" text-anchor="middle" fill="#6b4a22" font-family="sans-serif">${i + 1}</text>`).join('')}${extra}</svg>`;

export const HELP = { title: 'Puzle deslizante', steps: [
  { t: 'Ordena la foto', d: 'Las piezas están mezcladas y hay un hueco. Muévelas hasta que vuelva a verse la foto entera.', pic: 'puzle-banera.webp' },
  { t: 'Toca o desliza', d: 'Toca una pieza que esté en la misma fila o columna que el hueco y se moverá hacia él (si hay varias en medio, se mueven todas). También puedes deslizarla con el dedo.', img: G3(7, '<path d="M132 98h-20" stroke="#e8452c" stroke-width="5" stroke-linecap="round"/><path d="M118 90l-8 8 8 8" fill="none" stroke="#e8452c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>') },
  { t: 'Tres niveles', d: 'Fácil (3×3), Intermedio (4×4) y Difícil (5×5). Mantén pulsado «👁 Ver la foto» para mirar la imagen y activa «🔢» para ver los números de las piezas.', img: G3(8) },
  { t: 'Sola o con alguien', d: 'Sola juegas contra el reloj y puedes enviar tu tiempo por WhatsApp. A dos (en el mismo móvil u online) veis los dos puzles a la vez: quien lo termine primero gana y el otro ya no puede acabar.', img: `<svg viewBox="0 0 220 130"><rect x="18" y="18" width="80" height="94" rx="12" fill="#1d5f63"/><rect x="122" y="18" width="80" height="94" rx="12" fill="#1d5f63"/><text x="58" y="74" font-size="34" text-anchor="middle">🏆</text><text x="162" y="74" font-size="30" text-anchor="middle">💪</text><text x="110" y="70" font-size="18" font-weight="900" text-anchor="middle" fill="#6b4a22" font-family="sans-serif">VS</text></svg>` },
] };

/* ---------- reglas ---------- */
const solved = b => b.every((v, i) => v === i);
function mezclar(n, k) { // movimientos al azar desde la foto ordenada: siempre tiene solución
  const b = [...Array(n * n).keys()]; let h = n * n - 1, prev = -1;
  for (let i = 0; i < k || solved(b); i++) {
    const r = h / n | 0, c = h % n, o = [];
    if (r > 0) o.push(h - n); if (r < n - 1) o.push(h + n); if (c > 0) o.push(h - 1); if (c < n - 1) o.push(h + 1);
    const ok = o.filter(x => x !== prev), p = ok[Math.random() * ok.length | 0]; b[h] = b[p]; b[p] = n * n - 1; prev = h; h = p;
  }
  return b;
}
function slide(b, n, idx) { // mueve la pieza de idx (y las que haya en medio) hacia el hueco
  const H = n * n - 1, h = b.indexOf(H); if (idx === h) return null;
  const hr = h / n | 0, hc = h % n, r = idx / n | 0, c = idx % n; if (hr !== r && hc !== c) return null;
  const a = b.slice(), step = hr === r ? (c > hc ? 1 : -1) : (r > hr ? n : -n); let p = h, k = 0;
  while (p !== idx) { a[p] = a[p + step]; p += step; k++; } a[idx] = H; return { b: a, k };
}
const URLS = {}; // las fotos se convierten una vez en enlace interno (más ligero que repetir la imagen en cada pieza)
async function urlOf(f) { if (URLS[f]) return URLS[f]; try { const res = await fetch(IQI(f)); if (!res.ok) throw 0; return URLS[f] = URL.createObjectURL(await res.blob()); } catch { return IQI(f); } }

/* ---------- un tablero ---------- */
function makeBoard(n, src, w, h, opt = {}) {
  const el = document.createElement('div'); el.className = 'pzb' + (opt.mini ? ' mini' : '') + (opt.nums ? ' nums' : '');
  el.style.width = w + 'px'; el.style.height = h + 'px'; el.style.setProperty('--n', n);
  const tiles = [];
  for (let id = 0; id < n * n - 1; id++) {
    const t = document.createElement('div'), r = id / n | 0, c = id % n; t.className = 'pzt'; t.dataset.id = id;
    t.innerHTML = `<i style="background-image:url('${src}');background-size:${n * 100}% ${n * 100}%;background-position:${c / (n - 1) * 100}% ${r / (n - 1) * 100}%"></i><b>${id + 1}</b>`;
    el.appendChild(t); tiles.push(t);
  }
  const peek = document.createElement('div'); peek.className = 'pzpeek'; peek.style.backgroundImage = `url('${src}')`; el.appendChild(peek);
  let cur = null; const P = new Map();
  const B = {
    el, get b() { return cur; },
    set(b, anim = true) { cur = b; b.forEach((v, pos) => { if (v === n * n - 1) return; const t = tiles[v]; if (!anim) t.style.transition = 'none'; t.style.transform = `translate(${(pos % n) * 100}%,${(pos / n | 0) * 100}%)`; if (!anim) { void t.offsetWidth; t.style.transition = ''; } }); },
    peek(on) { el.classList.toggle('peeking', on); },
    done() { el.classList.add('fin'); },
  };
  if (opt.onPlay) {
    el.addEventListener('pointerdown', e => { const t = e.target.closest('.pzt'); if (!t) return; e.preventDefault(); P.set(e.pointerId, { id: +t.dataset.id, x: e.clientX, y: e.clientY }); });
    const up = e => { const d = P.get(e.pointerId); if (!d) return; P.delete(e.pointerId); if (e.type !== 'pointerup' || !cur) return;
      let dx = e.clientX - d.x, dy = e.clientY - d.y; if (opt.rot && opt.rot()) { dx = -dx; dy = -dy; }
      const pos = cur.indexOf(d.id), hp = cur.indexOf(n * n - 1);
      if (Math.hypot(dx, dy) > 14) { // deslizar: solo cuenta si va hacia el hueco
        const hr = hp / n | 0, hc = hp % n, r = pos / n | 0, c = pos % n;
        const okDir = Math.abs(dx) > Math.abs(dy) ? (r === hr && Math.sign(hc - c) === Math.sign(dx)) : (c === hc && Math.sign(hr - r) === Math.sign(dy));
        if (!okDir) return opt.onPlay(-1);
      }
      opt.onPlay(pos);
    };
    addEventListener('pointerup', up); addEventListener('pointercancel', up); B.off = () => { removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }
  return B;
}
const fit = (maxW, maxH, r) => { let w = Math.min(maxW, maxH * r); w = Math.max(120, Math.floor(w)); return { w, h: Math.floor(w / r) }; };

export function mount(root, api) {
  root.innerHTML = `<style>
  .pz{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 12px calc(16px + env(safe-area-inset-bottom));-webkit-user-select:none;user-select:none}
  .pz .menu{width:min(480px,100%);display:grid;gap:12px}
  .pz .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .pz .opt h3{font-size:19px;margin:0}.pz .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .pz .seg{display:flex;gap:8px;flex-wrap:wrap}.pz .seg .btn{flex:1}
  .pz .seg .btn[data-lv]{flex-direction:column;gap:0;line-height:1.15}.pz .seg .btn small{font-size:12px;opacity:.8}
  .pz .seg .btn.on{background:var(--acc);color:var(--onacc);box-shadow:0 4px 0 #0003}.pz .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .pz .fotos{display:flex;flex-wrap:wrap;gap:8px;max-height:46vh;overflow-y:auto;padding:3px;align-content:flex-start}
  .pz .fotos button{flex:none;width:calc((100% - 24px) / 4);aspect-ratio:1;border-radius:14px;border:3px solid transparent;padding:0;overflow:hidden;background:var(--bg2) center/cover no-repeat;box-shadow:0 3px 0 #0002;position:relative;font-size:26px}
  .pz .fotos button.on{border-color:var(--acc);transform:translateY(-2px);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 35%,transparent)}
  .pz .fotos button span{position:absolute;left:0;right:0;bottom:0;background:#0008;color:#fff;font:800 11px var(--fb);padding:2px 0}
  .pz .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pz .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.pz .recs b{display:block;font:800 20px var(--fh);color:var(--acc)}.pz .recs small{font-weight:800;color:var(--soft);font-size:12px}
  .pz .top{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;align-items:center}
  .pz .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 11px;font-weight:800;font-size:14px;white-space:nowrap}
  .pz .pill.clk{font:800 18px var(--fh);background:var(--acc);color:var(--onacc);border-color:transparent;min-width:84px;text-align:center}
  .pz .tools{display:flex;gap:8px;width:min(480px,100%)}.pz .tools .btn{flex:1;font-size:14.5px;padding:6px 8px;min-height:46px}
  .pz .tools .btn.on{background:var(--acc);color:var(--onacc)}
  .pzframe{padding:9px;border-radius:22px;background:linear-gradient(#2b6e6a,#1d4f4c);box-shadow:inset 0 0 0 3px #e2c27a,0 8px 0 #143836,0 14px 26px #0004;position:relative}
  .pzb{position:relative;border-radius:12px;background:#123634;overflow:hidden;touch-action:none}
  .pzt{position:absolute;left:0;top:0;width:calc(100% / var(--n));height:calc(100% / var(--n));transition:transform .14s ease-out;cursor:pointer;will-change:transform}
  .pzt i{position:absolute;inset:1.5px;border-radius:7px;background-repeat:no-repeat;box-shadow:inset 0 0 0 1px #fff6,inset 0 -3px 0 #0003,0 2px 3px #0005}
  .pzt b{display:none;position:absolute;left:5px;top:3px;font:800 13px/1 var(--fh);color:#fff;text-shadow:0 1px 2px #000,0 0 4px #000}
  .pzb.nums .pzt b{display:block}
  .pzb.mini .pzt i{inset:.8px;border-radius:3px}.pzb.mini .pzt{transition:transform .2s}
  .pzpeek{position:absolute;inset:0;background:center/100% 100% no-repeat;opacity:0;pointer-events:none;transition:opacity .15s;z-index:3}
  .pzb.peeking .pzpeek{opacity:1}
  .pzb.fin .pzt i{inset:0;border-radius:0;box-shadow:none}.pzb.fin .pzt{transition:transform .2s}
  .pzb.fin::after{content:"";position:absolute;inset:0;z-index:4;background:linear-gradient(105deg,transparent 30%,#fff9 50%,transparent 70%) -200% 0/200% 100% no-repeat;animation:pzShine 1.2s .2s ease-out}
  @keyframes pzShine{to{background-position:200% 0}}
  .pzb.lock{pointer-events:none}.pzb.lock .pzt{filter:grayscale(.5) brightness(.85)}
  .pzpeekB{touch-action:none;-webkit-touch-callout:none}
  .pzcd{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:#0006;border-radius:12px;font:900 64px var(--fh);color:#fff;text-shadow:0 4px 0 #0005}
  .pzcd span{animation:pzPop .9s ease-out both}@keyframes pzPop{from{transform:scale(2.2);opacity:0}30%{transform:scale(1);opacity:1}}
  /* a dos en el mismo móvil */
  .pz.duo{padding:6px 8px calc(8px + env(safe-area-inset-bottom));gap:4px;overflow:hidden}
  .pz .half{flex:1;min-height:0;width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
  .pz .half.rot{transform:rotate(180deg)}
  .pz .who{display:flex;gap:6px;align-items:center;font:800 15px var(--fh)}.pz .who .dot{width:14px;height:14px;border-radius:50%}
  .pz .mid{display:flex;gap:8px;align-items:center;justify-content:center;width:100%;padding:2px 0}
  .pz .mid .btn{min-height:38px;padding:4px 12px;font-size:14px}
  /* online */
  .pz .rival{display:flex;align-items:center;gap:10px;background:var(--card);border:2px solid var(--line);border-radius:18px;padding:6px 10px;width:min(480px,100%)}
  .pz .rival .tx{flex:1;min-width:0}.pz .rival b{font:800 16px var(--fh);display:block}.pz .rival small{color:var(--soft);font-weight:800}
  .pz .rival .pzframe{padding:4px;border-radius:10px;box-shadow:inset 0 0 0 2px #e2c27a}
  .pz .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  .pzw{text-align:center}.pzw .big{font:800 54px/1 var(--fh);color:var(--acc);margin:6px 0 2px}.pzw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0;color:#6b5420}
  .pzw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.pzw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.pzw .st b{display:block;font:800 22px var(--fh);color:var(--acc)}.pzw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .pzw .foto{width:100%;max-height:190px;object-fit:cover;border-radius:16px;box-shadow:0 6px 14px #0003;margin:4px 0}
  .pzw .trofeo{font-size:64px;line-height:1;animation:pzBounce 1s ease-in-out infinite alternate}@keyframes pzBounce{to{transform:translateY(-8px) rotate(6deg)}}
  .pzw .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .pzfull{position:fixed;inset:0;z-index:55;background:#000;display:grid;place-items:center;animation:pzIn .6s ease-out;cursor:pointer}
  .pzfull>i{position:absolute;inset:-30px;background:center/cover no-repeat;filter:blur(22px) brightness(.55)}
  .pzfull img{position:relative;max-width:100vw;max-height:100dvh;width:100%;height:100%;object-fit:contain;animation:pzZoom 1.2s ease-out}
  .pzfull.out{opacity:0;transition:opacity .3s}
  .pzfullT{position:absolute;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;padding:0 16px;pointer-events:none}
  .pzfullT b{font:900 26px var(--fh);color:#fff;text-shadow:0 2px 8px #000,0 0 18px #000a;background:#0006;padding:6px 18px;border-radius:16px}
  .pzfullT span{font:800 15px var(--fb);color:#fff;background:#0007;padding:5px 14px;border-radius:99px;animation:pzBlink 1.4s ease-in-out infinite}
  @keyframes pzIn{from{opacity:0}}@keyframes pzZoom{from{transform:scale(.85)}}@keyframes pzBlink{50%{opacity:.55}}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="pz" id="pz"></div>`;
  const box = root.querySelector('#pz'), esc = api.esc, cloud = api.store.cloud;
  let prog = { best: {}, n: {} }, sel = { lv: 'facil', foto: 'azar' }, G = null, tick = null, unsubs = [], boards = [], onR = null;
  (async () => { const p = await api.getProg('puzle'); if (p) prog = Object.assign({ best: {}, n: {} }, p); if (p?.sel) sel = Object.assign(sel, p.sel); if (box.querySelector('.menu')) menu(); })();
  Promise.all(FOTOS.map(x => urlOf(x.f))).then(() => { if (box.querySelector('.menu')) menu(); }); // miniaturas ligeras
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;

  function cleanup() { G?.fin?.remove(); clearInterval(tick); tick = null; unsubs.forEach(u => { try { u(); } catch {} }); unsubs = []; boards.forEach(b => b.off && b.off()); boards = []; if (onR) { removeEventListener('resize', onR); onR = null; } box.classList.remove('duo'); }
  function menu() {
    cleanup(); G = null; api.clearReport();
    const fb = x => URLS[x.f] ? `style="background-image:url('${URLS[x.f]}')"` : '';
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🧩 Elige el puzle</h3><div class="seg">${Object.entries(LV).map(([k, v]) => `<button class="btn sm ${sel.lv === k ? 'on' : ''}" data-lv="${k}">${v.t}<br><small>${v.n}×${v.n}</small></button>`).join('')}</div>
        <div class="fotos"><button class="${sel.foto === 'azar' ? 'on' : ''}" data-f="azar">🎲<span>Al azar</span></button>${FOTOS.map(x => `<button class="${sel.foto === x.f ? 'on' : ''}" data-f="${x.f}" ${fb(x)}><span>${x.t}</span></button>`).join('')}</div><p class="note" style="text-align:left;margin:0">${FOTOS.length} fotos para elegir.</p></div>
      <div class="opt"><h3>⏱ Yo sola, contra el reloj</h3><p>El reloj empieza con tu primer movimiento. Al terminar puedes enviar tu tiempo por WhatsApp.</p><button class="btn" data-m="solo">Jugar</button></div>
      <div class="opt"><h3>👯 Dos en este móvil</h3><p>Cada uno su puzle, uno enfrente del otro. ¡El primero que lo termine gana!</p><button class="btn ghost" data-m="duo">Jugar a dos</button></div>
      <div class="opt"><h3>🌍 Online con un amigo</h3><p>${cloud ? 'Cada uno en su móvil: ves el puzle de tu rival moviéndose en directo.' : '📶 Para jugar online hace falta internet.'}</p><div class="seg"><button class="btn sm" data-m="new" ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-m="join" ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div>
      <div class="opt"><h3>🏆 Mis mejores tiempos</h3><div class="recs">${Object.entries(LV).map(([k, v]) => `<div><b>${prog.best[k] ? mmss(prog.best[k]) : '—'}</b><small>${v.t}${prog.n[k] ? ` · ${prog.n[k]} hecho${prog.n[k] > 1 ? 's' : ''}` : ''}</small></div>`).join('')}</div></div></div>`;
  }
  const pickFoto = () => sel.foto === 'azar' ? FOTOS[Math.random() * FOTOS.length | 0].f : sel.foto;
  const fotoOf = f => FOTOS.find(x => x.f === f) || FOTOS[0];

  /* ---------- empezar ---------- */
  async function start(mode, extra = {}) {
    cleanup(); api.clearReport();
    const lv = extra.lv || sel.lv, n = LV[lv].n, foto = extra.foto || pickFoto(), src = await api.wait(urlOf(foto), 'Preparando la foto…');
    const b0 = extra.b0 || mezclar(n, LV[lv].mix);
    G = Object.assign({ mode, lv, n, foto, src, b0, P: [], t0: 0, secs: 0, over: false, rot: true, nums: false, live: mode === 'solo' }, extra);
    G.P = mode === 'duo' ? [{ name: api.me.name, b: b0.slice(), m: 0, col: 'var(--acc)' }, { name: 'Jugador 2', b: b0.slice(), m: 0, col: '#e8452c' }] : [{ name: api.me.name, b: b0.slice(), m: 0 }];
    render(true);
    onR = () => { if (G) render(false); }; addEventListener('resize', onR);
    if (mode === 'duo') countdown();
  }
  function clockTxt() { return mmss(G.t0 ? (G.over ? G.secs : (Date.now() - G.t0) / 1000) : 0); }
  function startClock() { if (G.t0) return; G.t0 = Date.now(); clearInterval(tick); tick = setInterval(() => { box.querySelectorAll('.clk').forEach(e => e.textContent = '⏱ ' + clockTxt()); }, 250); }
  function render() {
    boards.forEach(b => b.off && b.off()); boards = [];
    const F = fotoOf(G.foto), H = box.clientHeight, W = Math.min(box.clientWidth - 24, 560);
    if (G.mode === 'duo') {
      box.classList.add('duo');
      box.innerHTML = `<div class="half ${G.rot ? 'rot' : ''}" data-h="1"><div class="who"><span class="dot" style="background:${G.P[1].col}"></span>${esc(G.P[1].name)} · <span id="m1">${G.P[1].m}</span> movs</div><div class="pzframe" id="f1"></div></div>
        <div class="mid"><button class="btn ghost" data-a="menu">Menú</button><span class="pill clk">⏱ ${clockTxt()}</span><button class="btn ghost" data-a="rot" title="Girar el de arriba">↻</button><button class="btn ghost ${G.nums ? 'on' : ''}" data-a="nums">🔢</button></div>
        <div class="half" data-h="0"><div class="pzframe" id="f0"></div><div class="who"><span class="dot" style="background:${G.P[0].col}"></span>${esc(G.P[0].name)} · <span id="m0">${G.P[0].m}</span> movs</div></div>`;
      const hh = box.querySelector('.half').clientHeight, s = fit(W - 18, hh - 46, F.r);
      [0, 1].forEach(i => { const B = makeBoard(G.n, G.src, s.w, s.h, { nums: G.nums, onPlay: pos => play(i, pos), rot: () => i === 1 && G.rot }); B.set(G.P[i].b, false); box.querySelector('#f' + i).appendChild(B.el); boards.push(B); if (G.over || !G.live) B.el.classList.add('lock'); });
    } else {
      const online = G.mode === 'online';
      box.innerHTML = `<div class="top"><span class="pill">${LV[G.lv].t} · ${G.n}×${G.n}</span><span class="pill clk">⏱ ${clockTxt()}</span><span class="pill">👣 <span id="m0">${G.P[0].m}</span></span></div>
        ${online ? `<div class="rival"><div class="pzframe" id="fr"></div><div class="tx"><b>${esc(G.rival || 'Esperando…')}</b><small id="rm">${G.rival ? `${G.rm || 0} movimientos` : `Código ${esc(G.code)}`}</small></div></div>` : ''}
        <div class="pzframe" id="f0"></div>
        <div class="tools"><button class="btn ghost pzpeekB" data-peek>👁 Ver la foto</button><button class="btn ghost ${G.nums ? 'on' : ''}" data-a="nums">🔢 Números</button><button class="btn ghost" data-a="${online ? 'quit' : 'menu'}">${online ? '🏳️ Salir' : 'Menú'}</button></div>`;
      const s = fit(W - 18, H - (online ? 330 : 210), F.r);
      const B = makeBoard(G.n, G.src, s.w, s.h, { nums: G.nums, onPlay: pos => play(0, pos) }); B.set(G.P[0].b, false); box.querySelector('#f0').appendChild(B.el); boards.push(B);
      if (G.over || !G.live) B.el.classList.add('lock');
      if (online) { const ms = fit(78, 78, F.r), R = makeBoard(G.n, G.src, ms.w, ms.h, { mini: true }); R.set(G.rb || G.b0, false); box.querySelector('#fr').appendChild(R.el); boards.push(R); G.R = R; }
    }
    if (G.over) boards.slice(0, G.mode === 'duo' ? 2 : 1).forEach((b, i) => G.P[i] && solved(G.P[i].b) && b.done());
  }
  function countdown(then) {
    G.live = false; boards.forEach(b => b.el.classList.add('lock'));
    const show = t => box.querySelectorAll('.pzframe:not(#fr)').forEach(f => { f.querySelector('.pzcd')?.remove(); if (t) { const d = document.createElement('div'); d.className = 'pzcd'; d.innerHTML = `<span>${t}</span>`; f.appendChild(d); } });
    let k = 3; const step = () => { if (!G || G.over) return; if (k > 0) { show(k); api.sound('tap'); k--; setTimeout(step, 800); } else { show('¡Ya!'); api.sound('star'); setTimeout(() => show(''), 600); G.live = true; boards.forEach(b => b.el.classList.remove('lock')); G.R?.el.classList.add('lock'); startClock(); then && then(); } };
    step();
  }

  /* ---------- jugar ---------- */
  let sendT = 0, sendLater = null;
  function play(i, pos) {
    if (!G || G.over || !G.live) return; if (pos < 0) return api.sound('bump');
    const p = G.P[i], r = slide(p.b, G.n, pos); if (!r) return api.sound('bump');
    if (G.mode === 'solo') startClock();
    p.b = r.b; p.m += r.k; boards[i].set(p.b); api.sound('slide');
    const me = box.querySelector('#m' + i); if (me) me.textContent = p.m;
    if (G.mode === 'online' && !solved(p.b)) send(false);
    if (solved(p.b)) win(i);
  }
  function send(now) { // manda mis movimientos al rival (como mucho 4 veces por segundo)
    const go = () => { sendT = Date.now(); sendLater = null; const p = G.P[0]; api.store.db.doc(G.me).set({ b: p.b.join(','), m: p.m, done: solved(p.b) ? 1 : 0, secs: G.secs || 0, name: api.me.name, at: Date.now() }).catch(() => {}); };
    clearTimeout(sendLater); if (now || Date.now() - sendT > 250) go(); else sendLater = setTimeout(go, 260);
  }
  function stopAll() { G.over = true; G.secs = (Date.now() - G.t0) / 1000; clearInterval(tick); box.querySelectorAll('.clk').forEach(e => e.textContent = '⏱ ' + mmss(G.secs)); boards.forEach(b => b.el.classList.add('lock')); }
  function win(i) {
    if (G.over) return; stopAll(); boards[i].el.classList.remove('lock'); boards[i].done(); const p = G.P[i];
    if (G.mode === 'online') send(true);
    if (G.mode === 'solo') return soloEnd();
    const iWin = i === 0, oth = G.mode === 'duo' ? G.P[1 - i].name : G.rival;
    report(iWin ? 'win' : 'lose');
    if (G.mode === 'duo') fotoFinal(`🏆 ¡${p.name} lo ha conseguido!`, () => duoEnd(i));
    else fotoFinal('🏆 ¡Lo has conseguido!', winnerPopup);
  }
  function lose(rsecs) { // online: el rival ha terminado antes
    if (G.over) return; stopAll(); report('lose'); api.sound('lose'); api.cheer('lose', `${G.rival} lo ha terminado antes`);
    if (G.R) { G.R.set([...Array(G.n * G.n).keys()]); G.R.done(); }
    setTimeout(() => api.modal(`<div class="pzw"><div class="trofeo">💪</div><h2>Otra vez será</h2><p><b>${esc(G.rival)}</b> ha terminado el puzle${rsecs ? ` en <b>${mmss(rsecs)}</b>` : ''}.</p><p class="note">Te quedaban ${G.n * G.n - 1 - G.P[0].b.filter((v, k) => v === k && v !== G.n * G.n - 1).length} piezas por colocar. ¡La revancha es tuya!</p>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`), 1600);
    hookEnd();
  }
  function fotoFinal(txt, then) { // la foto terminada a pantalla completa con fuegos artificiales; al tocar, el resumen
    const F = document.createElement('div'); F.className = 'pzfull';
    F.innerHTML = `<i style="background-image:url('${G.src}')"></i><img src="${G.src}" alt=""><div class="pzfullT"><b>${esc(txt)}</b><span>👆 Toca para ver tu resultado</span></div>`;
    document.body.appendChild(F); api.sound('win'); api.fireworks(6000);
    let ok = false; setTimeout(() => ok = true, 700); // que no se cierre con el último toque del puzle
    F.onclick = () => { if (!ok) return; F.classList.add('out'); setTimeout(() => F.remove(), 300); api.sound('pop'); then(); };
    G.fin = F;
  }
  function report(outcome) {
    const p = G.P[0]; if (G.mode !== 'solo' && p.m < 3) return;
    api.finish({ game: 'puzle', mode: G.mode, lv: G.lv, level: LV[G.lv].t, n: G.n, secs: Math.round(G.secs), moves: p.m, outcome, opponent: G.mode === 'duo' ? G.P[1].name : G.rival || '', record: !!G.record, prev: G.prev || 0 });
  }
  function soloEnd() {
    const p = G.P[0], prev = prog.best[G.lv], rec = !prev || G.secs < prev; G.record = rec && !!prev; G.prev = prev || 0;
    prog.best[G.lv] = Math.min(prev || 1e9, Math.round(G.secs)); prog.n[G.lv] = (prog.n[G.lv] || 0) + 1; prog.sel = sel; api.setProg('puzle', prog);
    report('win');
    const txt = `🧩 ¡He terminado el puzle ${LV[G.lv].t} (${G.n}×${G.n}) de IQMe en ${mmss(G.secs)} con ${p.m} movimientos! ¿Lo mejoras? ${URL_IQME}`;
    fotoFinal('🎉 ¡Puzle completado!', () => {
      api.modal(`<div class="pzw"><h2>🎉 ¡Puzle completado! 🎉</h2><img class="foto" src="${G.src}" alt=""><p style="margin:0">Lo has terminado en</p><div class="big">${mmss(G.secs)}</div>
        ${rec ? `<div class="rec">🏆 ${prev ? `¡Nuevo récord! Antes: ${mmss(prev)}` : '¡Tu primer récord en este nivel!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord en ${LV[G.lv].t}: <b>${mmss(prev)}</b></p>`}
        <div class="st"><div><b>${p.m}</b><small>movimientos</small></div><div><b>${G.n}×${G.n}</b><small>${LV[G.lv].t}</small></div><div><b>${prog.n[G.lv]}º</b><small>puzle</small></div></div>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Enviar por WhatsApp</a></div>
        <div class="acts"><button class="btn" data-close data-re>Otro puzle</button></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      hookEnd();
    });
  }
  function duoEnd(i) {
    const w = G.P[i], l = G.P[1 - i];
    api.modal(`<div class="pzw"><div class="trofeo">🏆</div><div class="ribbon">¡Gana ${esc(w.name)}!</div><p>Ha terminado el puzle en <b>${mmss(G.secs)}</b> con ${w.m} movimientos.</p><img class="foto" src="${G.src}" alt="">
      <p>🎉 ¡Felicidades, <b>${esc(w.name)}</b>!<br>💪 Otra vez será, <b>${esc(l.name)}</b>.</p>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div></div>`);
    hookEnd();
  }
  function winnerPopup() {
    const txt = `🏆 ¡He ganado a ${G.rival} al puzle ${LV[G.lv].t} de IQMe en ${mmss(G.secs)}! ${URL_IQME}`;
    api.modal(`<div class="pzw"><div class="trofeo">🏆</div><div class="ribbon">¡Has ganado!</div><p>🎉 ¡Felicidades, <b>${esc(api.me.name)}</b>! Has terminado antes que <b>${esc(G.rival)}</b>.</p><div class="big">${mmss(G.secs)}</div><img class="foto" src="${G.src}" alt="">
      <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Presumir por WhatsApp</a></div>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
    hookEnd();
  }
  function hookEnd() {
    const sh = document.querySelector('#sheet'); if (sh && api.END_BAR && !sh.querySelector('[data-endagain]')) (sh.querySelector('.pzw') || sh).insertAdjacentHTML('beforeend', api.END_BAR); // siempre: Volver a jugar / Salir al inicio
    const re = document.querySelector('#sheet [data-re]'), mn = document.querySelector('#sheet [data-mn]');
    if (re) re.onclick = () => { if (G.mode === 'online') revancha(); else start(G.mode, G.mode === 'duo' ? { lv: G.lv, foto: G.foto } : {}); };
    if (mn) mn.onclick = () => menu();
  }

  /* ---------- online ---------- */
  async function create() {
    const code = code4(), id = 'games/PZ' + code, lv = sel.lv, foto = pickFoto(), b0 = mezclar(LV[lv].n, LV[lv].mix);
    try { await api.wait(api.store.db.doc(id).set({ kind: 'puzle', code, a: api.me.name, b: '', lv, foto, start: b0.join(','), round: 1, at: Date.now() }), 'Creando la partida…'); } catch { return api.toast('No he podido crear la partida'); }
    await start('online', { lv, foto, b0, code, id, role: 'a', me: id + 'a', other: id + 'b', round: 1 });
    send(true); listen();
    api.modal(`<h2>Tu código</h2><div class="codebox">${code}</div><p>Dile a tu amigo que entre en IQMe → Puzle → «Unirme con código» y escriba estas letras. Cuando entre, empezará la cuenta atrás.</p><div class="acts"><button class="btn" data-close>Entendido</button></div>`);
  }
  function join() {
    api.modal(`<h2>Unirme a una partida</h2><label class="f">Código de 4 letras<input class="in" id="pzcode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="pzmsg"></div><div class="acts"><button class="btn" id="pzgo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('pzgo').onclick = async () => {
      const code = document.getElementById('pzcode').value.trim().toUpperCase(), m = document.getElementById('pzmsg'), id = 'games/PZ' + code;
      try { const s = await api.store.db.doc(id).get(); if (!s.exists || s.data().kind !== 'puzle') { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); if (d.b && d.b !== api.me.name) { m.textContent = 'Esa partida ya está completa'; return; }
        d.b = api.me.name; d.go = Date.now(); await api.store.db.doc(id).set(d);
        document.getElementById('modal').classList.add('hide');
        await start('online', { lv: d.lv, foto: d.foto, b0: d.start.split(',').map(Number), code, id, role: 'b', me: id + 'b', other: id + 'a', rival: d.a, round: d.round || 1 });
        send(true); listen(); countdown();
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  function listen() {
    const g = G;
    unsubs.push(api.store.db.doc(g.id).onSnapshot(s => {
      if (!s.exists || G !== g) return; const d = s.data();
      if (g.role === 'a' && d.b && !g.rival) { g.rival = d.b; api.toast(d.b + ' se ha unido. ¡Preparados!'); document.getElementById('modal').classList.add('hide'); render(false); countdown(); }
      if ((d.round || 1) > g.round) { // el otro ha pedido revancha: nueva partida con el mismo código
        cleanup(); start('online', { lv: d.lv, foto: d.foto, b0: d.start.split(',').map(Number), code: g.code, id: g.id, role: g.role, me: g.me, other: g.other, rival: g.rival, round: d.round }).then(() => { send(true); listen(); countdown(); });
      }
    }, () => api.toast('Se perdió la conexión con la partida')));
    unsubs.push(api.store.db.doc(g.other).onSnapshot(s => {
      if (!s.exists || G !== g) return; const d = s.data(); if (!d.b) return; const rb = d.b.split(',').map(Number);
      if (rb.length !== g.n * g.n) return; g.rb = rb; g.rm = d.m; if (d.name && !g.rival) g.rival = d.name;
      g.R?.set(rb); const rm = box.querySelector('#rm'); if (rm) rm.textContent = `${d.m || 0} movimientos`;
      if (d.done && g.live && !g.over) lose(d.secs);
    }));
  }
  async function revancha() {
    const lv = G.lv, foto = sel.foto === 'azar' ? pickFoto() : G.foto, b0 = mezclar(LV[lv].n, LV[lv].mix), round = G.round + 1, g = G;
    try { const s = await api.store.db.doc(g.id).get(); const d = s.data(); Object.assign(d, { lv, foto, start: b0.join(','), round, at: Date.now() }); await api.store.db.doc(g.id).set(d); } catch { return api.toast('No he podido avisar a tu rival'); }
    // el aviso llega por listen() a los dos
  }
  function quit() {
    if (G && !G.over && G.live && G.P[0].m) return api.modal(`<div style="text-align:center"><h2>¿Salir de la partida?</h2><p class="note">Si sales ahora, pierdes.</p><div class="acts"><button class="btn" data-close>Seguir jugando</button><button class="btn ghost" data-close id="pzQ">Salir</button></div></div>`), document.getElementById('pzQ').onclick = menu;
    menu();
  }

  /* ---------- botones ---------- */
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-lv],[data-f],[data-m],[data-a]'); if (!t) return;
    if (t.dataset.lv) { sel.lv = t.dataset.lv; api.sound('tap'); return menu(); }
    if (t.dataset.f) { sel.foto = t.dataset.f; api.sound('tap'); return menu(); }
    const m = t.dataset.m, a = t.dataset.a;
    if (m) { prog.sel = sel; api.setProg('puzle', prog); }
    if (m === 'solo' || m === 'duo') start(m);
    else if (m === 'new') create();
    else if (m === 'join') join();
    else if (a === 'menu') { if (G && !G.over && G.t0 && G.P.some(p => p.m)) return api.modal(`<div style="text-align:center"><h2>¿Dejar el puzle?</h2><p class="note">Si sales, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="pzQ">Salir</button></div></div>`), document.getElementById('pzQ').onclick = menu; menu(); }
    else if (a === 'quit') quit();
    else if (a === 'rot') { G.rot = !G.rot; box.querySelector('[data-h="1"]').classList.toggle('rot', G.rot); }
    else if (a === 'nums') { G.nums = !G.nums; t.classList.toggle('on', G.nums); boards.forEach(b => b.el.classList.toggle('nums', G.nums)); }
  });
  // mantener pulsado para ver la foto
  box.addEventListener('pointerdown', e => { if (!e.target.closest('[data-peek]') || !G) return; e.preventDefault(); boards[0]?.peek(true); });
  const unpeek = () => boards[0]?.peek(false); addEventListener('pointerup', unpeek); addEventListener('pointercancel', unpeek);
  box.addEventListener('contextmenu', e => e.preventDefault());
  menu();
  return {
    busy: () => !!(G && !G.over && G.P.some(p => p.m > 0)),
    unmount() { cleanup(); removeEventListener('pointerup', unpeek); removeEventListener('pointercancel', unpeek); },
  };
}
