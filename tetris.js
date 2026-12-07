// IQMe · IQPLACE: encaja las piezas que caen y aguanta todo lo que puedas
const COL = ['naranja', 'verde', 'rojo', 'amarillo', 'azul', 'turquesa', 'morado']; // colores propios de IQMe para cada forma
const SHAPES = [ // I O T S Z J L
  [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
  [[1, 1], [1, 1]],
  [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
  [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
  [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
  [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
  [[0, 0, 1], [1, 1, 1], [0, 0, 0]],
];
const W = 10, H = 20;
const TIERS = [
  { k: 'facil', t: 'Fácil', d: 'Empieza despacio y acelera poco a poco', base: 900, ramp: .9 },
  { k: 'medio', t: 'Intermedio', d: 'Más rápido desde el principio', base: 560, ramp: .87 },
  { k: 'experto', t: 'Experto', d: 'Rápido, y acelera enseguida', base: 340, ramp: .84 },
];
const fmt = s => { s = Math.floor(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const blk = (k, x, y, s) => `<image href="${IQI(`bloque-${k}.webp`)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const piece = (i, x, y, s) => SHAPES[i].flatMap((row, r) => row.map((v, c) => v ? blk(COL[i], x + c * s, y + r * s, s) : '')).join('');
export const HELP = { title: 'IQPlace', steps: [
  { t: 'Completa filas', d: 'Las piezas caen solas. Cuando llenas una fila entera, desaparece y sumas puntos.', pic: 'icono-tetris.webp' },
  { t: 'Mueve y gira', d: 'Usa los botones ◀ ▶ para moverla, ⟳ para girarla y ▼ para bajarla. También puedes deslizar el dedo sobre el tablero y tocarlo para girar.', img: `<svg viewBox="0 0 220 130">${piece(2, 70, 14, 26)}${piece(0, 10, 92, 26)}${piece(1, 124, 66, 26)}<path d="M160 30q30 10 20 40" fill="none" stroke="#e8833a" stroke-width="3" stroke-dasharray="6 4"/></svg>` },
  { t: 'Aguanta todo lo que puedas', d: 'Cada vez va más rápido. Si las piezas llegan arriba, se acaba. El reloj cuenta cuánto duras.', img: `<svg viewBox="0 0 220 130"><rect x="60" y="6" width="100" height="118" rx="10" fill="#fff6e6" stroke="#d9bf93" stroke-width="3"/>${[0, 1, 2, 3].map(c => blk(COL[c + 2], 62 + c * 24, 98, 24)).join('')}${blk('rojo', 62, 74, 24)}<text x="110" y="52" text-anchor="middle" font-size="26" font-weight="800" fill="#e8833a">⏱ 3:25</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .tt{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 10px calc(12px + env(safe-area-inset-bottom));user-select:none;-webkit-user-select:none}
  .tt .top{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .tt .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 12px;font-weight:800;font-size:14px;white-space:nowrap}
  .tt .pill.lv{background:var(--acc);color:var(--onacc);border-color:transparent}.tt button.pill{cursor:pointer}
  .tt .score{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px;width:min(460px,100%)}
  .tt .score div{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:5px 4px;text-align:center;box-shadow:0 3px 0 var(--line)}
  .tt .score b{display:block;font:800 22px/1.1 var(--fh);color:var(--acc)}.tt .score .big b{font-size:28px}.tt .score small{font-weight:800;color:var(--soft);font-size:12px}
  .tt .play{flex:1;min-height:0;width:100%;display:flex;justify-content:center;align-items:flex-start;gap:8px}
  .tt .well{position:relative;flex:none;border-radius:16px;padding:6px;background:linear-gradient(145deg,#e9cfa5,#c9a774);box-shadow:inset 0 2px 0 #fff6,0 6px 0 #a88456,0 10px 18px #5a3a1a40;touch-action:none}
  .tt canvas.b{display:block;border-radius:11px;background:#fbf0dc}
  .tt .side{flex:none;display:flex;flex-direction:column;gap:8px;align-items:center}
  .tt .nx canvas{display:block;margin:4px auto 0}.tt .nx{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:6px;text-align:center;font-weight:800;font-size:12px;color:var(--soft)}
  .tt .ov{position:absolute;inset:6px;border-radius:11px;background:#fbf0dcd9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;font:800 22px var(--fh);color:#3b2a1e}
  .tt .pad{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:min(460px,100%)}
  .tt .pad button{min-height:62px;border-radius:18px;background:#fbe8c6;border:2px solid #d9bf93;box-shadow:0 5px 0 #c9a774;font:800 26px var(--fh);color:#3b2a1e;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
  .tt .pad button small{font:800 11px var(--fb);color:#8a6c4d;margin-top:3px}
  .tt .pad button:active,.tt .pad button.on{transform:translateY(4px);box-shadow:0 1px 0 #c9a774}
  .tt .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:6px;overflow:auto}
  .tt .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .tt .opt h3{font-size:19px}.tt .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .tt .hero{width:120px;height:120px;border-radius:24px;margin:0 auto;display:block;box-shadow:var(--sh)}
  .tt .tier{display:flex;align-items:center;gap:12px;text-align:left;background:#fbe8c6;border:2px solid #d9bf93;border-radius:16px;padding:10px 14px;box-shadow:0 5px 0 #c9a774;cursor:pointer}
  .tt .tier:active{transform:translateY(4px);box-shadow:0 1px 0 #c9a774}
  .tt .tier b{font:800 19px var(--fh);color:#3b2a1e}.tt .tier small{display:block;color:#8a6c4d;font-weight:800}.tt .tier em{margin-left:auto;font-style:normal;font-weight:800;color:var(--acc);white-space:nowrap}
  .tts .score{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(460px,100%)}
  .tts .score div{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:6px 4px;text-align:center;box-shadow:0 3px 0 var(--line)}
  .tts .score b{display:block;font:800 24px/1.1 var(--fh);color:var(--acc)}.tts .score small{font-weight:800;color:var(--soft);font-size:12px}
  .hist{display:grid;gap:8px;margin:8px 0}.hist div{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:8px 10px}
  .hist div.top1{background:#fff1c9;border-color:#e3bd5c}.hist i{font-style:normal;font:800 18px var(--fh);text-align:center}.hist b{font-size:15px}.hist small{display:block;color:var(--soft);font-weight:700;font-size:12.5px}.hist strong{font:800 18px var(--fh);color:var(--acc)}
  .tt .tabs,.ttabs{display:flex;gap:6px;justify-content:center;margin:6px 0}
  </style><div class="tt" id="tt"></div>`;
  const box = root.querySelector('#tt');
  const IM = {}; COL.forEach(k => { const i = new Image(); i.src = IQI(`bloque-${k}.webp`); IM[k] = i; });
  let prog = {}, tier = TIERS[0], G = null, raf = 0, last = 0, dead = true, paused = false, cv, cx, nv, nx, cell = 24;

  /* ---------- menú ---------- */
  function menu() {
    stop(); dead = true;
    const best = k => prog.best?.[k];
    box.innerHTML = `<div class="menu"><div class="opt" style="text-align:center"><img class="hero" src="${IQI('icono-tetris.webp')}" alt=""><h3>¿Cuánto aguantas?</h3><p>Elige el nivel y empieza. El reloj cuenta cuánto duras.</p></div>
      <div class="opt"><h3>🎯 Elige nivel</h3>${TIERS.map((t, i) => `<button class="tier" data-go="${i}"><span><b>${t.t}</b><small>${t.d}</small></span><em>${best(t.k) ? '🏆 ' + fmt(best(t.k).secs) : '›'}</em></button>`).join('')}</div>
      <div class="opt"><h3>🏆 Mis tiempos</h3><button class="btn ghost" data-a="hist">Ver el histórico</button></div></div>`;
  }

  /* ---------- partida ---------- */
  function bag() { const a = [0, 1, 2, 3, 4, 5, 6]; for (let i = 6; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function nextId() { if (G.bag.length < 2) G.bag.push(...bag()); return G.bag.shift(); }
  function spawn() {
    const id = G.next; G.next = nextId();
    G.p = { id, m: SHAPES[id].map(r => r.slice()), x: id === 1 ? 4 : 3, y: id === 0 ? -1 : 0 };
    G.lockT = 0; G.lockN = 0;
    if (hit(G.p.m, G.p.x, G.p.y)) { G.p.y--; if (hit(G.p.m, G.p.x, G.p.y)) return over(); }
    drawNext();
  }
  function hit(m, x, y) { for (let r = 0; r < m.length; r++) for (let c = 0; c < m[r].length; c++) if (m[r][c]) { const X = x + c, Y = y + r; if (X < 0 || X >= W || Y >= H || (Y >= 0 && G.b[Y][X] >= 0)) return true; } return false; }
  const speed = () => Math.max(70, tier.base * Math.pow(tier.ramp, G.speedLv));
  function start(i) {
    tier = TIERS[i]; dead = false; paused = false;
    G = { b: Array.from({ length: H }, () => Array(W).fill(-1)), bag: bag(), next: 0, p: null, score: 0, lines: 0, tetris: 0, speedLv: 0, acc: 0, t0: performance.now(), pausedMs: 0, flash: null, lockT: 0, lockN: 0, drops: 0 };
    G.next = nextId(); layout(); spawn(); last = performance.now(); loop();
  }
  const secs = () => G ? ((paused ? G.pauseAt : performance.now()) - G.t0 - G.pausedMs) / 1000 : 0;
  function layout() {
    box.innerHTML = `<div class="top"><span class="pill lv">${tier.t}</span><button class="pill" data-a="snd" aria-label="Sonido">${api.soundOn() ? '🔊' : '🔇'}</button><button class="pill" data-a="pause">⏸ Pausa</button><button class="pill" data-a="menu">Niveles</button></div>
      <div class="score"><div class="big"><b id="ttT">0:00</b><small>aguantas</small></div><div><b id="ttS">0</b><small>puntos</small></div><div><b id="ttL">0</b><small>filas</small></div></div>
      <div class="play" id="ttP"><div class="well" id="ttW"><canvas class="b" id="ttC"></canvas></div><div class="side"><div class="nx">Siguiente<canvas id="ttN"></canvas></div><div class="nx">Velocidad<b id="ttV" style="display:block;font:800 22px var(--fh);color:var(--acc)">1</b></div></div></div>
      <div class="pad"><button data-k="L" aria-label="Izquierda">◀<small>izq.</small></button><button data-k="R" aria-label="Girar">⟳<small>girar</small></button><button data-k="D" aria-label="Bajar">▼<small>bajar</small></button><button data-k="X" aria-label="Soltar">⤓<small>soltar</small></button><button data-k="Rt" aria-label="Derecha">▶<small>der.</small></button></div>`;
    cv = box.querySelector('#ttC'); cx = cv.getContext('2d'); nv = box.querySelector('#ttN'); nx = nv.getContext('2d');
    size(); bindPad(); bindTouch();
  }
  function size() {
    if (!cv) return; const P = box.querySelector('#ttP'); const aw = P.clientWidth - 36, ah = P.clientHeight - 14;
    cell = Math.max(12, Math.floor(Math.min(aw / (W + 3.4), ah / H))); const dpr = devicePixelRatio || 1;
    cv.width = W * cell * dpr; cv.height = H * cell * dpr; cv.style.width = W * cell + 'px'; cv.style.height = H * cell + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(cell * .8); nv.width = 4 * n * dpr; nv.height = 3 * n * dpr; nv.style.width = 4 * n + 'px'; nv.style.height = 3 * n + 'px'; nx.setTransform(dpr, 0, 0, dpr, 0, 0); nv.dataset.n = n;
    draw(); drawNext();
  }
  function draw() {
    if (!G || !cx) return; const s = cell; cx.clearRect(0, 0, W * s, H * s);
    cx.strokeStyle = '#e9d6b4'; cx.lineWidth = 1; // cuadrícula suave
    for (let x = 1; x < W; x++) { cx.beginPath(); cx.moveTo(x * s + .5, 0); cx.lineTo(x * s + .5, H * s); cx.stroke(); }
    for (let y = 1; y < H; y++) { cx.beginPath(); cx.moveTo(0, y * s + .5); cx.lineTo(W * s, y * s + .5); cx.stroke(); }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = G.b[y][x]; if (v >= 0) cx.drawImage(IM[COL[v]], x * s, y * s, s, s); }
    if (G.flash) { const k = G.flash.t; cx.fillStyle = `rgba(255,250,225,${.85 * k})`; for (const y of G.flash.rows) cx.fillRect(0, y * s, W * s, s); }
    if (G.p && !dead) {
      let gy = G.p.y; while (!hit(G.p.m, G.p.x, gy + 1)) gy++; // sombra donde caerá
      cx.globalAlpha = .25; eachCell(G.p, (X, Y) => Y >= 0 && cx.drawImage(IM[COL[G.p.id]], X * s, (Y - G.p.y + gy) * s, s, s)); cx.globalAlpha = 1;
      eachCell(G.p, (X, Y) => Y >= 0 && cx.drawImage(IM[COL[G.p.id]], X * s, Y * s, s, s));
    }
  }
  function drawNext() {
    if (!nx || !G) return; const n = +nv.dataset.n || 20, m = SHAPES[G.next]; nx.clearRect(0, 0, 4 * n, 3 * n);
    const rows = m.filter(r => r.some(Boolean)), w = m[0].length, ox = (4 - w) / 2 * n, oy = (3 - rows.length) / 2 * n; let ry = 0;
    m.forEach(r => { if (!r.some(Boolean)) return; r.forEach((v, c) => v && nx.drawImage(IM[COL[G.next]], ox + c * n, oy + ry * n, n, n)); ry++; });
  }
  const eachCell = (p, f) => p.m.forEach((row, r) => row.forEach((v, c) => v && f(p.x + c, p.y + r)));
  function hud() {
    const q = id => box.querySelector(id); if (!q('#ttT')) return;
    q('#ttT').textContent = fmt(secs()); q('#ttS').textContent = G.score; q('#ttL').textContent = G.lines; q('#ttV').textContent = G.speedLv + 1;
  }
  function move(dx) { if (dead || paused || G.flash) return false; if (!hit(G.p.m, G.p.x + dx, G.p.y)) { G.p.x += dx; touchLock(); draw(); return true; } return false; }
  function rotate() {
    if (dead || paused || G.flash || G.p.id === 1) return; const m = G.p.m, n = m.length, r = m.map((row, i) => row.map((_, j) => m[n - 1 - j][i]));
    for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1]]) if (!hit(r, G.p.x + dx, G.p.y + dy)) { G.p.m = r; G.p.x += dx; G.p.y += dy; touchLock(); api.sound('slide'); draw(); return; }
    api.sound('bump');
  }
  function touchLock() { if (G.lockT && G.lockN < 15) { G.lockT = performance.now(); G.lockN++; } }
  function soft() { if (dead || paused || G.flash) return; if (!hit(G.p.m, G.p.x, G.p.y + 1)) { G.p.y++; G.score++; G.acc = 0; draw(); hud(); } else lock(); }
  function hard() { if (dead || paused || G.flash) return; let n = 0; while (!hit(G.p.m, G.p.x, G.p.y + 1)) { G.p.y++; n++; } G.score += n * 2; lock(); }
  function lock() {
    let top = false; eachCell(G.p, (X, Y) => { if (Y < 0) top = true; else G.b[Y][X] = G.p.id; });
    G.p = null; G.drops++; api.sound('drop');
    if (top) return over();
    const rows = []; for (let y = 0; y < H; y++) if (G.b[y].every(v => v >= 0)) rows.push(y);
    if (rows.length) {
      G.flash = { rows, t: 1 }; api.sound(rows.length === 4 ? 'win' : 'star');
      const f0 = performance.now(); (function fl() { if (!G || !G.flash) return; G.flash.t = 1 - (performance.now() - f0) / 260; if (G.flash.t > 0) { draw(); requestAnimationFrame(fl); } else {
        for (const y of rows) { G.b.splice(y, 1); G.b.unshift(Array(W).fill(-1)); }
        G.lines += rows.length; if (rows.length === 4) G.tetris++; G.score += [0, 100, 300, 500, 800][rows.length] * (G.speedLv + 1);
        G.flash = null; levelUp(); spawn(); draw(); hud(); } })();
      if (rows.length >= 3) api.toast(rows.length === 4 ? '¡Cuatro filas de golpe! 🎉' : '¡Tres filas! ✨');
    } else { spawn(); draw(); hud(); }
  }
  function levelUp() { const lv = Math.max(Math.floor(G.lines / 10), Math.floor(secs() / 75)); if (lv > G.speedLv) { G.speedLv = lv; api.toast('¡Más rápido! Velocidad ' + (lv + 1)); } }
  function loop() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function step(now) {
      if (dead) return; const dt = now - last; last = now;
      if (!paused && !G.flash && G.p) {
        G.acc += dt;
        if (G.acc >= speed()) { G.acc = 0; if (!hit(G.p.m, G.p.x, G.p.y + 1)) { G.p.y++; G.lockT = 0; draw(); } else if (!G.lockT) G.lockT = now; }
        if (G.lockT && hit(G.p.m, G.p.x, G.p.y + 1) && now - G.lockT > 450) lock(); else if (G.lockT && !hit(G.p.m, G.p.x, G.p.y + 1)) G.lockT = 0;
        if ((now | 0) % 4 === 0) levelUp();
      }
      hud(); raf = requestAnimationFrame(step);
    });
  }
  function stop() { cancelAnimationFrame(raf); clearInterval(rep); }
  function pause(on) {
    if (dead || !G || paused === on) return; paused = on;
    if (on) { G.pauseAt = performance.now(); const w = box.querySelector('#ttW'); w?.insertAdjacentHTML('beforeend', `<div class="ov" id="ttO">⏸ Pausa<button class="btn" data-a="pause">Seguir</button></div>`); }
    else { G.pausedMs += performance.now() - G.pauseAt; box.querySelector('#ttO')?.remove(); last = performance.now(); }
    const b = box.querySelector('[data-a=pause]'); if (b) b.textContent = on ? '▶ Seguir' : '⏸ Pausa';
  }
  function over() {
    dead = true; stop(); draw(); const s = Math.round(secs()), prev = prog.best?.[tier.k], record = !prev || s > prev.secs;
    prog.best = prog.best || {}; if (record) prog.best[tier.k] = { secs: s, score: G.score, lines: G.lines };
    prog.hist = [...(prog.hist || []), { lv: tier.k, secs: s, score: G.score, lines: G.lines, at: Date.now() }].sort((a, b) => b.secs - a.secs).slice(0, 100);
    api.setProg('tetris', prog);
    api.finish({ game: 'tetris', level: tier.t, secs: s, score: G.score, lines: G.lines, tetris: G.tetris, pieces: G.drops, record, prev: prev?.secs || 0 });
    if (record) { api.sound('win'); api.cheer('win', `¡Has aguantado ${fmt(s)}! Nuevo récord.`); } else { api.sound('lose'); api.cheer('lose', `Has aguantado ${fmt(s)}. Tu récord: ${fmt(prev.secs)}.`); }
    setTimeout(() => {
      document.querySelector('.cheer')?.remove();
      api.modal(`<div style="text-align:center"><h2>${record ? '¡Enhorabuena! 🏆' : 'Otra vez será 💪'}</h2>${record ? `<p class="tagx ok" style="font-size:14px;display:inline-block">${prev ? '¡Nuevo récord en ' + tier.t + '!' : '¡Tu primer récord en ' + tier.t + '!'}</p>` : `<p class="note">Tu récord en ${tier.t}: ${fmt(prev.secs)}</p>`}
        <div class="tts"><div class="score" style="margin:10px auto"><div><b>${fmt(s)}</b><small>aguantas</small></div><div><b>${G.lines}</b><small>filas</small></div><div><b>${G.score}</b><small>puntos</small></div></div></div>
        <div class="acts"><button class="btn" data-close id="ttAgain">Volver a jugar</button><button class="btn ghost" data-close id="ttMenu">Niveles</button><button class="btn ghost" id="ttHist">🏆 Mis tiempos</button></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`);
      document.getElementById('ttAgain').onclick = () => start(TIERS.indexOf(tier)); document.getElementById('ttMenu').onclick = menu; document.getElementById('ttHist').onclick = () => history(tier.k);
    }, 2000);
  }
  function history(k = TIERS[0].k) {
    const df = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const h = (prog.hist || []).filter(r => r.lv === k).sort((a, b) => b.secs - a.secs);
    api.modal(`<h2>🏆 Mis tiempos · IQPlace</h2><div class="ttabs">${TIERS.map(t => `<button class="btn sm ${t.k === k ? '' : 'ghost'}" data-th="${t.k}">${t.t}</button>`).join('')}</div>
      ${h.length ? `<div class="hist">${h.slice(0, 30).map((r, i) => `<div class="${i ? '' : 'top1'}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i><span><b>${fmt(r.secs)} aguantando</b><small>${df.format(new Date(r.at))} · ${r.lines} filas</small></span><strong>${r.score}</strong></div>`).join('')}</div>` : '<p>Todavía no has jugado en este nivel.</p>'}<div class="acts"><button class="btn" data-close>Cerrar</button></div>`);
    document.querySelectorAll('[data-th]').forEach(b => b.onclick = () => history(b.dataset.th));
  }

  /* ---------- controles ---------- */
  let rep = 0;
  function bindPad() {
    const act = { L: () => move(-1), Rt: () => move(1), D: soft, R: rotate, X: hard };
    box.querySelectorAll('.pad button').forEach(b => {
      const k = b.dataset.k;
      b.onpointerdown = e => { e.preventDefault(); b.classList.add('on'); act[k](); clearInterval(rep); clearTimeout(b._t);
        if (k === 'L' || k === 'Rt' || k === 'D') b._t = setTimeout(() => { rep = setInterval(act[k], k === 'D' ? 45 : 70); }, 180); };
      const up = () => { b.classList.remove('on'); clearTimeout(b._t); clearInterval(rep); };
      b.onpointerup = up; b.onpointerleave = up; b.onpointercancel = up;
    });
  }
  function bindTouch() { // deslizar sobre el tablero: mover; tocar: girar; deslizar rápido hacia abajo: soltar
    const w = box.querySelector('#ttW'); let T = null;
    w.onpointerdown = e => { if (paused || dead) return; T = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), moved: false }; try { w.setPointerCapture(e.pointerId); } catch {} };
    w.onpointermove = e => { if (!T) return; const s = cell * .9;
      while (e.clientX - T.x > s) { move(1); T.x += s; T.moved = true; } while (T.x - e.clientX > s) { move(-1); T.x -= s; T.moved = true; }
      while (e.clientY - T.y > s) { soft(); T.y += s; T.moved = true; } };
    w.onpointerup = e => { if (!T) return; const dt = performance.now() - T.t, dy = e.clientY - T.y0, dx = e.clientX - T.x0;
      if (dy > cell * 2.5 && dt < 260 && Math.abs(dy) > Math.abs(dx) * 1.5) hard(); else if (!T.moved && dt < 300) rotate(); T = null; };
    w.onpointercancel = () => T = null;
  }
  const onKey = e => { if (dead || !G) return; const m = { ArrowLeft: () => move(-1), ArrowRight: () => move(1), ArrowDown: soft, ArrowUp: rotate, ' ': hard, p: () => pause(!paused) }[e.key]; if (m) { e.preventDefault(); m(); } };
  addEventListener('keydown', onKey);
  const onVis = () => { if (document.hidden) pause(true); }; document.addEventListener('visibilitychange', onVis);
  const onR = () => size(); addEventListener('resize', onR);
  box.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) return start(+g.dataset.go);
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'snd') { api.setSound(!api.soundOn()); e.target.closest('[data-a]').textContent = api.soundOn() ? '🔊' : '🔇'; return; }
    if (a === 'pause') return pause(!paused);
    if (a === 'hist') return history();
    if (a === 'menu') { if (!dead && G && G.drops > 0) { pause(true); api.modal(`<h2>¿Dejar la partida?</h2><p>Si vuelves a los niveles, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close id="ttQ">Sí, dejarla</button><button class="btn ghost" data-close>Seguir jugando</button></div>`); document.getElementById('ttQ').onclick = () => { api.cheer('quit', 'Has dejado la partida. ¡La próxima aguantas más!'); menu(); }; return; } menu(); }
  });
  (async () => { prog = (await api.getProg('tetris')) || {}; menu(); })();
  return { busy: () => !!(G && !dead && G.drops > 0), unmount() { dead = true; stop(); removeEventListener('keydown', onKey); removeEventListener('resize', onR); document.removeEventListener('visibilitychange', onVis); } };
}
