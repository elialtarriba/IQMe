// IQMe · iconos con aire de lápiz de colores (como las cartas de Parejas)
// Usan los filtros y tramas de <svg id="pencilDefs"> que hay en index.html
const O = '#4a3426';                       // trazo sepia
const sh = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/><path d="${d}" fill="url(#pzH)"/><path d="${d}" fill="none" stroke="${O}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>`;
const ci = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#pzH)"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${O}" stroke-width="1.3"/>`;
const ln = (d, c = O, w = 1.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const scrib = (y, c) => ln(`M8 ${y}q6-2 12 0t12 0 12 0 12 0 8 0`, c, 1.1);
const wrap = b => `<svg viewBox="0 0 64 64"><g filter="url(#pzW)">${b}</g></svg>`;

export const ICONS = {
  park: wrap(scrib(52, '#b8a58a') +
    sh('M8 42c0-4 2-6 6-7l6-1 6-8c2-2 4-3 7-3h10c3 0 5 1 7 4l4 6 3 1c3 1 4 3 4 6v3H8z', '#e5484d') +
    sh('M24 34l5-6c1-1 2-2 4-2h4v8z', '#bfe3f2') + sh('M40 26h3c2 0 3 1 4 2l4 6H40z', '#bfe3f2') +
    ci(19, 46, 5.5, '#3b3b3b') + ci(46, 46, 5.5, '#3b3b3b') + `<circle cx="19" cy="46" r="2" fill="#d8d8d8"/><circle cx="46" cy="46" r="2" fill="#d8d8d8"/>` +
    ln('M54 38h3', '#f2c14e', 2.4) + ln('M4 32h5M2 37h6', '#b8a58a', 1.2)),
  c4: wrap(sh('M8 14h48v36H8z', '#3b6fd8', 'rx="5"') +
    [0, 1, 2, 3].map(c => [0, 1, 2].map(r => { const x = 16 + c * 10.6, y = 22 + r * 10.5, col = (r === 2 && c < 3) ? '#e5484d' : (c === 3 && r > 0) || (r === 1 && c === 1) ? '#f2c14e' : '#f6ead2'; return ci(x, y, 3.9, col); }).join('')).join('') +
    ln('M5 54h54', O, 1.6)),
  oca: wrap(scrib(56, '#b8a58a') +
    sh('M10 42c0-7 7-11 16-11 6 0 10 2 14 5l2-10c1-6 3-11 8-11 4 0 6 3 6 6 0 2-1 3-3 3-2 0-2 3-3 8l-2 12c-1 6-7 10-16 10S10 50 10 42z', '#fffdf6') +
    sh('M55 18l7 2-7 2z', '#f59a32') + `<circle cx="51" cy="16" r="1.4" fill="${O}"/>` +
    ln('M16 42c5 3 11 3 16-1M20 47c4 1 8 1 11-1', O, 1.1) +
    sh('M45 11l6-10 4 11z', '#ff6fa5') + ci(51, 2.5, 2.2, '#f2c14e') + ln('M47 8l6-1M48 5l5-1', '#fff', 1) +
    sh('M22 54l-2 5h6M30 54l-1 5h6', '#f59a32')),
  parejas: wrap(`<g transform="rotate(-10 22 34)">${sh('M8 12h26v40H8z', '#fbf3e2')}${sh('M14 30c0-6 3-10 7-12l1-4 2 4h2l2-4 1 4c3 2 5 6 5 12-2 4-6 6-10 6s-8-2-10-6z', '#e8833a')}${sh('M17 33c2 2 5 3 4 3s3-1 5-3c-1 3-3 4-5 4s-3-1-4-4z', '#fffdf6')}<circle cx="18" cy="27" r="1.2" fill="${O}"/><circle cx="25" cy="27" r="1.2" fill="${O}"/><circle cx="21.5" cy="31" r="1.4" fill="${O}"/></g>` +
    `<g transform="rotate(12 44 32)">${sh('M30 10h26v40H30z', '#e4579a')}${ln('M33 14l20 32M33 24l14 22M39 14l14 22M45 14l8 12', '#fff', 1.2)}${sh('M37 24h12v10H37z', '#0b3d4f')}<text x="43" y="32" font-size="7" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">IQ</text></g>`),
  stroop: wrap(sh('M6 14h52v30H6z', '#fbf3e2') + `<text x="32" y="35" font-size="16" font-weight="900" text-anchor="middle" fill="#2f63c9" font-family="'Fredoka',sans-serif" letter-spacing="1">ROJO</text>` +
    [['#e5484d', 10], ['#2f63c9', 22], ['#3a9a4f', 34], ['#f2b81c', 46]].map(([c, x]) => sh(`M${x} 50h8v10l-4 3-4-3z`, c)).join('')),
  reflex: wrap(ci(30, 36, 20, '#fbf3e2') + ln('M30 36V23M30 36l8 5', O, 2) + `<circle cx="30" cy="36" r="2" fill="${O}"/>` + sh('M26 10h8v6h-8z', '#c9b48f') + ln('M44 18l4-4', O, 2.2) +
    ln('M16 36h3M41 36h3M30 50v-3', O, 1.2) + sh('M50 26l9-4-5 10 6 1-12 14 4-11-6-1z', '#f2c14e')),
  rep: wrap(sh('M10 64c1-12 10-18 22-18s21 6 22 18z', '#a0603a') + sh('M24 46l8 9 8-9', '#f3e6c8') +
    sh('M15 28c0-11 7-18 17-18s17 7 17 18c0 8-3 13-6 16-3 3-7 5-11 5s-8-2-11-5c-3-3-6-8-6-16z', '#f0c8a4') +
    sh('M14 26c-2-9 5-17 18-17s20 8 18 17c-2-5-5-7-8-8-3 3-17 3-20 0-3 1-6 3-8 8z', '#e6e2da') +
    sh('M17 36c2 9 8 15 15 15s13-6 15-15c-3 3-6 3-8 2-2 2-12 2-14 0-2 1-5 1-8-2z', '#f4f1ea') +
    `<circle cx="25" cy="29" r="5" fill="none" stroke="#9c7a3c" stroke-width="1.4"/><circle cx="39" cy="29" r="5" fill="none" stroke="#9c7a3c" stroke-width="1.4"/>` + ln('M30 29h4', '#9c7a3c') +
    `<circle cx="25" cy="29.5" r="1.3" fill="#3b6fa8"/><circle cx="39" cy="29.5" r="1.3" fill="#3b6fa8"/>` + ln('M27 41c3 2 7 2 10 0', O, 1.3)),
  cfg: wrap(sh('M32 8C16 8 6 19 6 32c0 12 9 22 20 22 5 0 7-3 6-6-1-4 2-7 6-7h8c8 0 12-5 12-11C58 18 46 8 32 8z', '#e7c98f') +
    ci(20, 24, 4.5, '#e5484d') + ci(32, 17, 4.5, '#f2b81c') + ci(45, 22, 4.5, '#3a9a4f') + ci(17, 38, 4.5, '#2f63c9') + ci(47, 33, 3.2, '#e4579a') +
    sh('M38 60l14-22 4 2-12 23z', '#c9b48f') + sh('M52 38l3-6 4 2-3 6z', '#e5484d')),
};
