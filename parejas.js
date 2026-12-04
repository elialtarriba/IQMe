// IQMe · PAREJAS: memoria con cartas ilustradas. Sola, contra IQMe u online (hasta 4)
const NAMES = ['el perrito', 'la vaca peluda', 'el mapache pillo', 'la señora del pañuelo', 'el conejo', 'la rana', 'el zorro', 'la abuela sonriente', 'el gato feliz', 'la foca', 'el niño sorprendido', 'la chica pensativa', 'el erizo', 'la lechuza', 'el schnauzer', 'el abuelo de gafas', 'el chico de rizos', 'la chica que ríe'];
const IMG = i => IQI(`carta${String(i + 1).padStart(2, '0')}.webp`);
const LV = { facil: { n: 6, t: 'Fácil · 6 parejas' }, media: { n: 8, t: 'Media · 8 parejas' }, dificil: { n: 12, t: 'Difícil · 12 parejas' }, experta: { n: 18, t: 'Experta · 18 parejas' } };
const PCOL = ['#ff4d6d', '#2a6fdb', '#2a9d47', '#f4a20d'];
const BOT = 'IQMe', BOTMEM = .72;
const BOTSAY = { hit: ['¡Lo sabía! Memoria RAM en plena forma', 'Pareja para IQMe, gracias', 'Mis circuitos no olvidan… casi nunca'], miss: ['Uy, se me ha borrado la caché', 'Juraría que estaba ahí…', 'Error 404: pareja no encontrada'] };

const card = (x, y, img) => `<g transform="translate(${x} ${y})"><rect width="28" height="38" rx="4" fill="${img ? '#fff7e6' : 'var(--acc)'}" stroke="#3a2340" stroke-width="1.5"/>${img || '<circle cx="14" cy="19" r="6" fill="#fff" opacity=".7"/>'}</g>`;
const face = (c) => `<circle cx="14" cy="17" r="7" fill="${c}"/><path d="M8 30q6-6 12 0" fill="${c}"/>`;
const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
export const HELP = { title: 'Parejas', steps: [
  { t: 'Levanta dos cartas', d: 'Toca dos cartas para darles la vuelta.', img: `<svg viewBox="0 0 220 130"><rect x="38" y="16" width="62" height="88" rx="9" fill="#0e5368" stroke="#fff" stroke-width="3"/><text x="69" y="66" font-size="18" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">IQ</text><image href="${IQI('carta09.webp')}" x="120" y="16" width="62" height="88" preserveAspectRatio="xMidYMid slice"/><rect x="120" y="16" width="62" height="88" rx="9" fill="none" stroke="#fff" stroke-width="3"/>${'<path d="M160 124c-7-12-4-23 6-31l2 13 9-6c5 8 3 19-4 25z" fill="#f2c9a5" stroke="#4a3426" stroke-width="2.4" stroke-linejoin="round"/>'}</svg>` },
  { t: 'Busca las iguales', d: 'Si son iguales, se quedan. Si no, se tapan: ¡recuerda dónde estaban!', img: `<svg viewBox="0 0 220 130"><image href="${IQI('carta15.webp')}" x="38" y="16" width="62" height="88" preserveAspectRatio="xMidYMid slice"/><image href="${IQI('carta15.webp')}" x="120" y="16" width="62" height="88" preserveAspectRatio="xMidYMid slice"/><rect x="38" y="16" width="62" height="88" rx="9" fill="none" stroke="#2a9d47" stroke-width="4"/><rect x="120" y="16" width="62" height="88" rx="9" fill="none" stroke="#2a9d47" stroke-width="4"/></svg>` },
  { t: 'Sola o contra alguien', d: 'Sola: pocos intentos. Contra IQMe u online: si aciertas repites, y gana quien tenga más parejas.', img: `<svg viewBox="0 0 220 130"><circle cx="68" cy="62" r="34" fill="#e8452c"/><text x="68" y="70" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">Tú</text><text x="110" y="70" font-size="18" font-weight="900" text-anchor="middle" fill="#4a3426" font-family="sans-serif">vs</text><circle cx="152" cy="62" r="34" fill="#0e5368"/><text x="152" y="70" font-size="22" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">IQ</text></svg>` },
] };

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function deal(n) { const ids = shuffle([...Array(18).keys()]).slice(0, n); return shuffle([...ids, ...ids]); }

export function mount(root, api) {
  root.innerHTML = `<style>
  .pj{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px 10px calc(14px + env(safe-area-inset-bottom))}
  .pj .menu{width:min(460px,100%);display:grid;gap:12px;margin-top:6px}
  .pj .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .pj .opt h3{font-size:19px}.pj .opt p{margin:0;color:var(--soft);font-size:14.5px}
  html[data-skin=arcade] .pj .opt h3{font-size:12px;line-height:1.5}
  .pj .seg{display:flex;gap:8px;flex-wrap:wrap}.pj .seg .btn{flex:1 1 40%}
  .pj .pl{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
  .pj .pl span{display:flex;align-items:center;gap:6px;background:var(--card);border:2px solid var(--line);border-radius:99px;padding:3px 10px 3px 4px;font-weight:800;font-size:14px;white-space:nowrap}
  .pj .pl span.on{border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 35%,transparent)}
  .pj .pl i{width:20px;height:20px;border-radius:50%;display:inline-block;border:2px solid #fff;box-shadow:0 1px 3px #0005}
  .pj .grid{display:grid;gap:var(--g);grid-template-columns:repeat(var(--cols),var(--w));perspective:900px}
  .pj .cd{width:var(--w);height:calc(var(--w)*1.39);position:relative;transform-style:preserve-3d;transition:transform .42s cubic-bezier(.3,1.3,.5,1);cursor:pointer;border-radius:calc(var(--w)*.1)}
  .pj .cd.up{transform:rotateY(180deg)}
  .pj .cd>div{position:absolute;inset:0;border-radius:inherit;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;box-shadow:0 4px 10px #0003}
  .pj .back{background:radial-gradient(circle at 30% 25%,#ffffff55 0 8%,transparent 9%),radial-gradient(circle at 75% 70%,#ffffff40 0 10%,transparent 11%),repeating-linear-gradient(45deg,var(--acc) 0 8px,color-mix(in srgb,var(--acc) 80%,#fff) 8px 16px);border:3px solid #fff;display:grid;place-items:center}
  .pj .back b{border:2px solid #fff;font-family:'Fredoka',system-ui,sans-serif;color:#fff;font-size:calc(var(--w)*.24);text-shadow:0 2px 0 #0003;background:#0b3d4f;border-radius:30%;padding:4px 7px}
  html[data-skin=arcade] .pj .cd{border-radius:0}
  .pj .front{transform:rotateY(180deg);background:#fff7e6;border:3px solid #fff}
  .pj .front img{width:100%;height:100%;object-fit:cover;display:block}
  .pj .cd.ok .front{border-color:var(--pc,#2a9d47);box-shadow:0 0 0 3px var(--pc,#2a9d47),0 4px 10px #0003}
  .pj .cd.ok{animation:pop .4s .3s}@keyframes pop{50%{transform:rotateY(180deg) scale(1.08)}}
  .pj .msg{width:min(460px,100%);background:var(--card);border:2px solid var(--line);border-radius:16px;padding:8px 12px;font-weight:700;font-size:14.5px;text-align:center;min-height:40px}
  .pj .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  </style><div class="pj" id="pj"></div>`;
  const box = root.querySelector('#pj'), esc = api.esc, cloud = api.store.cloud;
  let S = null, mode = null, code = null, unsub = null, lock = false, botT, st = null, mem = new Map(), seen = new Set(), tick;
  const me = () => api.me.name, myIdx = () => S ? S.players.findIndex(p => p.n === me()) : -1;

  function menu() {
    if (unsub) { unsub(); unsub = null; } clearTimeout(botT); clearInterval(tick); S = null; mode = null;
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🧠 Yo sola</h3><p>Encuentra todas las parejas con los menos intentos posibles.</p><div class="seg">${Object.entries(LV).map(([k, v]) => `<button class="btn sm ${k === 'media' ? '' : 'ghost'}" data-solo="${k}">${v.t.split(' · ')[0]}</button>`).join('')}</div></div>
      <div class="opt"><h3>🤖 Contra IQMe</h3><p>Por turnos. IQMe tiene buena memoria… pero a veces se le borra la caché.</p><div class="seg"><button class="btn sm" data-bot="media">8 parejas</button><button class="btn sm ghost" data-bot="dificil">12 parejas</button></div></div>
      <div class="opt"><h3>🌍 Online con amigos</h3><p>${cloud ? 'De 2 a 4 jugadores, por turnos, cada uno en su móvil.' : '📶 Para jugar online hace falta internet. Lo demás funciona sin conexión.'}</p><div class="seg"><button class="btn sm" data-new ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-join ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div></div>`;
  }
  const fresh = (players, n) => { const deck = deal(n); return { players, deck, owner: deck.map(() => -1), open: [], turn: 0, scores: players.map(() => 0), seq: 0, started: true, n, over: false, say: '' }; };
  const newStats = () => ({ flips: 0, tries: 0, pairs: 0, missed: 0, lucky: 0, t0: Date.now() });

  /* ---------- pintar ---------- */
  function layout() {
    const n = S.deck.length, cols = n <= 12 ? 4 : n <= 16 ? 4 : n <= 24 ? 6 : 6, rows = Math.ceil(n / cols);
    const aw = Math.min(box.clientWidth - 20, 620), ah = box.clientHeight - (mode === 'solo' ? 110 : 150), g = n > 24 ? 5 : 8;
    const w = Math.max(38, Math.floor(Math.min((aw - g * (cols - 1)) / cols, ((ah - g * (rows - 1)) / rows) / 1.39)));
    return { cols, w, g };
  }
  function render() {
    const L = layout(), cur = S.turn;
    const head = mode === 'solo' ? `<div class="pl"><span><i style="background:${PCOL[0]}"></i>${st.tries} intentos · ${S.scores[0]}/${S.n} parejas · <b id="pjT">${clock()}</b></span></div>`
      : `<div class="pl">${S.players.map((p, i) => `<span class="${i === cur && !S.over ? 'on' : ''}"><i style="background:${PCOL[i]}"></i>${esc(p.n)} <b>${S.scores[i]}</b></span>`).join('')}</div>`;
    box.innerHTML = `${head}<div class="grid" style="--cols:${L.cols};--w:${L.w}px;--g:${L.g}px">${S.deck.map((id, i) => {
      const up = S.owner[i] >= 0 || S.open.includes(i); return `<div class="cd ${up ? 'up' : ''} ${S.owner[i] >= 0 ? 'ok' : ''}" data-i="${i}" style="--pc:${S.owner[i] >= 0 ? PCOL[S.owner[i]] : ''}"><div class="back"><b>IQ</b></div><div class="front"><img src="${IMG(id)}" alt="" draggable="false"></div></div>`; }).join('')}</div>
      <div class="msg" id="pjM"></div>
      <div class="seg" style="width:min(460px,100%)">${S.over ? '<button class="btn" data-again>Otra partida</button>' : ''}<button class="btn ghost sm" data-menu>Menú</button></div>`;
    msg(); timer();
  }
  function msg() {
    const m = box.querySelector('#pjM'); if (!m) return; let t;
    if (S.over) { const best = Math.max(...S.scores), win = S.players.filter((_, i) => S.scores[i] === best); t = mode === 'solo' ? `🎉 ¡Completado en ${st.tries} intentos!` : win.length > 1 ? '🤝 ¡Empate!' : `🎉 ¡${win[0].n} gana con ${best} parejas!`; }
    else if (S.say) t = S.say;
    else if (mode === 'solo') t = 'Levanta dos cartas.';
    else t = isMine() ? 'Te toca: levanta dos cartas.' : `Turno de ${S.players[S.turn].n}…`;
    m.textContent = t;
  }
  function clock() { const s = Math.round(((S.over ? st.end : Date.now()) - st.t0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  function timer() { clearInterval(tick); if (mode !== 'solo' || S.over) return; tick = setInterval(() => { const e = box.querySelector('#pjT'); if (!e) return; const s = Math.round((Date.now() - st.t0) / 1000); e.textContent = clock(); }, 500); }
  const isMine = () => mode === 'solo' || (mode === 'bot' ? S.turn === 0 : S.players[S.turn]?.n === me());
  function setCard(i) { const el = box.querySelector(`.cd[data-i="${i}"]`); if (!el) return; const up = S.owner[i] >= 0 || S.open.includes(i); el.classList.toggle('up', up); el.classList.toggle('ok', S.owner[i] >= 0); if (S.owner[i] >= 0) el.style.setProperty('--pc', PCOL[S.owner[i]]); }
  function refreshHead() { const pl = box.querySelector('.pl'); if (!pl) return; if (mode === 'solo') { const t = pl.querySelector('#pjT')?.textContent || '0:00'; pl.innerHTML = `<span><i style="background:${PCOL[0]}"></i>${st.tries} intentos · ${S.scores[0]}/${S.n} parejas · <b id="pjT">${t}</b></span>`; } else pl.innerHTML = S.players.map((p, i) => `<span class="${i === S.turn && !S.over ? 'on' : ''}"><i style="background:${PCOL[i]}"></i>${esc(p.n)} <b>${S.scores[i]}</b></span>`).join(''); msg(); }

  /* ---------- jugar ---------- */
  function remember(i) { seen.add(i); if (mode === 'bot' && Math.random() < BOTMEM) mem.set(i, S.deck[i]); }
  function flip(i, byMe = true) {
    if (lock || S.over || S.owner[i] >= 0 || S.open.includes(i) || S.open.length >= 2) return;
    if (byMe) { st.flips++; if (S.open.length === 1) { const a = S.open[0], partner = S.deck.findIndex((d, k) => k !== a && d === S.deck[a]); if (seen.has(partner) && partner !== i) st.missed++; if (!seen.has(partner) && partner === i) st.lucky++; } }
    S.open.push(i); S.say = ''; api.sound('tap'); setCard(i); remember(i);
    if (S.open.length === 2) resolve();
    else if (mode === 'online') push();
  }
  function resolve() {
    const [a, b] = S.open, hit = S.deck[a] === S.deck[b], who = mode === 'solo' ? 0 : S.turn;
    if (mode === 'solo' || isMine()) st.tries++;
    if (hit) { S.owner[a] = S.owner[b] = who; S.scores[who]++; if (mode === 'solo' || isMine()) st.pairs++; mem.delete(a); mem.delete(b); S.say = `¡Pareja! ${NAMES[S.deck[a]][0].toUpperCase() + NAMES[S.deck[a]].slice(1)}${mode !== 'solo' ? ' · ' + S.players[who].n + ' repite' : ''}`; }
    if (mode === 'online') push();
    lock = true;
    setTimeout(() => {
      if (hit) { S.open = []; setCard(a); setCard(b); api.sound('star'); }
      else { S.open = []; setCard(a); setCard(b); api.sound('bump'); if (mode !== 'solo') S.turn = (S.turn + 1) % S.players.length; }
      S.seq++; lock = false;
      if (S.owner.every(o => o >= 0)) { S.over = true; finish(); }
      if (mode === 'online') push(); refreshHead();
      if (S.over) render();
      if (mode === 'bot' && S.turn === 1 && !S.over) botTurn();
    }, hit ? 650 : 1100);
  }
  function botTurn() {
    clearTimeout(botT);
    const pick = () => { // pareja conocida → primera desconocida → pareja de la primera
      const free = S.deck.map((_, i) => i).filter(i => S.owner[i] < 0 && !S.open.includes(i));
      const known = [...mem.entries()].filter(([i]) => free.includes(i));
      if (!S.open.length) { for (const [i, d] of known) { const j = known.find(([k, e]) => k !== i && e === d); if (j) return i; } const unk = free.filter(i => !mem.has(i)); return (unk.length ? unk : free)[Math.random() * (unk.length || free.length) | 0]; }
      const a = S.open[0], j = known.find(([k, e]) => k !== a && e === S.deck[a]); if (j) return j[0];
      const unk = free.filter(i => !mem.has(i)); return (unk.length ? unk : free)[Math.random() * (unk.length || free.length) | 0];
    };
    botT = setTimeout(() => { if (S.turn !== 1 || S.over) return; flip(pick(), false);
      botT = setTimeout(() => { if (S.turn !== 1 || S.over) return; flip(pick(), false); const hit = S.owner[S.open[0]] >= 0; S.say = 'IQMe: «' + (hit ? BOTSAY.hit : BOTSAY.miss)[Math.random() * 3 | 0] + '»'; msg(); }, 750);
    }, 800);
  }
  function finish() {
    clearInterval(tick); st.end = Date.now(); const mi = mode === 'solo' ? 0 : mode === 'bot' ? 0 : myIdx(), best = Math.max(...S.scores), winners = S.scores.filter(s => s === best).length;
    const outcome = mode === 'solo' ? 'solo' : S.scores[mi] === best ? (winners > 1 ? 'draw' : 'win') : 'lose';
    api.sound(outcome === 'lose' ? 'lose' : 'win'); api.cheer(outcome === 'lose' ? 'lose' : outcome === 'draw' ? 'draw' : 'win', outcome === 'lose' ? 'Tu rival ha encontrado más parejas' : outcome === 'draw' ? 'Mismo número de parejas' : '¡Todas las parejas encontradas!');
    api.finish({ game: 'parejas', mode, outcome, pairs: S.n, myPairs: S.scores[mi], tries: st.tries, missed: st.missed, lucky: st.lucky, secs: (Date.now() - st.t0) / 1000, players: S.players.length, winner: outcome === 'lose' ? S.players[S.scores.indexOf(best)].n : '' });
    api.toast('💡 Tu informe está listo: pulsa la bombilla');
  }
  /* ---------- online ---------- */
  const ref = c => api.store.db.doc('games/PAR-' + c);
  async function push() { try { await ref(code).set({ type: 'parejas', code, ...S, at: Date.now() }); } catch { api.toast('No se pudo enviar la jugada'); } }
  function lobby() {
    const host = S.players[0]?.n === me();
    box.innerHTML = `<div class="menu"><div class="opt"><h3>Partida ${esc(code)}</h3><div class="codebox">${esc(code)}</div><p>Pasa este código: tus amigos entran en IQMe → Parejas → «Unirme con código».</p>
      <div class="pl">${S.players.map((p, i) => `<span><i style="background:${PCOL[i]}"></i>${esc(p.n)}</span>`).join('')}</div>
      ${host ? `<div class="seg"><button class="btn" data-start="8" ${S.players.length < 2 ? 'disabled' : ''}>Empezar · 8 parejas</button><button class="btn ghost" data-start="12" ${S.players.length < 2 ? 'disabled' : ''}>12 parejas</button></div>${S.players.length < 2 ? '<p class="note">Esperando jugadores…</p>' : ''}` : '<p class="note">Esperando a que empiece la partida…</p>'}
      <button class="btn ghost sm" data-menu>Salir</button></div></div>`;
  }
  function listen() {
    if (unsub) unsub();
    unsub = ref(code).onSnapshot(s => {
      if (!s.exists || mode !== 'online') return; const d = s.data(), prev = S;
      S = { players: d.players, deck: d.deck || [], owner: d.owner || [], open: d.open || [], turn: d.turn || 0, scores: d.scores || [], seq: d.seq || 0, started: d.started, n: d.n, over: d.over, say: d.say || '' };
      if (!S.started) return lobby();
      if (!prev?.started || !box.querySelector('.grid') || prev.deck.join() !== S.deck.join()) { if (!prev?.started || prev.deck.join() !== S.deck.join()) { st = newStats(); seen = new Set(); api.clearReport(); } render(); if (S.over && prev?.started && !prev.over) finish(); return; }
      if (lock) return; // mi propia jugada en curso
      S.open.forEach(i => seen.add(i)); S.deck.forEach((_, i) => setCard(i)); if (prev.open.length < S.open.length) api.sound('tap');
      refreshHead(); if (S.over && !prev.over) { render(); finish(); } else if (!prev.over && S.turn !== prev.turn && isMine()) api.sound('star');
    }, () => api.toast('Se perdió la conexión con la partida'));
  }
  async function create() {
    code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join(''); mode = 'online';
    S = { players: [{ n: me() }], deck: [], owner: [], open: [], turn: 0, scores: [0], seq: 0, started: false, n: 8, over: false, say: '' };
    await push(); lobby(); listen();
  }
  function join() {
    api.modal(`<h2>Unirme a Parejas</h2><label class="f">Código de 4 letras<input class="in" id="pjCode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="pjJm"></div><div class="acts"><button class="btn" id="pjGo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('pjGo').onclick = async () => {
      const c = document.getElementById('pjCode').value.trim().toUpperCase(), m = document.getElementById('pjJm');
      try { const s = await ref(c).get(); if (!s.exists) { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(), inside = d.players.some(p => p.n === me());
        if (d.started && !inside) { m.textContent = 'Esa partida ya ha empezado'; return; }
        if (!inside && d.players.length >= 4) { m.textContent = 'La partida está llena (4 jugadores)'; return; }
        if (!inside) { d.players.push({ n: me() }); d.scores.push(0); d.at = Date.now(); await ref(c).set(d); }
        document.getElementById('modal').classList.add('hide'); code = c; mode = 'online'; S = null; listen();
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  function startLocal(m, lv) { mode = m; S = fresh(m === 'solo' ? [{ n: me() }] : [{ n: me() }, { n: BOT }], LV[lv].n); S.lv = lv; st = newStats(); mem = new Map(); seen = new Set(); api.clearReport(); render(); }
  box.addEventListener('click', async e => {
    const c = e.target.closest('.cd'); if (c) { if (S && isMine() && !lock) flip(+c.dataset.i); else if (S && !S.over && mode !== 'solo') api.toast('Espera tu turno'); return; }
    const t = e.target.closest('[data-solo],[data-bot],[data-new],[data-join],[data-start],[data-again],[data-menu]'); if (!t) return;
    if (t.dataset.solo) startLocal('solo', t.dataset.solo);
    else if (t.dataset.bot) startLocal('bot', t.dataset.bot);
    else if ('new' in t.dataset) create();
    else if ('join' in t.dataset) join();
    else if (t.dataset.start) { S = fresh(S.players, +t.dataset.start); st = newStats(); seen = new Set(); await push(); }
    else if ('menu' in t.dataset) menu();
    else if ('again' in t.dataset) { if (mode === 'online') { S = fresh(S.players, S.n); st = newStats(); seen = new Set(); api.clearReport(); await push(); render(); } else startLocal(mode, S.lv); }
  });
  const onR = () => { if (S?.started && box.querySelector('.grid')) { const L = layout(), g = box.querySelector('.grid'); g.style.setProperty('--cols', L.cols); g.style.setProperty('--w', L.w + 'px'); } }; addEventListener('resize', onR);
  menu();
  return { busy: () => !!(S && !S.over && st && st.tries > 0), unmount() { if (unsub) unsub(); clearTimeout(botT); clearInterval(tick); removeEventListener('resize', onR); } };
}
