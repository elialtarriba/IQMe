// IQMe · 4 EN RAYA: contra la máquina, a dos en el móvil u online con código
const R = 6, C = 7;
const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
const holes = (fill) => Array.from({ length: 4 }, (_, c) => Array.from({ length: 3 }, (_, r) => `<circle cx="${30 + c * 16}" cy="${26 + r * 16}" r="6" fill="${fill(c, r)}"/>`).join('')).join('');
const B = (cells, extra = '') => `<svg viewBox="0 0 220 130"><rect x="50" y="10" width="120" height="104" rx="12" fill="#0e5368"/>${Array.from({ length: 20 }, (_, i) => { const c = i % 5, r = i / 5 | 0, k = cells[r * 5 + c]; return `<circle cx="${68 + c * 21}" cy="${28 + r * 23}" r="8.5" fill="${k === 'R' ? '#e8452c' : k === 'Y' ? '#f2b81c' : '#fbf1df'}"/>`; }).join('')}${extra}</svg>`;
export const HELP = { title: '4 en raya', steps: [
  { t: 'Arrastra tu ficha', d: 'Coge tu ficha de debajo del tablero, llévala encima de una columna y suéltala: cae hasta el hueco más bajo. (También puedes tocar la columna.)', img: B('...............Y.R..', '<circle cx="110" cy="0" r="9" fill="#e8452c"/><path d="M110 12v8" stroke="#4a3426" stroke-width="3" stroke-linecap="round"/>') },
  { t: 'Haz 4 en raya', d: 'Gana quien junte 4 de su color: en fila, en columna o en diagonal.', img: B('...R...RY.YRYY.RYYRY', '<path d="M68 97L131 28" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>') },
  { t: 'Juega con quien quieras', d: 'Contra la máquina, a dos en el mismo móvil u online con un código de 4 letras.', img: `<svg viewBox="0 0 220 130"><rect x="28" y="20" width="62" height="92" rx="12" fill="#fbf1df" stroke="#4a3426" stroke-width="2.5"/><rect x="130" y="20" width="62" height="92" rx="12" fill="#fbf1df" stroke="#4a3426" stroke-width="2.5"/><text x="59" y="72" font-size="17" font-weight="900" text-anchor="middle" fill="#e8452c" font-family="sans-serif">KXPT</text><text x="161" y="72" font-size="17" font-weight="900" text-anchor="middle" fill="#0e5368" font-family="sans-serif">KXPT</text><path d="M96 66h28" stroke="#4a3426" stroke-width="3" stroke-dasharray="5 4"/></svg>` },
] };

/* ---------- reglas ---------- */
const drop = (b, c) => { for (let r = R - 1; r >= 0; r--) if (b[r * C + c] === '.') return r; return -1; };
const put = (b, c, p) => { const r = drop(b, c); if (r < 0) return null; const a = b.split(''); a[r * C + c] = p; return a.join(''); };
function winLine(b) {
  const at = (r, c) => r >= 0 && r < R && c >= 0 && c < C ? b[r * C + c] : '';
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const p = at(r, c); if (p === '.') continue;
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const L = [0, 1, 2, 3].map(k => [r + dr * k, c + dc * k]); if (L.every(([y, x]) => at(y, x) === p)) return { p, cells: L.map(([y, x]) => y * C + x) }; } }
  return null;
}
const full = b => !b.includes('.');
const winningCols = (b, p) => [...Array(C).keys()].filter(c => { const n = put(b, c, p); return n && winLine(n)?.p === p; });
// IA minimax con poda alfa-beta
function score(b, me) {
  const op = me === 'R' ? 'Y' : 'R'; let s = 0; const at = (r, c) => b[r * C + c];
  for (let r = 0; r < R; r++) if (at(r, 3) === me) s += 3;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
    const er = r + dr * 3, ec = c + dc * 3; if (er < 0 || er >= R || ec < 0 || ec >= C) continue;
    let m = 0, o = 0, e = 0; for (let k = 0; k < 4; k++) { const v = at(r + dr * k, c + dc * k); if (v === me) m++; else if (v === op) o++; else e++; }
    if (m === 3 && e === 1) s += 6; else if (m === 2 && e === 2) s += 2; if (o === 3 && e === 1) s -= 8; else if (o === 2 && e === 2) s -= 1;
  }
  return s;
}
const ORDER = [3, 2, 4, 1, 5, 0, 6];
function minimax(b, d, a, be, max, me) {
  const w = winLine(b), op = me === 'R' ? 'Y' : 'R';
  if (w) return w.p === me ? 100000 + d : -100000 - d; if (full(b) || d === 0) return score(b, me);
  if (max) { let v = -Infinity; for (const c of ORDER) { const n = put(b, c, me); if (!n) continue; v = Math.max(v, minimax(n, d - 1, a, be, false, me)); a = Math.max(a, v); if (a >= be) break; } return v; }
  let v = Infinity; for (const c of ORDER) { const n = put(b, c, op); if (!n) continue; v = Math.min(v, minimax(n, d - 1, a, be, true, me)); be = Math.min(be, v); if (a >= be) break; } return v;
}
function aiMove(b, me, lvl) {
  const legal = ORDER.filter(c => drop(b, c) >= 0), op = me === 'R' ? 'Y' : 'R';
  if (lvl === 'easy') { const w = winningCols(b, me)[0]; if (w != null && Math.random() < .7) return w; const bl = winningCols(b, op)[0]; if (bl != null && Math.random() < .5) return bl; return legal[Math.random() * legal.length | 0]; }
  const depth = lvl === 'hard' ? 7 : 4; let best = legal[0], bv = -Infinity;
  for (const c of legal) { const v = minimax(put(b, c, me), depth - 1, -Infinity, Infinity, false, me) + (lvl === 'medium' ? Math.random() * 3 : 0); if (v > bv) { bv = v; best = c; } }
  return best;
}
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');

export function mount(root, api) {
  root.innerHTML = `<style>
  .c4{position:absolute;inset:0;overflow:auto;padding:14px 12px 30px;display:flex;flex-direction:column;align-items:center;gap:12px}
  .c4 .menu{width:min(460px,100%);display:grid;gap:12px}
  .c4 .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .c4 .opt h3{font-size:19px}.c4 .opt p{margin:0;color:var(--soft);font-size:14.5px}
  html[data-skin=arcade] .c4 .opt h3{font-size:12px;line-height:1.5}
  .c4 .seg{display:flex;gap:8px;flex-wrap:wrap}.c4 .seg .btn{flex:1}
  .c4 .status{font-family:var(--fh);font-size:20px;text-align:center;min-height:30px;display:flex;align-items:center;gap:10px;justify-content:center}
  html[data-skin=arcade] .c4 .status{font-size:12px}
  .c4 .dot{width:22px;height:22px;border-radius:50%;display:inline-block;box-shadow:inset 0 -3px 0 #0003}
  .board{--cell:min(calc((100vw - 48px)/7),calc((100dvh - 260px)/6),62px);display:grid;grid-template-columns:repeat(7,var(--cell));gap:0;padding:8px;border-radius:calc(var(--r)*.9);background:var(--c4b,var(--acc4));box-shadow:0 10px 0 color-mix(in srgb,var(--c4b,var(--acc4)) 60%,#000),0 20px 40px #0004;position:relative}
  .col{display:grid;grid-template-rows:repeat(6,var(--cell));cursor:pointer;border-radius:12px}
  @media (hover:hover){.col:hover{background:#ffffff1a}}
  .cell{display:grid;place-items:center}
  .cell i{width:82%;height:82%;border-radius:50%;background:var(--bg);box-shadow:inset 0 4px 6px #0004;display:block}
  html[data-skin=arcade] .cell i,html[data-skin=arcade] .c4 .dot{border-radius:0}
  .cell i.R{background:var(--pR)}.cell i.Y{background:var(--pY)}
  .cell i.R,.cell i.Y{box-shadow:inset 0 -5px 0 #0003,inset 0 3px 0 #fff6}
  .cell i.new{animation:fall .38s cubic-bezier(.4,0,.9,.6)}
  @keyframes fall{from{transform:translateY(calc(var(--h) * -1))}}
  .cell i.win{animation:pulse .7s ease-in-out infinite alternate;outline:3px solid #fff}
  @keyframes pulse{to{transform:scale(.82)}}
  .c4tray{position:relative;width:min(300px,80%);height:calc(var(--cell,56px)*1.5);margin-top:4px;border-radius:50%;background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--c4b,var(--acc4)) 80%,#fff),var(--c4b,var(--acc4)) 70%);box-shadow:0 8px 0 color-mix(in srgb,var(--c4b,var(--acc4)) 55%,#000),0 14px 22px #0003;display:flex;align-items:center;justify-content:center}
  .c4tray .pile{position:absolute;left:12%;top:50%;transform:translateY(-50%);display:flex}
  .c4tray .pile i{width:34px;height:14px;border-radius:50%;margin-left:-10px;box-shadow:inset 0 -3px 0 #0003,0 2px 0 #0003}
  .c4chip{width:calc(var(--cell,56px)*.95);height:calc(var(--cell,56px)*.95);border-radius:50%;cursor:grab;touch-action:none;box-shadow:inset 0 -6px 0 #0003,inset 0 4px 0 #fff6,0 6px 10px #0004;position:relative;z-index:2;transition:transform .15s}
  .c4chip::after{content:"";position:absolute;inset:18%;border-radius:50%;border:3px solid #0002}
  .c4chip.wait{opacity:.35;cursor:default;filter:grayscale(.4)}
  .c4chip.go{animation:c4bob 1.4s ease-in-out infinite}@keyframes c4bob{50%{transform:translateY(-6px)}}
  .c4chip.lift{opacity:.25;animation:none}
  .c4ghost{position:fixed;z-index:999;pointer-events:none;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;box-shadow:inset 0 -6px 0 #0003,inset 0 4px 0 #fff6,0 12px 18px #0005}
  .c4ghost::after{content:"";position:absolute;inset:18%;border-radius:50%;border:3px solid #0002}
  .col.hov{background:#ffffff40;box-shadow:inset 0 0 0 3px #fff9}
  .c4 .dragtip{font-weight:800;color:var(--soft);font-size:14.5px;text-align:center;margin-top:-2px}
  html[data-skin=arcade] .c4chip,html[data-skin=arcade] .c4ghost{border-radius:0}
  .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  </style><div class="c4" id="c4"></div>`;
  const box = root.querySelector('#c4'), esc = api.esc;
  const st = { pR: 'var(--c4r,var(--acc))', pY: 'var(--c4y,var(--acc3))' };
  let G = null, unsub = null, aiBusy = false;
  const cloud = api.store.cloud;

  function menu() {
    if (unsub) { unsub(); unsub = null; } G = null; api.clearReport();
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🤖 Contra la máquina</h3><p>Elige lo lista que quieres que sea.</p><div class="seg"><button class="btn sm" data-ai="easy">Fácil</button><button class="btn sm" data-ai="medium">Media</button><button class="btn sm" data-ai="hard">Difícil</button></div></div>
      <div class="opt"><h3>👯 Dos en este móvil</h3><p>Os vais pasando el móvil por turnos.</p><button class="btn sm ghost" data-local>Jugar a dos</button></div>
      <div class="opt"><h3>🌍 Online con un amigo</h3><p>${cloud ? 'Cada uno en su móvil, dentro de IQMe.' : '📶 Para jugar online hace falta internet. Lo demás funciona sin conexión.'}</p><div class="seg"><button class="btn sm" data-new ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-join ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div></div>`;
  }
  function start(mode, extra = {}) {
    G = Object.assign({ mode, b: '.'.repeat(R * C), turn: 'R', me: 'R', t0: Date.now(), moves: 0, center: 0, missedWins: 0, missedBlocks: 0, blocks: 0, over: false, last: -1 }, extra);
    api.clearReport(); draw();
  }
  function draw(newIdx = -1) {
    const w = winLine(G.b), mine = G.turn === G.me;
    const name = p => G.mode === 'ai' ? (p === G.me ? api.me.name : 'Máquina') : G.mode === 'local' ? (p === 'R' ? api.me.name : 'Jugador 2') : (p === 'R' ? G.red : G.yellow || '…');
    let msg;
    if (w) msg = `<span class="dot" style="background:${st['p' + w.p]}"></span> ¡Gana ${esc(name(w.p))}!`;
    else if (full(G.b)) msg = '¡Empate!';
    else if (G.mode === 'online' && !G.yellow) msg = 'Esperando a tu amigo…';
    else msg = `<span class="dot" style="background:${st['p' + G.turn]}"></span> Turno de ${esc(name(G.turn))}${G.mode !== 'local' && mine ? ' (tú)' : ''}`;
    const wc = new Set(w ? w.cells : []);
    box.innerHTML = `<div class="status">${msg}</div>
      ${G.mode === 'online' ? `<div class="note">Partida <b>${esc(G.code)}</b> · ${esc(G.red)} <span class="dot" style="width:12px;height:12px;background:${st.pR}"></span> contra ${esc(G.yellow || '¿?')} <span class="dot" style="width:12px;height:12px;background:${st.pY}"></span></div>` : ''}
      <div class="board" style="--pR:${st.pR};--pY:${st.pY}">${Array.from({ length: C }, (_, c) => `<div class="col" data-c="${c}">${Array.from({ length: R }, (_, r) => { const i = r * C + c, v = G.b[i]; return `<div class="cell"><i class="${v !== '.' ? v : ''} ${i === newIdx ? 'new' : ''} ${wc.has(i) ? 'win' : ''}" style="--h:${(r + 1) * 100}%"></i></div>`; }).join('')}</div>`).join('')}</div>
      ${!(w || full(G.b)) ? (() => { const can = canPlay(), col = st['p' + G.turn], other = st['p' + (G.turn === 'R' ? 'Y' : 'R')];
        return `<div class="c4tray"><span class="pile"><i style="background:${other}"></i><i style="background:${col}"></i><i style="background:${other}"></i></span><div class="c4chip ${can ? 'go' : 'wait'}" id="c4chip" style="background:${col}"></div></div><div class="dragtip">${can ? '👆 Coge tu ficha y suéltala encima de una columna' : G.mode === 'ai' ? '🤖 La máquina está pensando…' : '⏳ Espera tu turno'}</div>`; })() : ''}
      <div class="seg" style="width:min(460px,100%)">${(w || full(G.b)) ? `<button class="btn" data-again>Otra partida</button>` : ''}<button class="btn ghost" data-menu>Menú</button></div>`;
  }
  const canPlay = () => G && !G.over && !aiBusy && !(G.mode === 'online' && (G.turn !== G.me || !G.yellow)) && !(G.mode === 'ai' && G.turn !== G.me);
  const landSound = () => setTimeout(() => api.sound('click'), 360); // la ficha llega abajo: ¡clac!
  /* arrastrar la ficha desde la bandeja hasta una columna */
  let D = null, noClick = 0;
  const colAt = (x, y) => { const bd = box.querySelector('.board'); if (!bd) return null; const r = bd.getBoundingClientRect(); if (x < r.left || x > r.right || y > r.bottom || y < r.top - 160) return null; return [...bd.querySelectorAll('.col')].find(c => { const q = c.getBoundingClientRect(); return x >= q.left && x <= q.right; }) || null; };
  const hov = c => box.querySelectorAll('.col.hov').forEach(x => x !== c && x.classList.remove('hov')) || (c && c.classList.add('hov'));
  box.addEventListener('pointerdown', e => {
    const ch = e.target.closest('#c4chip'); if (!ch || !canPlay()) return; e.preventDefault();
    D = { id: e.pointerId, ch, g: document.createElement('div') }; D.g.className = 'c4ghost'; D.g.style.background = ch.style.background; document.body.appendChild(D.g); ch.classList.add('lift');
    D.g.style.left = e.clientX + 'px'; D.g.style.top = e.clientY + 'px'; api.sound('pick');
  });
  const onMove = e => { if (!D || e.pointerId !== D.id) return; e.preventDefault(); D.g.style.left = e.clientX + 'px'; D.g.style.top = e.clientY + 'px'; hov(colAt(e.clientX, e.clientY)); };
  const onUp = e => { if (!D || e.pointerId !== D.id) return; const d = D; D = null; d.g.remove(); d.ch.classList.remove('lift'); noClick = Date.now();
    const c = e.type === 'pointerup' ? colAt(e.clientX, e.clientY) : null; hov(null); if (c) play(+c.dataset.c); };
  addEventListener('pointermove', onMove, { passive: false }); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp);
  function track(b, c) { // estadística de quien juega en este dispositivo
    const op = G.me === 'R' ? 'Y' : 'R', wins = winningCols(b, G.me), threats = winningCols(b, op);
    if (wins.length && !wins.includes(c)) G.missedWins++;
    if (!wins.includes(c) && threats.length) { if (threats.includes(c)) G.blocks++; else G.missedBlocks++; }
    G.moves++; if (c >= 2 && c <= 4) G.center++;
  }
  function finished() {
    const w = winLine(G.b); if (!w && !full(G.b)) return false; if (G.over) return true; G.over = true;
    const outcome = !w ? 'draw' : w.p === G.me ? 'win' : 'lose';
    api.sound(outcome === 'win' ? 'win' : outcome === 'lose' ? 'lose' : 'star'); api.cheer(outcome === 'win' ? 'win' : outcome === 'lose' ? 'lose' : 'draw', outcome === 'win' ? '¡Has hecho 4 en raya!' : outcome === 'lose' ? 'Esta vez ha ganado tu rival' : 'Nadie ha hecho 4 en raya');
    if (G.moves) api.finish({ game: 'c4', mode: G.mode, level: G.lvl, outcome, moves: G.moves, missedWins: G.missedWins, missedBlocks: G.missedBlocks, blocks: G.blocks, centerPct: Math.round(G.center / G.moves * 100), secs: (Date.now() - G.t0) / 1000, opponent: G.mode === 'online' ? (G.me === 'R' ? G.yellow : G.red) : G.mode === 'local' ? 'Jugador 2' : '' });
    if (G.moves) api.toast('💡 Tu informe está listo: pulsa la bombilla');
    return true;
  }
  async function play(c) {
    if (!G || G.over || aiBusy) return;
    if (G.mode === 'online' && (G.turn !== G.me || !G.yellow)) { api.toast('Espera tu turno'); return; }
    if (G.mode === 'ai' && G.turn !== G.me) return;
    const r = drop(G.b, c); if (r < 0) { api.sound('bump'); return; }
    if (G.mode !== 'local' || G.turn === 'R') track(G.b, c);
    G.b = put(G.b, c, G.turn); G.turn = G.turn === 'R' ? 'Y' : 'R'; api.sound('tap'); landSound(); draw(r * C + c);
    if (G.mode === 'online') { try { await api.store.db.doc('games/' + G.code).set({ code: G.code, red: G.red, yellow: G.yellow, b: G.b, turn: G.turn, at: Date.now() }); } catch { api.toast('No se pudo enviar la jugada'); } }
    if (finished()) return;
    if (G.mode === 'ai') { aiBusy = true; setTimeout(() => { const m = aiMove(G.b, 'Y', G.lvl), rr = drop(G.b, m); G.b = put(G.b, m, 'Y'); G.turn = 'R'; aiBusy = false; landSound(); draw(rr * C + m); finished(); }, 700); }
  }
  function listen(code) {
    if (unsub) unsub();
    unsub = api.store.db.doc('games/' + code).onSnapshot(s => {
      if (!s.exists || !G || G.code !== code) return; const d = s.data(); const changed = d.b !== G.b;
      let idx = -1; if (changed) { for (let i = 0; i < d.b.length; i++) if (d.b[i] !== G.b[i] && d.b[i] !== '.') idx = i; }
      const wasEmpty = !G.yellow && d.yellow; G.yellow = d.yellow; G.red = d.red;
      if (d.b === '.'.repeat(R * C) && G.b !== d.b) { Object.assign(G, { moves: 0, center: 0, missedWins: 0, missedBlocks: 0, blocks: 0, over: false, t0: Date.now() }); api.clearReport(); }
      G.b = d.b; G.turn = d.turn; if (changed || wasEmpty) { if (changed && idx >= 0) landSound(); if (wasEmpty) api.toast(d.yellow + ' se ha unido. ¡A jugar!'); draw(idx); finished(); }
    }, () => api.toast('Se perdió la conexión con la partida'));
  }
  async function create() {
    const code = code4(); const d = { code, red: api.me.name, yellow: '', b: '.'.repeat(R * C), turn: 'R', at: Date.now() };
    try { await api.store.db.doc('games/' + code).set(d); } catch { api.toast('No he podido crear la partida'); return; }
    start('online', { code, red: d.red, yellow: '', me: 'R' }); listen(code);
    api.modal(`<h2>Tu código</h2><div class="codebox">${code}</div><p>Dile a tu amigo que entre en IQMe → 4 en raya → «Unirme con código» y escriba estas letras. Tú juegas con el primer color.</p><div class="acts"><button class="btn" data-close>Entendido</button></div>`);
  }
  function join() {
    api.modal(`<h2>Unirme a una partida</h2><label class="f">Código de 4 letras<input class="in" id="c4code" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="c4msg"></div><div class="acts"><button class="btn" id="c4go">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('c4go').onclick = async () => {
      const code = document.getElementById('c4code').value.trim().toUpperCase(), m = document.getElementById('c4msg');
      try { const s = await api.store.db.doc('games/' + code).get(); if (!s.exists) { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); if (d.yellow && d.yellow !== api.me.name) { m.textContent = 'Esa partida ya está completa'; return; }
        d.yellow = api.me.name; d.at = Date.now(); await api.store.db.doc('games/' + code).set(d);
        document.getElementById('modal').classList.add('hide'); start('online', { code, red: d.red, yellow: d.yellow, me: 'Y', b: d.b, turn: d.turn }); listen(code);
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  box.addEventListener('click', async e => {
    if (Date.now() - noClick < 350) return;
    const t = e.target.closest('[data-c],[data-ai],[data-local],[data-new],[data-join],[data-again],[data-menu]'); if (!t) return;
    if (t.dataset.c != null) play(+t.dataset.c);
    else if (t.dataset.ai) start('ai', { lvl: t.dataset.ai });
    else if ('local' in t.dataset) start('local');
    else if ('new' in t.dataset) create();
    else if ('join' in t.dataset) join();
    else if ('menu' in t.dataset) menu();
    else if ('again' in t.dataset) {
      if (G.mode === 'online') { const b = '.'.repeat(R * C); Object.assign(G, { b, turn: 'R', moves: 0, center: 0, missedWins: 0, missedBlocks: 0, blocks: 0, over: false, t0: Date.now() }); api.clearReport(); draw(); api.store.db.doc('games/' + G.code).set({ code: G.code, red: G.red, yellow: G.yellow, b, turn: 'R', at: Date.now() }).catch(() => {}); }
      else start(G.mode, { lvl: G.lvl });
    }
  });
  menu();
  return { busy: () => !!(G && !G.over && G.moves > 0), unmount() { if (unsub) unsub(); removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); removeEventListener('pointercancel', onUp); D && D.g.remove(); } };
}
