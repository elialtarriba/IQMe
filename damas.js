// IQMe · DAMAS 3D (damas españolas): contra IQMe, a dos en el móvil u online con código
// Tablero de madera y fichas-botón en 3D. Se cogen con el dedo, se arrastran y encajan en su casilla con un «clic».
import * as THREE from './three.module.min.js';

/* ---------- reglas (damas españolas) ----------
   Casillas oscuras. Los peones andan y comen hacia delante; la dama (flying) anda y come a cualquier distancia.
   Comer es obligatorio y hay que elegir la jugada que coma más fichas. Las fichas comidas se quitan al acabar la jugada. */
const START = () => { const b = Array(64).fill('.'); for (let i = 0; i < 64; i++) { const r = i >> 3, c = i & 7; if ((r + c) % 2 === 1) { if (r < 3) b[i] = 'b'; else if (r > 4) b[i] = 'w'; } } return b; };
const inB = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
const D4 = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const sideOf = p => p === '.' ? '' : p.toLowerCase();
const isK = p => p === 'W' || p === 'B';
const other = s => s === 'w' ? 'b' : 'w';
function genMoves(bd, s) {
  const out = [];
  const rec = (from, path, caps) => out.push({ from, path, caps });
  const dfs = (b2, r, c, king, path, taken, from) => {
    let any = false;
    const dirs = king ? D4 : (s === 'w' ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]]);
    for (const [dr, dc] of dirs) {
      if (!king) {
        const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc; if (!inB(r2, c2)) continue;
        const q = b2[r1 * 8 + c1]; if (q === '.' || sideOf(q) === s || taken.includes(r1 * 8 + c1)) continue; if (b2[r2 * 8 + c2] !== '.') continue;
        any = true; const np = [...path, r2 * 8 + c2], nt = [...taken, r1 * 8 + c1];
        if ((s === 'w' && r2 === 0) || (s === 'b' && r2 === 7)) rec(from, np, nt); else dfs(b2, r2, c2, false, np, nt, from);
      } else {
        let r1 = r + dr, c1 = c + dc; while (inB(r1, c1) && b2[r1 * 8 + c1] === '.') { r1 += dr; c1 += dc; } if (!inB(r1, c1)) continue;
        const q = b2[r1 * 8 + c1]; if (sideOf(q) === s || taken.includes(r1 * 8 + c1)) continue;
        let r2 = r1 + dr, c2 = c1 + dc; while (inB(r2, c2) && b2[r2 * 8 + c2] === '.') { any = true; dfs(b2, r2, c2, true, [...path, r2 * 8 + c2], [...taken, r1 * 8 + c1], from); r2 += dr; c2 += dc; }
      }
    }
    if (!any && taken.length) rec(from, path, taken);
  };
  for (let i = 0; i < 64; i++) { const p = bd[i]; if (sideOf(p) !== s) continue; const b2 = bd.slice(); b2[i] = '.'; dfs(b2, i >> 3, i & 7, isK(p), [], [], i); }
  if (out.length) { const m = Math.max(...out.map(x => x.caps.length)); return out.filter(x => x.caps.length === m); }
  for (let i = 0; i < 64; i++) { const p = bd[i]; if (sideOf(p) !== s) continue; const r = i >> 3, c = i & 7;
    if (isK(p)) { for (const [dr, dc] of D4) { let r1 = r + dr, c1 = c + dc; while (inB(r1, c1) && bd[r1 * 8 + c1] === '.') { rec(i, [r1 * 8 + c1], []); r1 += dr; c1 += dc; } } }
    else { const dr = s === 'w' ? -1 : 1; for (const dc of [-1, 1]) { const r1 = r + dr, c1 = c + dc; if (inB(r1, c1) && bd[r1 * 8 + c1] === '.') rec(i, [r1 * 8 + c1], []); } } }
  return out;
}
function applyMove(bd, mv) {
  const b = bd.slice(), p = b[mv.from], to = mv.path[mv.path.length - 1]; b[mv.from] = '.'; mv.caps.forEach(i => b[i] = '.');
  let np = p; if (p === 'w' && to >> 3 === 0) np = 'W'; else if (p === 'b' && to >> 3 === 7) np = 'B'; b[to] = np; return b;
}
const promotes = (bd, mv) => { const p = bd[mv.from], to = mv.path[mv.path.length - 1]; return (p === 'w' && to >> 3 === 0) || (p === 'b' && to >> 3 === 7); };

/* ---------- IA (alfa-beta) ---------- */
function evalB(bd, s) {
  let v = 0;
  for (let i = 0; i < 64; i++) { const p = bd[i]; if (p === '.') continue; const sd = sideOf(p), r = i >> 3, c = i & 7; let x;
    if (isK(p)) x = 320 + (c >= 2 && c <= 5 && r >= 2 && r <= 5 ? 6 : 0);
    else { const adv = sd === 'w' ? 7 - r : r; x = 100 + adv * 7 + (adv === 0 ? 10 : 0) + (c >= 2 && c <= 5 ? 3 : 0) + (c === 0 || c === 7 ? -2 : 0); }
    v += sd === s ? x : -x; }
  return v;
}
let deadline = 0, nodes = 0, timeUp = false;
function nega(bd, s, d, a, b) {
  if ((++nodes & 1023) === 0 && performance.now() > deadline) timeUp = true; if (timeUp) return 0;
  const mv = genMoves(bd, s); if (!mv.length) return -100000 - d;
  if (d <= 0 && (!mv[0].caps.length || d < -4)) return evalB(bd, s);
  mv.sort((x, y) => y.caps.length - x.caps.length);
  let best = -Infinity; for (const m of mv) { const v = -nega(applyMove(bd, m), other(s), d - 1, -b, -a); if (timeUp) return 0; if (v > best) best = v; if (v > a) a = v; if (a >= b) break; }
  return best;
}
function aiPick(bd, s, lvl) {
  const mv = genMoves(bd, s); if (mv.length <= 1) return mv[0];
  if (lvl === 'easy') { if (Math.random() < .55) return mv[Math.random() * mv.length | 0]; }
  const maxD = lvl === 'hard' ? 12 : lvl === 'medium' ? 4 : 2; deadline = performance.now() + (lvl === 'hard' ? 1100 : 600); let best = mv[0];
  for (let d = 1; d <= maxD; d++) {
    timeUp = false; nodes = 0; let bv = -Infinity, bm = mv[0]; const scored = [];
    for (const m of mv) { const v = -nega(applyMove(bd, m), other(s), d - 1, -Infinity, Infinity); if (timeUp) break; scored.push([v, m]); if (v > bv) { bv = v; bm = m; } }
    if (timeUp) break; best = bm;
    if (d === maxD && lvl !== 'hard') { const near = scored.filter(x => x[0] >= bv - (lvl === 'medium' ? 6 : 25)); best = near[Math.random() * near.length | 0][1]; }
    if (bv > 50000) break;
  }
  return best;
}
const code4 = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random() * 24 | 0]).join('');
const mmss = s => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

/* ---------- instrucciones ---------- */
const sq = (x, y, d) => `<rect x="${x}" y="${y}" width="22" height="22" fill="${d ? '#8a4b2a' : '#f1dcae'}"/>`;
const pc = (x, y, cream, k) => `<circle cx="${x}" cy="${y}" r="9" fill="${cream ? '#f3e6c8' : '#1d5f63'}" stroke="${cream ? '#b98b3d' : '#e3c27a'}" stroke-width="2"/>${k ? `<text x="${x}" y="${y + 4}" font-size="11" text-anchor="middle">👑</text>` : ''}`;
const mini = (inner) => `<svg viewBox="0 0 220 130"><g transform="translate(66 8)">${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4].map(c => sq(c * 22, r * 22, (r + c) % 2 === 1)).join('')).join('')}${inner}</g></svg>`;
export const HELP = { title: 'Damas', steps: [
  { t: 'Coge y arrastra', d: 'Toca una de tus fichas, arrástrala hasta una casilla que se ilumine y suéltala: encaja con un «clic». Las fichas de abajo (o las que tú lleves) solo andan hacia delante, en diagonal.', img: mini(`${pc(33, 77, true)}${pc(77, 33, false)}<circle cx="55" cy="55" r="7" fill="#ffd75a" opacity=".85"/>`) },
  { t: 'Comer es obligatorio', d: 'Si puedes saltar por encima de una ficha rival hacia una casilla libre, tienes que hacerlo. Si hay varias formas, elige la que coma más fichas. Los saltos se encadenan.', img: mini(`${pc(33, 77, true)}${pc(55, 55, false)}<circle cx="77" cy="33" r="7" fill="#ffd75a" opacity=".85"/>`) },
  { t: 'Corona tu ficha', d: 'Si una ficha llega a la última fila del rival se convierte en dama 👑: anda y come a cualquier distancia, hacia delante y hacia atrás.', img: mini(`${pc(55, 11, true, true)}`) },
  { t: '¿Cómo se gana?', d: 'Gana quien se queda sin rival: sin fichas o sin poder moverlas. Juega contra IQMe, a dos en el mismo móvil u online con un código de 4 letras.', img: mini(`${pc(33, 33, true)}${pc(77, 77, false)}`) },
] };

export function mount(root, api) {
  root.innerHTML = `<style>
  .dm{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 10px calc(10px + env(safe-area-inset-bottom));overflow:auto;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .dm .menu{width:min(460px,100%);display:grid;gap:12px}
  .dm .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:10px}
  .dm .opt h3{font-size:19px;margin:0}.dm .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .dm .seg{display:flex;gap:8px;flex-wrap:wrap}.dm .seg .btn{flex:1}
  .dm .game{width:100%;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;gap:6px}
  .dm .stat{font-family:var(--fh);font-size:19px;text-align:center;min-height:30px;display:flex;align-items:center;gap:8px;justify-content:center;flex-wrap:wrap}
  .dm .dot{width:20px;height:20px;border-radius:50%;display:inline-block;box-shadow:inset 0 -3px 0 #0003,0 0 0 2px #0002}
  .dm .dot.w{background:#f3e6c8}.dm .dot.b{background:#1d5f63}
  .dm .cv{position:relative;width:100%;flex:1;min-height:200px;touch-action:none}
  .dm .cv canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none}
  .dm .tip{font-weight:800;color:var(--soft);font-size:14px;text-align:center;min-height:20px}
  .dm .row{display:flex;gap:8px;width:min(460px,100%)}.dm .row .btn{flex:1}
  .dm .codebox{font-family:var(--fh);font-size:40px;letter-spacing:8px;text-align:center;background:var(--bg2);border-radius:16px;padding:8px}
  </style><div class="dm" id="dm"></div>`;
  const box = root.querySelector('#dm'), esc = api.esc, cloud = api.store.cloud;
  let G = null, unsub = null, R = null, busy = false, dead = false, aiTimer = 0;
  const wait = ms => new Promise(ok => setTimeout(ok, ms));

  /* ---------- escena 3D (se crea al empezar la primera partida) ---------- */
  function mkTex(base, grain, seed) {
    const w = 256, c = document.createElement('canvas'); c.width = c.height = w; const x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, w, w);
    let s = seed; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 80; i++) { const px = rnd() * w; x.strokeStyle = grain.replace('A', (.04 + rnd() * .11).toFixed(3)); x.lineWidth = .6 + rnd() * 2.4; x.beginPath(); x.moveTo(px, 0);
      for (let y = 0; y <= w; y += 32) x.lineTo(px + Math.sin(y * .03 + i) * 6 + (rnd() - .5) * 2, y); x.stroke(); }
    for (let i = 0; i < 2; i++) { x.strokeStyle = grain.replace('A', '.10'); x.lineWidth = 1.2; x.beginPath(); x.ellipse(rnd() * w, rnd() * w, 9 + rnd() * 8, 4 + rnd() * 3, rnd() * 3, 0, 7); x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const P = (r, c) => new THREE.Vector3(c - 3.5, 0, r - 3.5);
  function build3D(wrap) {
    const canvas = document.createElement('canvas'); wrap.appendChild(canvas);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 100);
    scene.add(new THREE.HemisphereLight(0xfff3dc, 0x6a5038, 1.05));
    const sun = new THREE.DirectionalLight(0xfff0d6, 2.1); sun.position.set(3.5, 10, 5.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; scene.add(sun);
    const fill = new THREE.PointLight(0xffd8a0, 18, 24); fill.position.set(-5, 5, -3); scene.add(fill);
    const board = new THREE.Group(); scene.add(board);
    const lightM = [11, 22, 33].map(s => new THREE.MeshStandardMaterial({ map: mkTex('#f1dcae', 'rgba(150,100,50,A)', s), roughness: .55 }));
    const darkM = [44, 55, 66].map(s => new THREE.MeshStandardMaterial({ map: mkTex('#8a4b2a', 'rgba(40,15,5,A)', s), roughness: .5 }));
    const frameM = new THREE.MeshStandardMaterial({ map: mkTex('#5a3320', 'rgba(20,8,2,A)', 77), roughness: .45 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xd9a441, metalness: .85, roughness: .3 });
    const add = (g, m, x, y, z, cast = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; board.add(o); return o; };
    add(new THREE.BoxGeometry(9.5, .5, 9.5), frameM, 0, -.29, 0);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const dark = (r + c) % 2 === 1, v = (r * 3 + c * 5) % 3; add(new THREE.BoxGeometry(1, .1, 1), (dark ? darkM : lightM)[v], c - 3.5, .01, r - 3.5, false); }
    add(new THREE.BoxGeometry(9.5, .4, .75), frameM, 0, .16, -4.375); add(new THREE.BoxGeometry(9.5, .4, .75), frameM, 0, .16, 4.375);
    add(new THREE.BoxGeometry(.75, .4, 8), frameM, -4.375, .16, 0); add(new THREE.BoxGeometry(.75, .4, 8), frameM, 4.375, .16, 0);
    add(new THREE.BoxGeometry(9.0, .02, .06), brass, 0, .365, -4.375, false); add(new THREE.BoxGeometry(9.0, .02, .06), brass, 0, .365, 4.375, false);
    add(new THREE.BoxGeometry(.06, .02, 8.0), brass, -4.375, .365, 0, false); add(new THREE.BoxGeometry(.06, .02, 8.0), brass, 4.375, .365, 0, false);
    [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2]].forEach(([x, z]) => add(new THREE.CylinderGeometry(.34, .4, .22, 20), brass, x, -.65, z));
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .28 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -.76; floor.receiveShadow = true; scene.add(floor);
    // fichas: botón de madera pulida con aro grabado
    const prof = [[0, 0], [.4, 0], [.44, .03], [.45, .09], [.43, .15], [.39, .18], [.35, .18], [.33, .15], [.29, .14], [0, .14]].map(([x, y]) => new THREE.Vector2(x, y));
    const discG = new THREE.LatheGeometry(prof, 40);
    const ringG = new THREE.TorusGeometry(.22, .018, 8, 40);
    const mats = { w: new THREE.MeshStandardMaterial({ color: 0xf3e6c8, roughness: .32, metalness: .05 }), b: new THREE.MeshStandardMaterial({ color: 0x1d6a70, roughness: .3, metalness: .08 }) };
    const ringM = { w: new THREE.MeshStandardMaterial({ color: 0xb98b3d, metalness: .6, roughness: .35 }), b: new THREE.MeshStandardMaterial({ color: 0xe3c27a, metalness: .6, roughness: .35 }) };
    const crownM = new THREE.MeshStandardMaterial({ color: 0xffc83d, metalness: .75, roughness: .25, emissive: 0x553300, emissiveIntensity: .35 });
    const mkPiece = (s, king) => {
      const g = new THREE.Group(), ring = (y) => { const t = new THREE.Mesh(ringG, ringM[s]); t.rotation.x = Math.PI / 2; t.position.y = y; t.castShadow = false; return t; };
      const d1 = new THREE.Mesh(discG, mats[s]); d1.castShadow = true; d1.receiveShadow = true; g.add(d1); g.add(ring(.147));
      if (king) { const d2 = new THREE.Mesh(discG, mats[s]); d2.position.y = .17; d2.castShadow = true; g.add(d2); g.add(ring(.317));
        const cr = new THREE.Group(); const band = new THREE.Mesh(new THREE.CylinderGeometry(.15, .17, .07, 20, 1, true), crownM); band.material.side = THREE.DoubleSide; cr.add(band);
        for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, sp = new THREE.Mesh(new THREE.ConeGeometry(.045, .12, 6), crownM); sp.position.set(Math.cos(a) * .16, .09, Math.sin(a) * .16); sp.castShadow = true; cr.add(sp); const ball = new THREE.Mesh(new THREE.SphereGeometry(.028, 8, 8), crownM); ball.position.set(Math.cos(a) * .16, .165, Math.sin(a) * .16); cr.add(ball); }
        cr.position.y = .37; g.add(cr); g.userData.crown = cr; }
      g.userData.s = s; g.userData.k = king; return g;
    };
    // marcas de casillas
    const glowM = new THREE.MeshBasicMaterial({ color: 0xffd75a, transparent: true, opacity: .55, depthWrite: false });
    const movM = new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: .35, depthWrite: false, side: THREE.DoubleSide });
    const lastM = new THREE.MeshBasicMaterial({ color: 0x7fe0d0, transparent: true, opacity: .32, depthWrite: false });
    return { renderer, scene, cam, board, mkPiece, glowM, movM, lastM, canvas, pieces: new THREE.Group(), marks: new THREE.Group(), anims: [], az: 0, raf: 0 };
  }
  const ease = { out: t => 1 - Math.pow(1 - t, 3), io: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, back: t => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); } };
  const tween = (dur, fn, e = ease.out) => new Promise(ok => { R.anims.push({ t0: performance.now(), dur, fn, e, ok }); });
  function runAnims(now) { const A = R.anims; for (let i = A.length - 1; i >= 0; i--) { const a = A[i], p = Math.max(0, Math.min(1, (now - a.t0) / a.dur)); a.fn(a.e(p), p); if (p >= 1) { A.splice(i, 1); a.ok(); } } }
  function fitCam() {
    if (!R) return; const wrap = box.querySelector('.cv'); if (!wrap) return; const w = Math.max(100, wrap.clientWidth), h = Math.max(100, wrap.clientHeight);
    R.renderer.setSize(w, h, false); R.cam.aspect = w / h; R.cam.updateProjectionMatrix();
    const vf = R.cam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * R.cam.aspect), e = 58 * Math.PI / 180;
    R.dist = Math.max(5.5 / Math.tan(hf / 2), 5.3 / Math.tan(vf / 2) * (R.cam.aspect > 1 ? 1.05 : .78)) ; setCam(R.az);
  }
  function setCam(az) { R.az = az; const e = 58 * Math.PI / 180, d = R.dist || 14; R.cam.position.set(Math.sin(az) * d * Math.cos(e), d * Math.sin(e), Math.cos(az) * d * Math.cos(e)); R.cam.lookAt(0, -.1, 0); }
  function loop(now) { if (!R || dead) return; runAnims(now);
    const k = (Math.sin(now / 280) + 1) / 2; R.marks.children.forEach(m => { if (m.userData.pulse) { const s = .86 + k * .22; m.scale.set(s, s, s); } });
    R.renderer.render(R.scene, R.cam); }

  /* ---------- piezas y marcas en la escena ---------- */
  let pcs = [];           // pcs[idx] = grupo 3D de la ficha en esa casilla
  const sqPos = idx => P(idx >> 3, idx & 7);
  function syncPieces(bd) {
    R.pieces.clear(); pcs = Array(64).fill(null);
    for (let i = 0; i < 64; i++) { const p = bd[i]; if (p === '.') continue; const g = R.mkPiece(sideOf(p), isK(p)); const v = sqPos(i); g.position.set(v.x, .06, v.z); R.pieces.add(g); pcs[i] = g; }
  }
  function clearMarks() { R.marks.clear(); }
  function mark(idx, mat, pulse, r = .36) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32), mat); m.rotation.x = -Math.PI / 2; const v = sqPos(idx); m.position.set(v.x, .075, v.z); m.userData.pulse = pulse; R.marks.add(m); return m; }
  function ringMark(idx, mat) { const m = new THREE.Mesh(new THREE.RingGeometry(.4, .48, 40), mat); m.rotation.x = -Math.PI / 2; const v = sqPos(idx); m.position.set(v.x, .08, v.z); R.marks.add(m); return m; }
  function puff(idx) { const m = new THREE.Mesh(new THREE.RingGeometry(.3, .38, 32), new THREE.MeshBasicMaterial({ color: 0xfff1c2, transparent: true, opacity: .8, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; const v = sqPos(idx); m.position.set(v.x, .09, v.z); R.scene.add(m);
    tween(380, p => { const s = .8 + p * 1.1; m.scale.set(s, s, s); m.material.opacity = .8 * (1 - p); }, ease.out).then(() => { R.scene.remove(m); m.geometry.dispose(); m.material.dispose(); }); }

  /* ---------- una ficha viaja: se levanta, vuela y encaja con un clic ---------- */
  async function hop(g, toIdx, fromPos) {
    const a = fromPos ? fromPos.clone() : g.position.clone(), b = sqPos(toIdx); b.y = .06; const dist = a.distanceTo(b), h = Math.min(.9, .35 + dist * .12);
    await tween(Math.min(420, 170 + dist * 55), p => { g.position.set(a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p + Math.sin(Math.PI * p) * h, a.z + (b.z - a.z) * p); }, ease.io);
    g.position.copy(b); await settle(g, toIdx);
  }
  async function settle(g, idx) { // encaja: pequeño rebote, onda y ¡clic!
    api.sound('click'); puff(idx);
    await tween(150, p => { const s = 1 + Math.sin(Math.PI * p) * .07; g.scale.set(s, 1 - Math.sin(Math.PI * p) * .1, s); }, ease.out); g.scale.set(1, 1, 1);
  }
  async function dropCapture(idx) { const g = pcs[idx]; if (!g) return; pcs[idx] = null; api.sound('pop'); const y0 = g.position.y;
    await tween(380, p => { g.position.y = y0 + Math.sin(Math.PI * Math.min(1, p * 1.2)) * .6 - p * .2; const s = 1 - p; g.scale.set(s, s, s); g.rotation.z = p * 2.2; }, ease.io); R.pieces.remove(g); }
  async function crown(idx, bd) { const old = pcs[idx], s = sideOf(bd[idx]); R.pieces.remove(old); const g = R.mkPiece(s, true); const v = sqPos(idx); g.position.set(v.x, .06, v.z); R.pieces.add(g); pcs[idx] = g; api.sound('star');
    await tween(520, p => { g.scale.set(1, 1, 1); g.userData.crown.position.y = .37 + (1 - p) * .9; g.userData.crown.rotation.y = (1 - p) * 6; }, ease.back); }
  // anima una jugada completa (de la máquina, del rival online o del otro jugador)
  async function playOut(bd, mv) {
    const g = pcs[mv.from]; pcs[mv.from] = null; let cur = mv.from; api.sound('pick');
    for (let k = 0; k < mv.path.length; k++) { await hop(g, mv.path[k], null); cur = mv.path[k]; }
    pcs[cur] = g; await finishMove(bd, mv);
  }
  async function finishMove(bd, mv) { // quita lo comido y corona
    if (mv.caps.length) await Promise.all(mv.caps.map(dropCapture));
    const nb = applyMove(bd, mv), to = mv.path[mv.path.length - 1];
    if (promotes(bd, mv)) await crown(to, nb);
    return nb;
  }

  /* ---------- menú ---------- */
  function menu() {
    if (unsub) { unsub(); unsub = null; } clearTimeout(aiTimer); G = null; busy = false; api.clearReport();
    if (R) { R.renderer.setAnimationLoop(null); }
    box.innerHTML = `<div class="menu">
      <div class="opt"><h3>🤖 Contra IQMe</h3><p>Tú llevas las fichas claras y empiezas. Elige lo lista que quieres que sea IQMe.</p><div class="seg"><button class="btn sm" data-ai="easy">Fácil</button><button class="btn sm" data-ai="medium">Media</button><button class="btn sm" data-ai="hard">Difícil</button></div></div>
      <div class="opt"><h3>👯 Dos en este móvil</h3><p>Os pasáis el móvil: el tablero gira solo hacia quien le toca.</p><button class="btn sm ghost" data-local>Jugar a dos</button></div>
      <div class="opt"><h3>🌍 Online con otra persona</h3><p>${cloud ? 'Cada una en su móvil, dentro de IQMe, con un código de 4 letras.' : '📶 Para jugar online hace falta internet. Lo demás funciona sin conexión.'}</p><div class="seg"><button class="btn sm" data-new ${cloud ? '' : 'disabled'}>Crear partida</button><button class="btn sm ghost" data-join ${cloud ? '' : 'disabled'}>Unirme con código</button></div></div>
      <p class="note" style="text-align:center;margin:0">Damas españolas: comer es obligatorio, se come la jugada que más fichas coma y la dama anda lejos. 👑</p></div>`;
  }

  /* ---------- partida ---------- */
  function start(mode, extra = {}) {
    clearTimeout(aiTimer); busy = false; api.clearReport();
    G = Object.assign({ mode, bd: START(), turn: 'w', me: 'w', over: false, t0: Date.now(), moves: 0, caps: 0, crowns: 0, quiet: 0, n: 0, sel: null, legal: [] }, extra);
    box.innerHTML = `<div class="game"><div class="stat" id="dmS"></div><div class="cv" id="dmCv"></div><div class="tip" id="dmT"></div><div class="row" id="dmB"></div></div>`;
    const wrap = box.querySelector('#dmCv');
    if (!R) { try { R = build3D(wrap); R.scene.add(R.pieces); R.scene.add(R.marks); bindInput(R.canvas); } catch (e) { box.innerHTML = '<div class="empty">Este móvil no puede dibujar el tablero 3D.<br><small>' + esc(e.message) + '</small></div>'; return; } }
    else wrap.appendChild(R.canvas);
    R.anims.length = 0; syncPieces(G.bd); clearMarks();
    R.az = G.me === 'b' ? Math.PI : 0; fitCam(); R.renderer.setAnimationLoop(loop);
    if (!start.ro) { start.ro = new ResizeObserver(() => fitCam()); } start.ro.disconnect(); start.ro.observe(wrap);
    beginTurn();
  }
  const myTurn = () => G && !G.over && !busy && (G.mode === 'local' || G.turn === G.me) && !(G.mode === 'online' && !G.rival);
  const nameOf = s => G.mode === 'ai' ? (s === G.me ? api.me.name : 'IQMe') : G.mode === 'local' ? (s === 'w' ? api.me.name : 'Jugador 2') : (s === G.me ? api.me.name : (G.rival || '…'));
  function paintStatus(msg) {
    const S = box.querySelector('#dmS'), T = box.querySelector('#dmT'), B = box.querySelector('#dmB'); if (!S) return;
    const n = (s) => G.bd.filter(p => sideOf(p) === s).length;
    S.innerHTML = msg || (G.over ? '' : `<span class="dot ${G.turn}"></span> ${G.mode === 'local' ? 'Turno de ' + esc(nameOf(G.turn)) : G.turn === G.me ? '¡Te toca!' : 'Piensa ' + esc(nameOf(G.turn)) + '…'} <small style="font-size:13px;opacity:.7">· ${n('w')} claras · ${n('b')} oscuras</small>`);
    T.textContent = G.over ? '' : myTurn() ? (G.legal[0]?.caps.length ? '⚠️ Comer es obligatorio: mueve una ficha que brilla' : '👆 Coge una ficha, arrástrala y suéltala en una casilla que brille') : '';
    B.innerHTML = `${G.over ? '<button class="btn" data-again>Otra partida</button>' : ''}<button class="btn ghost" data-menu>Menú</button>`;
  }
  function beginTurn() {
    if (!G || G.over) return; G.sel = null; clearMarks(); G.legal = genMoves(G.bd, G.turn);
    if (!G.legal.length) return endGame(other(G.turn)); if (G.quiet >= 40) return endGame('draw');
    if (G.mode === 'local' && R.az !== (G.turn === 'w' ? 0 : Math.PI)) { const a0 = R.az, a1 = G.turn === 'w' ? 0 : Math.PI; busy = true; tween(700, p => setCam(a0 + (a1 - a0) * p), ease.io).then(() => { busy = false; showMovable(); paintStatus(); }); paintStatus(); return; }
    paintStatus(); showMovable();
    if ((G.mode === 'ai' && G.turn !== G.me)) { busy = true; paintStatus(); aiTimer = setTimeout(async () => { if (!G || G.over) return; const mv = aiPick(G.bd, G.turn, G.lvl); await commit(mv, false); }, 450); }
  }
  function showMovable() { clearMarks(); if (!myTurn()) return; new Set(G.legal.map(m => m.from)).forEach(i => ringMark(i, R.glowM)); }
  async function commit(mv, mine) { // aplica una jugada completa (ya animada o por animar)
    const wasAnimated = mine === 'done'; busy = true; clearMarks();
    const before = G.bd, who = G.turn;
    if (!wasAnimated) await playOut(before, mv); else await finishMove(before, mv);
    G.bd = applyMove(before, mv); const manMoved = !isK(before[mv.from]);
    G.quiet = (mv.caps.length || manMoved) ? 0 : G.quiet + 1; G.n++;
    const mine2 = G.mode === 'local' ? who === 'w' : who === G.me;
    if (mine2) { G.moves++; G.caps += mv.caps.length; if (promotes(before, mv)) G.crowns++; }
    R.lastFrom = mv.from;
    if (G.mode === 'online' && who === G.me) sendOnline(mv);
    G.turn = other(who); busy = false; syncMarksLast(mv); beginTurn();
  }
  function syncMarksLast() {}
  function endGame(res) { // res: 'w' | 'b' | 'draw'
    if (G.over) return; G.over = true; busy = false; clearMarks();
    const outcome = res === 'draw' ? 'draw' : (G.mode === 'local' ? 'win' : res === G.me ? 'win' : 'lose');
    const msg = res === 'draw' ? '🤝 ¡Tablas!' : G.mode === 'local' ? `🏆 ¡Gana ${esc(nameOf(res))}!` : outcome === 'win' ? '🏆 ¡Has ganado!' : `Esta vez gana ${esc(nameOf(res))}`;
    paintStatus(msg); api.sound(outcome === 'win' ? 'win' : outcome === 'lose' ? 'lose' : 'star');
    api.cheer(outcome === 'win' ? 'win' : outcome === 'lose' ? 'lose' : 'draw', outcome === 'win' ? '¡Has ganado a las damas!' : outcome === 'lose' ? 'Esta vez ha ganado tu rival' : 'Tablas: nadie gana');
    if (G.moves) { api.finish({ game: 'damas', mode: G.mode, level: G.lvl || '', outcome, moves: G.moves, caps: G.caps, crowns: G.crowns, left: G.bd.filter(p => sideOf(p) === G.me).length, secs: Math.round((Date.now() - G.t0) / 1000), opponent: G.mode === 'online' ? G.rival : G.mode === 'local' ? 'Jugador 2' : '' }); api.toast('💡 Tu informe está listo: pulsa la bombilla'); }
  }

  /* ---------- entrada: coger, arrastrar y soltar ---------- */
  function bindInput(cv) {
    const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.06); let D = null, tapSel = false;
    const at = (e, y = .06) => { const r = cv.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, R.cam); plane.constant = -y; const o = new THREE.Vector3(); return ray.ray.intersectPlane(plane, o) ? o : null; };
    const idxOf = p => { const c = Math.round(p.x + 3.5), r = Math.round(p.z + 3.5); return inB(r, c) && Math.abs(p.x + 3.5 - c) < .52 && Math.abs(p.z + 3.5 - r) < .52 ? r * 8 + c : -1; };
    const targets = () => { const pre = G.sel.path; const set = new Set(); G.sel.cands.forEach(m => { if (m.path.length > pre.length) set.add(m.path[pre.length]); }); return [...set]; };
    const select = (idx) => { const c = G.legal.filter(m => m.from === idx); G.sel = { from: idx, cur: idx, path: [], cands: c }; showSel(); };
    const showSel = () => { clearMarks(); ringMark(G.sel.cur, R.glowM); targets().forEach(t => mark(t, R.movM, true, .34)); };
    async function step(to) { // un salto o paso a la casilla 'to'
      const S = G.sel, g = pcs[S.cur]; S.path.push(to); S.cands = S.cands.filter(m => m.path[S.path.length - 1] === to);
      pcs[S.cur] = null; const from = S.cur; S.cur = to; pcs[to] = g; busy = true; clearMarks();
      if (D) { D = null; await tween(130, p => { const b = sqPos(to), a = g.position; g.position.set(a.x + (b.x - a.x) * p, a.y + (.06 - a.y) * p, a.z + (b.z - a.z) * p); }); g.position.copy(sqPos(to)).setY(.06); await settle(g, to); }
      else await hop(g, to, g.position);
      const done = S.cands.find(m => m.path.length === S.path.length);
      if (done && S.cands.length >= 1 && (S.cands.length === 1 || !S.cands.some(m => m.path.length > S.path.length))) { const mv = done; G.sel = null; busy = false; await commit(mv, 'done'); return; }
      if (S.cands.length === 1) { const mv = S.cands[0]; for (let k = S.path.length; k < mv.path.length; k++) { const nx = mv.path[k]; pcs[S.cur] = null; pcs[nx] = g; S.cur = nx; await hop(g, nx, null); } G.sel = null; busy = false; await commit(mv, 'done'); return; }
      busy = false; showSel(); paintStatus();
    }
    cv.addEventListener('pointerdown', e => {
      if (!R || !G || !myTurn()) return; const p = at(e); if (!p) return; const idx = idxOf(p);
      if (G.sel && tapSel && idx >= 0 && targets().includes(idx)) { e.preventDefault(); step(idx); return; }
      if (G.sel && G.sel.path.length && idx === G.sel.cur) { /* seguir con la misma ficha en mitad de una captura */ }
      else if (idx >= 0 && G.legal.some(m => m.from === idx)) { select(idx); }
      else if (idx >= 0 && sideOf(G.bd[idx]) === G.turn) { api.sound('bump'); api.toast(G.legal[0]?.caps.length ? '¡Hay que comer! Mueve una ficha que brilla' : 'Esa ficha no se puede mover ahora'); return; }
      else { if (G.sel && !G.sel.path.length) { G.sel = null; showMovable(); } return; }
      e.preventDefault(); cv.setPointerCapture?.(e.pointerId); const g = pcs[G.sel.cur]; if (!g) return;
      D = { id: e.pointerId, g, x: e.clientX, y: e.clientY, moved: false, y0: g.position.y }; api.sound('pick'); tapSel = false;
    });
    cv.addEventListener('pointermove', e => {
      if (!D || e.pointerId !== D.id) return; e.preventDefault(); if (Math.abs(e.clientX - D.x) + Math.abs(e.clientY - D.y) > 6) D.moved = true; if (!D.moved) return;
      const p = at(e, .06); if (!p) return; const h = new THREE.Vector3(Math.sin(R.az), 0, Math.cos(R.az)), off = h.clone().multiplyScalar(-.5);
      D.g.position.set(p.x + off.x, .75, p.z + off.z);
      const gp = D.g.position; let best = -1, bd2 = .85; targets().forEach(t => { const q = sqPos(t), d = Math.hypot(q.x - gp.x, q.z - gp.z); if (d < bd2) { bd2 = d; best = t; } });
      R.marks.children.forEach(m => { const mi = Math.round(m.position.x + 3.5) + Math.round(m.position.z + 3.5) * 8; if (m.userData.pulse) { m.material = mi === best ? R.glowM : R.movM; } }); D.over = best;
    });
    const up = async e => {
      if (!D || e.pointerId !== D.id) return; const d = D; cv.releasePointerCapture?.(e.pointerId);
      if (!d.moved) { // un toque: la ficha queda elegida; se toca la casilla
        D = null; d.g.position.y = d.y0; tapSel = true; showSel(); return; }
      if (d.over != null && d.over >= 0 && targets().includes(d.over)) { await step(d.over); return; }
      D = null; busy = true; api.sound('bump'); const a = d.g.position.clone(), b = sqPos(G.sel.cur); // vuelve a su sitio
      await tween(220, p => { d.g.position.set(a.x + (b.x - a.x) * p, a.y + (.06 - a.y) * p, a.z + (b.z - a.z) * p); }, ease.out); d.g.position.copy(b).setY(.06); busy = false; tapSel = true; showSel();
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('contextmenu', e => e.preventDefault());
  }

  /* ---------- online ---------- */
  const docId = code => 'games/DM' + code;
  const initB = () => START().join('');
  async function sendOnline(mv) { try { await api.store.db.doc(docId(G.code)).set({ kind: 'damas', code: G.code, w: G.host ? api.me.name : G.rival, b: G.host ? G.rival : api.me.name, bd: G.bd.join(''), turn: G.turn, mv: [mv.from, ...mv.path].join(','), caps: mv.caps.join(','), n: G.n, quiet: G.quiet, round: G.round, at: Date.now() }); } catch { api.toast('No se pudo enviar la jugada'); } }
  function listen(code) {
    if (unsub) unsub();
    unsub = api.store.db.doc(docId(code)).onSnapshot(async s => {
      if (!s.exists || !G || G.code !== code) return; const d = s.data();
      if (G.host && d.b && !G.rival) { G.rival = d.b; api.toast(d.b + ' se ha unido. ¡A jugar!'); api.sound('tweet'); paintStatus(); showMovable(); }
      if ((d.round || 1) > G.round) { const g = G; Object.assign(g, { bd: START(), turn: 'w', over: false, moves: 0, caps: 0, crowns: 0, quiet: 0, n: 0, t0: Date.now(), round: d.round, sel: null }); api.clearReport(); syncPieces(g.bd); beginTurn(); return; }
      if ((d.n || 0) > G.n && d.turn === G.me && !busy) { // jugada del rival
        const mv = { from: +d.mv.split(',')[0], path: d.mv.split(',').slice(1).map(Number), caps: d.caps ? d.caps.split(',').map(Number) : [] };
        busy = true; clearMarks(); await playOut(G.bd, mv); G.bd = applyMove(G.bd, mv); G.quiet = d.quiet || 0; G.n = d.n; G.turn = G.me; busy = false; beginTurn();
      }
    }, () => api.toast('Se perdió la conexión con la partida'));
  }
  async function create() {
    const code = code4(); try { await api.store.db.doc(docId(code)).set({ kind: 'damas', code, w: api.me.name, b: '', bd: initB(), turn: 'w', mv: '', caps: '', n: 0, quiet: 0, round: 1, at: Date.now() }); } catch { api.toast('No he podido crear la partida'); return; }
    start('online', { code, me: 'w', host: true, rival: '', round: 1 }); listen(code);
    api.modal(`<h2>Tu código</h2><div class="codebox">${code}</div><p>Dile a tu amiga que entre en IQMe → Damas → «Unirme con código» y escriba estas letras. Tú llevas las fichas claras y empiezas.</p><div class="acts"><button class="btn" data-close>Entendido</button></div>`);
  }
  function join() {
    api.modal(`<h2>Unirme a una partida</h2><label class="f">Código de 4 letras<input class="in" id="dmcode" maxlength="4" style="text-transform:uppercase;letter-spacing:6px;font-size:26px;text-align:center"></label><div class="msg" id="dmmsg"></div><div class="acts"><button class="btn" id="dmgo">Entrar</button><button class="btn ghost" data-close>Cancelar</button></div>`);
    document.getElementById('dmgo').onclick = async () => {
      const code = document.getElementById('dmcode').value.trim().toUpperCase(), m = document.getElementById('dmmsg');
      try { const s = await api.store.db.doc(docId(code)).get(); if (!s.exists || s.data().kind !== 'damas') { m.textContent = 'No encuentro esa partida'; return; }
        const d = s.data(); if (d.b && d.b !== api.me.name) { m.textContent = 'Esa partida ya está completa'; return; }
        d.b = api.me.name; d.at = Date.now(); await api.store.db.doc(docId(code)).set(d);
        document.getElementById('modal').classList.add('hide');
        start('online', { code, me: 'b', host: false, rival: d.w, round: d.round || 1, bd: d.bd.split(''), turn: d.turn, n: d.n || 0, quiet: d.quiet || 0 }); listen(code);
      } catch { m.textContent = 'No he podido conectar'; }
    };
  }
  async function again() {
    if (G.mode === 'online') { try { const s = await api.store.db.doc(docId(G.code)).get(), d = s.data(); Object.assign(d, { bd: initB(), turn: 'w', mv: '', caps: '', n: 0, quiet: 0, round: (d.round || 1) + 1, at: Date.now() }); await api.store.db.doc(docId(G.code)).set(d); } catch { api.toast('No he podido avisar a tu rival'); } return; }
    start(G.mode, { lvl: G.lvl });
  }
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-ai],[data-local],[data-new],[data-join],[data-again],[data-menu]'); if (!t) return; const d = t.dataset;
    if (d.ai) start('ai', { lvl: d.ai }); else if ('local' in d) start('local'); else if ('new' in d) create(); else if ('join' in d) join();
    else if ('again' in d) again();
    else if ('menu' in d) { if (G && !G.over && G.moves) { api.modal(`<div style="text-align:center"><h2>¿Dejar la partida?</h2><p class="note">Si sales, no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir</button><button class="btn ghost" data-close id="dmQ">Salir</button></div></div>`); document.getElementById('dmQ').onclick = menu; } else menu(); }
  });
  menu();
  return { busy: () => !!(G && !G.over && G.moves > 0), unmount() { dead = true; clearTimeout(aiTimer); if (unsub) unsub(); if (R) { R.renderer.setAnimationLoop(null); try { start.ro?.disconnect(); R.renderer.dispose(); R.renderer.forceContextLoss(); } catch {} R = null; } } };
}
