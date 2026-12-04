// IQMe · COLORES LOCOS (test de Stroop): toca el color de la tinta, no lo que pone
const COLS = [{ n: 'ROJO', c: '#e63946' }, { n: 'AZUL', c: '#2a6fdb' }, { n: 'VERDE', c: '#2a9d47' }, { n: 'AMARILLO', c: '#f4b80d' }];
const TRIALS = 24;
const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
const word = (t, c, y = 50, s = 22) => `<text x="55" y="${y}" font-size="${s}" font-weight="900" text-anchor="middle" fill="${c}" font-family="sans-serif">${t}</text>`;
export const HELP = { title: 'Colores locos', steps: [
  { t: 'Mira el color de la tinta', d: 'No leas la palabra: fíjate en el color con que está escrita.', img: `<svg viewBox="0 0 220 130"><rect x="30" y="18" width="160" height="94" rx="14" fill="#fbf1df" stroke="#d8c3a1" stroke-width="2"/><text x="110" y="80" font-size="44" font-weight="900" text-anchor="middle" fill="#2a6fdb" font-family="'Fredoka',sans-serif">ROJO</text></svg>` },
  { t: 'Toca ese color', d: 'Aquí pone ROJO pero está en azul: toca AZUL. ¡Rápido y sin fallar!', img: `<svg viewBox="0 0 220 130">${[['#e63946', 'ROJO'], ['#2a6fdb', 'AZUL'], ['#2a9d47', 'VERDE'], ['#f4b80d', 'AMARILLO']].map(([c, t], i) => `<rect x="${14 + i * 50}" y="34" width="44" height="56" rx="10" fill="${c}" ${i === 1 ? 'stroke="#3b2a1e" stroke-width="4"' : ''}/><text x="${36 + i * 50}" y="66" font-size="${t.length > 5 ? 7.5 : 10}" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">${t}</text>`).join('')}${'<path d="M78 124c-7-12-4-23 6-31l2 13 9-6c5 8 3 19-4 25z" fill="#f2c9a5" stroke="#4a3426" stroke-width="2.4" stroke-linejoin="round"/>'}</svg>` },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .st{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:16px 14px calc(18px + env(safe-area-inset-bottom))}
  .st .prog{width:min(460px,100%);height:10px;border-radius:99px;background:var(--bg2);overflow:hidden}.st .prog i{display:block;height:100%;width:0;background:var(--acc);transition:width .2s}
  .st .card{width:min(460px,100%);flex:1;max-height:300px;min-height:170px;display:grid;place-items:center;background:var(--card);border:2px solid var(--line);border-radius:var(--r);box-shadow:var(--sh);position:relative;overflow:hidden}
  .st .w{font-family:'Fredoka','Baloo 2',system-ui,sans-serif;font-weight:700;font-size:clamp(44px,14vw,76px);letter-spacing:1px;line-height:1}
  .st .card.ok{box-shadow:0 0 0 5px #2a9d47aa,var(--sh)}.st .card.ko{box-shadow:0 0 0 5px #e63946aa,var(--sh);animation:sh .25s}
  @keyframes sh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  .st .pad{width:min(460px,100%);display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .st .pad button{min-height:74px;border-radius:calc(var(--r)*.8);color:#fff;font:800 19px var(--fb);box-shadow:inset 0 -6px 0 #0003;text-shadow:0 1px 2px #0005}
  .st .pad button:active{transform:translateY(3px);box-shadow:inset 0 -2px 0 #0003}
  .st .pad[aria-disabled=true]{opacity:.45;pointer-events:none}
  .st .big{font-family:var(--fh);font-size:22px;text-align:center}
  html[data-skin=arcade] .st .big{font-size:13px;line-height:1.6}
  .st .res{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:min(460px,100%)}
  .st .res div{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:10px;text-align:center}.st .res b{display:block;font-family:var(--fh);font-size:26px}
  </style><div class="st" id="st"></div>`;
  const box = root.querySelector('#st');
  let G = null, timer;

  function intro(prev) {
    box.innerHTML = `<div class="card"><div style="text-align:center;padding:12px"><div class="w" style="color:#2a6fdb">ROJO</div><p class="big" style="margin:14px 0 0">¿De qué color es la tinta?</p></div></div>
      ${prev ? `<div class="res"><div><b>${prev.acc}%</b>aciertos</div><div><b>${prev.mean} ms</b>por palabra</div></div>` : ''}
      <button class="btn" id="stGo">${prev ? 'Otra vez' : 'Empezar'}</button>`;
    box.querySelector('#stGo').onclick = countdown;
  }
  function countdown() {
    let n = 3; box.innerHTML = `<div class="card"><div class="w" id="cd">3</div></div>`; api.sound('tap');
    timer = setInterval(() => { n--; if (n) { box.querySelector('#cd').textContent = n; api.sound('tap'); } else { clearInterval(timer); start(); } }, 650);
  }
  function makeTrials() {
    const t = []; for (let i = 0; i < TRIALS; i++) { const ink = Math.random() * 4 | 0, cong = i % 4 === 0; let w = ink; if (!cong) while (w === ink) w = Math.random() * 4 | 0; t.push({ w, ink, cong }); }
    for (let i = t.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [t[i], t[j]] = [t[j], t[i]]; } return t;
  }
  function start() {
    G = { trials: makeTrials(), i: 0, res: [], t0: Date.now() };
    box.innerHTML = `<div class="prog"><i id="stP"></i></div><div class="card" id="stC"><div class="w" id="stW"></div></div>
      <div class="pad" id="stPad">${[...COLS.keys()].sort(() => Math.random() - .5).map(k => `<button data-k="${k}" style="background:${COLS[k].c}">${COLS[k].n}</button>`).join('')}</div>`;
    box.querySelector('#stPad').addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (b) answer(+b.dataset.k); });
    show();
  }
  function show() {
    const t = G.trials[G.i], w = box.querySelector('#stW'); box.querySelector('#stC').className = 'card';
    w.textContent = COLS[t.w].n; w.style.color = COLS[t.ink].c; box.querySelector('#stP').style.width = (G.i / TRIALS * 100) + '%';
    box.querySelector('#stPad').setAttribute('aria-disabled', 'false'); G.shown = performance.now();
  }
  function answer(k) {
    if (!G || G.lock) return; const t = G.trials[G.i], rt = performance.now() - G.shown, ok = k === t.ink, readErr = !ok && k === t.w;
    G.res.push({ ok, rt, cong: t.cong, readErr }); G.lock = true;
    box.querySelector('#stC').className = 'card ' + (ok ? 'ok' : 'ko'); box.querySelector('#stPad').setAttribute('aria-disabled', 'true'); api.sound(ok ? 'tap' : 'bump');
    setTimeout(() => { G.lock = false; G.i++; if (G.i < TRIALS) { box.querySelector('#stW').textContent = ''; setTimeout(show, 180); } else end(); }, 260);
  }
  function end() {
    const R = G.res, avg = a => a.length ? Math.round(a.reduce((s, x) => s + x, 0) / a.length) : 0;
    const okR = R.filter(r => r.ok), acc = Math.round(okR.length / R.length * 100), mean = avg(okR.map(r => r.rt));
    const cong = avg(okR.filter(r => r.cong).map(r => r.rt)), inc = avg(okR.filter(r => !r.cong).map(r => r.rt)), interf = cong && inc ? inc - cong : 0;
    const readErr = R.filter(r => r.readErr).length, secs = (Date.now() - G.t0) / 1000;
    api.sound(acc >= 90 ? 'win' : 'star'); api.cheer(acc >= 70 ? 'win' : 'lose', `${acc}% de aciertos`);
    api.finish({ game: 'stroop', acc, mean, interf, errors: R.length - okR.length, readErr, secs, n: R.length });
    api.toast('💡 Tu informe está listo: pulsa la bombilla');
    G = null; intro({ acc, mean });
  }
  intro();
  return { busy: () => !!(G && G.i > 0 && G.i < TRIALS), unmount() { clearInterval(timer); } };
}
