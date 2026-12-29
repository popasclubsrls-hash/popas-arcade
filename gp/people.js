// Lo staff del Popa's in versione pupazzetto 3D
import * as THREE from 'three';
import { B, mat, insegna } from './gfx.js';

export const STAFF = [
  { k: 'alessia', nome: 'Alessia', che: 'La regina dei panini', pelle: '#f0b48c', cap: '#4a2a1a', giacca: '#f7f3ea', gamba: '#2a2730', scarpa: '#c0392b', w: 1, h: 1 },
  { k: 'kris', nome: 'Kris', che: 'Il forzuto delle padelle', pelle: '#dfa078', cap: '#2a1a12', giacca: '#f7f3ea', gamba: '#23222a', scarpa: '#1b1b20', w: 1.2, h: 1.06 },
  { k: 'alessandro', nome: 'Alessandro', che: 'Cucina e barre rap', pelle: '#f2bf98', cap: '#4a2f1e', giacca: '#f7f3ea', gamba: '#35609c', scarpa: '#f2f2f2', w: .88, h: 1 },
  { k: 'silvia', nome: 'Silvia', che: "L'acuto che rompe i bicchieri", pelle: '#f6c7a2', cap: '#f0c04a', giacca: '#26242c', gamba: '#1f6b45', scarpa: '#f2f2f2', w: .94, h: .98 },
  { k: 'aldo', nome: 'Aldo', che: '«Lo conosco io»', pelle: '#e8ae84', cap: '#443122', giacca: '#1d1c22', gamba: '#3a66a5', scarpa: '#f2f2f2', w: 1.04, h: 1.03 }
];
const cache = {};
let retro;
// Una ciocca liscia che parte dalla sommità e scende: a = direzione (0 = fronte), da/fino = gradi dall'alto, w = larghezza
function ciocca(a, da, fino, R, w, giro = 0, sp = .022) {
  const N = 9, K = 5, p = [], ix = [], rad = Math.PI / 180;
  for (let i = 0; i <= N; i++) { const t = i / N, f = (da + (fino - da) * t) * rad, b = a + giro * t * t, oltre = Math.max(0, f - Math.PI / 2), g = Math.min(f, Math.PI / 2), r = R * Math.sin(g) - oltre * .035, y = R * Math.cos(g) - oltre * R * 1.05, prof = Math.min(1, .55 + t * 1.6) * Math.sqrt(Math.max(.02, 1 - Math.pow(t, 5)));
    for (let k = 0; k <= K; k++) { const q = k / K * 2 - 1, l = q * w * prof, su = (1 - q * q) * sp * prof + .004, rr = r + su * Math.sin(g), yy = y + su * Math.cos(g); p.push(Math.sin(b) * rr + Math.cos(b) * l, yy, Math.cos(b) * rr - Math.sin(b) * l); } }
  for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const o = i * (K + 1) + k; ix.push(o, o + K + 1, o + 1, o + 1, o + K + 1, o + K + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function pezzi(d) {
  if (cache[d.k]) return cache[d.k];
  retro = retro || { v: insegna("POPA'S", { fg: '#14593a', h: 96, pad: .2 }), o: insegna("POPA'S", { fg: '#f5c451', h: 96, pad: .2 }) };
  const P = {}, n = k => (P[k] = new B()), cuoco = ['alessia', 'kris', 'alessandro'].includes(d.k);
  // busto (origine al bacino)
  let b = n('busto');
  b.add(new THREE.LatheGeometry([[0, -.06], [.235, -.05], [.25, .02], [.235, .16], [.265, .34], [.25, .46], [.17, .55], [.09, .59], [0, .6]].map(a => new THREE.Vector2(...a)), 24), d.giacca, 0, 0, 0, { s: [d.w, 1, d.w * .82] });
  b.cyl(d.pelle, 0, .6, 0, .085, .09, .12);
  if (cuoco) {
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.sph('#c8942b', s * .075 * d.w, .14 + i * .12, .205 * d.w + (i === 1 ? .012 : 0), .02, { w: 8 });
    b.tor('#c0392b', 0, .565, 0, .125, .045, Math.PI * 2, { r: [Math.PI / 2 - .12, 0, 0], s: [1.05, .95, 1] }); b.sph('#c0392b', 0, .52, .15, .05); b.cap('#c0392b', .03, .46, .19, .026, .06, { r: [.2, 0, .3] });
    b.cyl('#14593a', 0, .02, 0, .262 * d.w, .262 * d.w, .06, { n: 24, s: [1, 1, .82] });
  }
  if (d.k === 'silvia') { // grembiule verde
    b.add(new THREE.CylinderGeometry(.262, .285, .3, 20, 1, true, -1.25, 2.5), '#1f7a4d', 0, .1, 0, { s: [d.w, 1, d.w * .84] });
    b.add(new THREE.CylinderGeometry(.262, .262, .2, 16, 1, true, -.6, 1.2), '#1f7a4d', 0, .33, 0, { s: [d.w, 1, d.w * .9] });
    b.cyl('#1f7a4d', 0, .2, 0, .25 * d.w, .25 * d.w, .045, { n: 24, s: [1, 1, .84] });
    for (const s of [-1, 1]) b.sph('#2a9460', s * .07, .2, -.225, .055, { s: [1.3, .75, .5] });
  }
  if (d.k === 'aldo') { b.tor('#ffcf4a', 0, .5, .035, .15, .014, Math.PI * 2, { r: [1.15, 0, 0] }); b.sph('#ffcf4a', 0, .43, .2, .03); b.cyl('#6b4226', 0, .0, 0, .255 * d.w, .255 * d.w, .055, { n: 24, s: [1, 1, .82] }); }
  const sc = new B(), r = cuoco ? retro.v : retro.o;
  sc.add(new THREE.CylinderGeometry(.262, .262, .13, 14, 1, true, Math.PI - .75, 1.5), '#ffffff', 0, .37, 0, { s: [d.w, 1, d.w * .84], uv: r.uv });
  P.scritta = sc;
  // testa (origine al collo)
  b = n('testa'); const T = .3;
  b.sph(d.pelle, 0, .27, 0, T, { w: 24, s: [1, 1.02, .95] });
  for (const s of [-1, 1]) {
    b.sph(d.pelle, s * .3, .25, -.01, .065, { s: [.6, 1, .9] });
    b.sph('#ffffff', s * .108, .3, .243, .062, { s: [.95, 1.25, .55] }); if (d.k === 'silvia') { b.sph('#1f5c3a', s * .103, .297, .266, .049, { w: 14, s: [1, 1.24, .5] }); b.sph('#3fc777', s * .103, .295, .27, .043, { w: 14, s: [1, 1.24, .5] }); b.sph('#101a12', s * .103, .299, .281, .023, { w: 12, s: [1, 1.25, .5] }); } else b.sph('#1c1410', s * .103, .297, .27, .04, { s: [1, 1.3, .5] }); b.sph('#ffffff', s * .103 + .013, .32, .292, .0125, { w: 6 });
    b.cap(d.k === 'silvia' ? '#b98a2e' : d.cap, s * .11, .405, .245, d.k === 'kris' ? .021 : .014, .075, { r: [.25, s * .3, Math.PI / 2 + s * -.12] });
    b.sph('#ff8f7a', s * .175, .195, .21, .045, { s: [1, .65, .4] });
  }
  b.sph(d.pelle, 0, .235, .295, .042, { s: [1, .95, .9] });
  b.add(new THREE.TorusGeometry(.075, .014, 6, 14, Math.PI * .9), '#7a2b22', 0, .175, .262, { r: [-.15, 0, Math.PI * 1.05] });
  const C = d.cap;
if (d.k === 'alessandro') { // cortissimi: un velo di capelli aderente, con l'attaccatura netta
    b.sph(C, 0, .283, -.012, .306, { w: 28, t: Math.PI * .5, r: [-.42, 0, 0], s: [1, 1.03, .97] }); b.sph(C, 0, .27, -.03, .3, { w: 24, t: Math.PI * .5, r: [-1.15, 0, 0], s: [.985, 1, 1] });
    for (const q of [-1, 1]) b.cap(C, q * .287, .3, .055, .02, .07);
  } else if (d.k !== 'kris') b.sph(C, 0, .29, -.022, d.k === 'aldo' ? .312 : .322, { w: 24, t: Math.PI * .52, r: [-.5, 0, 0] });
  if (d.k === 'alessia') {
    b.sph(C, 0, .2, -.14, .24, { s: [1.12, 1.05, .8] }); for (const s of [-1, 1]) b.cap(C, s * .285, .17, .05, .05, .16, { r: [0, 0, s * .1] });
    b.cyl('#ffffff', 0, .56, -.05, .235, .225, .15, { n: 24, r: [-.14, 0, 0] }); b.sph('#ffffff', 0, .7, -.07, .2);
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; b.sph('#fbf8f0', Math.cos(a) * .165, .68, -.07 + Math.sin(a) * .165, .125); }
  }
  if (d.k === 'kris') {
    b.sph('#c0392b', 0, .29, -.015, .325, { w: 24, t: Math.PI * .5, r: [-.34, 0, 0] }); b.tor('#a32a1e', 0, .345, -.015, .312, .03, Math.PI * 2, { r: [Math.PI / 2 - .32, 0, 0] });
    b.sph('#a32a1e', 0, .24, -.34, .055); for (const s of [-1, 1]) b.cap('#c0392b', s * .06, .13, -.37, .032, .14, { r: [-.25, 0, s * .35] });
    b.sph(C, 0, .085, .2, .13, { s: [1, .85, .8] }); b.cap(C, 0, .2, .285, .022, .11, { r: [0, 0, Math.PI / 2] }); for (const s of [-1, 1]) b.cap(C, s * .085, .15, .26, .02, .06);
    b.cap('#c4574a', 0, .155, .298, .013, .06, { r: [0, 0, Math.PI / 2] });
    for (let i = 0; i < 9; i++) b.sph('#ffffff', Math.sin(i * 2.4) * .22, .45 + Math.cos(i * 1.7) * .08, -.02 + Math.cos(i * 2.4) * .22, .022, { w: 6 });
  }
  if (d.k === 'alessandro') {
    for (const s of [-1, 1]) { const X = s * .118, z = q => .3 - Math.abs(q) * .24; for (const h of [-1, 1]) { b.cap('#15151a', X, .3 + h * .073, .297, .0155, .15, { r: [0, s * .22, Math.PI / 2] }); b.cap('#15151a', X + h * .086, .3, .297 - h * s * .019, .0155, .125, { r: [0, s * .22, 0] }); } b.cap('#15151a', s * .255, .305, .15, .011, .2, { r: [Math.PI / 2, 0, 0] }); }
    b.cap('#15151a', 0, .31, .315, .011, .04, { r: [0, 0, Math.PI / 2] });
  }
  if (d.k === 'silvia') {
    for (const s of [-1, 1]) { b.cap(C, s * .275, .16, .04, .058, .2, { r: [0, 0, s * .12] }); b.cap(C, s * .14, .53, .15, .07, .13, { r: [.7, 0, s * 1.05] }); }
    b.tor('#e8543f', 0, .33, -.02, .325, .022, Math.PI, { r: [.35, 0, 0] }); b.sph('#e8543f', 0, .42, -.31, .055);
  }
  if (d.k === 'aldo') { // lisci, a caschetto anni 90: frangia sulla fronte, orecchie coperte, più lunghi sulla nuca
    const ton = ['#4f3a28', '#443122', '#5a432e', '#4b3626', '#8f7048', '#443122', '#604a33', '#a5855a'], put = (g, c) => b.add(g, c, 0, .285, -.02);
    for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283 + .1, dav = Math.cos(a), lat = Math.abs(Math.sin(a)); put(ciocca(a, 6, dav > .55 ? 58 : dav > -.2 ? 96 + lat * 10 : 126, .318, .078, 0), ton[(i * 3) % 4]); }
    for (let i = 0; i < 9; i++) { const u = i / 8 * 2 - 1; put(ciocca(u * .74, 2, 69 + (i % 3) * 3 + Math.abs(u) * 7, .336, .05, .13), ton[(i * 3 + 1) % 8]); }
    for (const q of [-1, 1]) for (let i = 0; i < 5; i++) put(ciocca(q * (.98 + i * .23), 4, 104 + i * 4 - (i === 0 ? 10 : 0), .338, .05, q * -.06), ton[(i * 3 + (q > 0 ? 2 : 4)) % 8]);
    for (let i = 0; i < 8; i++) put(ciocca(Math.PI + (i - 3.5) * .27, 4, 130 + (i % 2) * 7, .334, .055, 0), ton[(i * 5 + 2) % 8]);
  }
  b = n('coda'); // coda di capelli che ondeggia
  if (d.k === 'silvia') { b.sph(C, 0, -.02, -.04, .085); b.cap(C, 0, -.16, -.09, .085, .17, { r: [.25, 0, 0] }); b.cap(C, 0, -.32, -.11, .055, .1, { r: [-.1, 0, 0] }); } else b.sph(C, 0, 0, .1, .01, { w: 5 });
  const man = d.k === 'silvia' || d.k === 'aldo', wA = d.k === 'kris' ? 1.35 : d.k === 'alessandro' ? .88 : 1;
  b = n('braccio'); b.sph(d.giacca, 0, 0, 0, .092 * wA); b.cap(d.giacca, 0, -.09, 0, .078 * wA, .12); if (man) b.cap(d.pelle, 0, -.17, 0, .058 * wA, .08);
  b = n('avam'); b.cap(man ? d.pelle : d.giacca, 0, -.09, 0, (man ? .056 : .07) * wA, .12); if (!man) b.tor('#e3dccb', 0, -.17, 0, .058 * wA, .018, Math.PI * 2, { r: [Math.PI / 2, 0, 0], n: 14 });
  b.sph(d.pelle, 0, -.235, 0, .073 * wA, { s: [.95, 1.1, .95] }); b.sph(d.pelle, 0, -.215, .058, .028 * wA);
  b = n('coscia'); b.cap(d.gamba, 0, -.12, 0, .105 * (d.w * .5 + .5), .16);
  b = n('stinco'); b.cap(d.gamba, 0, -.12, 0, .086 * (d.w * .5 + .5), .17); b.rbox(d.scarpa, 0, -.265, .045, .15, .11, .27, .05); b.rbox('#f7f4ec', 0, -.312, .045, .158, .035, .285, .016);
  const out = {}; for (const k in P) out[k] = P[k].build(null, .1);
  return (cache[d.k] = out);
}

export function persona(chiave, specchio) {
  const d = STAFF.find(s => s.k === chiave), g = pezzi(d), m = specchio ? mat.lucidoR : mat.lucido;
  const root = new THREE.Group(), corpo = new THREE.Group(), j = {}; root.add(corpo);
  const mk = (geo, pad, x, y, z, mm) => { const o = new THREE.Mesh(geo, mm || m); o.position.set(x, y, z); o.castShadow = !specchio; o.receiveShadow = false; o.frustumCulled = false; pad.add(o); return o; };
  j.busto = mk(g.busto, corpo, 0, .64, 0); mk(g.scritta, j.busto, 0, 0, 0, mat.scritte).castShadow = false;
  j.testa = mk(g.testa, j.busto, 0, .62, 0); j.coda = mk(g.coda, j.testa, 0, .42, -.31);
  j.b = [-1, 1].map(s => mk(g.braccio, j.busto, s * (.265 * d.w + .03), .47, 0)); j.a = j.b.map(o => mk(g.avam, o, 0, -.21, 0));
  j.c = [-1, 1].map(s => mk(g.coscia, corpo, s * .115 * d.w, .62, 0)); j.s = j.c.map(o => mk(g.stinco, o, 0, -.27, 0));
  const S = 1.08 * d.h; root.scale.set(S, S, S);
  const cur = {}, base = { y: 0, lean: 0, roll: 0, spin: 0, tw: 0, hx: 0, hy: 0, hz: 0, b0x: 0, b1x: 0, b0z: -.14, b1z: .14, a0: -.35, a1: -.35, c0: 0, c1: 0, s0: 0, s1: 0, cz: 0, coda: 0 };
  return { root, d, S,
    posa(p, k = 1) {
      for (const q in base) { const v = p[q] ?? base[q]; cur[q] = cur[q] === undefined ? v : cur[q] + (v - cur[q]) * k; }
      corpo.position.y = cur.y; corpo.rotation.set(cur.lean, 0, cur.roll); j.busto.rotation.set(0, cur.tw, 0); j.testa.rotation.set(cur.hx, cur.hy - cur.tw * .7, cur.hz); j.coda.rotation.set(cur.coda, 0, -cur.tw);
      j.b[0].rotation.set(cur.b0x, 0, cur.b0z); j.b[1].rotation.set(cur.b1x, 0, cur.b1z); j.a[0].rotation.x = cur.a0; j.a[1].rotation.x = cur.a1;
      j.c[0].rotation.set(cur.c0, 0, -cur.cz); j.c[1].rotation.set(cur.c1, 0, cur.cz); j.s[0].rotation.x = cur.s0; j.s[1].rotation.x = cur.s1;
    }, cur };
}
// Pose: il personaggio guarda verso +z, braccia e gambe in avanti = rotazione x negativa
export const POSE = {
  corri(f, v = 1) { const s = Math.sin(f), c = Math.cos(f); return { y: Math.abs(c) * .09, lean: .2 + .06 * v, tw: s * .24, roll: s * .03, c0: -s * .95 - .22, c1: s * .95 - .22, s0: Math.max(0, .25 + c * 1.15) , s1: Math.max(0, .25 - c * 1.15), b0x: s * 1.05, b1x: -s * 1.05, a0: -1.45, a1: -1.45, b0z: -.22, b1z: .22, hx: -.14, coda: .5 + Math.abs(c) * .35 }; },
  salta(t) { return { y: 0, lean: .12, c0: -1.35, c1: .35, s0: 1.5, s1: .9, b0x: -2.5, b1x: -2.2, b0z: -.5, b1z: .5, a0: -.4, a1: -.4, hx: -.2, coda: -.6 }; },
  scivola() { return { y: -.42, lean: -1.02, c0: -.62, c1: -.38, s0: .05, s1: .75, b0x: .7, b1x: -1.6, b0z: -.5, b1z: .5, a0: -.3, a1: -.7, hx: .75, coda: .9 }; },
  fermo(t) { const s = Math.sin(t * 2.1); return { y: s * .012, tw: Math.sin(t * .9) * .09, hx: -.03 + s * .02, hy: Math.sin(t * .7) * .22, hz: Math.sin(t * .9) * .05, b0x: .05, b1x: -.1, b0z: -.2 - s * .03, b1z: .2 + s * .03, a0: -.3, a1: -.3, cz: .06, coda: .1 }; },
  saluta(t) { return Object.assign(POSE.fermo(t), { b1x: -.25, b1z: 2.55 + Math.sin(t * 9) * .22, a1: -.3, hz: -.12, hy: 0 }); },
  festa(t) { const s = Math.abs(Math.sin(t * 5)); return { y: s * .3, lean: -.05, b0x: -.15, b1x: -.15, b0z: -2.6 + Math.sin(t * 10) * .2, b1z: 2.6 - Math.sin(t * 10) * .2, a0: -.3, a1: -.3, c0: -s * .5, c1: -s * .5, s0: s, s1: s, hx: -.2, cz: .1, coda: s }; },
  guida(v, t) { return { y: -.3, lean: -.12, tw: -v * .12, roll: v * .1, hx: .06, hy: -v * .35, hz: v * .12, c0: -1.42, c1: -1.42, s0: .95, s1: .95, cz: .16, b0x: -1.12 - v * .3, b1x: -1.12 + v * .3, b0z: .16, b1z: -.16, a0: -.42, a1: -.42, coda: .5 + Math.sin(t * 9) * .15 }; },
  cade() { return { y: -.32, lean: -1.45, b0z: -1.5, b1z: 1.5, c0: -.6, c1: -.2, s0: .3, s1: .7, hx: .3 }; }
};
