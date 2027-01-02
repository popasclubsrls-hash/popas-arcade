// Materiali, costruttore di geometrie e insegne condivisi da tutto il gioco
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Il mondo si curva in lontananza: ogni materiale passa da bendy()
export const bend = { value: new THREE.Vector2(0, .0006) };
const PV = THREE.ShaderChunk.project_vertex.replace('gl_Position =',
  'float bz = mvPosition.z * mvPosition.z; mvPosition.x += bz * uBend.x; mvPosition.y -= bz * uBend.y;\ngl_Position =');
export function bendy(mat, o = {}) {
  mat.onBeforeCompile = s => {
    s.uniforms.uBend = bend;
    s.vertexShader = 'uniform vec2 uBend;\n' + (o.bake ? 'attribute vec3 bake; varying vec3 vBake;\n' : '') + (o.road ? 'varying vec3 vW;\n' : '') +
      s.vertexShader.replace('#include <project_vertex>', PV + (o.bake ? '\nvBake = bake;' : '') + (o.road ? '\nvW = (modelMatrix * vec4(transformed, 1.)).xyz;' : ''));
    if (o.bake) s.fragmentShader = 'varying vec3 vBake;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>',
      '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vBake * diffuseColor.rgb;');
    if (o.road) s.fragmentShader = `varying vec3 vW;
      float hs(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hs(i), hs(i+vec2(1,0)), f.x), mix(hs(i+vec2(0,1)), hs(i+vec2(1,1)), f.x), f.y); }
      ` + s.fragmentShader.replace('#include <opaque_fragment>', `
      float pz = ns(vW.xz * vec2(.55, .32)) * .65 + ns(vW.xz * vec2(1.7, 1.1)) * .35;
      float pud = smoothstep(.50, .60, pz);
      float graz = pow(1. - clamp(normalize(vViewPosition).y * .0 + abs(dot(normalize(vViewPosition), normalize(vNormal))), 0., 1.), 2.);
      diffuseColor.a = mix(mix(.90, .66, graz), mix(.52, .30, graz), pud);
      outgoingLight *= mix(1., .62, pud);
      #include <opaque_fragment>`);
    if (o.dim) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight *= ' + o.dim.toFixed(2) + ';\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => JSON.stringify(o);
  return mat;
}

const M4 = new THREE.Matrix4(), N3 = new THREE.Matrix3(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), EU = new THREE.Euler();
const col = c => c instanceof THREE.Color ? c : new THREE.Color(c);
const cacheG = new Map();
const G = (k, f) => { if (!cacheG.has(k)) cacheG.set(k, f()); return cacheG.get(k); };

// Accumula tanti pezzi colorati in un'unica geometria (poche chiamate di disegno)
export class B {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; }
  add(g, color, x = 0, y = 0, z = 0, o = {}) {
    if (B.lite && !this.intero) { // versione da lontano: via ringhiere, vasi, stecche delle persiane
      if (!g.boundingBox) g.computeBoundingBox(); const q = g.boundingBox, e = o.s || [1, 1, 1], m = [(q.max.x - q.min.x) * e[0], (q.max.y - q.min.y) * e[1], (q.max.z - q.min.z) * e[2]].sort((a, b) => b - a); if (m[0] < .7 || m[1] < .13) return this; }
    const c = col(color), k = o.k || 1, base = this.p.length / 3, pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
    const s = o.s || [1, 1, 1], r = o.r || [0, 0, 0];
    M4.compose(V.set(x, y, z), Q.setFromEuler(EU.set(r[0], r[1], r[2])), new THREE.Vector3(s[0], s[1], s[2])); N3.getNormalMatrix(M4);
    for (let i = 0; i < pa.count; i++) {
      V.fromBufferAttribute(pa, i).applyMatrix4(M4); this.p.push(V.x, V.y, V.z);
      V.fromBufferAttribute(na, i).applyMatrix3(N3).normalize(); this.n.push(V.x, V.y, V.z);
      this.c.push(c.r * k, c.g * k, c.b * k);
      if (o.uv && ua) this.u.push(o.uv[0] + ua.getX(i) * o.uv[2], o.uv[1] + ua.getY(i) * o.uv[3]); else this.u.push(ua ? ua.getX(i) : 0, ua ? ua.getY(i) : 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(base + g.index.getX(i)); else for (let i = 0; i < pa.count; i++) this.i.push(base + i);
    return this;
  }
  box(color, x, y, z, w, h, d, o) { return this.add(G('b' + (o && o.seg || 0) + (o && o.seg ? [w, h, d].map(v => Math.round(v)).join() : ''), () => o && o.seg
    ? new THREE.BoxGeometry(1, 1, 1, Math.min(12, Math.max(1, Math.round(w / o.seg))), Math.min(12, Math.max(1, Math.round(h / o.seg))), Math.min(24, Math.max(1, Math.round(d / o.seg)))) : new THREE.BoxGeometry(1, 1, 1)), color, x, y, z, Object.assign({}, o, { s: [w, h, d] })); }
  rbox(color, x, y, z, w, h, d, r = .08, o) { return this.add(G('r' + [w, h, d, r], () => new RoundedBoxGeometry(w, h, d, Math.max(w, h, d) < 1 ? 1 : 2, r)), color, x, y, z, o); }
  cyl(color, x, y, z, r1, r2, h, o = {}) { return this.add(G('c' + [r1, r2, h, o.n || 12, o.a || 0], () => new THREE.CylinderGeometry(r1, r2, h, o.n || 12, 1, false, 0, o.a || Math.PI * 2)), color, x, y, z, o); }
  sph(color, x, y, z, r, o = {}) { if (!o.w && !o.t && r < .09) o = Object.assign({ w: 8 }, o); return this.add(G('s' + [r, o.w || 14, o.t || 0], () => new THREE.SphereGeometry(r, o.w || 14, Math.round((o.w || 14) * .75), 0, Math.PI * 2, 0, o.t || Math.PI)), color, x, y, z, o); }
  cap(color, x, y, z, r, l, o = {}) { return this.add(G('k' + [r, l], () => new THREE.CapsuleGeometry(r, l, r < .04 ? 2 : 4, r < .04 ? 6 : 12)), color, x, y, z, o); }
  tor(color, x, y, z, R, r, a = Math.PI * 2, o = {}) { return this.add(G('t' + [R, r, a, o.n || 24], () => new THREE.TorusGeometry(R, r, r < .04 ? 4 : 6, o.n || 24, a)), color, x, y, z, o); }
  oct(color, x, y, z, r, o = {}) { return this.add(G('o' + r, () => new THREE.OctahedronGeometry(r, 0)), color, x, y, z, o); }
  quad(color, x, y, z, w, h, o = {}) { return this.add(G('q', () => new THREE.PlaneGeometry(1, 1)), color, x, y, z, Object.assign({}, o, { s: [w, h, 1] })); }
  // luci = [{p:[x,y,z], c:Color, i:forza, r:raggio}] : luce "cotta" nei vertici, gratis per il telefono
  build(luci, costante = 0) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setIndex(this.i);
    const bk = new Float32Array(this.p.length).fill(costante);
    if (luci) for (let i = 0; i < this.p.length; i += 3) for (const l of luci) {
      const dx = l.p[0] - this.p[i], dy = l.p[1] - this.p[i + 1], dz = l.p[2] - this.p[i + 2], d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2) + .001;
      const nd = Math.max(0, (dx * this.n[i] + dy * this.n[i + 1] + dz * this.n[i + 2]) / d * .8 + .2), a = l.i * nd / (1 + d2 / (l.r * l.r)) * Math.max(0, 1 - d / (l.r * 5));
      bk[i] += l.c.r * a; bk[i + 1] += l.c.g * a; bk[i + 2] += l.c.b * a;
    }
    g.setAttribute('bake', new THREE.BufferAttribute(bk, 3));
    g.computeBoundingSphere(); return g;
  }
}

// ---- Atlante delle insegne ----
const AW = 2048, AH = 2048, cv = document.createElement('canvas'); cv.width = AW; cv.height = AH;
const cx = cv.getContext('2d'); let ax = 0, ay = 0, ah = 0;
export function posto(w, h, disegna) {
  if (ax + w > AW) { ax = 0; ay += ah + 4; ah = 0; }
  cx.save(); cx.translate(ax, ay); cx.beginPath(); cx.rect(0, 0, w, h); cx.clip(); disegna(cx, w, h); cx.restore();
  const r = { uv: [ax / AW, 1 - (ay + h) / AH, w / AW, h / AH], a: w / h }; ax += w + 4; ah = Math.max(ah, h); return r;
}
export const FD = '"Titan One", "Arial Black", sans-serif', FT = 'Figtree, Arial, sans-serif';
export function insegna(txt, o = {}) {
  const h = o.h || 128; cx.font = (o.px || h * .62) + 'px ' + (o.font || FD); const w = Math.ceil(cx.measureText(txt).width + h * (o.pad ?? .6));
  return posto(w, h, (x) => {
    if (o.bg) { x.fillStyle = o.bg; x.beginPath(); x.roundRect(2, 2, w - 4, h - 4, o.rad ?? 14); x.fill(); }
    if (o.bordo) { x.strokeStyle = o.bordo; x.lineWidth = 7; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, o.rad ?? 10); x.stroke(); }
    x.font = (o.px || h * .62) + 'px ' + (o.font || FD); x.textAlign = 'center'; x.textBaseline = 'middle';
    if (o.neon) { x.lineWidth = h * .03; x.strokeStyle = o.fg; x.globalAlpha = .25; x.strokeText(txt, w / 2, h * .54); x.globalAlpha = 1; }
    x.fillStyle = o.fg || '#fff'; x.fillText(txt, w / 2, h * .54);
  });
}
const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
export const atlante = tex;

const morbido = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.18, 'rgba(255,255,255,.5)'); g.addColorStop(.45, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t; })();

function pietra() { // basolato di pietra chiara, come nel centro di Brindisi
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'); x.fillStyle = '#5b5560'; x.fillRect(0, 0, 1024, 1024);
  let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < 8; r++) { let px = -R() * 150; while (px < 1024) { const w = 120 + R() * 150, l = 58 + R() * 16;
    for (const ox of [0, px + w > 1024 ? -1024 : 0]) { x.fillStyle = `hsl(${28 + R() * 14},${9 + R() * 6}%,${l}%)`; x.beginPath(); x.roundRect(px + 3 + ox, r * 128 + 3, w - 6, 122, 9); x.fill();
      x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 2; x.beginPath(); x.moveTo(px + 10 + ox, r * 128 + 6); x.lineTo(px + w - 10 + ox, r * 128 + 6); x.stroke(); }
    px += w; } }
  for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${R() < .5 ? '20,16,30' : '255,250,240'},${R() * .09})`; x.fillRect(R() * 1024, R() * 1024, 2 + R() * 5, 2 + R() * 4); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

const add = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false };
export const mat = {
  muro: bendy(new THREE.MeshLambertMaterial({ vertexColors: true }), { bake: true }),
  muroR: bendy(new THREE.MeshLambertMaterial({ vertexColors: true }), { bake: true, dim: .8 }),
  luce: bendy(new THREE.MeshBasicMaterial({ vertexColors: true }), { e: 1 }),
  scritte: bendy(new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, alphaTest: .35 }), { t: 1 }),
  alone: bendy(new THREE.MeshBasicMaterial({ map: morbido, vertexColors: true, fog: true, ...add }), { g: 1 }),
  strada: bendy(new THREE.MeshLambertMaterial({ map: pietra(), vertexColors: true, transparent: true }), { bake: true, road: true }),
  lucido: bendy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, metalness: .05, envMapIntensity: .9 }), { bake: true }),
  lucidoR: bendy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), { bake: true, dim: .7 })
};
