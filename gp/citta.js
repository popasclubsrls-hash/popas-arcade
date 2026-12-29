// I pezzi della città: palazzi, luminarie, lampioni, il Popa's, auto e gabbiani
import * as THREE from 'three';
import { B, mat, bendy, insegna, posto, FD, FT, bend } from './gfx.js';

export const C = c => new THREE.Color(c), CALDA = C('#ffb765'), ORO = C('#ffd27a');
export const rng = s => () => (s = (s * 16807 + 11) % 2147483647) / 2147483647;
const LUMI = ['#ff1f1f', '#ffb80f', '#12d95a', '#1f86ff', '#ff2fb8', '#ffe6a8'];
const MURI = ['#e9d9bb', '#e3c08e', '#dfae98', '#efe7d6', '#d8c7a6', '#cfd0c4', '#e8c9a8'];
const PERS = ['#2f6b4f', '#3c5f8a', '#7a4a2c', '#4d7a6a', '#8a3b34'];
export let SEG;
export function preparaInsegne() {
  const f = 'BAR,#ffcf5a,#5a1420|FORNO,#fff1d6,#8a4a1c|GELATERIA,#ffffff,#d1477a|LIBRI,#f6e7c4,#1d4a5e|PIZZA,#fff,#b8321f|FRUTTA,#fff,#2f7a3a|FIORI,#fff,#7a3a86|MODA,#1b1b22,#efe6d4'.split('|').map(s => { const [t, fg, bg] = s.split(','); return insegna(t, { fg, bg, h: 110 }); });
  SEG = { neg: f,
    via: insegna('VIA CAVOUR', { fg: '#17408a', bg: '#f7f7f2', bordo: '#17408a', h: 110, font: 'Figtree, Arial', px: 58, rad: 6 }),
    popas: insegna("POPA'S CLUB", { fg: '#ffd56b', h: 230, neon: true, pad: .3 }), irish: insegna('IRISH PUB', { fg: '#6dffb0', h: 130, neon: true, pad: .4 }),
    lavori: posto(560, 150, (x, w, h) => { x.fillStyle = '#ffb81c'; x.fillRect(0, 0, w, h); x.fillStyle = '#1b1b1f'; for (let i = -1; i < 12; i++) { x.beginPath(); x.moveTo(i * 60, h); x.lineTo(i * 60 + 30, h); x.lineTo(i * 60 + 60, h - 30); x.lineTo(i * 60 + 30, h - 30); x.fill(); x.beginPath(); x.moveTo(i * 60, 30); x.lineTo(i * 60 + 30, 30); x.lineTo(i * 60 + 60, 0); x.lineTo(i * 60 + 30, 0); x.fill(); } x.font = '54px ' + FD; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('GIÙ LA TESTA!', w / 2, h / 2 + 2); }),
    menu: posto(180, 260, (x, w, h) => { x.fillStyle = '#1c2a24'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd56b'; x.font = '38px ' + FD; x.textAlign = 'center'; x.fillText('MENÙ', w / 2, 50); x.fillStyle = '#f3efe2'; x.font = '600 24px ' + FT; ['Panini', 'Hamburger', 'Patatine', 'Karaoke', 'Musica live'].forEach((s, i) => x.fillText(s, w / 2, 92 + i * 34)); })
  };
  return SEG;
}

export function lampione(S, E, A, L, s, z, forza = 5.2) {
  const x = s * 5.0; S.cyl('#20282c', x, 2.2, z, .05, .075, 4.4, { n: 8 }); S.cyl('#20282c', x, .3, z, .13, .17, .5, { n: 8 });
  S.tor('#20282c', x - s * .45, 4.35, z, .45, .035, Math.PI, { n: 12 }); S.cyl('#20282c', x - s * .9, 4.28, z, .05, .24, .18, { n: 8 });
  E.sph(CALDA, x - s * .9, 4.1, z, .15, { w: 10, k: 3 }); A.quad(CALDA, x - s * .9, 4.1, z + .1, 2.6, 2.6, { k: .5 });
  A.add(new THREE.ConeGeometry(1.7, 3.9, 14, 1, true), CALDA, x - s * .9, 2.1, z, { k: .035 });
  L.push({ p: [x - s * .9, 4, z], c: CALDA, i: forza, r: 2.6 });
}
export function filo(S, E, A, z, R, y = 5.5) { // lampadine colorate da un palazzo all'altro
  for (let i = 0; i <= 22; i++) { const t = i / 22, x = (t - .5) * 15.6, yy = y - Math.sin(t * Math.PI) * 1.1; const c = LUMI[(i + Math.floor(R() * 2)) % 6];
    if (i < 22) S.box('#15151c', x + .355, yy + .06, z, .72, .015, .015, { r: [0, 0, -Math.cos((t + .02) * Math.PI) * 1.1 * Math.PI / 15.6 * -1 * -1] });
    E.oct(c, x, yy - .04, z, .1, { k: 1.75 }); if (i % 2 === 0) A.quad(c, x, yy - .04, z + .02, .95, .95, { k: .26 }); }
}
export function luminaria(S, E, A, L, z) { // arco salentino di luci
  const y0 = 3.5, cen = 4.7;
  for (const s of [-1, 1]) { S.box('#e9e4d8', s * cen, y0 / 2, z, .12, y0, .12); S.box('#e9e4d8', s * (cen - .75), y0 / 2, z, .08, y0, .08);
    for (let i = 0; i < 12; i++) { const yy = .4 + i * .27; E.oct(LUMI[i % 2 ? 1 : 0], s * cen, yy, z + .09, .06, { k: 1.75 }); E.oct(LUMI[i % 2 ? 2 : 3], s * (cen - .75), yy, z + .09, .06, { k: 1.75 }); if (i % 4 === 1) for (let q = 0; q < 6; q++) E.oct(LUMI[5], s * (cen - .375) + Math.cos(q * 1.047) * .2, yy + Math.sin(q * 1.047) * .2, z + .09, .045, { k: 3 }); } }
  [[4.7, 0, 64], [3.95, 3, 54], [3.4, 5, 46]].forEach(([r, c0, n], k) => { S.tor('#e9e4d8', 0, y0, z, r, .035, Math.PI, { n: 40 });
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI; E.oct(LUMI[(c0 + (i % 2)) % 6], Math.cos(a) * r, y0 + Math.sin(a) * r, z + .09, .062, { k: 1.75 }); } });
  for (let m = 1; m < 12; m++) { const a = m / 12 * Math.PI, cx = Math.cos(a) * 4.32, cy = y0 + Math.sin(a) * 4.32, c = LUMI[m % 5];
    for (let q = 0; q < 8; q++) E.oct(c, cx + Math.cos(q * .785) * .25, cy + Math.sin(q * .785) * .25, z + .09, .05, { k: 1.75 }); E.oct(LUMI[5], cx, cy, z + .1, .09, { k: 1.75 }); if (m % 2) A.quad(c, cx, cy, z + .12, 1.8, 1.8, { k: .2 }); }
  for (let q = 0; q < 30; q++) { const a = q * .2094, r = q % 2 ? 1.05 : .72; E.oct(LUMI[q % 2 ? 1 : 4], Math.cos(a) * r, y0 + 5.5 + Math.sin(a) * r, z + .09, .06, { k: 1.75 }); }
  for (let q = 0; q < 12; q++) E.oct(LUMI[0], Math.cos(q * .5236) * .36, y0 + 5.5 + Math.sin(q * .5236) * .36, z + .09, .06, { k: 1.75 });
  S.tor('#e9e4d8', 0, y0 + 5.5, z, 1.05, .03, Math.PI * 2, { n: 24 }); S.tor('#e9e4d8', 0, y0 + 5.5, z, .55, .03, Math.PI * 2, { n: 18 });
  A.quad(C('#ffb36b'), 0, y0 + 4, z + .15, 9, 7, { k: .1 });
  L.push({ p: [0, 5, z + .5], c: C('#ffb08a'), i: 2.4, r: 3.2 });
}
export function palma(S, s, z, R) {
  const x = s * 6.0; S.cyl('#8a6a4a', x, .3, z, .5, .55, .5, { n: 10 }); let px = x;
  for (let i = 0; i < 9; i++) { px += s * -.03; S.cyl(i % 2 ? '#7a5a3c' : '#8f6d4a', px, .7 + i * .5, z, .14 - i * .004, .19 - i * .005, .52, { n: 7 }); }
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + R(); for (let k = 0; k < 4; k++) { const r = .3 + k * .52, dy = .35 + k * .28 - k * k * .16; S.box(k % 2 ? '#3f8a4c' : '#2f7440', px + Math.cos(a) * r, 5.1 + dy, z + Math.sin(a) * r, .62, .035, .34 - k * .055, { r: [0, -a, .55 - k * .42] }); } }
}
export function vespa(S, E, x, z, c, ry = .5) { const o = { r: [0, ry, 0] }, q = (dx, dz) => [x + dx * Math.cos(ry) + dz * Math.sin(ry), z - dx * Math.sin(ry) + dz * Math.cos(ry)];
  let [a, b] = q(-.45, 0); S.sph(c, a, .5, b, .3, { s: [1.25, .85, .75], r: [0, ry, 0] }); S.rbox('#3a2a22', a, .8, b, .62, .12, .3, .05, o); [a, b] = q(.1, 0); S.rbox(c, a, .32, b, .75, .07, .34, .03, o);
  [a, b] = q(.52, 0); S.rbox(c, a, .7, b, .09, .85, .4, .04, { r: [0, ry, .2] }); S.cyl('#22242a', a, 1.15, b, .03, .03, .55, { r: [Math.PI / 2, 0, ry] }); E.sph('#fff2cc', ...((([m, n]) => [m, 1.05, n])(q(.62, 0))), .085, { w: 8, k: .8 });
  for (const dx of [-.5, .62]) { [a, b] = q(dx, 0); S.cyl('#17171b', a, .2, b, .2, .2, .1, { n: 14, r: [Math.PI / 2, ry, 0] }); } }

export function palazzo(S, E, A, T, L, s, u0, w, R, z0, nb) {
  const X = 7.6, piani = 2 + (R() < .55 ? 1 : 0), H = 3.7 + piani * 3.1 + R() * .5, muro = MURI[Math.floor(R() * MURI.length)], pers = PERS[Math.floor(R() * PERS.length)], cor = '#f4ecda';
  const zc = u => z0 - u, fb = (Q, c, u, y, out, ww, hh, dd, o) => Q.box(c, s * (X - out + dd / 2 * 0), y, zc(u), dd, hh, ww, o);
  S.box(muro, s * (X + 2.5), H / 2, zc(u0 + w / 2), 5, H, w, { seg: 1.1 });
  fb(S, cor, u0 + w / 2, H + .1, .16, w + .1, .3, .6); fb(S, muro, u0 + w / 2, H + .45, -.1, w, .5, .25); fb(S, cor, u0 + w / 2, 3.85, .08, w, .2, .22); fb(S, '#b9a78a', u0 + w / 2, .45, .05, w, .7, .14);
  // piano terra
  if (R() < .72) { // negozio illuminato
    const seg = SEG.neg[nb], ww = w * .72, luce = C(['#ffc878', '#ffe0a8', '#bfe6ff'][Math.floor(R() * 3)]);
    fb(S, '#2b221c', u0 + w / 2, 1.55, .06, ww + .3, 2.75, .14); fb(E, luce, u0 + w / 2 - ww * .16, 1.55, .15, ww * .6, 2.2, .04, { k: 1.25 }); fb(E, luce, u0 + w / 2 + ww * .33, 1.35, .15, ww * .24, 2.5, .04, { k: .95 });
    for (let i = 0; i < 4; i++) fb(S, '#2b221c', u0 + w / 2 - ww * .46 + i * ww * .2, 1.55, .19, .06, 2.3, .05);
    for (let i = 0; i < 5; i++) fb(S, ['#c0392b', '#e0a526', '#2f7a3a', '#7a4a2c', '#d1477a'][i], u0 + w / 2 - ww * .4 + i * ww * .12, .62 + (i % 2) * .1, .24, .32, .35 + (i % 2) * .2, .12);
    const strisce = Math.round(ww / .45), tc = ['#c0392b', '#1f7a4d', '#2f5fa0', '#d98a1f'][Math.floor(R() * 4)];
    for (let r = 0; r < 3; r++) { fb(S, '#6b4226', u0 + w / 2 - ww * .16, 1.15 + r * .62, .2, ww * .58, .05, .1); for (let i = 0; i < 9; i++) fb(E, ['#b5522a', '#d98a1f', '#2f7a3a', '#a8321f', '#7a4a86', '#e8c07a'][(i * 5 + r * 3 + nb) % 6], u0 + w / 2 - ww * .42 + i * ww * .065, 1.33 + r * .62, .19, ww * .045, .22 + ((i + r) % 3) * .07, .04, { k: .5 }); }
    fb(E, '#7a4a22', u0 + w / 2 + ww * .33, 1.2, .18, ww * .15, 1.5, .03, { k: .5 });
    for (let i = 0; i < strisce; i++) S.box(i % 2 ? '#f7f1e2' : tc, s * (X - .75), 2.98, zc(u0 + w / 2 - ww / 2 + (i + .5) * ww / strisce), 1.45, .05, ww / strisce, { r: [0, 0, s * .32] });
    const bh = .62; T.quad('#ffffff', s * (X - .22), 3.5, zc(u0 + w / 2), bh * seg.a, bh, { r: [0, -s * Math.PI / 2, 0], uv: seg.uv, k: .85 });
    // insegna a bandiera, si legge correndo
    S.box('#20282c', s * (X - .5), 4.75, zc(u0 + .5), 1.1, .05, .05); const bw = Math.min(1.7, .6 * seg.a); T.quad('#ffffff', s * (X - .25 - bw / 2), 4.35, zc(u0 + .5) + .03, bw, bw / seg.a, { uv: seg.uv, k: .95 });
    A.quad(luce, s * (X - .9), 4.35, zc(u0 + .5) + .1, 2.6, 2, { k: .16 });
    L.push({ p: [s * (X - 1.3), 1.7, zc(u0 + w / 2)], c: luce, i: 1.5, r: 1.8 });
  } else { // portone ad arco
    const c = u0 + w / 2; fb(S, cor, c, 1.5, .08, 2.3, 3, .2); S.cyl(cor, s * (X - .08), 3, zc(c), 1.15, 1.15, .2, { n: 20, r: [0, 0, Math.PI / 2] }); fb(S, pers, c, 1.4, .16, 1.8, 2.8, .12); S.cyl(pers, s * (X - .16), 2.8, zc(c), .9, .9, .12, { n: 20, r: [0, 0, Math.PI / 2] });
    for (let i = 0; i < 6; i++) fb(S, '#1d2a24', c - .62 + (i % 3) * .62, .85 + Math.floor(i / 3) * 1.2, .24, .42, .95, .03); E.sph(CALDA, s * (X - .35), 3.35, zc(c + 1.5), .12, { w: 8, k: 1.75 }); A.quad(CALDA, s * (X - .4), 3.35, zc(c + 1.5) + .1, 1.5, 1.5, { k: .35 });
    L.push({ p: [s * (X - .5), 3.3, zc(c + 1.5)], c: CALDA, i: 1.6, r: 1.4 });
  }
  // finestre, persiane e balconi
  const nf = w > 6.5 ? 3 : 2;
  for (let p = 0; p < piani; p++) for (let i = 0; i < nf; i++) {
    const u = u0 + w * (i + .5) / nf, y = 5.35 + p * 3.1, accesa = R() < .66, bal = R() < .42; if (y + 1.2 > H) continue;
    fb(S, cor, u, y, .06, 1.35, 2.15, .16); if (accesa) { const c = C(['#ffbf66', '#ffd999', '#ff9f55', '#a9d8ff'][Math.floor(R() * 4)]); fb(E, c, u, y, .15, .95, 1.75, .04, { k: .95 }); L.push({ p: [s * (X - .7), y, zc(u)], c, i: .55, r: 1.1 }); } else fb(S, '#26324a', u, y, .15, .95, 1.75, .04);
    fb(S, cor, u, y, .18, .05, 1.75, .03); fb(S, cor, u, y + .2, .18, .95, .05, .03); for (const q of [-1, 1]) { fb(S, pers, u + q * .78, y, .2, .52, 1.8, .06); for (let k = 0; k < 3; k++) fb(S, '#1c2a26', u + q * .78, y - .55 + k * .55, .235, .4, .06, .02); }
    fb(S, cor, u, y + 1.18, .16, 1.6, .16, .34);
    if (bal) { fb(S, cor, u, y - 1.08, .45, 2.1, .14, .95); fb(S, '#20262b', u, y - .15, .9, 2.1, .05, .05); for (let k = 0; k <= 10; k++) fb(S, '#20262b', u - 1.02 + k * .204, y - .6, .9, .028, .9, .028);
      for (let k = 0; k < 4; k++) { S.cyl('#a8512f', s * (X - 1.02), y - .3, zc(u - .75 + k * .5), .11, .08, .2, { n: 7 }); S.sph('#3f8a4c', s * (X - 1.02), y - .12, zc(u - .75 + k * .5), .17, { w: 7 }); S.sph(['#e8447a', '#ff5a45', '#f5c451', '#e8447a'][k], s * (X - 1.1), y - .03, zc(u - .72 + k * .5), .085, { w: 6 }); }
      if (R() < .4) for (let k = 0; k < 4; k++) S.box(['#f3efe2', '#c0392b', '#3c6fae', '#f5c451'][k], s * (X - 1.0), y - .75, zc(u - .7 + k * .45), .02, .55, .34); }
  }
  if (R() < .6) { S.cyl('#c9cdd2', s * (X + 1), H + .9, zc(u0 + w * .3), .4, .4, .9, { n: 12 }); } S.box('#20262b', s * (X + .8), H + 1.3, zc(u0 + w * .7), .04, 2, .04); for (let k = 0; k < 4; k++) S.box('#20262b', s * (X + .8), H + 1.7 + k * .18, zc(u0 + w * .7), .8 - k * .12, .03, .03);
}
export function tavolino(S, E, L, x, z, c) { S.cyl('#6b4226', x, .92, z, .42, .42, .05, { n: 16 }); S.cyl('#20262b', x, .5, z, .04, .04, .8, { n: 6 }); S.cyl('#20262b', x, 1.6, z, .03, .03, 1.6, { n: 6 });
  for (let i = 0; i < 8; i++) S.add(new THREE.CylinderGeometry(.03, 1.25, .5, 1, 1, false, i * .785, .785), i % 2 ? '#f7f1e2' : c, x, 2.45, z); E.sph(CALDA, x, 1.02, z, .055, { w: 6, k: 1.75 }); S.cyl('#e0a526', x + .2, 1.03, z + .1, .05, .045, .16, { n: 8 }); S.sph('#fff6e0', x + .2, 1.12, z + .1, .055, { w: 7 });
  for (const a of [.6, 3.6]) { const cx = x + Math.cos(a) * .7, cz = z + Math.sin(a) * .7; S.box('#8a4b22', cx, .62, cz, .36, .05, .36); for (const q of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) S.box('#8a4b22', cx + q[0] * .15, .4, cz + q[1] * .15, .04, .45, .04); S.box('#8a4b22', cx + Math.cos(a) * .17, .85, cz + Math.sin(a) * .17, .06, .45, .3); } }
export function colonna(S, E, A, L, z) { // omaggio alla Colonna Romana del porto
  const x = -9.6; for (let i = 0; i < 4; i++) S.box('#d9cdb4', x, .16 + i * .28, z, 4.6 - i * .75, .28, 4.6 - i * .75); S.box('#e6dcc6', x, 1.75, z, 1.9, 1, 1.9);
  for (let i = 0; i < 8; i++) S.cyl(i % 2 ? '#efe6d2' : '#e4d9c0', x, 2.7 + i, z, .62 - i * .012, .64 - i * .012, 1, { n: 18 }); S.cyl('#f4ecda', x, 11, z, 1.05, .6, 1.1, { n: 12 }); for (let i = 0; i < 8; i++) S.sph('#f4ecda', x + Math.cos(i * .785) * .8, 11.1, z + Math.sin(i * .785) * .8, .24, { w: 7 }); S.box('#f4ecda', x, 11.7, z, 2, .25, 2);
  for (const q of [-1.9, 1.9]) { E.box(CALDA, x + 1.9, .5, z + q, .2, .12, .2, { k: 4 }); L.push({ p: [x + 2.1, .7, z + q * 1.1], c: CALDA, i: 5, r: 3.2 }); } L.push({ p: [x + 2.4, 7, z + 2], c: ORO, i: 1.6, r: 3 }); }

export const rif = { luce: bendy(new THREE.MeshBasicMaterial({ vertexColors: true }), { dim: .55 }), scritte: bendy(new THREE.MeshBasicMaterial({ map: mat.scritte.map, vertexColors: true, alphaTest: .35 }), { dim: .6 }) };
export function popas() { // la facciata in fondo alla via
  const S = new B(), E = new B(), A = new B(), T = new B(), W = new B(), L = [], v = '#14593a', vs = '#0d3f29', oro = '#d9a441', z = 0;
  S.box('#e9d9bb', 0, 6.2, -3, 34, 12.4, 6, { seg: 1.2 }); S.box('#f4ecda', 0, 12.5, -.1, 34, .4, .8); S.box('#f4ecda', 0, 5.75, .06, 34, .22, .3);
  S.box(v, 0, 2.3, .15, 13, 4.6, .3); S.box(vs, 0, 5.05, .32, 13.6, 1.05, .5); S.box(oro, 0, 5.62, .4, 13.9, .1, .75); S.box(oro, 0, 4.5, .4, 13.6, .07, .6);
  for (const x of [-6.4, -2.2, 2.2, 6.4]) { S.box(vs, x, 2.25, .36, .55, 4.4, .3); S.box(oro, x, 4.3, .4, .7, .16, .4); S.box(oro, x, .3, .4, .7, .2, .4); S.box(v, x, 2.3, .53, .3, 3.4, .04); }
  for (const s of [-1, 1]) { const x = s * 4.3; S.box(vs, x, .65, .34, 3.4, 1, .12); S.box(oro, x, .65, .41, 2.9, .04, .02); E.box('#ffb95e', x, 2.65, .33, 3.3, 2.7, .05, { k: .85 }); for (let i = 0; i < 4; i++) S.box(vs, x - 1.65 + i * 1.1, 2.65, .4, .09, 2.8, .08); S.box(vs, x, 3.3, .4, 3.4, .08, .08);
    // sagome: bottiglie e boccali in vetrina
    for (let i = 0; i < 9; i++) { const c = ['#1f7a4d', '#7a4a2c', '#c0392b', '#e0a526'][i % 4]; S.cyl(c, x - 1.4 + i * .35, 1.62, .46, .07, .07, .42, { n: 7 }); S.cyl(c, x - 1.4 + i * .35, 1.92, .46, .025, .04, .2, { n: 6 }); }
    for (const q of [-1, 1]) { const lx = x + q * 2.05; E.box(CALDA, lx, 3.75, .85, .2, .32, .2, { k: 4 }); S.box('#20262b', lx, 3.97, .85, .3, .08, .3); S.box('#20262b', lx, 3.54, .85, .28, .06, .28); S.box('#20262b', lx, 4.05, .6, .05, .05, .55); A.quad(CALDA, lx, 3.75, 1, 2.2, 2.2, { k: .4 }); L.push({ p: [lx, 3.7, 1.3], c: CALDA, i: 2.2, r: 2 }); }
    S.cyl('#8a4b22', s * 2.75, .65, 1.2, .38, .38, 1, { n: 16 }); S.sph('#8a4b22', s * 2.75, .65, 1.2, .46, { s: [1, .95, 1] }); for (const y of [.35, .95]) S.cyl('#3a3a40', s * 2.75, y, 1.2, .45, .45, .07, { n: 18 }); S.sph('#3f8a4c', s * 2.75, 1.45, 1.2, .42); S.sph('#57a35c', s * 2.75 + .15, 1.65, 1.3, .26); }
  E.box('#ffd08a', 0, 1.9, .3, 2.5, 3.5, .05, { k: .95 }); for (const s of [-1, 1]) { S.box(vs, s * 1.55, 1.9, .95, .12, 3.5, 1.25, { r: [0, s * .25, 0] }); S.box(oro, s * 1.5, 1.85, 1.35, .1, .5, .06); } S.box(vs, 0, 3.75, .4, 3, .25, .3); S.box('#c0392b', 0, .175, 2.4, 2.6, .03, 4.2);
  const p = SEG.popas, q = SEG.irish; T.quad('#ffffff', 0, 5.08, .6, .98 * p.a, .98, { uv: p.uv, k: 1.3 }); T.quad('#ffffff', 0, 8.3, .45, 1.9 * p.a, 1.9, { uv: p.uv, k: 1.5 }); T.quad('#ffffff', 0, 6.75, .45, .95 * q.a, .95, { uv: q.uv, k: 1.4 });
  S.box('#10241b', 0, 7.75, .2, 12.6, 4.1, .3); for (let i = 0; i < 74; i++) { const t = i / 74 * 33.4; let x, y; if (t < 12.6) { x = -6.3 + t; y = 9.8; } else if (t < 16.7) { x = 6.3; y = 9.8 - (t - 12.6); } else if (t < 29.3) { x = 6.3 - (t - 16.7); y = 5.7; } else { x = -6.3; y = 5.7 + (t - 29.3); } E.sph(i % 2 ? '#ffd23f' : '#38e07b', x, y, .42, .075, { w: 5, k: 1.75 }); }
  for (let i = 0; i < 3; i++) for (let h = 0; h < 2; h++) { const a = i * 2.094 + Math.PI / 2 + (h ? .42 : -.42); E.sph('#38e07b', -7.9 + Math.cos(a) * .52, 7.8 + Math.sin(a) * .52, .4, .34, { s: [1, 1, .25], k: 1.6 }); } E.box('#38e07b', -7.75, 7.0, .4, .1, 1.1, .08, { k: 1.6, r: [0, 0, .25] }); A.quad(C('#38e07b'), -7.9, 7.7, .6, 5, 5, { k: .3 });
  A.quad(C('#ffc85a'), 0, 8, .8, 19, 11, { k: .28 }); A.quad(CALDA, 0, 2, 1.2, 9, 7, { k: .3 }); T.quad('#ffffff', 2.05, 1.05, 2.6, .8, 1.15, { uv: SEG.menu.uv, r: [-.12, -.25, 0], k: 1.1 }); S.box('#7a4a2c', 2.05, 1.0, 2.56, .95, 1.35, .05, { r: [-.12, -.25, 0] });
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const x = s * (9 + i * 3.4); for (const y of [2.2, 8.2]) { S.box('#f4ecda', x, y, .05, 1.5, 2.4, .2); if (y > 5 || i) E.box('#ffbf66', x, y, .17, 1.05, 1.95, .05, { k: .9 }); for (const q2 of [-1, 1]) S.box('#2f6b4f', x + q2 * .9, y, .2, .6, 2, .07); } }
  { const e = SEG.via; T.quad('#ffffff', 7.25, 4.6, .3, 1.9, 1.9 / e.a, { uv: e.uv, k: 1.1 }); }
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) for (let i = 0; i <= 26; i++) { const t = i / 26; E.sph(LUMI[i % 6], s * (6.6 - t * 1.0), 9.6 - t * 3.6 - Math.sin(t * 3.14) * .9, .3 + t * (9 + k * 6), .075, { w: 6, k: 1.75 }); }
  L.push({ p: [0, 7, 3], c: C('#ffc85a'), i: 3.4, r: 4 }, { p: [0, 2, 3], c: CALDA, i: 3, r: 3 }, { p: [-5, 3, 3.5], c: CALDA, i: 2, r: 2.5 }, { p: [5, 3, 3.5], c: CALDA, i: 2, r: 2.5 }, { p: [-7.9, 7.5, 1.5], c: C('#38e07b'), i: 2, r: 1.6 });
  S.box('#b9ab97', 0, .08, 2.2, 34, .16, 4.4, { seg: 1 }); const g = new THREE.PlaneGeometry(34, 14, 26, 12), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6.4, uv.getY(i) * 2.4); W.add(g, '#8d86a0', 0, 0, 7, { r: [-Math.PI / 2, 0, 0] });
  return { S: S.build(L), E: E.build(), A: A.build(), T: T.build(), W: W.build(L) };
}

// ---- Ostacoli ----  y0..y1 altezza occupata, d mezza profondità
export const TIPI = {};
export function preparaOstacoli() {
  const def = (k, f, o) => { const S = new B(), E = new B(), A = new B(), T = new B(); f(S, E, A, T); TIPI[k] = Object.assign({ k, S: S.build(null, .06), E: E.build(), A: A.build(), T: T.build() }, o); };
  def('transenna', (S, E, A) => { for (const s of [-1, 1]) { S.rbox('#e8e4da', s * .8, .42, 0, .09, .84, .09, .03); S.rbox('#e8e4da', s * .8, .05, 0, .1, .1, .75, .03); E.sph('#ffb000', s * .8, .98, 0, .1, { w: 10, k: 1.75 }); A.quad(C('#ffb000'), s * .8, .98, .12, 1.3, 1.3, { k: .4 }); }
    for (const y of [.72, .38]) for (let i = 0; i < 7; i++) S.box(i % 2 ? '#fbf6ea' : '#e2382a', -.78 + i * .26, y, 0, .26, .24, .07); }, { y0: 0, y1: .86, d: .3, salta: true });
  def('casse', (S, E) => { [[-.45, 0], [.45, .1], [0, .05]].forEach(([x, z], i) => { const y = i === 2 ? .66 : .22; S.rbox(['#1f7a4d', '#c0392b', '#d98a1f'][i], x, y, z, .82, .42, .6, .04); S.box('#2a1c14', x, y + .17, z, .7, .1, .48); for (let q = 0; q < 8; q++) { S.cyl('#5a3a1e', x - .27 + (q % 4) * .18, y + .24, z - .12 + Math.floor(q / 4) * .24, .05, .06, .14, { n: 7 }); S.cyl('#f5c451', x - .27 + (q % 4) * .18, y + .32, z - .12 + Math.floor(q / 4) * .24, .035, .035, .03, { n: 7 }); } }); }, { y0: 0, y1: .92, d: .4, salta: true });
  def('mono', (S, E, A) => { for (const s of [-1, 1]) { const x = s * .42, z = s * .1; S.rbox('#2ec4b6', x, .2, z, .8, .09, .2, .03, { r: [0, .25 * s, .12] }); for (const q of [-.42, .42]) S.cyl('#17171b', x + q, .16, z - q * .25 * s, .15, .15, .07, { n: 16, r: [Math.PI / 2, .25 * s, 0] }); S.cap('#e8e4da', x + .3, .5, z, .035, .65, { r: [0, 0, .5] }); S.cap('#17171b', x + .1, .82, z, .03, .36, { r: [Math.PI / 2, 0, 0] }); E.sph('#ff3b3b', x - .48, .24, z + .06, .05, { w: 6, k: 3 }); } }, { y0: 0, y1: .8, d: .35, salta: true });
  def('ponte', (S, E, A, T) => { for (const s of [-1, 1]) { S.cyl('#d98a1f', s * 1.06, 1.35, 0, .06, .06, 2.7, { n: 8 }); S.box('#3a3a40', s * 1.06, .05, 0, .35, .1, .6); } S.box('#e8b04a', 0, 1.72, -.08, 2.16, .86, .12); T.quad('#ffffff', 0, 1.72, 0, 2.12, .78, { uv: SEG.lavori.uv, k: 1.15 }); S.cyl('#d98a1f', 0, 2.55, 0, .05, .05, 2.2, { n: 8, r: [0, 0, Math.PI / 2] }); for (const x of [-.8, 0, .8]) { E.sph('#ff5a2a', x, 2.68, 0, .1, { w: 8, k: 1.75 }); A.quad(C('#ff5a2a'), x, 2.68, .12, 1.2, 1.2, { k: .35 }); } }, { y0: 1.12, y1: 2.6, d: .28, scivola: true });
  const auto = c => (S, E, A) => { S.rbox(c, 0, .55, 0, 1.62, .52, 3.1, .2); S.rbox(c, 0, .98, .12, 1.36, .62, 1.75, .24); S.rbox('#141a2b', 0, 1.02, .12, 1.39, .36, 1.35, .1); S.rbox('#141a2b', 0, 1.02, .16, 1.12, .36, 1.8, .1); S.rbox(c, 0, 1.27, .12, 1.2, .08, 1.45, .04);
    for (const s of [-1, 1]) { for (const z of [-.98, .98]) { S.cyl('#17171b', s * .74, .3, z, .3, .3, .2, { n: 18, r: [0, 0, Math.PI / 2] }); S.cyl('#d9dce0', s * .85, .3, z, .15, .15, .02, { n: 12, r: [0, 0, Math.PI / 2] }); } E.sph('#ff2a2a', s * .58, .68, 1.5, .11, { w: 10, k: 2.6, s: [1, 1, .4] }); A.quad(C('#ff2a2a'), s * .58, .68, 1.62, 1, 1, { k: .3 }); S.sph('#fff6d8', s * .56, .68, -1.5, .14); S.sph(c, s * .92, .95, -.6, .1); }
    S.rbox('#d9dce0', 0, .38, 1.55, 1.5, .1, .1, .04); S.rbox('#f7f7f2', 0, .52, 1.56, .48, .13, .03, .01); };
  def('auto1', auto('#e05a47'), { y0: 0, y1: 1.4, d: 1.55, blocca: true }); def('auto2', auto('#7fc4b8'), { y0: 0, y1: 1.4, d: 1.55, blocca: true }); def('auto3', auto('#f3e3c3'), { y0: 0, y1: 1.4, d: 1.55, blocca: true });
  def('tre', (S, E, A) => { // il tre ruote della frutta, ti viene incontro
    S.rbox('#5aa9d6', 0, .95, .95, 1.25, 1.25, .95, .2); S.rbox('#141a2b', 0, 1.18, 1.36, 1.05, .5, .15, .06); S.rbox('#5aa9d6', 0, .5, 1.4, .5, .5, .3, .1); S.rbox('#e8e4da', 0, .5, -.65, 1.6, .1, 2.1, .03); for (const s of [-1, 1]) { S.box('#4a92bd', s * .78, .78, -.65, .06, .5, 2.1); S.cyl('#17171b', s * .68, .27, -1, .27, .27, .18, { n: 16, r: [0, 0, Math.PI / 2] }); E.sph('#fff0c0', s * .44, .72, 1.46, .13, { w: 10, k: 4 }); A.quad(C('#ffe6a8'), s * .44, .72, 1.6, 2.4, 2.4, { k: .55 }); } S.box('#4a92bd', 0, .78, -1.7, 1.6, .5, .06); S.cyl('#17171b', 0, .24, 1.35, .24, .24, .14, { n: 16, r: [0, 0, Math.PI / 2] });
    for (let i = 0; i < 22; i++) S.sph(['#ff8a1f', '#e2382a', '#7fc241', '#ffd23f'][i % 4], -.55 + (i % 5) * .27, 1.0 + (i % 3) * .1, -1.45 + Math.floor(i / 5) * .4, .17, { w: 8 }); }, { y0: 0, y1: 1.6, d: 1.45, blocca: true, corre: 5 });
  def('gabbiano', (S) => { S.sph('#f7f5ee', 0, 0, 0, .26, { s: [.8, .8, 1.6] }); S.sph('#f7f5ee', 0, .16, .4, .17); S.cap('#ffae1f', 0, .13, .6, .04, .12, { r: [Math.PI / 2, 0, 0] }); for (const s of [-1, 1]) S.sph('#17171b', s * .1, .22, .5, .03, { w: 6 }); S.box('#dcdcd6', 0, .02, -.5, .3, .05, .3); S.sph('#d99a3c', 0, -.02, .74, .1, { s: [1.3, .7, 1] }); S.sph('#7a3a1e', 0, -.05, .74, .09, { s: [1.4, .35, 1.1] }); }, { y0: 1.12, y1: 2.0, d: .4, scivola: true, vola: true });
  def('ala', (S) => { S.box('#c9ced4', .38, 0, 0, .7, .04, .34); S.box('#8f979f', .82, 0, -.04, .3, .035, .24); S.box('#2a2d33', 1.02, 0, -.06, .16, .03, .16); }, {});
  // oggetti da prendere
  const p = new B(); p.cyl('#d98b3a', 0, -.13, 0, .27, .23, .12, { n: 20 }); p.cyl('#6b2f18', 0, -.035, 0, .29, .29, .09, { n: 20 }); p.cyl('#ffc928', 0, .025, 0, .3, .3, .03, { n: 4 }); p.cyl('#5fc24a', 0, .055, 0, .31, .3, .035, { n: 12 }); p.cyl('#e2382a', 0, .085, 0, .26, .26, .035, { n: 16 }); p.sph('#e79a45', 0, .1, 0, .28, { w: 20, t: Math.PI / 2, s: [1, .8, 1] }); for (let i = 0; i < 12; i++) { const a = i * 2.4, r = Math.sqrt(i / 12) * .2; p.sph('#fff0c8', Math.cos(a) * r, .1 + Math.sqrt(.078 - r * r) * .8, Math.sin(a) * r, .02, { w: 5 }); }
  TIPI.panino = p.build(null, .42);
  def('calamita', (S, E, A) => { S.tor('#e2382a', 0, 0, 0, .28, .1, Math.PI, { n: 18, r: [0, 0, Math.PI] }); for (const s of [-1, 1]) { S.cyl('#e2382a', s * .28, .1, 0, .1, .1, .2); S.cyl('#f2f4f7', s * .28, .27, 0, .1, .1, .15); } A.quad(C('#ff5a7a'), 0, 0, -.2, 2.2, 2.2, { k: .6 }); }, { potere: 'calamita' });
  def('peperoncino', (S, E, A) => { for (let i = 0; i < 7; i++) S.sph('#ff3520', Math.sin(i * .35) * .16 - .06, .25 - i * .11, 0, .13 - i * .015); S.cyl('#3f8a4c', -.06, .4, 0, .04, .1, .1, { n: 8 }); S.cap('#3f8a4c', -.02, .5, 0, .025, .1, { r: [0, 0, -.5] }); A.quad(C('#ff9a2a'), 0, .05, -.2, 2.4, 2.4, { k: .75 }); }, { potere: 'peperoncino' });
}
export function creaOstacolo(k) {
  const t = TIPI[k], o = new THREE.Group(); const m = (g, mm, ord = 0) => { if (!g.index.count) return; const x = new THREE.Mesh(g, mm); x.renderOrder = ord; x.frustumCulled = false; o.add(x); return x; };
  m(t.S, mat.lucido).castShadow = true; m(t.E, mat.luce); m(t.T, mat.scritte); m(t.A, mat.alone, 5);
  if (!t.vola && !t.potere) { const r = m(t.S, mat.lucidoR); r.scale.y = -1; const e = m(t.E, rif.luce); if (e) e.scale.y = -1; }
  if (t.vola) o.userData.ali = [-1, 1].map(s => { const a = new THREE.Mesh(TIPI.ala.S, mat.lucido); a.castShadow = true; a.position.set(s * .1, .08, 0); a.scale.x = s; o.add(a); return a; });
  return o;
}

