// IQMe · IQMINT: descubre el código secreto de colores. Sola contra la máquina u online contra alguien (el mismo código para los dos)
const PEG = [
  { n: 'rojo', c: '#e8452c' }, { n: 'azul', c: '#2f7fd6' }, { n: 'verde', c: '#3fae4f' }, { n: 'amarillo', c: '#f2c21c' },
  { n: 'morado', c: '#8e4fd1' }, { n: 'naranja', c: '#ff8a1f' }, { n: 'rosa', c: '#ff6fb3' }, { n: 'turquesa', c: '#1fc4c4' },
  { n: 'lima', c: '#b5e61d' }, { n: 'marrón', c: '#8b5a2b' }, { n: 'granate', c: '#9b1b3f' }, { n: 'marino', c: '#1f3f8f' },
  { n: 'celeste', c: '#7fd3ff' }, { n: 'lila', c: '#d2b0ff' }, { n: 'gris', c: '#8f949e' }, { n: 'oliva', c: '#6b7a2b' },
];
const LV = {
  facil: { t: 'Fácil', h: 4, k: 6, rep: false, tries: 10, txt: '4 huecos · 6 colores · sin colores repetidos' },
  medio: { t: 'Intermedio', h: 6, k: 10, rep: true, tries: 14, txt: '6 huecos · 10 colores · puede repetir colores' },
  dificil: { t: 'Difícil', h: 8, k: 16, rep: true, tries: 18, txt: '8 huecos · 16 colores · puede repetir colores' },
};
const URL_IQME = 'https://elialtarriba.github.io/IQMe/';
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
function secreto(lv) { const L = LV[lv], pool = [...Array(L.k).keys()], s = []; while (s.length < L.h) { const i = Math.random() * pool.length | 0; s.push(pool[i]); if (!L.rep) pool.splice(i, 1); } return s; }
function pistas(sec, g) { // negras: color y sitio; blancas: color en otro sitio
  let b = 0; const cs = {}, cg = {};
  sec.forEach((v, i) => { if (g[i] === v) b++; else { cs[v] = (cs[v] || 0) + 1; cg[g[i]] = (cg[g[i]] || 0) + 1; } });
  let w = 0; for (const k in cg) w += Math.min(cg[k], cs[k] || 0); return [b, w];
}
function marcas(sec, g) { // una marca por bola: k = color y sitio; w = el color está, en otro sitio; '' = no está
  const m = g.map((v, i) => v === sec[i] ? 'k' : ''), libre = {};
  sec.forEach((v, i) => { if (g[i] !== v) libre[v] = (libre[v] || 0) + 1; });
  g.forEach((v, i) => { if (!m[i] && libre[v] > 0) { m[i] = 'w'; libre[v]--; } });
  return m;
}
const ball = (c, s = 22) => `<circle cx="${s}" cy="${s}" r="${s * .82}" fill="${c}"/><circle cx="${s * .78}" cy="${s * .7}" r="${s * .26}" fill="#fff" opacity=".55"/>`;
const pin = (x, y, col) => `<circle cx="${x}" cy="${y}" r="6" fill="${col}" stroke="#0005" stroke-width="1.2"/>`;

export const HELP = { title: 'IQMint', steps: [
  { t: 'Descubre el código', d: 'La máquina esconde una fila de colores. Tienes que adivinar qué colores son y en qué orden, con el menor número de intentos.', img: `<svg viewBox="0 0 220 130"><rect x="30" y="34" width="160" height="62" rx="16" fill="#2b2238"/>${[0, 1, 2, 3].map(i => `<g transform="translate(${44 + i * 36} 47)"><circle cx="16" cy="16" r="14" fill="#4a3d5c"/><text x="16" y="22" font-size="18" font-weight="900" text-anchor="middle" fill="#ffe14a" font-family="sans-serif">?</text></g>`).join('')}</svg>` },
  { t: 'Pon tus colores', d: 'Toca un color de abajo y va al primer hueco libre (o arrástralo hasta el hueco que quieras). Toca una bola de tu fila para quitarla. Cuando esté completa, pulsa «Probar».', img: `<svg viewBox="0 0 220 130">${PEG.slice(0, 6).map((p, i) => `<g transform="translate(${22 + i * 30} 78)">${ball(p.c, 13)}</g>`).join('')}${[0, 1, 2, 3].map(i => `<g transform="translate(${50 + i * 32} 22)">${i < 2 ? ball(PEG[i * 2].c, 14) : '<circle cx="14" cy="14" r="11" fill="#e9dcc4" stroke="#c9b48f" stroke-width="2"/>'}</g>`).join('')}</svg>` },
  { t: 'Las pistas', d: 'Después de cada intento salen unas fichitas: ● negra = un color acertado y en su sitio. ○ blanca = un color que está, pero en otro sitio. Además, cada bola lleva su marca en la esquina: negra o blanca según su color; si no lleva ninguna, ese color no está en el código. ¡Tú deduces dónde va cada uno!', img: `<svg viewBox="0 0 220 130"><rect x="60" y="30" width="100" height="70" rx="14" fill="#2b2238"/>${pin(92, 52, '#111')}${pin(112, 52, '#111')}${pin(92, 76, '#fff')}${pin(112, 76, '#4a3d5c')}<text x="150" y="58" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">2 ●</text><text x="150" y="82" font-size="13" font-weight="800" fill="#fff" font-family="sans-serif">1 ○</text></svg>` },
  { t: 'Sola u online', d: 'Sola juegas contra el reloj y la máquina. Online, los dos tenéis el mismo código: ves las pistas de tu rival (no sus colores). ¡Quien lo descubra primero gana!', img: `<svg viewBox="0 0 220 130"><text x="110" y="80" font-size="46" text-anchor="middle">🏆 🔔 💪</text></svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .mm{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 12px calc(16px + env(safe-area-inset-bottom));-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .mm .menu{width:min(480px,100%);display:grid;gap:12px}
  .mm .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .mm .opt h3{font-size:19px;margin:0}.mm .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .mm .seg{display:flex;gap:8px;flex-wrap:wrap}.mm .seg .btn{flex:1}
  .mm .seg .btn.on{background:var(--acc);color:var(--onacc)}.mm .seg .btn:not(.on){background:var(--bg2);color:var(--ink)}
  .mm .seg .btn[data-lv]{flex-direction:column;gap:0;line-height:1.15}.mm .seg .btn small{font-size:12px;opacity:.8}
  .mm .hero{border-radius:22px;background:linear-gradient(#3a2d4f,#241b33);padding:14px;display:flex;justify-content:center;gap:10px;box-shadow:var(--sh)}
  .mm .hero svg{width:40px;height:40px;animation:mmB 1.6s ease-in-out infinite}.mm .hero svg:nth-child(2){animation-delay:.2s}.mm .hero svg:nth-child(3){animation-delay:.4s}.mm .hero svg:nth-child(4){animation-delay:.6s}.mm .hero svg:nth-child(5){animation-delay:.8s}
  @keyframes mmB{50%{transform:translateY(-8px)}}
  .mm .recs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mm .recs div{background:var(--bg2);border-radius:14px;padding:8px 4px;text-align:center}.mm .recs b{display:block;font:800 18px var(--fh);color:var(--acc)}.mm .recs small{font-weight:800;color:var(--soft);font-size:12px}
  .mm .top{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;align-items:center}
  .mm .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 11px;font-weight:800;font-size:14px;white-space:nowrap}
  .mm .pill.clk{font:800 18px var(--fh);background:var(--acc);color:var(--onacc);border-color:transparent;min-width:84px;text-align:center}
  .mm.playing{overflow:hidden;gap:8px}.mm.playing .mmb{flex:1;min-height:0;overflow-y:auto;align-content:start;overscroll-behavior:contain}
  .mmb{width:min(440px,100%);background:linear-gradient(#3a2d4f,#2a2039);border-radius:24px;padding:10px;box-shadow:inset 0 0 0 3px #6b5a86,0 8px 0 #1c1526,0 14px 26px #0004;display:grid;gap:6px;position:relative}
  .mmrow{display:flex;align-items:center;gap:8px;padding:3px 8px;border-radius:16px;background:#ffffff0d}
  .mmrow.cur{background:#ffffff26;box-shadow:inset 0 0 0 2px #ffe14a88}
  .mmrow .num{width:20px;font:800 13px var(--fb);color:#b8a9d4;text-align:center;flex:none}
  .mmrow .holes{display:flex;gap:6px;flex:1;justify-content:center}
  .mmh{width:var(--d);height:var(--d);border-radius:50%;background:radial-gradient(circle at 50% 40%,#1b1424,#3a2f4a);box-shadow:inset 0 3px 5px #0009;display:grid;place-items:center;flex:none;position:relative}
  .mmh svg{width:100%;height:100%;filter:drop-shadow(0 3px 2px #0007)}
  .mmrow.cur .mmh{cursor:pointer}.mmh.hov{box-shadow:inset 0 3px 5px #0009,0 0 0 3px #ffe14a}
  .mmh.pop svg{animation:mmPop .3s}@keyframes mmPop{40%{transform:scale(1.25)}}
  .mmh .bm{position:absolute;right:-1px;bottom:-1px;width:13px;height:13px;border-radius:50%;box-shadow:0 1px 3px #000a}
  .mmh .bm.k{background:#000;box-shadow:0 0 0 2px #ffe14a,0 1px 3px #000a}.mmh .bm.w{background:#fff}
  .mmrow .fb{display:flex;flex-wrap:nowrap;align-items:center;gap:4px;flex:none;justify-content:center}
  .mmrow .fb i{width:11px;height:11px;border-radius:50%;background:#4a3d5c;opacity:.55;box-shadow:none}
  .mmrow .fb i.k{background:#000;opacity:1;box-shadow:0 0 0 2px #ffe14a}.mmrow .fb i.w{background:#fff;opacity:1;box-shadow:0 1px 2px #0008}
  .mmrow .fb i.new{animation:mmPop .35s backwards}
  .mmsec{position:sticky;top:-10px;z-index:2;display:flex;gap:6px;justify-content:center;align-items:center;padding:8px;border-radius:16px;background:#1b1424;box-shadow:inset 0 2px 6px #000}
  .mmsec .q{font:900 calc(var(--d) * .6) var(--fh);color:#ffe14a}
  .mmsec.show .mmh{animation:mmFlip .5s backwards}@keyframes mmFlip{from{transform:rotateY(90deg)}}
  .mmpal{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:min(440px,100%);background:var(--card);border:2px solid var(--line);border-radius:20px;padding:10px;box-shadow:var(--sh)}
  .mmpal.big{gap:6px}.mmpal.big button{width:40px;height:40px}.mmpal.big:has(button:nth-child(11)) button{width:34px;height:34px}
  .mmrow .fb .cnt{display:inline-flex;align-items:center;gap:3px;font:800 13px var(--fb);color:#e9e2f7;white-space:nowrap}.mmrow .fb .cnt i{width:11px;height:11px;border-radius:50%;display:inline-block}.mmrow .fb .cnt i.k{background:#000;box-shadow:0 0 0 2px #ffe14a}.mmrow .fb .cnt i.w{background:#fff}
  .mmrow:has(.cnt) .holes{gap:3px}
  .mmpal{flex:none}.mmpal button{width:46px;height:46px;border-radius:50%;border:0;padding:0;background:none;touch-action:none;cursor:grab;transition:transform .1s}
  .mmpal button:active{transform:scale(.9)}.mmpal button svg{width:100%;height:100%;filter:drop-shadow(0 4px 3px #0005)}
  .mm .tools{display:flex;gap:8px;width:min(440px,100%)}.mm .tools .btn{flex:1;min-height:52px}
  .mm .tools .btn.go{font-size:18px}
  .mmGhost{position:fixed;z-index:999;pointer-events:none;width:54px;height:54px;margin:-27px 0 0 -27px;filter:drop-shadow(0 10px 10px #0006)}
  .mm .rival{width:min(440px,100%);background:var(--card);border:2px solid var(--line);border-radius:18px;padding:8px 10px;display:grid;gap:4px}
  .mm .rival .hd{display:flex;justify-content:space-between;font-weight:800}.mm .rival .hd small{color:var(--soft)}
  .mm .rival .fbs{display:flex;gap:6px;flex-wrap:wrap}.mm .rival .fbs span{display:inline-flex;gap:2px;background:#2b2238;border-radius:9px;padding:3px 5px}
  .mm .rival .fbs i{width:9px;height:9px;border-radius:50%;background:#4a3d5c}.mm .rival .fbs i.k{background:#000;box-shadow:0 0 0 1.5px #ffe14a}.mm .rival .fbs i.w{background:#fff}
  .mm .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  .mmcd{position:absolute;inset:0;z-index:6;display:grid;place-items:center;background:#0007;border-radius:24px;font:900 64px var(--fh);color:#fff;text-shadow:0 4px 0 #0005}
  .mmcd span{animation:mmPop2 .9s ease-out both}@keyframes mmPop2{from{transform:scale(2.2);opacity:0}30%{transform:scale(1);opacity:1}}
  .mmw{text-align:center}.mmw .big{font:800 54px/1 var(--fh);color:var(--acc);margin:6px 0 2px}.mmw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:6px 0;color:#6b5420}
  .mmw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.mmw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.mmw .st b{display:block;font:800 22px var(--fh);color:var(--acc)}.mmw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .mmw .trofeo{font-size:64px;line-height:1;animation:mmT 1s ease-in-out infinite alternate}@keyframes mmT{to{transform:translateY(-8px) rotate(6deg)}}
  .mmw .ribbon{display:inline-block;background:linear-gradient(#ffd75a,#f0a500);color:#5b3a00;font:900 22px var(--fh);padding:6px 22px;border-radius:12px;box-shadow:0 4px 0 #b77a00;margin:6px 0}
  .mmw .code{display:flex;gap:6px;justify-content:center;background:#2b2238;border-radius:16px;padding:8px;margin:8px auto;width:max-content}.mmw .code svg{width:40px;height:40px}
  .share{display:inline-flex;align-items:center;gap:8px;justify-content:center;min-height:48px;padding:10px 18px;border-radius:999px;background:#25d366;color:#fff;font:700 17px var(--fh);text-decoration:none;box-shadow:0 4px 0 #1a9e4b}.share svg{width:22px;height:22px}
  </style><div class="mm" id="mm"></div>`;
  const box = root.querySelector('#mm'), esc = api.esc, cloud = api.store.cloud;
  let prog = { best: {}, n: {} }, sel = { lv: 'facil' }, G = null, tick = null, unsubs = [];
  (async () => { const p = await api.getProg('mastermind'); if (p) { prog = Object.assign({ best: {}, n: {} }, p); if (p.sel) sel = Object.assign(sel, p.sel); } if (box.querySelector('.menu')) menu(); })();
  const WA = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>`;
  const B = (i, s = 22) => `<svg viewBox="0 0 ${s * 2} ${s * 2}">${ball(PEG[i].c, s)}</svg>`;
  const pinsHTML = (fb, h, cls = '') => Array.from({ length: h }, (_, i) => `<i class="${i < fb[0] ? 'k' : i < fb[0] + fb[1] ? 'w' : ''} ${cls}" style="animation-delay:${i * .08}s"></i>`).join('');
  function cleanup() { clearInterval(tick); tick = null; unsubs.forEach(u => { try { u(); } catch {} }); unsubs = []; }

  function menu() {
    cleanup(); G = null; api.clearReport(); box.classList.remove('playing');
    box.innerHTML = `<div class="menu"><div class="hero">${[0, 1, 2, 3, 4].map(i => B(i)).join('')}</div>
      <div class="opt"><h3>🎯 Nivel</h3><div class="seg">${Object.entries(LV).map(([k, v]) => `<button class="btn sm ${sel.lv === k ? 'on' : ''}" data-lv="${k}">${v.t}<small>sin límite de intentos</small></button>`).join('')}</div><p>${LV[sel.lv].txt}. Intentos sin límite: el objetivo es descubrirlo en ${LV[sel.lv].tries} o menos.</p></div>
      <div class="opt"><h3>⏱ Yo sola, contra la máquina</h3><p>La máquina esconde el código. ¿En cuántos intentos lo descubres?</p><button class="btn" data-m="solo">Jugar</button></div>
      <div class="opt"><h3>🌍 Online con alguien</h3><p>${cloud ? 'Los dos con el mismo código secreto. Ves las pistas de tu rival (no sus colores). ¡Quien lo descubra primero gana!' : '📶 Para jugar online hace falta internet.'}</p><div class="seg"><button class="btn sm" data-m="new" ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-m="join" ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div>
      <div class="opt"><h3>🏆 Mis mejores partidas</h3><div class="recs">${Object.entries(LV).map(([k, v]) => { const b = prog.best[k]; return `<div><b>${b ? `${b.t} int.` : '—'}</b><small>${v.t}${b ? ` · ${mmss(b.s)}` : ''}</small></div>`; }).join('')}</div></div></div>`;
  }

  /* ---------- partida ---------- */
  function start(mode, extra = {}) {
    cleanup(); api.clearReport();
    const lv = extra.lv || sel.lv, L = LV[lv];
    G = Object.assign({ mode, lv, L, sec: extra.sec || secreto(lv), rows: [], cur: Array(L.h).fill(-1), t0: 0, secs: 0, over: false, live: mode === 'solo', win: false, rival: '', rrows: [], rdone: 0, rwin: 0 }, extra);
    render(); if (mode === 'solo') startClock();
  }
  const clockTxt = () => mmss(G.t0 ? (G.over ? G.secs : (Date.now() - G.t0) / 1000) : 0);
  function startClock() { if (G.t0) return; G.t0 = Date.now(); clearInterval(tick); tick = setInterval(() => { const c = box.querySelector('.clk'); if (c) c.textContent = '⏱ ' + clockTxt(); }, 250); }
  function render() {
    const L = G.L, d = L.h === 8 ? 27 : L.h === 6 ? 34 : 40, online = G.mode === 'online', n = G.rows.length;
    const row = (i) => { const r = G.rows[i], cur = i === n && !G.over, cells = r ? r.g : cur ? G.cur : Array(L.h).fill(-1), mk = r ? marcas(G.sec, r.g) : [];
      return `<div class="mmrow ${cur ? 'cur' : ''}" ${cur ? 'id="mmCur"' : ''}><span class="num">${i + 1}</span><div class="holes">${cells.map((v, j) => `<div class="mmh" ${cur ? `data-slot="${j}"` : ''}>${v >= 0 ? B(v) : ''}${mk[j] ? `<i class="bm ${mk[j]}"></i>` : ''}</div>`).join('')}</div><div class="fb">${L.h > 4 ? (r ? `<b class="cnt">${r.fb[0]}<i class="k"></i> ${r.fb[1]}<i class="w"></i></b>` : '<b class="cnt">&nbsp;</b>') : r ? pinsHTML(r.fb, L.h, i === n - 1 && G.justNow ? 'new' : '') : pinsHTML([0, 0], L.h)}</div></div>`; };
    box.innerHTML = `<div class="top"><span class="pill">🎯 ${L.t}</span><span class="pill clk">⏱ ${clockTxt()}</span><span class="pill">Intento ${G.over ? n : n + 1} · objetivo ${L.tries}</span></div>
      ${online ? `<div class="rival"><div class="hd"><span>${esc(G.rival || 'Esperando rival…')}</span><small>${G.rival ? `${G.rrows.length} intento${G.rrows.length === 1 ? '' : 's'}${G.rdone && !G.rwin ? ' · sin intentos' : ''}` : 'Código ' + esc(G.code)}</small></div><div class="fbs">${G.rrows.map(f => `<span>${pinsHTML(f, L.h)}</span>`).join('') || '<small class="note" style="margin:0">Aquí verás las pistas de tu rival</small>'}</div></div>` : ''}
      <div class="mmb" style="--d:${d}px"><div class="mmsec ${G.over ? 'show' : ''}">${G.sec.map((v, j) => `<div class="mmh" style="animation-delay:${j * .15}s">${G.over ? B(v) : '<span class="q">?</span>'}</div>`).join('')}</div>
        ${Array.from({ length: Math.max(L.tries, G.over ? n : n + 1) }, (_, i) => row(i)).join('')}</div>
      ${G.over ? '' : `<div class="mmpal ${L.k > 6 ? 'big' : ''}">${PEG.slice(0, L.k).map((p, i) => `<button data-c="${i}" aria-label="${p.n}">${B(i)}</button>`).join('')}</div>
      <div class="tools"><button class="btn ghost" data-a="del">⌫ Borrar</button><button class="btn go" data-a="try" ${G.cur.includes(-1) || !G.live ? 'disabled' : ''}>✔ Probar</button></div>`}
      ${!online && !G.over && n ? '<div class="tools"><button class="btn ghost" data-a="giveup">🏳️ Me rindo y ver el código</button></div>' : ''}
      <div class="tools"><button class="btn ghost" data-a="${online ? 'quit' : 'menu'}">${online ? '🏳️ Salir' : 'Menú'}</button></div>`;
    G.justNow = false; box.classList.add('playing');
    const c = box.querySelector('#mmCur'), bd = box.querySelector('.mmb'); if (c && bd) bd.scrollTop = Math.max(0, c.offsetTop - bd.clientHeight / 2 + c.offsetHeight / 2); else if (G.over && bd) bd.scrollTop = 0;
    if (!G.live && !G.over) box.querySelector('.mmb').style.opacity = .7;
  }
  function put(c, slot) {
    if (!G || G.over || !G.live) return; const i = slot ?? G.cur.indexOf(-1); if (i < 0) return api.sound('bump');
    if (!G.L.rep && G.cur.includes(c) && G.cur[i] !== c) { api.toast('En Fácil no se repiten colores'); return api.sound('bump'); }
    G.cur[i] = c; api.sound('click'); render(); box.querySelectorAll('#mmCur .mmh')[i]?.classList.add('pop');
  }
  function probar() {
    if (!G || G.over || !G.live || G.cur.includes(-1)) return;
    const g = G.cur.slice(), fb = pistas(G.sec, g); G.rows.push({ g, fb }); G.cur = Array(G.L.h).fill(-1); G.justNow = true;
    const win = fb[0] === G.L.h, out = false;
    api.sound(win ? 'star' : fb[0] ? 'drop' : 'tap');
    if (win || out) { G.over = true; G.win = win; G.secs = (Date.now() - G.t0) / 1000; clearInterval(tick); }
    render();
    if (G.mode === 'online') send();
    if (win) return ganar(); if (out) return sinIntentos();
  }

  /* ---------- final ---------- */
  function report(outcome) {
    api.finish({ game: 'mastermind', mode: G.mode, lv: G.lv, level: G.L.t, tries: G.rows.length, max: G.L.tries, secs: Math.round(G.secs), outcome, opponent: G.rival || '', rtries: G.rrows.length, record: !!G.record, prev: G.prev || 0 });
  }
  const codeHTML = () => `<div class="code">${G.sec.map(v => B(v)).join('')}</div>`;
  function ganar() {
    if (G.mode === 'solo') {
      const p = prog.best[G.lv], better = !p || G.rows.length < p.t || (G.rows.length === p.t && G.secs < p.s); G.record = better && !!p; G.prev = p ? p.t : 0;
      if (better) prog.best[G.lv] = { t: G.rows.length, s: Math.round(G.secs) }; prog.n[G.lv] = (prog.n[G.lv] || 0) + 1; prog.sel = sel; api.setProg('mastermind', prog);
      report('win'); api.sound('win'); api.cheer('win', '¡Código descubierto!');
      const txt = `🎯 ¡He descubierto el código de IQMint (${G.L.t}) en IQMe en ${G.rows.length} intentos (${mmss(G.secs)})! ¿Lo mejoras? ${URL_IQME}`;
      return setTimeout(() => api.modal(`<div class="mmw"><h2>🎉 ¡Código descubierto! 🎉</h2>${codeHTML()}<p style="margin:0">Lo has conseguido en</p><div class="big">${G.rows.length} <small style="font-size:22px">intento${G.rows.length === 1 ? '' : 's'}</small></div>
        ${better ? `<div class="rec">🏆 ${p ? `¡Nuevo récord! Antes: ${p.t} intentos` : '¡Tu primer récord en este nivel!'}</div>` : `<p class="note" style="margin:4px 0">Tu récord en ${G.L.t}: <b>${p.t} intentos</b></p>`}
        <p class="note" style="margin:4px 0">${G.rows.length <= G.L.tries ? `✅ Dentro del objetivo (${G.L.tries} intentos o menos)` : `🎯 Objetivo: ${G.L.tries} intentos o menos. ¡Otra vez y lo clavas!`}</p>
        <div class="st"><div><b>${mmss(G.secs)}</b><small>tiempo</small></div><div><b>${G.L.t}</b><small>nivel</small></div><div><b>${prog.n[G.lv]}º</b><small>código</small></div></div>
        <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Enviar por WhatsApp</a></div>
        <p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`), 1500);
    }
    report('win'); api.sound('win'); api.cheer('win', `¡Has ganado a ${G.rival}!`);
    const txt = `🏆 ¡He ganado a ${G.rival} a IQMint en IQMe en ${G.rows.length} intentos! ${URL_IQME}`;
    setTimeout(() => { api.modal(`<div class="mmw"><div class="trofeo">🏆</div><div class="ribbon">¡Has ganado!</div><p>🎉 ¡Felicidades, <b>${esc(api.me.name)}</b>! Has descubierto el código antes que <b>${esc(G.rival)}</b>.</p>${codeHTML()}
      <div class="st"><div><b>${G.rows.length}</b><small>tus intentos</small></div><div><b>${mmss(G.secs)}</b><small>tiempo</small></div><div><b>${G.rrows.length}</b><small>intentos de ${esc(G.rival)}</small></div></div>
      <div class="acts"><a class="share" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${WA}Presumir por WhatsApp</a></div>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`); hookRe(); }, 1500);
  }
  function sinIntentos() {
    if (G.mode === 'solo') {
      prog.n[G.lv] = (prog.n[G.lv] || 0); api.setProg('mastermind', prog); report('lose'); api.sound('lose'); api.cheer('lose', 'Se acabaron los intentos');
      return setTimeout(() => api.modal(`<div class="mmw"><div class="trofeo">🔐</div><h2>¡Casi!</h2><p>Se han acabado los ${G.L.tries} intentos. El código era:</p>${codeHTML()}<p class="note">Truco: fíjate en qué cambia de una pista a la siguiente cuando cambias un solo color.</p><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`), 1500);
    }
    if (G.rwin) return; // ya se ha resuelto al ganar el rival
    if (G.rdone) return finalEmpate();
    api.toast(`Sin intentos. Esperando a ${G.rival}…`);
  }
  function rendirse() {
    if (!G || G.over || G.mode !== 'solo' || !G.rows.length) return;
    G.over = true; G.win = false; G.secs = (Date.now() - G.t0) / 1000; clearInterval(tick); render(); report('lose'); api.sound('lose');
    setTimeout(() => api.modal(`<div class="mmw"><div class="trofeo">🔐</div><h2>Te has rendido</h2><p>El código era:</p>${codeHTML()}<div class="st"><div><b>${mmss(G.secs)}</b><small>tiempo</small></div><div><b>${G.rows.length}</b><small>intentos</small></div><div><b>${G.L.t}</b><small>nivel</small></div></div><p class="note">Truco: fíjate en qué cambia de una pista a la siguiente cuando cambias un solo color.</p><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`), 400);
  }
  function perder() { // online: el rival lo ha descubierto antes
    if (G.lost) return; G.lost = true; if (!G.over) { G.over = true; G.secs = (Date.now() - G.t0) / 1000; clearInterval(tick); render(); }
    report('lose'); api.sound('lose'); api.cheer('lose', `${G.rival} lo ha descubierto antes`);
    setTimeout(() => { api.modal(`<div class="mmw"><div class="trofeo">💪</div><h2>Otra vez será</h2><p><b>${esc(G.rival)}</b> ha descubierto el código en ${G.rrows.length} intentos. Era:</p>${codeHTML()}<p class="note">Tú llevabas ${G.rows.length} intento${G.rows.length === 1 ? '' : 's'}. ¡La revancha es tuya!</p>
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`); hookRe(); }, 1500);
  }
  function finalEmpate() {
    if (G.tied) return; G.tied = true; report('draw'); api.cheer('draw', 'Nadie lo ha descubierto');
    setTimeout(() => { api.modal(`<div class="mmw"><div class="trofeo">🤝</div><h2>¡Empate!</h2><p>Ni tú ni <b>${esc(G.rival)}</b> lo habéis descubierto. El código era:</p>${codeHTML()}
      <div class="acts"><button class="btn" data-close data-re>🔁 Revancha</button></div><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p></div>`); hookRe(); }, 1500);
  }
  function hookRe() { const re = document.querySelector('#sheet [data-re]'); if (re) re.onclick = revancha; }

  /* ---------- online ---------- */
  function send() { api.store.db.doc(G.me).set({ name: api.me.name, fb: G.rows.map(r => r.fb.join('')).join(','), n: G.rows.length, done: G.over ? 1 : 0, win: G.win ? 1 : 0, secs: G.over ? Math.round(G.secs) : 0, round: G.round, at: Date.now() }).catch(() => {}); }
  async function create() {
    const code = code4(), id = 'games/MM' + code, lv = sel.lv, sec = secreto(lv);
    try { await api.wait(api.store.db.doc(id).set({ kind: 'mastermind', code, a: api.me.name, b: '', lv, sec: sec.map(x => x.toString(16)).join(''), round: 1, at: Date.now() }), 'Creando la partida…'); } catch { return api.toast('No he podido crear la partida'); }
    prog.sel = sel; api.setProg('mastermind', prog);
    start('online', { lv, sec, code, id, me: id + 'a', other: id + 'b', round: 1 }); send(); listen();
    api.modal(`<h2>Tu código</h2><div class="codebox">${code}</div><p>Dile a tu rival que entre en IQMe → IQMint → «Unirme con código» y escriba estas letras. Cuando entre, empieza la cuenta atrás.</p><div class="acts"><button class="btn" data-close>Entendido</button></div>`);
  }
  function join() {
    api.modal(`<h2>Unirme a una partida</h2><label class="f">Código de 4 letras<input class="in" id="mmcode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="mmmsg"></div><div class="acts"><button class="btn" id="mmgo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('mmgo').onclick = async () => {
      const code = document.getElementById('mmcode').value.trim().toUpperCase(), m = document.getElementById('mmmsg'), id = 'games/MM' + code;
      try { const s = await api.store.db.doc(id).get(); if (!s.exists || s.data().kind !== 'mastermind') { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); if (d.b && d.b !== api.me.name) { m.textContent = 'Esa partida ya está completa'; return; }
        d.b = api.me.name; d.at = Date.now(); await api.store.db.doc(id).set(d);
        document.getElementById('modal').classList.add('hide');
        start('online', { lv: d.lv, sec: [...d.sec].map(x => parseInt(x, 16)), code, id, me: id + 'b', other: id + 'a', rival: d.a, round: d.round || 1 }); send(); listen(); countdown();
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  function listen() {
    const g = G;
    unsubs.push(api.store.db.doc(g.id).onSnapshot(s => {
      if (!s.exists || G !== g) return; const d = s.data();
      if (g.other.endsWith('b') && d.b && !g.rival) { g.rival = d.b; api.toast(d.b + ' se ha unido. ¡Preparados!'); document.getElementById('modal').classList.add('hide'); render(); countdown(); }
      if ((d.round || 1) > g.round) { // revancha: nuevo código para los dos
        cleanup(); start('online', { lv: d.lv, sec: [...d.sec].map(x => parseInt(x, 16)), code: g.code, id: g.id, me: g.me, other: g.other, rival: g.rival, round: d.round }); send(); listen(); countdown();
      }
    }, () => api.toast('Se perdió la conexión con la partida')));
    unsubs.push(api.store.db.doc(g.other).onSnapshot(s => {
      if (!s.exists || G !== g) return; const r = s.data(); if ((r.round || 1) !== g.round) return;
      const prev = g.rrows.length; g.rrows = r.fb ? r.fb.split(',').map(x => [+x[0], +x[1]]) : []; if (r.name && !g.rival) g.rival = r.name;
      if (g.rrows.length > prev && g.live && !r.win) { const f = g.rrows.at(-1); api.toast(`🔔 ${g.rival} ha probado (intento ${g.rrows.length}): ${'●'.repeat(f[0])}${'○'.repeat(f[1])}${f[0] + f[1] ? '' : 'nada'}`); api.sound('tweet'); }
      g.rdone = r.done; g.rwin = r.win;
      if (r.win && !g.win) perder();
      else if (r.done && !r.win && g.over && !g.win) finalEmpate();
      else if (!g.lost && !g.tied) render();
    }));
  }
  function countdown() {
    const f = box.querySelector('.mmb'); let k = 3;
    const show = t => { box.querySelector('.mmcd')?.remove(); if (t) { const d = document.createElement('div'); d.className = 'mmcd'; d.innerHTML = `<span>${t}</span>`; box.querySelector('.mmb')?.appendChild(d); } };
    const step = () => { if (!G || G.over) return; if (k > 0) { show(k); api.sound('tap'); k--; setTimeout(step, 800); } else { show('¡Ya!'); api.sound('star'); setTimeout(() => show(''), 600); G.live = true; startClock(); render(); } };
    if (f) step();
  }
  async function revancha() {
    const g = G, sec = secreto(g.lv);
    try { const s = await api.store.db.doc(g.id).get(); const d = s.data(); Object.assign(d, { sec: sec.map(x => x.toString(16)).join(''), round: (d.round || 1) + 1, at: Date.now() }); await api.store.db.doc(g.id).set(d); } catch { api.toast('No he podido avisar a tu rival'); }
  }

  /* ---------- tocar y arrastrar colores ---------- */
  let D = null, noClick = 0;
  const slotAt = (x, y) => { const el = document.elementFromPoint(x, y); return el?.closest?.('#mmCur [data-slot]') || null; };
  box.addEventListener('pointerdown', e => { const b = e.target.closest('.mmpal [data-c]'); if (!b || !G || G.over || !G.live) return; D = { c: +b.dataset.c, x: e.clientX, y: e.clientY, id: e.pointerId, on: false }; });
  const mv = e => { if (!D || e.pointerId !== D.id) return;
    if (!D.on) { if (Math.hypot(e.clientX - D.x, e.clientY - D.y) < 8) return; D.on = true; D.g = document.createElement('div'); D.g.className = 'mmGhost'; D.g.innerHTML = B(D.c); document.body.appendChild(D.g); api.sound('pick'); }
    e.preventDefault(); D.g.style.left = e.clientX + 'px'; D.g.style.top = e.clientY + 'px'; const h = slotAt(e.clientX, e.clientY); box.querySelectorAll('#mmCur .mmh').forEach(x => x.classList.toggle('hov', x === h)); };
  const up = e => { if (!D || e.pointerId !== D.id) return; const d = D; D = null; if (!d.on) return; noClick = Date.now(); d.g.remove(); box.querySelectorAll('.mmh.hov').forEach(x => x.classList.remove('hov'));
    const h = e.type === 'pointerup' ? slotAt(e.clientX, e.clientY) : null; if (h) put(d.c, +h.dataset.slot); else api.sound('bump'); };
  addEventListener('pointermove', mv, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  box.addEventListener('click', e => {
    if (Date.now() - noClick < 350) return;
    const t = e.target.closest('[data-lv],[data-m],[data-a],[data-c],[data-slot]'); if (!t) return;
    if (t.dataset.lv) { sel.lv = t.dataset.lv; api.sound('tap'); return menu(); }
    if (t.dataset.c != null) return put(+t.dataset.c);
    if (t.dataset.slot != null) { if (!G || G.over) return; const i = +t.dataset.slot; if (G.cur[i] < 0) return; G.cur[i] = -1; api.sound('tap'); return render(); }
    const m = t.dataset.m, a = t.dataset.a;
    if (m === 'solo') { prog.sel = sel; api.setProg('mastermind', prog); start('solo'); }
    else if (m === 'new') create();
    else if (m === 'join') join();
    else if (a === 'try') probar();
    else if (a === 'giveup') rendirse();
    else if (a === 'del') { if (!G || G.over) return; let i = -1; G.cur.forEach((v, j) => { if (v >= 0) i = j; }); if (i < 0) return; G.cur[i] = -1; api.sound('tap'); render(); }
    else if (a === 'menu') { if (G && !G.over && G.rows.length) return api.modal(`<div style="text-align:center"><h2>¿Dejar la partida?</h2><p class="note">Si sales, no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="mmQ">Salir</button></div></div>`), document.getElementById('mmQ').onclick = menu; menu(); }
    else if (a === 'quit') { if (G && !G.over && G.live && G.rows.length) return api.modal(`<div style="text-align:center"><h2>¿Salir de la partida?</h2><p class="note">Si sales ahora, tu rival sigue sin ti.</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="mmQ">Salir</button></div></div>`), document.getElementById('mmQ').onclick = menu; menu(); }
  });
  box.addEventListener('contextmenu', e => e.preventDefault());
  menu();
  return { busy: () => !!(G && !G.over && G.rows.length > 0), unmount() { cleanup(); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); D?.g?.remove(); } };
}
