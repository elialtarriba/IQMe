// IQMe · ATASCO: puzle de aparcamiento en 3D (tipo «Rush Hour»)
import * as THREE from './three.module.min.js';

// 6×6, fila de salida = 3ª (índice 2). 'A' = tu coche rojo. Generados y resueltos por ordenador (mínimo garantizado).
const LEVELS = ["IIIoKKoMMCCJGFAAoJGFHLLBGoHoEBoDDDEB", "oDDoCCLoGGoKLAAoFKoHoJFIEHoJoIEHBBoo", "EEDoooHHDoLooKAALFoKooJFCKGGJFCoIIBB", "GFFHHIGooooIooAAoIoEoCCCoEDDBBJJJooo", "EEoIIIGGKoBBAAKDoHoJJDoHLooooCLoFFoC", "DDoKKoGGGIFoAAoIFoJoHoFoJoHBBoEEoCCo", "CCBooKooBDDKAABFooIEEFLJIHHoLJoooGGo", "oIMMMoEILLCCEoAADHEKJGDHoKJGBNoFFoBN", "CCCoooooEBBoAAEHGLKFDHGLKFDoGLKFIIJJ", "FoDGGGFoDJIooAAJIooBKKIHoBEooHCCEooo", "CCoLLHKKoIoHDAAIEHDJooEooJGGGooJFFBB", "IKGGGLIKBDFLAABDFoMoJJFCMHHHoCEEEooC", "IIKKKoCDooooCDAAEBCGGoEBFoJoELFoJHHL", "oGGoFoBoCCFoBAAHFoLLKHooIDKoEEIDJJMM", "FEEoooFoLBoGAALBoGJCoBIoJCDDIHMMKKoH", "oGGGoJoNMMHJoNAAHBCCKFoBDoKFEEDIIILL", "JMMFoNJooFCNAADoCBEGDLLBEGHHHBooKKII", "HoMMDIHoGGDIAAJCooooJCLEFFFCLEKKoBBo", "oooGGGooFFEoAACKEoHoCKJJHoIILLooBBDD", "KKKoooooIIHFAAMoHFoBMoEEGBCCLJGDDoLJ", "JIIoFFJoCCCoAAKooGLLKBDGHHHBDGoEEoDo", "CCCKEMNNoKEMAAoDHGoJJDHGFoLBBoFoLIIo"];

const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
const mini = `<rect x="14" y="6" width="72" height="72" rx="6" fill="#d8cfe6"/><path d="M26 6v72M38 6v72M50 6v72M62 6v72M74 6v72M14 18h72M14 30h72M14 42h72M14 54h72M14 66h72" stroke="#fff" stroke-width="1"/><rect x="86" y="30" width="22" height="12" fill="#c7bddb"/>`;
export const HELP = { title: 'Atasco', steps: [
  { t: 'Saca el coche rojo', d: 'Llévalo hasta la salida de la derecha.', pic: 'icono-atasco.webp' },
  { t: 'Arrastra los coches', d: 'Cada coche solo va adelante o atrás. Aparta los que estorban.', img: `<svg viewBox="0 0 220 130"><rect x="40" y="14" width="140" height="102" rx="12" fill="#5d5650"/><path d="M40 65h140" stroke="#f3e6cc" stroke-width="2" stroke-dasharray="8 6"/><rect x="92" y="24" width="38" height="78" rx="12" fill="#5b7fa6" stroke="#4a3426" stroke-width="2"/><rect x="99" y="34" width="24" height="16" rx="4" fill="#bfe3f2"/><path d="M150 36v58m-9-49 9-9 9 9m-18 40 9 9 9-9" stroke="#f2b81c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${'<path d="M60 112c-7-12-4-23 6-31l2 13 9-6c5 8 3 19-4 25z" fill="#f2c9a5" stroke="#4a3426" stroke-width="2.4" stroke-linejoin="round"/>'}</svg>` },
  { t: 'Pocos movimientos', d: 'Si igualas el mínimo, ⭐⭐⭐. Tienes Deshacer y Pista.', img: `<svg viewBox="0 0 220 130">${[50, 110, 170].map((x, i) => `<path transform="translate(${x} ${i === 1 ? 58 : 70}) scale(${i === 1 ? 1.9 : 1.5})" d="M0-16 4.7-6.5 15-5 7.5 2.3 9.3 12.6 0 7.7-9.3 12.6-7.5 2.3-15-5-4.7-6.5z" fill="#f2b81c" stroke="#a8740a" stroke-width="1.6" stroke-linejoin="round"/>`).join('')}</svg>` },
] };

/* ---------- lógica del tablero ---------- */
function parse(s) {
  const m = {}; [...s].forEach((ch, i) => { if (ch !== 'o' && ch !== 'x' && ch !== '.') (m[ch] = m[ch] || []).push(i); });
  return Object.keys(m).sort().map(id => { const ix = m[id], r = ix[0] / 6 | 0, c = ix[0] % 6, h = ix.length > 1 && ix[1] - ix[0] === 1; return { id, L: ix.length, h, line: h ? r : c, p: h ? c : r }; });
}
function grid(cars, pos, skip = -1) { const g = new Uint8Array(36); cars.forEach((c, i) => { if (i === skip) return; for (let k = 0; k < c.L; k++) g[c.h ? c.line * 6 + pos[i] + k : (pos[i] + k) * 6 + c.line] = 1; }); return g; }
function range(cars, pos, i) { const c = cars[i], g = grid(cars, pos, i); let lo = pos[i], hi = pos[i]; const at = q => c.h ? g[c.line * 6 + q] : g[q * 6 + c.line]; while (lo - 1 >= 0 && !at(lo - 1)) lo--; while (hi + c.L <= 5 && !at(hi + c.L)) hi++; return [lo, hi]; }
function solve(cars, start) { // BFS: devuelve la lista de jugadas óptimas
  const ai = cars.findIndex(c => c.id === 'A'), key = p => p.join(','), seen = new Map([[key(start), null]]); let q = [start];
  while (q.length) { const nq = []; for (const st of q) {
    if (st[ai] === 4) { const path = []; let k = key(st); while (seen.get(k)) { const [prev, mv] = seen.get(k); path.unshift(mv); k = prev; } return path; }
    for (let i = 0; i < cars.length; i++) { const [lo, hi] = range(cars, st, i); for (let p = lo; p <= hi; p++) { if (p === st[i]) continue; const ns = st.slice(); ns[i] = p; const k = key(ns); if (!seen.has(k)) { seen.set(k, [key(st), [i, p]]); nq.push(ns); } } }
  } q = nq; } return null;
}

/* ---------- modelos 3D ---------- */
function paint(color, s3) {
  if (s3.flat) return new THREE.MeshToonMaterial({ color });
  return new THREE.MeshPhysicalMaterial({ color, metalness: .25, roughness: .32, clearcoat: 1, clearcoatRoughness: .12, emissive: s3.glow ? color : 0, emissiveIntensity: s3.glow ? .18 : 0 });
}
const shape = pts => { const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => s.lineTo(...p)); s.closePath(); return s; };
function extrude(pts, w, bevel = .05) { const g = new THREE.ExtrudeGeometry(shape(pts), { depth: w - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 4 }); g.translate(0, 0, -(w - bevel * 2) / 2); return g; }
const MAT = {};
function shared() {
  if (MAT.glass) return MAT;
  MAT.glass = new THREE.MeshPhysicalMaterial({ color: 0x1c2b3a, metalness: .6, roughness: .08, clearcoat: 1 });
  MAT.tire = new THREE.MeshStandardMaterial({ color: 0x1e1e22, roughness: .9 });
  MAT.rim = new THREE.MeshStandardMaterial({ color: 0xd9dde3, metalness: .9, roughness: .25 });
  MAT.dark = new THREE.MeshStandardMaterial({ color: 0x2a2a30, roughness: .6 });
  MAT.head = new THREE.MeshStandardMaterial({ color: 0xfff6d5, emissive: 0xfff1b8, emissiveIntensity: .9 });
  MAT.tail = new THREE.MeshStandardMaterial({ color: 0xff2a3a, emissive: 0xff1020, emissiveIntensity: .7 });
  MAT.white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .4 });
  MAT.tireG = new THREE.CylinderGeometry(.155, .155, .12, 22).rotateX(Math.PI / 2);
  MAT.rimG = new THREE.CylinderGeometry(.085, .085, .125, 12).rotateX(Math.PI / 2);
  return MAT;
}
function wheels(g, xs, W, wheelsArr) {
  const M = shared();
  for (const x of xs) for (const s of [-1, 1]) { const w = new THREE.Group(); const t = new THREE.Mesh(M.tireG, M.tire); t.castShadow = true; w.add(t, new THREE.Mesh(M.rimG, M.rim)); w.position.set(x, .155, s * (W / 2 - .04)); g.add(w); wheelsArr.push(w); }
}
function lights(g, Lh, W, y) {
  const M = shared(), hb = new THREE.BoxGeometry(.04, .06, .13);
  for (const s of [-1, 1]) { const h = new THREE.Mesh(hb, M.head); h.position.set(Lh + .015, y, s * (W / 2 - .12)); const t = new THREE.Mesh(hb, M.tail); t.position.set(-Lh - .015, y, s * (W / 2 - .12)); g.add(h, t); }
  const gr = new THREE.Mesh(new THREE.BoxGeometry(.03, .06, W * .4), M.dark); gr.position.set(Lh + .01, y - .07, 0); g.add(gr);
}
function makeCar(L, color, s3, target, seed) {
  const g = new THREE.Group(), M = shared(), mat = paint(color, s3), W = .72, Lh = (L - .2) / 2, wl = [];
  const kind = L === 3 ? (seed % 2 ? 'truck' : 'bus') : ['sedan', 'hatch', 'suv'][seed % 3];
  const add = (geo, m, cast = true) => { const o = new THREE.Mesh(geo, m); o.castShadow = cast; o.receiveShadow = true; g.add(o); return o; };
  if (L === 2) {
    const belt = kind === 'suv' ? .5 : .44, top = kind === 'suv' ? .78 : .68;
    add(extrude([[-Lh, .12], [Lh, .12], [Lh, .3], [Lh - .06, .38], [Lh * .42, belt], [-Lh + .05, belt], [-Lh, .36]], W), mat);
    const cab = kind === 'sedan' ? [[-Lh * .55, belt], [Lh * .3, belt], [Lh * .02, top], [-Lh * .42, top]] : kind === 'hatch' ? [[-Lh + .08, belt], [Lh * .25, belt], [-Lh * .02, top], [-Lh + .12, top]] : [[-Lh + .06, belt], [Lh * .28, belt], [Lh * .08, top], [-Lh + .08, top]];
    add(extrude(cab, W - .1, .03), M.glass);
    const r0 = cab[3][0], r1 = cab[2][0]; const roof = add(new THREE.BoxGeometry(r1 - r0 + .02, .045, W - .12), mat); roof.position.set((r0 + r1) / 2, top + .02, 0);
    lights(g, Lh, W, .3); wheels(g, [Lh - .3, -Lh + .3], W, wl);
    if (target) for (const s of [-1, 1]) { const st = add(new THREE.BoxGeometry(L - .25, .012, .06), M.white, false); st.position.set(0, .001, s * .07); st.visible = false; }
    if (target) { for (const s of [-.07, .07]) { const a = add(new THREE.BoxGeometry(Lh * .55, .01, .05), M.white, false); a.position.set(Lh * .68, .435, s); const b = add(new THREE.BoxGeometry(r1 - r0, .01, .05), M.white, false); b.position.set((r0 + r1) / 2, top + .045, s); } }
  } else if (kind === 'truck') {
    add(new THREE.BoxGeometry(L - .25, .1, W - .14), M.dark).position.set(0, .2, 0);
    add(extrude([[Lh - .78, .18], [Lh, .18], [Lh, .5], [Lh - .18, .82], [Lh - .78, .82]], W), mat);
    add(extrude([[Lh - .17, .5], [Lh - .02, .5], [Lh - .19, .76], [Lh - .3, .76]], W - .06, .02), M.glass);
    const cargoC = s3.trucks[seed % s3.trucks.length];
    const box = add(extrude([[-Lh, .28], [Lh - .84, .28], [Lh - .84, 1.0], [-Lh, 1.0]], W + .02, .03), paint(cargoC, s3));
    const band = add(new THREE.BoxGeometry(L * .55, .1, W + .05), M.white); band.position.set(-Lh + (Lh * 2 - .84) / 2 - .05, .7, 0);
    lights(g, Lh, W, .32); wheels(g, [Lh - .32, -Lh + .35, -Lh + .72], W, wl);
  } else {
    add(extrude([[-Lh, .14], [Lh, .14], [Lh, .5], [Lh - .08, .92], [-Lh, .92]], W), mat);
    const win = add(new THREE.BoxGeometry(L - .5, .2, W + .015), M.glass); win.position.set(-.06, .7, 0);
    const ws = add(extrude([[Lh - .02, .5], [Lh + .002, .5], [Lh - .07, .86], [Lh - .1, .86]], W - .08, .02), M.glass);
    const roof = add(new THREE.BoxGeometry(L - .5, .05, W - .2), M.white); roof.position.set(-.1, .95, 0);
    lights(g, Lh, W, .3); wheels(g, [Lh - .35, -Lh + .4], W, wl);
  }
  g.userData.wheels = wl; return g;
}

/* ---------- escena ---------- */
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const hex = n => '#' + n.toString(16).padStart(6, '0');
function noise(x, w, h, base, n = 2600) { x.fillStyle = hex(base); x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { x.fillStyle = Math.random() < .5 ? '#ffffff10' : '#00000012'; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } }

export function mount(root, api) {
  root.innerHTML = `<style>
  .pk{position:absolute;inset:0;display:flex;flex-direction:column}
  .pk canvas{flex:1;min-height:0;width:100%;display:block;touch-action:none}
  .pk .hud{position:absolute;top:10px;left:50%;transform:translateX(-50%);display:flex;gap:8px;align-items:center;z-index:2}
  .pk .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:6px 14px;font-weight:800;box-shadow:var(--sh);white-space:nowrap;font-size:15px}
  .pk .pill.lv{cursor:pointer;background:var(--acc);color:var(--onacc);border-color:transparent}
  .pk .bar{display:flex;gap:8px;justify-content:center;padding:10px 12px calc(12px + env(safe-area-inset-bottom));background:var(--card);border-top:2px solid var(--line)}
  .pk .bar .btn{flex:1;max-width:150px;font-size:15px}
  html[data-skin=arcade] .pk .pill{border-radius:0;font-size:11px}
  .lvgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px;margin:10px 0}
  .lvgrid button{aspect-ratio:1;border-radius:16px;background:var(--bg2);font-family:var(--fh);font-size:20px;display:grid;place-items:center;line-height:1;padding:4px}
  .lvgrid button small{font-size:11px;color:var(--acc3);text-shadow:0 1px 0 #0006;letter-spacing:-1px}
  .lvgrid button.cur{outline:3px solid var(--acc)}.lvgrid button[disabled]{opacity:.35}
  .winbox{text-align:center}.winbox .stars{font-size:44px;letter-spacing:6px;color:#ffc400;text-shadow:0 3px 0 #b88a00}
  </style><div class="pk"><div class="hud"><button class="pill lv" id="pkLv">Nivel 1 ▾</button><span class="pill" id="pkMv">0 movs · mín 0</span></div><canvas id="pkC"></canvas>
  <div class="bar"><button class="btn ghost" id="pkUndo">↶ Deshacer</button><button class="btn ghost" id="pkReset">⟲ Reiniciar</button><button class="btn" id="pkHint">💡 Pista</button></div></div>`;
  const cv = root.querySelector('#pkC'), $ = s => root.querySelector(s);
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
  let scene, carObjs = [], cars, pos, start, level = 0, prog = { stars: {}, best: {} }, S, raf, hist = [], moves = 0, t0 = 0, undos = 0, resets = 0, hints = 0, won = false, anims = [], hl = null;

  function buildScene() {
    const s3 = api.skin().s3; scene = new THREE.Scene(); scene.background = s3.clear ? null : new THREE.Color(s3.bg); renderer.setClearColor(0x000000, 0);
    const pm = new THREE.PMREMGenerator(renderer), env = new THREE.Scene();
    env.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 12), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: canvasTex(64, 256, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.45, '#cfe0ff'); gr.addColorStop(.55, '#6d7480'); gr.addColorStop(1, '#2b2f36'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }) })));
    const pan = new THREE.Mesh(new THREE.PlaneGeometry(6, 2), new THREE.MeshBasicMaterial({ color: 0xffffff })); pan.position.set(0, 6, -4); pan.lookAt(0, 0, 0); env.add(pan);
    scene.environment = pm.fromScene(env, .04).texture; pm.dispose();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7f99, .9 * s3.light));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2 * s3.light); sun.position.set(-4, 9, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 25 }); sun.shadow.bias = -.0005; sun.shadow.radius = 4; scene.add(sun);
    // suelo exterior, aparcamiento, carretera de salida
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), s3.clear ? new THREE.ShadowMaterial({ opacity: .18 }) : new THREE.MeshStandardMaterial({ color: new THREE.Color(s3.bg).offsetHSL(0, 0, -.06), roughness: 1 })); outer.rotation.x = -Math.PI / 2; outer.position.y = -.02; outer.receiveShadow = true; scene.add(outer);
    const lot = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 6.6), new THREE.MeshStandardMaterial({ roughness: .95, map: canvasTex(1024, 1024, (x, w) => {
      noise(x, w, w, s3.ground); const u = w / 6.6, o = .3 * u; x.strokeStyle = hex(s3.line); x.globalAlpha = .75; x.lineWidth = 5; x.setLineDash([u * .34, u * .16]);
      for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(o + i * u, o + 8); x.lineTo(o + i * u, o + 6 * u - 8); x.stroke(); x.beginPath(); x.moveTo(o + 8, o + i * u); x.lineTo(o + 6 * u - 8, o + i * u); x.stroke(); }
      x.setLineDash([]); x.globalAlpha = 1; x.lineWidth = 9; x.strokeRect(o, o, 6 * u, 6 * u);
      x.globalAlpha = .9; x.fillStyle = hex(s3.target); x.fillRect(o + 6 * u - 10, o + 2 * u + 8, 10, u - 16);
    }) })); lot.rotation.x = -Math.PI / 2; lot.receiveShadow = true; scene.add(lot);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.15), new THREE.MeshStandardMaterial({ roughness: .9, map: canvasTex(1024, 132, (x, w, h) => {
      noise(x, w, h, s3.road, 900); x.fillStyle = hex(s3.line); x.globalAlpha = .9; for (let i = 0; i < 11; i++) x.fillRect(150 + i * 90, h / 2 - 3, 44, 6);
      x.globalAlpha = 1; x.beginPath(); x.moveTo(40, h / 2 - 14); x.lineTo(84, h / 2 - 14); x.lineTo(84, h / 2 - 30); x.lineTo(118, h / 2); x.lineTo(84, h / 2 + 30); x.lineTo(84, h / 2 + 14); x.lineTo(40, h / 2 + 14); x.closePath(); x.fill();
    }) })); road.rotation.x = -Math.PI / 2; road.position.set(3.3 + 4.5, .001, -.5); road.receiveShadow = true; scene.add(road);
    // bordillos con hueco de salida
    const cm = paint(s3.curb, s3), wall = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, .22, d), cm); m.position.set(x, .11, z); m.castShadow = m.receiveShadow = true; scene.add(m); };
    wall(6.9, .2, 0, -3.35); wall(6.9, .2, 0, 3.35); wall(.2, 6.9, -3.35, 0); wall(.2, 2.15, 3.35, -2.13); wall(.2, 3.65, 3.35, 1.53);
    for (const z of [-1.1, .1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .5, 14), paint(s3.target, s3)); p.position.set(3.35, .25, z); p.castShadow = true; scene.add(p); }
    // árboles decorativos
    const leaf = s3.flat ? new THREE.MeshToonMaterial({ color: s3.deco }) : new THREE.MeshStandardMaterial({ color: s3.deco, roughness: .8 }), trunk = new THREE.MeshStandardMaterial({ color: 0x8a5a3c });
    for (const [x, z, k] of [[-4.2, -4, 1], [4.4, 2.6, .8], [-4.3, 3.2, .9], [4.6, -3.6, 1.1], [2, -4.4, .7], [-1.6, 4.4, .75]]) {
      const t = new THREE.Group(), tr = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, .5, 8), trunk); tr.position.y = .25; const c = new THREE.Mesh(new THREE.IcosahedronGeometry(.45, s3.flat ? 0 : 1), leaf); c.position.y = .75; t.add(tr, c); t.scale.setScalar(k); t.position.set(x, 0, z); t.traverse(o => o.castShadow = true); scene.add(t);
    }
  }
  const place = (o, c, p) => { if (c.h) o.position.set(p + c.L / 2 - 3, 0, c.line + .5 - 3); else o.position.set(c.line + .5 - 3, 0, p + c.L / 2 - 3); };
  function buildCars() {
    const s3 = api.skin().s3; carObjs.forEach(o => scene.remove(o)); carObjs = [];
    cars.forEach((c, i) => {
      const tgt = c.id === 'A', col = tgt ? s3.target : c.L === 3 ? s3.trucks[i % s3.trucks.length] : s3.cars[(i * 5 + level) % s3.cars.length];
      const o = makeCar(c.L, col, s3, tgt, i + level); const face = (i + level) % 2 ? 1 : -1;
      o.rotation.y = c.h ? (tgt ? 0 : face > 0 ? 0 : Math.PI) : (face > 0 ? -Math.PI / 2 : Math.PI / 2);
      o.userData.i = i; o.traverse(m => m.userData.i = i); place(o, c, pos[i]); scene.add(o); carObjs.push(o);
    });
  }
  function fit() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h;
    const port = h > w * 1.15, dir = new THREE.Vector3(.04, 1, port ? .95 : .7).normalize(), tgt = new THREE.Vector3(.3, 0, .25), pts = [[-3.5, -3.5], [4.1, -3.5], [-3.5, 3.5], [4.1, 3.5]].flatMap(([x, z]) => [new THREE.Vector3(x, 0, z), new THREE.Vector3(x, 1, z)]);
    let lo = 4, hi = 40; for (let k = 0; k < 24; k++) { const d = (lo + hi) / 2; camera.position.copy(tgt).addScaledVector(dir, d); camera.lookAt(tgt); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
      const ok = pts.every(p => { const v = p.clone().project(camera); return Math.abs(v.x) < .97 && v.y < .8 && v.y > -.95; }); if (ok) hi = d; else lo = d; }
    camera.position.copy(tgt).addScaledVector(dir, hi); camera.lookAt(tgt); camera.updateProjectionMatrix();
  }
  function hud() { $('#pkLv').textContent = `Nivel ${level + 1} ▾`; $('#pkMv').textContent = `${moves} movs · mín ${S.length}`; }
  async function load(n) {
    level = n; cars = parse(LEVELS[n]); start = cars.map(c => c.p); pos = start.slice(); S = solve(cars, start) || []; hist = []; moves = 0; undos = resets = hints = 0; t0 = 0; won = false; anims = []; hl = null;
    if (!scene) buildScene(); buildCars(); hud();
  }
  // animación
  const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  function animTo(i, from, to, dur = 160, done) { const c = cars[i]; anims.push({ t: 0, dur, f: p => { const v = from + (to - from) * ease(p); spin(i, v); place(carObjs[i], c, v); }, done }); }
  const last = []; function spin(i, v) { const d = v - (last[i] ?? v); last[i] = v; const o = carObjs[i], dirn = Math.abs(o.rotation.y) > 1.6 || o.rotation.y > 1 ? -1 : 1; for (const w of o.userData.wheels) w.rotation.z -= d * dirn / .155; }
  let prev = performance.now(); function loop(now) {
    raf = requestAnimationFrame(loop); const dt = Math.min(50, now - prev); prev = now;
    anims = anims.filter(a => { a.t += dt; const p = Math.min(1, a.t / a.dur); a.f(p); if (p >= 1) { a.done && a.done(); return false; } return true; });
    if (hl != null && carObjs[hl]) { const k = 1 + .06 * Math.sin(now / 120); carObjs[hl].scale.set(k, k, k); }
    renderer.render(scene, camera);
  }
  // interacción
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.3), hit = new THREE.Vector3();
  let drag = null;
  function pt(e) { const r = cv.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, camera); }
  cv.addEventListener('pointerdown', e => {
    if (won) return; pt(e); const h = ray.intersectObjects(carObjs, true)[0]; if (!h) return;
    const i = h.object.userData.i; ray.ray.intersectPlane(plane, hit); const [lo, hi] = range(cars, pos, i);
    drag = { i, x0: cars[i].h ? hit.x : hit.z, p0: pos[i], lo, hi, v: pos[i] }; cv.setPointerCapture(e.pointerId); if (!t0) t0 = performance.now(); api.sound('tap');
    if (hl === i) { carObjs[i].scale.set(1, 1, 1); hl = null; }
  });
  cv.addEventListener('pointermove', e => { if (!drag) return; pt(e); if (!ray.ray.intersectPlane(plane, hit)) return; const d = (cars[drag.i].h ? hit.x : hit.z) - drag.x0; drag.v = Math.max(drag.lo, Math.min(drag.hi, drag.p0 + d)); spin(drag.i, drag.v); place(carObjs[drag.i], cars[drag.i], drag.v); });
  const up = () => { if (!drag) return; const { i, v, p0 } = drag; drag = null; const to = Math.round(v); animTo(i, v, to, 140, () => {
    if (to !== p0) { hist.push([i, p0]); pos[i] = to; moves++; hud(); api.sound('slide'); if (cars[i].id === 'A' && to === 4) win(); }
    else if (Math.abs(v - p0) < .05) api.sound('bump');
  }); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  async function win() {
    won = true; const i = cars.findIndex(c => c.id === 'A'); const secs = (performance.now() - t0) / 1000;
    animTo(i, 4, 11, 1300, async () => {
      const opt = S.length, stars = moves <= opt ? 3 : moves <= Math.ceil(opt * 1.5) ? 2 : 1; api.sound('win'); api.cheer('win', stars === 3 ? '¡Con el mínimo de movimientos!' : 'Has sacado el coche rojo');
      const k = level + 1; prog.stars[k] = Math.max(prog.stars[k] || 0, stars); prog.best[k] = Math.min(prog.best[k] || 999, moves); prog.max = Math.max(prog.max || 0, k); api.setProg('park', prog);
      api.finish({ game: 'park', level: k, moves, optimal: opt, secs, undos, resets, hints, stars });
      api.modal(`<div class="winbox"><h2>¡Fuera del atasco!</h2><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><p><b>${moves}</b> movimientos · el mínimo era <b>${opt}</b></p><p class="note">💡 La bombilla de arriba brilla: tu informe del psicólogo te espera.</p><div class="acts">${level < LEVELS.length - 1 ? '<button class="btn" data-close id="pkNext">Siguiente nivel</button>' : ''}<button class="btn ghost" data-close id="pkAgain">Repetir</button></div></div>`);
      document.getElementById('pkNext')?.addEventListener('click', () => load(level + 1));
      document.getElementById('pkAgain').addEventListener('click', () => load(level));
    });
  }
  $('#pkUndo').onclick = () => { if (won || !hist.length) return; const [i, p] = hist.pop(); animTo(i, pos[i], p); pos[i] = p; moves = Math.max(0, moves - 1); undos++; hud(); api.sound('slide'); };
  $('#pkReset').onclick = () => { if (won) return; cars.forEach((c, i) => { if (pos[i] !== start[i]) animTo(i, pos[i], start[i], 260); }); pos = start.slice(); hist = []; moves = 0; resets++; hud(); api.sound('bump'); };
  $('#pkHint').onclick = () => {
    if (won) return; const path = solve(cars, pos); if (!path || !path.length) return; const [i, p] = path[0]; hints++; if (hl != null && carObjs[hl]) carObjs[hl].scale.set(1, 1, 1); hl = i;
    const c = cars[i], dir = c.h ? (p > pos[i] ? 'a la derecha' : 'a la izquierda') : (p > pos[i] ? 'hacia abajo' : 'hacia arriba');
    api.toast(`Mueve el coche que late ${dir}${c.id === 'A' ? ' (¡es el tuyo!)' : ''}`); api.sound('star');
  };
  $('#pkLv').onclick = () => {
    const mx = prog.max || 0; api.modal(`<h2>Elige nivel</h2><p class="note" style="text-align:left">Del 1 (calentamiento) al ${LEVELS.length} (para genios). Se abren a medida que los superas.</p><div class="lvgrid">${LEVELS.map((_, n) => `<button data-close data-lv="${n}" class="${n === level ? 'cur' : ''}" ${n > mx ? 'disabled' : ''}>${n + 1}<small>${'★'.repeat(prog.stars[n + 1] || 0)}</small></button>`).join('')}</div><div class="acts"><button class="btn ghost" data-close>Cerrar</button></div>`);
    document.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => load(+b.dataset.lv)));
  };
  if (location.hash === '#test') window.__pk = { solve: async () => { for (const [i, p] of solve(cars, pos)) { animTo(i, pos[i], p); hist.push([i, pos[i]]); pos[i] = p; moves++; await new Promise(r => setTimeout(r, 250)); } hud(); if (!t0) t0 = performance.now() - 20000; win(); } };
  const ro = new ResizeObserver(fit); ro.observe(cv);
  const onSkin = () => { scene = null; buildScene(); buildCars(); }; window.addEventListener('skin', onSkin);
  (async () => { prog = Object.assign({ stars: {}, best: {} }, await api.getProg('park')); await load(Math.min(prog.max || 0, LEVELS.length - 1)); fit(); raf = requestAnimationFrame(loop); })();
  return { busy: () => moves > 0 && !won, unmount() { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('skin', onSkin); renderer.dispose(); } };
}
