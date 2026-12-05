// IQMe · ATASCO: saca el coche rojo del parking (tipo «Rush Hour»), con coches dibujados a lápiz

// 6×6, fila de salida = 3ª (índice 2). 'A' = tu coche rojo. 150 niveles generados y resueltos por ordenador (mínimo comprobado con BFS).
const LEVELS = ["oooDoooooDoBoAACoBoEoCoooEoooooooooo", "oBoooGoBDDCGAAooCGoFFoCooEEooooooooo", "oooEooDooEooDAAoFBDoCoFBooCoFGoooooG", "oooECooooECooAAEoooooBBBooooooooDDoo", "oooBEooooBEooAABDooCCCDoooooDooooooo", "oooooGoFFBEGAAoBEGoooooooDDCoooooCoo", "oGEEoooGDoooAADBooooDBoFoCCooFoooooF", "oooooooooBCooAABCFoooooFoEEDoFoGGDoo", "oBFFFooBoooooGAADooGooDoooEoDoooECCo", "ooooooooooBBoAAFoDoooFoDoooFoEooCCCE", "ooDoooooDoBoAAoCBooooCBooooEEEooFFFo", "ooooooooEEGCAAFoGCDoFoooDoBBooDooooo", "ooGoooooGoFDoAAoFDoEooFooECoooooCBBB", "oooBGooooBGoAAFBooooFoooEooooDEoCCCD", "oEooDooEooDoAAFBDoooFBooooFoCCoooooo", "ooooBFGGooBFAAoDBFoooDEEooCCCooooooo", "oooBooGGoBFEAAoBFEoooooooooDDDooCCCo", "EECoooooCoBoAACFBooooFoooDDooooGGooo", "ooooooooEEoDoAAoGDoooBGDoooBCCoFFFoo", "ooDEBBooDEoCooAAFCooooFooooooGoooooG", "ooooGooooCGooAACGooEoFFooEoBBooEoDDo", "ooooDCooooDCoooAACoFFooooEGGBBoEoooo", "EEEoGoooooGooAACGoooBCooooBFFDoooooD", "oCCCBoooooBoAAooBoFoDGGoFoDEEEFooooo", "oFoooDoFGGoDooAAoDoooooooCoEBBoCoEoo", "ooooooDoCCEoDAAoEoBBBoEooGoooooGoFFF", "ooooooooGGoCoAAFoCoooFoCoooBEEoooBDD", "oFFFoooooEBooAAEBooGGoBooDCCCooDoooo", "oooooooooooCooAAoCoooBoCGooBFFGEEDDD", "oGGGBoooooBoAAEoBoooEFFFoooCCCooooDD", "oCCCEoooooEFoAAoEFooDBBBooDooooooGGG", "GGGoCoooooCoFAAoCoFoDBBoFoDoEEoooooo", "ooBBBFoooooFooDAAFooDEoooooECCoooEoo", "ooCoooDDCooBAACGoBoooGoBEEEoooooooFF", "oFFFooooooBoAAooBoEEEoBoooDCCCooDGGG", "oooooooooooFoEAAoFoEGGoFoEoCBBoooCDD", "ooooGGooooFooCAAFooCDDFooCEBBoooEooo", "ooFFFoooooBooAAoBoCoGGBoCoEoDDCoEooo", "oEoooooEoooGoEoAAGoooDDGoooBFFCCCBoo", "ooGGGoooooBoooAABoDEEoBoDoFCCCDoFooo", "ooDDDooooooFoooAAFoBBBCFooGoCoooGEEE", "oooBCDoooBCDAAoBCDoEGGoooEooooooooFF", "ooooooooCDDoAACFooooCFoBEEEooBooGGGB", "ooGGGoooooBooAAoBooFFFBoooECCCooEDDo", "oooCoooooCDEoAACDEooooDEoGoBBooGoFFo", "oEoooooEoooGoEAAoGoDDBoGoooBFFoCCCoo", "oGoooooGooFBoGAAFBEEDoFBooDCCCoooooo", "CoEEEoCoooBoCAAoBoDDFoBoooFGGooooooo", "GoooooGoCFDDAACFoBooCooBooEEEBoooooo", "oBoooooBooCooBAACoEEooCooooDGGFFFDoo", "oCooFooCooFoGAAoFoGoEooooBEDDDoBoHHo", "ooCoooDJCoooDJoAAFoEoHHFoEoIoFGGoIBB", "GJJoEHGoCoEHAACDoHoIIDoooFFBBBoooooo", "ooooBoCCCoBoDAAoBoDooFFoGoHEEoGoHooo", "ooooooooGGooAACHDoooCHDEFFCooEBBBooE", "oooBEEoooBoooFAAoDoFCCoDoFHooGIIHooG", "ooooIoGGooIooAAoDEHHCoDEooCFFEooCBBB", "ooCoGoooCDGHAAoDGHoBoDooFBoEEoFooooo", "ooEEoGooBBHGoAACHGoooCHoooFCDDooFoII", "IIIFFoCCEBooAAEBoHDDDBoHJJoGGooooooo", "oIoFDDoIoFJCoIAAJCoBBooEoooooEoGGHHo", "GoHHooGoFooJAAFIBJoEEIBJDDCCCooooooo", "oFooIIoFBBooAAEGCoHoEGCoHoEDDDoooooo", "ooCEEoooCoIHAAoGIHFooGoHFDDBBBFoooJJ", "oooHooFGGHoEFAAooEIIJooEoCJooooCDDBB", "ooCoEEooCHoFoAAHJFIoooJFIDDBBBIooGGo", "ooCBDDooCBooAACoHEoIIoHEooGGGEoooFFo", "oHHHJJooEBCCAAEBooDDDBoooIIFFGoooooG", "IIIoFFooEBCCAAEBoHDDDBoHJJooGGoooooo", "ooFHHJGoFoBJGAAIBJoEEIooDDCCCooooooo", "oBBEECFooDoCFAADGCoooDGooHIIoooHoooo", "oFJJEooFoIEoAABIGCooBHGCooBHoooooDDo", "HoGDIIHoGDoooAAooBJEoooBJEFFFCoEoooC", "ooCHFFGoCHDJGoAADJGIIIoJoEEBBBoooooo", "ooFHIIooFHEDGAAoEDGooooDGCCBBBooJJJo", "ooGEEEooGooFAAHooFooHoBoCIIoBJCDDDoJ", "HHHJJoooEoCCAAEooGDDDBoGoIIBFFoooBoo", "oooDIIoEGDoBJEGAABJEooHooFFFHCoooooC", "ooCEDDIoCEGoIAAoGJoFFooJHHBBBJoooooo", "ooooDFHHHJDFAABJooooBooEooICCEGGIooo", "HoCGGoHoCooFHAAIDFJJJIDFEEoBBBoooooo", "GGHFCoooHFCoAAJoCooBJEEIoBoooIoBDDDo", "FFFBGGoooBCCoAABJIoDDDJIooEoHHooEooo", "oIIoGHooCoGHAACoooooCoDEJoFFDEJBBBoE", "oBEGDDoBEGoFoBAAHFooooHICCCoHIoJJJoo", "ooGoJJFoGooDFAAoEDFoooEDCCoBBBIIHHHo", "GGHFCoooHFCoooAACooBIEEooBIooJoBDDDJ", "IIooDHooooDHAAGFJHoEGFJooEGoCCooBBBo", "FFIoEJooIHEJAAIHCJoGooCooGDDoooooBBB", "ooFHHoEoFoIoEAAoIDEooooDCCBBBDGGJJJo", "oBoDHHoBoDEFoBAAEFIICoEoooCJJoooGGGo", "HHCooEooCoGEAACoGEoIooDoJIFFDoJBBBoo", "GGHFCoooHFCooBAACooBJoEEoBJooIDDDooI", "oHHoGEooCoGEAACJoEoICJDooIFFDooBBBoo", "HHBFoCooBFGCAABEGCIIoEoooJDDoooJoooo", "ooJJJIooEooIAAEooIGCFFHHGCooooGDDBBo", "ooCHHoooCoGoAACoGoJIooDEJIFFDEooBBBE", "JJoBGDoooBGDoAAIoDFFCIoooECoHHoECooo", "oGGFICoJBFICoJBAACooBEHHoooEDDoooooo", "IIoJFooooJFoAABHooEEBHoCoDBGGCoDoooC", "KooJFFKCCJoBAAIGoBooIGooEHHoDDEooooo", "oCCooDHJJooDHIAAMDFIoGMoFBBGEEooKKLL", "LoMMooLFFCoIAADCoIoBDJJEoBGKKEoBGoHH", "JJCCCIoooEEIFAAHoKFoGHoKFoGBBBDDoooo", "DoIFFJDoICKJDAACKJooBBLLEEEGGoHHoooo", "IoCoJJIoCEEGoAABoGooFBoDHHFLLDoKKooo", "FoGGLLFooHBBAAKHooooKHIIJJEECDoMMMCD", "MMLLoFooJDDFAAJooCHoEBoCHoEBGGIIoKKo", "GGKoooFoKHBBFAAHooIIoHoDJJEECDoLLLCo", "KKIFooEoIFBBEAAFooGGooLCHHDDLCoooJJJ", "JJJCooKKECoDAAEoBDooIIBoLGGHBoLFFHoo", "JoBBBoJCCFoKAAMFoKooMGGIoDHHLIoDEELo", "FoBBBoFMMDooAAHDoJILHKKJILEEGooCCoGo", "IoJJooIoCoEEAACBoGooFBoGHHFLLDooKKoD", "FKKDJoFoEDJoAAELooBBCLIIooCooGHHHooG", "JJHoooooHLBBEAALooEooLFFGGDDKCIIIoKC", "GMEEoLGMoKILoAAKIoBBoCIFHoJCoFHoJDDF", "KKHoFMooHJFMAADJoMBGDoCCBGoLEEoooLII", "FoBBBMFLLooMAAHDooIKHDJJIKEEGooCCoGo", "oIIDJJooHDEEAAHDoooCCoKLBGMMKLBGFFFo", "KKIBEEooIBFFoAABMooDJJMLHDoGGLHCCCoo", "oBJJJoGBoKKKGAAICEGDDICEooLMMHFFLooH", "oIoGGGoIHHHFBAAJEFBDDJECBoKLLCMMKooo", "EBooCCEBFFJoEAAIJoDDoIJLooMGGLHHMoKK", "HHGKKoooGDLLBAADooBCCDIJoFMMIJoFEEEo", "DoBBBoDoFJJKAAFMoKGIoMHHGILLEoCCooEo", "oLLooIoJJJDIooAADGFBEHHGFBEKCCFMMKoo", "ooKKKBMMGDIBAAGDILooJJELFHHCEoFooCoo", "oKKKoEFFFoCELAAoCMLBIDDMLBIGJJHHoGoo", "oHHHFGBLLLFGBAAooCBMKEECoMKDJJIIoDoo", "oFFHHooooBDDAAEBoooJEBCCoJKKILGGGoIL", "ooGBBBEoGKKLEAADoLHJoDIIHJMMFooCCoFo", "GGLoDDJoLBEEJAABoooMoBKKoMFFIHoCCCIH", "ooMMDJKKKoDJoBAAoHFBEIIHFoELCCFGGLoo", "IIIoCDJEEECDJFHAAMJFHBBMoooGLLoKKGoo", "MMMoEFGGGoEFBAAooCBHJDDCBHJIKKoLLIoo", "oJJJDEFFFoDEAAoooBKGICCBKGIHMMKLLHoo", "MMoooJKKKoDJAAEoDHFBEIIHFBoLCCFGGLoo", "IIEoooGoEoCCGAABoLDooBoLDoJHHMKKJFFM", "EEIooMFoICCMFAABooooKBoGJoKLLGJoHHDD", "HHDoooFoDoCCFAABoKooMBoKJoMGGLJIIEEL", "MMIoooKoIDDFKAABoFGooBoCGoELLCHHEoJJ", "IIDoooooDCCMFAABoMFoHBoJLoHGGJLKKoEE", "MMIBooKoIBDDKooAAFGoEooFGoELLCHHoJJC", "HHDBooooDBCCFooAAJFoLooJIoLGGKIMMEEK", "oEEBooFoIBCCFoIAAMJooooMJoKLLGHHKDDG", "HHDBooFoDBCCFoLAAJooLooJIGGooKIMMEEK", "EEHBooFoHBCCFoJAALIoJooLIoKKoMGGDDoM", "oLLBooMoJBDDMoJAAFooEooFHoEGGCHIIKKC", "FHHBooFoDBCCMoDAAKMoIooKooIGGLJJoEEL"];
// 50 fáciles (5-7 coches), 50 intermedios (8-10) y 50 avanzados (11-13): dentro de cada bloque, de menos a más movimientos
const TIERS = [{ t: 'Fácil', from: 0, to: 49, ico: '🟢', cars: '5 a 7 coches' }, { t: 'Intermedio', from: 50, to: 99, ico: '🟠', cars: '8 a 10 coches' }, { t: 'Avanzado', from: 100, to: 149, ico: '🔴', cars: '11 a 13 coches' }], tierOf = n => TIERS.find(x => n >= x.from && n <= x.to) || TIERS[2];
// los 30 niveles de antes siguen dentro: aquí está a qué número nuevo pasa cada uno (para conservar estrellas y récords)
const MIG = {"1": 1, "2": 4, "3": 5, "4": 10, "5": 11, "6": 15, "7": 16, "8": 17, "9": 18, "10": 26, "11": 51, "12": 54, "13": 58, "14": 59, "15": 63, "16": 67, "17": 71, "18": 72, "19": 76, "20": 80, "21": 101, "22": 104, "23": 105, "24": 111, "25": 115, "26": 117, "27": 118, "28": 124, "29": 128, "30": 131};
// estrellas: ⭐⭐⭐ con el mínimo, ⭐⭐ hasta la mitad más de movimientos, ⭐ si lo sacas como sea
const starsFor = (m, opt) => m <= opt ? 3 : m <= Math.ceil(opt * 1.5) ? 2 : 1;
const STAR_TXT = opt => `⭐⭐⭐ con ${opt} movimientos (el mínimo) · ⭐⭐ con ${Math.ceil(opt * 1.5)} o menos · ⭐ si lo sacas con más`;

const svg = b => `<svg viewBox="0 0 110 84">${b}</svg>`;
const mini = `<rect x="14" y="6" width="72" height="72" rx="6" fill="#d8cfe6"/><path d="M26 6v72M38 6v72M50 6v72M62 6v72M74 6v72M14 18h72M14 30h72M14 42h72M14 54h72M14 66h72" stroke="#fff" stroke-width="1"/><rect x="86" y="30" width="22" height="12" fill="#c7bddb"/>`;
export const HELP = { title: 'Atasco', steps: [
  { t: 'Saca el coche rojo', d: 'Llévalo hasta la salida de la derecha.', pic: 'icono-atasco.webp' },
  { t: 'Arrastra con el dedo', d: 'Cada coche o camión solo va adelante o atrás. Aparta los que estorban.', img: `<svg viewBox="0 0 220 130"><rect x="30" y="10" width="160" height="110" rx="14" fill="#55504b"/><path d="M30 65h160M110 10v110" stroke="#f4ead855" stroke-width="2"/><image href="${IQI('coche-azul.webp')}" x="72" y="44" width="76" height="34" transform="rotate(90 110 61)"/><image href="${IQI('coche-rojo.webp')}" x="128" y="72" width="58" height="26"/><path d="M164 22v28m-8-20 8-8 8 8m-16 12 8 8 8-8" stroke="#ffd54a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(-54 0)"/></svg>` },
  { t: 'Las estrellas', d: 'Dependen de tus movimientos, no del nivel. ⭐⭐⭐ con el mínimo · ⭐⭐ con hasta la mitad más · ⭐ con más. Repite el nivel para mejorar.', img: `<svg viewBox="0 0 220 130">${[50, 110, 170].map((x, i) => `<path transform="translate(${x} ${i === 1 ? 58 : 70}) scale(${i === 1 ? 1.9 : 1.5})" d="M0-16 4.7-6.5 15-5 7.5 2.3 9.3 12.6 0 7.7-9.3 12.6-7.5 2.3-15-5-4.7-6.5z" fill="#f2b81c" stroke="#a8740a" stroke-width="1.6" stroke-linejoin="round"/>`).join('')}</svg>` },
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

/* ---------- coches dibujados ---------- */
const CARS = ['azul', 'verde', 'amarillo', 'morado', 'turquesa', 'lima', 'rosa', 'celeste'], TRUCKS = ['camion-azul', 'camion-verde', 'camion-naranja', 'camion-morado'];
const spr = n => IQI(`coche-${n}.webp`);
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

export function mount(root, api) {
  root.innerHTML = `<style>
  .pk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px 8px calc(12px + env(safe-area-inset-bottom));touch-action:manipulation;user-select:none;-webkit-user-select:none}
  .pk .pkm{width:min(460px,100%);overflow:auto;display:grid;gap:12px;align-content:start;padding-bottom:6px}.pk.inmenu>:not(.pkm){display:none!important}
  .pk .opt{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--sh);display:grid;gap:8px}.pk .opt h3{font-size:19px;margin:0}.pk .opt p{margin:0;color:var(--soft);font-size:14.5px}
  .pk .hud{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
  .pk .pill{background:var(--card);border:2px solid var(--line);border-radius:99px;padding:4px 11px;font-weight:800;font-size:14px;white-space:nowrap}
  .pk .pill.lv{background:var(--acc);color:var(--onacc);border-color:transparent;cursor:pointer}
  .pk .stage{flex:1;width:100%;display:grid;place-items:center;min-height:0}
  .pk .frame{position:relative;padding:calc(var(--cs)*.28);border-radius:calc(var(--cs)*.42);background:#4d4642;box-shadow:inset 0 0 0 calc(var(--cs)*.09) #e9dcc4,inset 0 0 0 calc(var(--cs)*.13) #4d4642,0 10px 24px #4a2e1240}
  .pk .lot{position:relative;width:calc(var(--cs)*6);height:calc(var(--cs)*6);touch-action:none;
    background:radial-gradient(#0000 60%,#0002),repeating-linear-gradient(35deg,#fff0 0 3px,#ffffff08 3px 4px),
      linear-gradient(90deg,#f4ead888 2px,transparent 2px) 0 0/var(--cs) var(--cs),#55504b}
  .pk .lot::before{content:"";position:absolute;inset:0;background:linear-gradient(#f4ead855 2px,transparent 2px) 0 0/var(--cs) var(--cs)}
  .pk .exit{position:absolute;right:calc(var(--cs)*-.45);top:calc(var(--cs)*2.28 + var(--cs)*.06);width:calc(var(--cs)*1.6);height:calc(var(--cs)*.88);background:#55504b;border-radius:0 8px 8px 0;display:grid;place-items:center end;padding-right:6px;color:#f4ead8;font:800 calc(var(--cs)*.42) var(--fh)}
  .pk .exit::before,.pk .exit::after{content:"";position:absolute;left:calc(var(--cs)*.2);right:0;height:4px;background:#e9dcc4}.pk .exit::before{top:-2px}.pk .exit::after{bottom:-2px}
  .pk .v{position:absolute;transition:left .16s ease,top .16s ease;z-index:2;cursor:grab}
  .pk .v img{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;filter:drop-shadow(0 3px 3px #0007)}
  .pk .v.dr{transition:none;z-index:5}.pk .v.dr img{filter:drop-shadow(0 8px 8px #0008)}
  .pk .v.hint{animation:pkh .9s ease-in-out 3}@keyframes pkh{50%{filter:drop-shadow(0 0 10px #ffd54a) brightness(1.15)}}
  .pk .v.out{transition:left 1.1s cubic-bezier(.5,0,.7,.4)}
  .pk .bar{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:min(460px,100%)}
  .pk .bar .btn{font-size:13.5px;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 2px;min-height:56px}.pk .bar .btn svg{width:22px;height:22px;color:var(--acc)}
  .lvgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:8px 0}
  .lvgrid button{aspect-ratio:1;border-radius:16px;background:var(--bg2,#f3e6cf);font-family:var(--fh);font-size:20px;display:grid;place-items:center;line-height:1;padding:4px;border:2px solid var(--line)}
  .lvgrid button small{font-size:11px;color:#e0a100;letter-spacing:-1px}.lvgrid button em{font-style:normal;font:800 10.5px var(--fb);color:var(--soft);display:block;margin-top:1px}
  .pk details.opt>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px}.pk details.opt>summary::-webkit-details-marker{display:none}
  .pk details.opt>summary h3{flex:1}.pk details.opt>summary .cnt{font-weight:800;font-size:13px;color:var(--soft)}.pk details.opt>summary .chev{transition:transform .2s;font-size:14px}.pk details[open].opt>summary .chev{transform:rotate(180deg)}
  .pk .stexp{background:#fff7dc;border:2px solid #efd58a;border-radius:14px;padding:8px 12px;font-size:13.5px;font-weight:700;color:#6b5420;text-align:left}
  .pkw .stexp{background:#fff7dc;border:2px solid #efd58a;border-radius:14px;padding:6px 10px;font-size:13px;font-weight:700;color:#6b5420;margin:2px 0 6px}.lvgrid button.done{background:#fff1c9;border-color:#e3bd5c}.lvgrid button.cur{outline:3px solid var(--acc)}.lvgrid button[disabled]{opacity:.35}
  .pkw{text-align:center}.pkw .stars{font-size:46px;letter-spacing:6px;color:#ffc400;text-shadow:0 3px 0 #b88a00}
  .pkw .st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.pkw .st div{background:var(--bg);border:2px solid var(--line);border-radius:14px;padding:6px}.pkw .st b{display:block;font:800 22px var(--fh);color:var(--acc)}.pkw .st small{font-weight:800;color:var(--soft);font-size:12px}
  .pkw .rec{display:inline-block;background:#fff1c9;border:2px solid #e3bd5c;border-radius:99px;padding:4px 14px;font-weight:800;margin:4px 0}
  </style><div class="pk"><div class="pkm hide" id="pkM"></div><div class="hud"><span class="pill lv" id="pkLv"></span><span class="pill" id="pkT">⏱ 0:00</span><span class="pill" id="pkMv"></span></div>
    <div class="stage" id="pkS"><div class="frame"><div class="lot" id="pkL"></div><div class="exit">➜</div></div></div>
    <div class="bar"><button class="btn ghost" data-a="undo">${I('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>')}Deshacer</button><button class="btn ghost" data-a="reset">${I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>')}Reiniciar</button><button class="btn ghost" data-a="hint">${I('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>')}Pista</button><button class="btn ghost" data-a="lv">${I('<path d="M4 20V14M10 20V9M16 20V4"/>')}Niveles</button></div></div>`;
  function I(p) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`; }
  const $ = s => root.querySelector(s), L = $('#pkL');
  let cars, pos, start, level = 0, prog = { stars: {}, best: {}, time: {} }, S = [], hist = [], moves = 0, t0 = 0, undos = 0, resets = 0, hints = 0, won = false, cs = 50, tick, els = [];
  ['gesturestart', 'gesturechange'].forEach(ev => root.addEventListener(ev, e => e.preventDefault())); // sin zoom con dos dedos

  function size() { const st = $('#pkS'); cs = Math.floor(Math.min((st.clientWidth - 30) / 6.75, (st.clientHeight - 10) / 6.7, 78)); root.querySelector('.pk').style.setProperty('--cs', cs + 'px'); }
  function place(i, animate = true) {
    const c = cars[i], e = els[i]; if (!animate) e.style.transition = 'none';
    const x = c.h ? pos[i] : c.line, y = c.h ? c.line : pos[i];
    e.style.left = x * cs + 'px'; e.style.top = y * cs + 'px'; e.style.width = (c.h ? c.L : 1) * cs + 'px'; e.style.height = (c.h ? 1 : c.L) * cs + 'px';
    const img = e.firstChild, lw = c.L * cs * .94, lh = c.L === 3 ? cs * .86 : cs * .84; img.style.width = lw + 'px'; img.style.height = lh + 'px';
    img.style.transform = `translate(-50%,-50%)${c.h ? '' : ' rotate(90deg)'}`;
    if (!animate) { void e.offsetWidth; e.style.transition = ''; }
  }
  function draw() {
    L.innerHTML = ''; els = cars.map((c, i) => {
      const n = c.id === 'A' ? 'rojo' : c.L === 3 ? TRUCKS[(i + level) % TRUCKS.length] : CARS[(i + level) % CARS.length];
      const e = document.createElement('div'); e.className = 'v'; e.dataset.i = i; e.innerHTML = `<img src="${spr(n)}" alt="" draggable="false">`; L.appendChild(e); return e; });
    cars.forEach((_, i) => place(i, false));
  }
  const hud = () => { $('#pkLv').textContent = `Nivel ${level + 1} · ${tierOf(level).t} ▾`; $('#pkMv').textContent = `${moves} movs · mín ${S.length}`; };
  const clock = () => { $('#pkT').textContent = '⏱ ' + mmss(t0 ? (Date.now() - t0) / 1000 : 0); };
  function load(n) {
    level = Math.max(0, Math.min(n, LEVELS.length - 1)); cars = parse(LEVELS[level]); start = cars.map(c => c.p); pos = start.slice(); S = solve(cars, start) || [];
    hist = []; moves = 0; undos = resets = hints = 0; t0 = 0; won = false; clearInterval(tick); api.clearReport(); size(); draw(); hud(); clock();
  }
  function startClock() { if (!t0) { t0 = Date.now(); tick = setInterval(clock, 500); } }

  /* ---------- arrastrar ---------- */
  let drag = null;
  L.addEventListener('pointerdown', e => {
    const v = e.target.closest('.v'); if (!v || won) return; e.preventDefault(); const i = +v.dataset.i, c = cars[i];
    const [lo, hi] = range(cars, pos, i); drag = { i, lo, hi, x0: e.clientX, y0: e.clientY, p0: pos[i], moved: false }; v.classList.add('dr'); try { v.setPointerCapture(e.pointerId); } catch {}
  });
  L.addEventListener('pointermove', e => {
    if (!drag) return; const c = cars[drag.i], d = (c.h ? e.clientX - drag.x0 : e.clientY - drag.y0) / cs; if (Math.abs(d) > .08) drag.moved = true;
    let p = Math.max(drag.lo, Math.min(drag.hi, drag.p0 + d)); if (c.id === 'A' && drag.hi === 4 && drag.p0 + d > 4) p = Math.min(4.6, drag.p0 + d); // el rojo asoma por la salida
    els[drag.i].style[c.h ? 'left' : 'top'] = p * cs + 'px';
  });
  const end = () => {
    if (!drag) return; const { i, p0 } = drag, c = cars[i], v = els[i]; v.classList.remove('dr');
    const cur = parseFloat(v.style[c.h ? 'left' : 'top']) / cs; const p = Math.max(drag.lo, Math.min(drag.hi, Math.round(cur))); drag = null;
    pos[i] = p; place(i);
    if (p !== p0) { startClock(); hist.push([i, p0]); moves++; api.sound('slide'); hud(); if (c.id === 'A' && p === 4) win(); }
  };
  L.addEventListener('pointerup', end); L.addEventListener('pointercancel', end);

  /* ---------- botones ---------- */
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-a],#pkLv'); if (!b) return;
    if (b.id === 'pkLv' || b.dataset.a === 'lv') { if (moves && !won) return api.modal(`<div style="text-align:center"><h2>¿Cambiar de nivel?</h2><p class="note">Si sales, esta partida no cuenta.</p><div class="acts"><button class="btn" data-close>Seguir jugando</button><button class="btn ghost" data-close id="pkGo">Ir a niveles</button></div></div>`), document.getElementById('pkGo').addEventListener('click', levels); return levels(); }
    if (won) return;
    if (b.dataset.a === 'undo') { const h = hist.pop(); if (!h) return api.toast('No hay nada que deshacer'); pos[h[0]] = h[1]; place(h[0]); moves = Math.max(0, moves - 1); undos++; api.sound('slide'); hud(); }
    else if (b.dataset.a === 'reset') { if (!moves) return; pos = start.slice(); hist = []; moves = 0; resets++; cars.forEach((_, i) => place(i)); api.sound('bump'); hud(); }
    else if (b.dataset.a === 'hint') { const sol = solve(cars, pos); if (!sol || !sol.length) return; const [i, p] = sol[0]; hints++; const v = els[i]; v.classList.remove('hint'); void v.offsetWidth; v.classList.add('hint');
      const c = cars[i]; api.toast(`Pista: mueve este ${c.L === 3 ? 'camión' : 'coche'} hacia ${c.h ? (p > pos[i] ? 'la derecha' : 'la izquierda') : (p > pos[i] ? 'abajo' : 'arriba')}`); }
  });
  function levels() { // pantalla de elegir nivel (al entrar y con el botón Niveles)
    clearInterval(tick); won = false; moves = 0; api.clearReport();
    const nx = Math.min(prog.max || 0, LEVELS.length - 1), box = $('#pkM'); root.querySelector('.pk').classList.add('inmenu'); box.classList.remove('hide');
    const plays = prog.plays || {};
    box.innerHTML = `<div class="opt"><h3>▶️ Seguir jugando</h3><p>Te toca el nivel ${nx + 1} · ${tierOf(nx).t}.</p><button class="btn" data-lv="${nx}">Jugar nivel ${nx + 1}</button></div>
      <div class="stexp">⭐ <b>¿Qué son las estrellas?</b> No dependen del nivel, sino de los movimientos: ⭐⭐⭐ si lo sacas con el mínimo posible, ⭐⭐ si usas hasta la mitad más, ⭐ si lo sacas con más. Repite un nivel cuando quieras para mejorarlo; el número ×2, ×3… dice cuántas veces lo has hecho.</div>` +
      TIERS.map(T => { const done = LEVELS.slice(T.from, T.to + 1).filter((_, j) => prog.stars[T.from + j + 1]).length;
        return `<details class="opt" ${tierOf(nx) === T ? 'open' : ''}><summary><h3>${T.ico} ${T.t} <small style="color:var(--soft);font-weight:700;font-size:13px">· ${T.cars}</small></h3><span class="cnt">${done}/${T.to - T.from + 1}</span><span class="chev">▼</span></summary><div class="lvgrid">${LEVELS.slice(T.from, T.to + 1).map((_, j) => { const n = T.from + j, k = n + 1, pl = plays[k] || 0; return `<button data-lv="${n}" class="${prog.stars[k] ? 'done' : ''} ${n === nx ? 'cur' : ''}">${k}<small>${'★'.repeat(prog.stars[k] || 0)}</small>${pl > 1 ? `<em>×${pl}</em>` : ''}</button>`; }).join('')}</div></details>`; }).join('') +
      '<p class="note">Puedes jugar el nivel que quieras y repetirlo las veces que quieras: siempre se guarda tu mejor resultado.</p>';
    box.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { if (!b.disabled) play(+b.dataset.lv); }));
    box.querySelector('.cur')?.scrollIntoView({ block: 'center' });
  }
  function play(n) { $('#pkM').classList.add('hide'); root.querySelector('.pk').classList.remove('inmenu'); requestAnimationFrame(() => load(n)); }

  /* ---------- ¡fuera! ---------- */
  function win() {
    won = true; clearInterval(tick); clock(); const secs = Math.round((Date.now() - t0) / 1000), opt = S.length, stars = starsFor(moves, opt);
    const ai = cars.findIndex(c => c.id === 'A'), v = els[ai];
    api.sound('star'); setTimeout(() => { v.classList.add('out'); v.style.left = 8.5 * cs + 'px'; api.sound('slide'); }, 120); // el coche rojo se va
    const k = level + 1, prevM = prog.best[k], prevT = (prog.time || {})[k], rec = !prevT || secs < prevT;
    prog.stars[k] = Math.max(prog.stars[k] || 0, stars); prog.best[k] = Math.min(prevM || 999, moves); prog.time = prog.time || {}; prog.time[k] = Math.min(prevT || 1e9, secs); prog.max = Math.max(prog.max || 0, k); prog.plays = prog.plays || {}; prog.plays[k] = (prog.plays[k] || 0) + 1; api.setProg('park2', prog);
    api.finish({ game: 'park', level: k, moves, optimal: opt, secs, undos, resets, hints, stars });
    setTimeout(() => {
      api.sound('win'); api.cheer('win', '¡Lo has sacado del atasco!');
      setTimeout(() => {
        api.modal(`<div class="pkw"><h2>🚗💨 ¡Enhorabuena, lo has sacado!</h2><p class="note" style="margin:0">Nivel ${k} · ${tierOf(level).t}${tierOf(level + 1) !== tierOf(level) && k < LEVELS.length ? ` · ¡Ahora empieza el nivel ${tierOf(level + 1).t}!` : ''}</p><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><div class="stexp">${STAR_TXT(opt)}</div>${prog.plays[k] > 1 ? `<p class="note" style="margin:0">Es la ${prog.plays[k]}ª vez que superas este nivel.</p>` : ''}
          ${rec && prevT ? `<div class="rec">🏆 ¡Récord de tiempo en el nivel ${k}!</div>` : ''}
          <div class="st"><div><b>${mmss(secs)}</b><small>tiempo</small></div><div><b>${moves}</b><small>movimientos</small></div><div><b>${opt}</b><small>mínimo</small></div></div>
          <p class="note">${stars === 3 ? '¡Con el mínimo de movimientos, perfecto!' : `Con ${opt} movimientos se puede. ¿Lo intentas otra vez?`}</p>
          <div class="acts">${k < LEVELS.length ? '<button class="btn" data-close id="pkNext">Siguiente nivel</button>' : ''}<button class="btn ghost" data-close id="pkAgain">Volver a jugar</button><button class="btn ghost" data-close id="pkLevels">Niveles</button></div>
          <p class="note">💡 La bombilla de arriba brilla: el psicólogo ya tiene tu informe.</p></div>`);
        document.getElementById('pkNext')?.addEventListener('click', () => load(level + 1));
        document.getElementById('pkAgain').addEventListener('click', () => load(level)); document.getElementById('pkLevels').addEventListener('click', levels);
      }, 1600);
    }, 1000);
  }

  const onR = () => { if (cars) { size(); cars.forEach((_, i) => place(i, false)); } }; addEventListener('resize', onR);
  if (location.hostname === 'localhost') window.__pk = { solve: async () => { for (const [i, p] of solve(cars, pos)) { startClock(); hist.push([i, pos[i]]); pos[i] = p; place(i); moves++; hud(); await new Promise(r => setTimeout(r, 300)); } win(); } };
  (async () => { prog = Object.assign({ stars: {}, best: {}, time: {} }, await api.wait(Promise.race([api.getProg('park2'), new Promise(r => setTimeout(() => r({}), 4000))]), 'Cargando tus niveles…'));
    if (!prog.v150) { // pasar las estrellas de los 30 niveles de antes a su número nuevo
      const mv = o => { const n = {}; for (const [k, v] of Object.entries(o || {})) n[MIG[k] || k] = v; return n; };
      const hadAny = Object.keys(prog.stars).length; prog.stars = mv(prog.stars); prog.best = mv(prog.best); prog.time = mv(prog.time); prog.plays = {}; for (const k of Object.keys(prog.stars)) prog.plays[k] = 1;
      const ks = Object.keys(prog.stars).map(Number); prog.max = ks.length ? Math.max(...ks) : 0;
      prog.v150 = 1; if (hadAny) api.setProg('park2', prog);
    }
    levels(); })();
  return { busy: () => moves > 0 && !won, unmount() { clearInterval(tick); removeEventListener('resize', onR); } };
}
