// IQMe · BusCa3: casillas cerradas con números; abre tres y, si son el mismo número, ¡trío encontrado!
// Fácil 30 casillas, Intermedio 45 y Difícil 90 (se desliza). Entre ellas hay 1 casilla de ayuda 💡 y 2 casillas trampa 💣.
const LV = {
  facil: { t: 'Fácil', n: 30, cols: 5, par: 100 },
  medio: { t: 'Intermedio', n: 45, cols: 5, par: 180 },
  dificil: { t: 'Difícil', n: 90, cols: 6, par: 420 },
};
const PTS = { trio: 100, fallo: -10, trampa: -150, ayuda: 0 }; // la tabla de puntos
// colores bonitos para los números (se repiten en Difícil, pero cada número es distinto)
const COL = [['#e8603c', '#ffb48a'], ['#2f86b3', '#9fd3f0'], ['#3fae6a', '#a8e6bf'], ['#8a5cd6', '#cdb6f5'], ['#e2a21f', '#ffe08a'], ['#d6457e', '#ffb3cf'], ['#1fa3a0', '#9ee8e2'], ['#6b7ad6', '#c3cbff'], ['#b8652f', '#f2c49a'], ['#4f9a2f', '#c4ec9e']];
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tileSvg = (n, c) => `<svg viewBox="0 0 60 60"><rect x="4" y="4" width="52" height="52" rx="14" fill="${c[0]}"/><text x="30" y="42" text-anchor="middle" font-size="32" font-weight="900" font-family="system-ui,sans-serif" fill="#fff8ec">${n}</text></svg>`;

export const HELP = { title: 'BusCa3', steps: [
  { t: 'Busca tres iguales', d: 'Todas las casillas están cerradas. Toca una y se abre: verás un número. Abre otras dos: si las tres tienen el mismo número, ¡trío encontrado! Si no, se vuelven a cerrar.', img: `<svg viewBox="0 0 220 130"><g transform="translate(18 35)">${tileSvg(7, COL[1])}</g><g transform="translate(80 35)">${tileSvg(7, COL[1])}</g><g transform="translate(142 35)">${tileSvg(7, COL[1])}</g></svg>` },
  { t: 'Usa la memoria', d: 'Fíjate bien en cada número antes de que se cierre: cuando sepas dónde están los tres iguales, ve a por ellos. Hay que encontrar todos los tríos.', img: `<svg viewBox="0 0 220 130"><g transform="translate(18 35)">${tileSvg(2, COL[0])}</g><g transform="translate(80 35)">${tileSvg(5, COL[4])}</g><rect x="146" y="39" width="52" height="52" rx="14" fill="#1d5f63"/><text x="172" y="75" text-anchor="middle" font-size="28" fill="#fff">?</text></svg>` },
  { t: 'Casillas sorpresa', d: 'Escondidas entre las demás hay 3 casillas especiales: una 💡 te da una ayuda que puedes usar cuando quieras (te enseña dónde están los iguales) y dos 💣 son trampas que te quitan puntos.', img: `<svg viewBox="0 0 220 130"><text x="60" y="85" font-size="54" text-anchor="middle">💡</text><text x="160" y="85" font-size="54" text-anchor="middle">💣</text></svg>` },
  { t: 'Los puntos', d: `Cada trío: +${PTS.trio}. Cada fallo: ${PTS.fallo}. Cada trampa 💣: ${PTS.trampa}. Al acabar, si eres rápida, ganas puntos extra por tiempo. Fácil tiene 30 casillas, Intermedio 45 y Difícil 90 (desliza para verlas todas).`, img: `<svg viewBox="0 0 220 130"><text x="110" y="58" font-size="26" font-weight="900" text-anchor="middle" fill="#3fae6a" font-family="sans-serif">+100 por trío</text><text x="110" y="96" font-size="22" font-weight="800" text-anchor="middle" fill="#d6453d" font-family="sans-serif">−10 fallo · −150 💣</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .b3{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .b3 .menu{width:min(520px,100%);display:grid;gap:12px;padding:12px;overflow:auto;max-height:100%;box-sizing:border-box}
  .b3 .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .b3 .opt h3{margin:0;font-family:var(--fh)}.b3 .opt p{margin:0}
  .b3 .hero{border-radius:22px;background:linear-gradient(135deg,#1d5f63,#2f86b3);padding:14px;display:flex;justify-content:center;gap:10px;box-shadow:var(--sh)}
  .b3 .hero svg{width:62px;height:62px;animation:b3Bob 1.6s ease-in-out infinite alternate}.b3 .hero svg:nth-child(2){animation-delay:.2s}.b3 .hero svg:nth-child(3){animation-delay:.4s}
  @keyframes b3Bob{to{transform:translateY(-8px) rotate(4deg)}}
  .b3 .seg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.b3 .seg .btn{min-height:64px;flex-direction:column;line-height:1.1}.b3 .seg .btn small{display:block;font-size:12px;opacity:.8;font-weight:700}
  .b3 .seg .btn.on{background:var(--acc);color:var(--onacc)}.b3 .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .b3 table{width:100%;border-collapse:collapse;font-weight:700}.b3 td{padding:5px 4px;border-bottom:1px dashed var(--line)}.b3 td:last-child{text-align:right;font-family:var(--fh)}
  .b3 .plus{color:#2f9e5b}.b3 .minus{color:#d6453d}
  .b3 .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.b3 .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.b3 .recs b{display:block;font:800 19px var(--fh);color:var(--acc)}.b3 .recs small{font-weight:800;color:var(--soft);font-size:11.5px;display:block}
  .b3 .hud{width:100%;box-sizing:border-box;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px 8px 6px}
  .b3 .hud>*{font:inherit;color:inherit;background:var(--card);border:2px solid var(--line);border-radius:14px;padding:4px;text-align:center}.b3 .hud small{display:block;font:800 10.5px var(--fb);color:var(--soft);text-transform:uppercase}.b3 .hud b{font:900 19px var(--fh);color:var(--ink)}
  .b3 .hud .help{background:linear-gradient(#ffe9a6,#ffd25a);border-color:#e0a920;cursor:pointer}.b3 .hud .help[disabled]{opacity:.45;filter:grayscale(.8)}
  .b3 .board{flex:1;width:100%;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;padding:6px 8px calc(16px + env(safe-area-inset-bottom));box-sizing:border-box}
  .b3 .grid{display:grid;grid-template-columns:repeat(var(--c),1fr);gap:8px;width:min(560px,100%);margin:0 auto}
  .b3 .grid.fill{height:100%;grid-template-rows:repeat(var(--r),1fr)}.b3 .grid.fill .tl{aspect-ratio:auto;height:100%} /* Fácil e Intermedio: ocupan toda la pantalla */
  .b3 .tl{display:block;width:100%;aspect-ratio:1;perspective:600px;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .b3 .tin{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
  .b3 .tl.open .tin,.b3 .tl.done .tin{transform:rotateY(180deg)}
  .b3 .fc{position:absolute;inset:0;border-radius:16px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center}
  .b3 .back{background:radial-gradient(90% 70% at 30% 20%,#ffffff33,#fff0 60%),linear-gradient(145deg,#2a8a8f,#1d5f63);box-shadow:inset 0 0 0 3px #ffffff22,0 4px 0 #134347,0 6px 10px #0003}
  .b3 .back::after{content:'';width:34%;height:34%;border-radius:50%;background:radial-gradient(#ffffff40,#fff0 70%);opacity:.7}
  .b3 .front{transform:rotateY(180deg);background:linear-gradient(160deg,var(--c2),var(--c1) 70%);box-shadow:inset 0 0 0 3px #ffffff55,0 4px 0 #0003;color:#fff;font:900 clamp(22px,8vw,40px)/1 var(--fh);text-shadow:0 2px 0 #0004}
  .b3 .front.sp{background:linear-gradient(160deg,#fff7d6,#ffd25a);font-size:clamp(24px,9vw,42px)}.b3 .front.trap{background:linear-gradient(160deg,#ffd3cc,#e8452c)}
  .b3 .tl.done .front{animation:b3Win .6s ease-out}.b3 .tl.done{cursor:default}
  .b3 .tl.done .front::after{content:'✓';position:absolute;right:6px;top:4px;font-size:13px;opacity:.9}
  .b3 .tl.gone{visibility:hidden}
  .b3 .tl.hint .back{box-shadow:0 0 0 4px #ffd25a,0 0 18px 6px #ffd25aaa;animation:b3Hint .5s ease-in-out 3 alternate}
  .b3 .tl.bad .tin{animation:b3Shake .35s}
  @keyframes b3Win{0%{transform:scale(1)}40%{transform:scale(1.14)}100%{transform:scale(1)}}
  @keyframes b3Hint{to{transform:scale(1.07)}}
  @keyframes b3Shake{0%,100%{transform:rotateY(180deg) translateX(0)}25%{transform:rotateY(180deg) translateX(-6px)}75%{transform:rotateY(180deg) translateX(6px)}}
  .b3 .msg{position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);font:900 30px var(--fh);color:#fff;text-shadow:0 3px 0 #0006,0 0 16px #0008;pointer-events:none;z-index:5;animation:b3Pop .9s ease-out forwards;white-space:nowrap}
  @keyframes b3Pop{0%{opacity:0;transform:translate(-50%,-50%) scale(.5)}25%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-70%) scale(1)}}
  .b3 .end{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:#0008;overflow:auto}
  .b3 .endc{width:min(420px,100%);background:var(--card);border:3px solid var(--line);border-radius:26px;padding:16px;box-shadow:0 20px 60px #000a;text-align:center;animation:b3Pop2 .45s cubic-bezier(.3,1.5,.5,1)}
  @keyframes b3Pop2{from{transform:scale(.7);opacity:0}}
  .b3 .endc .big{font:900 54px/1 var(--fh);color:var(--acc);margin:4px 0}.b3 .endc .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:4px 0}
  </style><div class="b3" id="b3"></div>`;
  const box = root.querySelector('#b3'), esc = api.esc;
  let prog = { best: {}, fast: {}, n: 0 }, sel = { lv: 'facil' }, G = null, tick = null;
  (async () => { const p = await api.getProg('busca3'); if (p && Object.keys(p).length) { prog = Object.assign({ best: {}, fast: {}, n: 0 }, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();

  /* ---------- sonidos propios: abrir, cerrar, acierto, fallo, trampa y ayuda ---------- */
  let ac = null;
  const A = () => { if (!api.soundOn()) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { return null; } return ac; };
  function tone(f, d, type = 'sine', v = .08, f2, at = 0) { const a = A(); if (!a) return; const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .03); }
  function swish(hi) { const a = A(); if (!a) return; const t = a.currentTime, n = a.createBufferSource(), b = a.createBuffer(1, a.sampleRate * .12, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / d.length);
    const f = a.createBiquadFilter(), g = a.createGain(); f.type = 'bandpass'; f.frequency.setValueAtTime(hi ? 900 : 2200, t); f.frequency.exponentialRampToValueAtTime(hi ? 2600 : 700, t + .12); f.Q.value = 1.4; g.gain.value = .22; n.buffer = b; n.connect(f).connect(g).connect(a.destination); n.start(t); }
  const sfx = {
    open: () => { swish(true); tone(660, .08, 'triangle', .06, 990); },          // se abre la casilla
    close: () => { swish(false); tone(420, .07, 'triangle', .04, 260); },        // se cierra
    win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .18, 'triangle', .09, null, i * .08)),              // ¡trío! alegría
    fail: () => { tone(392, .22, 'sawtooth', .05, 370); tone(330, .4, 'sawtooth', .05, 262, .2); },                  // «oooh…» decepción
    trap: () => { tone(160, .5, 'sawtooth', .09, 60); swish(false); },          // 💣
    help: () => [880, 1175, 1568].forEach((f, i) => tone(f, .14, 'sine', .08, null, i * .06)),                        // 💡
    end: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, .22, 'triangle', .09, null, i * .1)),
  };

  /* ---------- menú ---------- */
  function menu() {
    stop(); G = null; api.clearReport();
    const b = (k, v) => `<button class="btn sm ${sel.lv === k ? 'on' : ''}" data-lv="${k}">${v.t}<small>${v.n} casillas</small></button>`;
    const best = prog.best[sel.lv], fast = prog.fast[sel.lv];
    box.innerHTML = `<div class="menu"><div class="hero">${tileSvg(2, COL[0])}${tileSvg(7, COL[6])}${tileSvg(5, COL[4])}</div>
      <div class="opt"><h3>🔢 Busca los tres iguales</h3><p>Abre tres casillas: si tienen el mismo número, ¡trío! Si no, se cierran y lo intentas otra vez. Encuentra todos los tríos.</p></div>
      <div class="opt"><h3>🎯 Nivel</h3><div class="seg">${Object.entries(LV).map(([k, v]) => b(k, v)).join('')}</div>${sel.lv === 'dificil' ? '<p class="note" style="margin:0">↕ En Difícil hay tantas casillas que tendrás que deslizar para verlas todas.</p>' : ''}</div>
      <button class="btn" data-go style="min-height:62px;font-size:20px">🔢 ¡A jugar!</button>
      <div class="opt"><h3>📋 Tabla de puntos</h3><table>
        <tr><td>🎉 Cada trío encontrado</td><td class="plus">+${PTS.trio}</td></tr>
        <tr><td>😕 Cada fallo (tres que no son iguales)</td><td class="minus">${PTS.fallo}</td></tr>
        <tr><td>💣 Cada casilla trampa</td><td class="minus">${PTS.trampa}</td></tr>
        <tr><td>💡 Casilla de ayuda</td><td>una ayuda</td></tr>
        <tr><td>⏱ Rapidez (antes de ${mmss(LV[sel.lv].par)})</td><td class="plus">+5 por segundo</td></tr></table></div>
      <div class="opt"><h3>🏆 Mis récords · ${LV[sel.lv].t}</h3><div class="recs"><div><b>${best ? best.p : '—'}</b><small>mejores puntos</small></div><div><b>${fast ? mmss(fast) : '—'}</b><small>mejor tiempo</small></div><div><b>${prog.n || 0}</b><small>partidas</small></div></div></div></div>`;
  }

  /* ---------- partida ---------- */
  function start() {
    prog.sel = sel; api.setProg('busca3', prog); api.clearReport();
    const L = LV[sel.lv], kinds = (L.n - 3) / 3; // 1 ayuda + 2 trampas; el resto, tríos
    const cards = shuffle([...Array(kinds).keys()].flatMap(k => [k, k, k]).map(k => ({ k, v: k + 1 })).concat([{ sp: 'help' }, { sp: 'trap' }, { sp: 'trap' }]));
    G = { lv: sel.lv, L, cards, open: [], busy: false, found: 0, kinds, fails: 0, traps: 0, helps: 0, helpsUsed: 0, score: 0, t0: 0, secs: 0, over: false, seen: new Set(), missed: 0 };
    box.innerHTML = `<div class="hud"><div><small>Tríos</small><b id="b3T">0/${kinds}</b></div><div><small>Puntos</small><b id="b3P">0</b></div><div><small>Tiempo</small><b id="b3C">0:00</b></div><button class="help" id="b3H" disabled><small>💡 Ayuda</small><b id="b3Hn">0</b></button></div>
      <div class="board"><div class="grid ${sel.lv === 'dificil' ? '' : 'fill'}" style="--c:${L.cols};--r:${L.n / L.cols}">${cards.map((c, i) => { const co = COL[(c.k || 0) % COL.length];
        return `<button class="tl" data-i="${i}" aria-label="Casilla ${i + 1}"><span class="tin"><span class="fc back"></span><span class="fc front ${c.sp ? 'sp' : ''} ${c.sp === 'trap' ? 'trap' : ''}" style="--c1:${co[0]};--c2:${co[1]}">${c.sp === 'help' ? '💡' : c.sp === 'trap' ? '💣' : c.v}</span></span></button>`; }).join('')}</div></div>`;
    hud();
  }
  function hud() { if (!G) return; const s = (id, v) => { const e = box.querySelector(id); if (e) e.textContent = v; };
    s('#b3T', `${G.found}/${G.kinds}`); s('#b3P', G.score); s('#b3C', mmss(G.secs)); s('#b3Hn', G.helps); const h = box.querySelector('#b3H'); if (h) h.disabled = !G.helps; }
  function clock() { if (G.t0) return; G.t0 = Date.now(); tick = setInterval(() => { if (!G || G.over) return; G.secs = (Date.now() - G.t0) / 1000; hud(); }, 250); }
  function stop() { clearInterval(tick); tick = null; }
  function pop(txt, col) { const d = document.createElement('div'); d.className = 'msg'; d.textContent = txt; if (col) d.style.color = col; box.appendChild(d); setTimeout(() => d.remove(), 950); }
  const tileEl = i => box.querySelector(`.tl[data-i="${i}"]`);
  function tap(i) {
    if (!G || G.over || G.busy) return; const c = G.cards[i], el = tileEl(i); if (!el || c.done || G.open.includes(i)) return;
    clock();
    if (c.sp) { // casillas sorpresa: no cuentan para el trío; se abren, hacen su efecto y desaparecen
      c.done = true; el.classList.add('open'); sfx.open();
      setTimeout(() => {
        if (c.sp === 'help') { G.helps++; sfx.help(); pop('💡 ¡Una ayuda!', '#ffe14a'); api.toast('💡 Tienes una ayuda: púlsala arriba cuando la necesites'); }
        else { G.traps++; G.score += PTS.trampa; sfx.trap(); pop(`💣 ${PTS.trampa}`, '#ff8a7a'); el.classList.add('bad'); try { navigator.vibrate && navigator.vibrate([60, 40, 60]); } catch {} }
        hud(); setTimeout(() => el.classList.add('gone'), 900);
      }, 380);
      return;
    }
    G.open.push(i); el.classList.add('open'); sfx.open();
    if (G.open.length < 3) return;
    G.busy = true; const [a, b, d] = G.open.map(x => G.cards[x]);
    if (a.k === b.k && b.k === d.k) { // ¡trío!
      setTimeout(() => { G.open.forEach(x => { G.cards[x].done = true; const e = tileEl(x); e.classList.remove('open'); e.classList.add('done'); });
        G.found++; G.score += PTS.trio; sfx.win(); pop(`🎉 ¡Trío! +${PTS.trio}`, '#7dffb0'); try { navigator.vibrate && navigator.vibrate(30); } catch {}
        G.open = []; G.busy = false; hud(); if (G.found === G.kinds) finish(); }, 450);
    } else { // no son iguales: decepción y se cierran
      setTimeout(() => { G.fails++; G.score += PTS.fallo; sfx.fail(); G.open.forEach(x => tileEl(x).classList.add('bad')); hud(); }, 450);
      setTimeout(() => { G.open.forEach(x => { G.seen.add(x); const e = tileEl(x); e.classList.remove('open', 'bad'); }); sfx.close(); G.open = []; G.busy = false; }, 1500);
    }
  }
  function useHelp() { // enseña dónde están las que faltan del número que tienes abierto (o un trío entero si no tienes ninguna abierta)
    if (!G || G.over || G.busy || !G.helps) return; G.helps--; G.helpsUsed++;
    const left = G.cards.map((c, i) => ({ c, i })).filter(x => !x.c.done && !x.c.sp);
    const k = G.open.length ? G.cards[G.open[0]].k : left[Math.random() * left.length | 0]?.c.k;
    const show = left.filter(x => x.c.k === k && !G.open.includes(x.i)).map(x => x.i);
    sfx.help(); hud(); pop('💡 ¡Mira!', '#ffe14a');
    show.forEach(i => tileEl(i)?.classList.add('hint')); setTimeout(() => show.forEach(i => tileEl(i)?.classList.remove('hint')), 1800);
    tileEl(show[0])?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function finish() {
    G.over = true; stop(); G.secs = (Date.now() - G.t0) / 1000;
    const bonus = Math.max(0, Math.round((G.L.par - G.secs) * 5)), base = G.score, total = base + bonus;
    const prevB = prog.best[G.lv], prevF = prog.fast[G.lv], rec = !prevB || total > prevB.p, recT = !prevF || G.secs < prevF;
    if (rec) prog.best[G.lv] = { p: total, s: Math.round(G.secs) }; if (recT) prog.fast[G.lv] = Math.round(G.secs); prog.n = (prog.n || 0) + 1; api.setProg('busca3', prog);
    api.finish({ game: 'busca3', mode: 'solo', level: G.lv, n: G.L.n, trios: G.kinds, score: total, bonus, fails: G.fails, traps: G.traps, helps: G.helpsUsed, secs: Math.round(G.secs), record: rec, prev: prevB ? prevB.p : 0 });
    sfx.end(); api.fireworks?.(); api.cheer?.('win', '¡Todos los tríos!');
    const txt = `🔢 ¡He encontrado los ${G.kinds} tríos de BusCa3 (${G.L.t}) en ${mmss(G.secs)} con ${total} puntos, en IQMe! ¿Me superas? ${URL_IQME}`;
    setTimeout(() => { if (!G) return; const E = document.createElement('div'); E.className = 'end';
      E.innerHTML = `<div class="endc"><div style="font-size:52px">🎉</div><h2 style="margin:0">¡Todos los tríos!</h2><div class="big">${total}</div><p style="margin:0">puntos · ${LV[G.lv].t} · ⏱ ${mmss(G.secs)}</p>
        ${rec ? `<div class="rec">🏆 ${prevB ? `¡Nuevo récord! Antes: ${prevB.p}` : '¡Tu primer récord!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord: <b>${prevB.p}</b></p>`}${recT && prevF ? `<div class="rec">⚡ ¡Más rápida que nunca! Antes: ${mmss(prevF)}</div>` : ''}
        <table style="margin-top:8px"><tr><td>🎉 ${G.kinds} tríos × ${PTS.trio}</td><td class="plus">+${G.kinds * PTS.trio}</td></tr>
          <tr><td>😕 ${G.fails} fallo${G.fails === 1 ? '' : 's'}</td><td class="minus">${G.fails * PTS.fallo}</td></tr>
          <tr><td>💣 ${G.traps} trampa${G.traps === 1 ? '' : 's'}</td><td class="minus">${G.traps * PTS.trampa}</td></tr>
          <tr><td>⏱ Rapidez</td><td class="plus">+${bonus}</td></tr><tr><td><b>Total</b></td><td><b>${total}</b></td></tr></table>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Enviar por WhatsApp</a></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p>${api.END_BAR || ''}</div>`;
      box.appendChild(E); }, 900);
  }

  box.addEventListener('click', e => {
    const t = e.target.closest('[data-lv],[data-go],.tl,#b3H'); if (!t) return;
    if (t.dataset.lv) { sel.lv = t.dataset.lv; api.sound('tap'); return menu(); }
    if ('go' in t.dataset) { A(); api.sound('star'); return start(); }
    if (t.id === 'b3H') return useHelp();
    if (t.classList.contains('tl')) tap(+t.dataset.i);
  });
  box.addEventListener('contextmenu', e => e.preventDefault());
  menu();
  return { busy: () => !!(G && !G.over && G.t0), unmount() { stop(); try { ac && ac.close(); } catch {} } };
}
