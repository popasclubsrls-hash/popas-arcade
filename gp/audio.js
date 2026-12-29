// Musica originale: una pizzica-giga in 12/8 suonata dal telefono, più gli effetti
let ac, out, mus, noise, timer, passo = 0, prossimo = 0, volano = 0;
export const suono = { acceso: true };
const f = m => 440 * Math.pow(2, (m - 69) / 12);
function avvia() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return true; }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)(); const comp = ac.createDynamicsCompressor(); comp.connect(ac.destination);
    out = ac.createGain(); out.gain.value = suono.acceso ? .8 : 0; out.connect(comp); mus = ac.createGain(); mus.gain.value = .5; mus.connect(out);
    noise = ac.createBuffer(1, ac.sampleRate * .5, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return true;
  } catch (e) { return false; }
}
function nota(m, t, d, tipo, v, dest = mus, taglio = 2600) { const g = ac.createGain(), q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = taglio; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.setTargetAtTime(v * .55, t + .03, .06); g.gain.setTargetAtTime(0, t + d * .8, .04); q.connect(g).connect(dest);
  for (const c of [-5, 5]) { const o = ac.createOscillator(); o.type = tipo; o.frequency.value = f(m); o.detune.value = c; o.connect(q); o.start(t); o.stop(t + d + .25); } }
function colpo(t, freq, q, v, d, dest = mus) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = 'bandpass'; b.frequency.value = freq; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(b).connect(g).connect(dest); s.start(t); s.stop(t + d + .02); }
function cassa(t, v) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(48, t + .12); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(mus); o.start(t); o.stop(t + .22); }
const _ = 0, A = [
  [69, 71, 72, 76, _, 72, 71, 72, 71, 69, _, 64], [67, 69, 71, 74, _, 71, 69, 71, 69, 67, _, 62], [69, 71, 72, 76, _, 77, 76, 74, 72, 71, _, 72], [74, 72, 71, 68, _, 71, 69, _, _, 69, _, _],
  [69, 71, 72, 76, _, 72, 71, 72, 71, 69, _, 64], [67, 69, 71, 74, _, 71, 69, 71, 69, 67, _, 62], [65, 69, 72, 77, _, 76, 74, 72, 71, 72, _, 74], [76, 74, 71, 68, _, 71, 69, _, _, _, _, _]], B = [
  [81, _, 79, 77, _, 76, 74, 76, 77, 76, _, _], [79, _, 77, 76, _, 74, 72, 74, 76, 74, _, _], [77, 76, 74, 72, _, 69, 72, 74, 72, 71, _, _], [71, 72, 74, 76, 74, 71, 68, 71, 74, 76, _, _],
  [81, _, 79, 77, _, 76, 74, 76, 77, 76, _, _], [79, _, 77, 76, _, 74, 72, 74, 76, 74, _, _], [77, 76, 74, 72, _, 69, 71, 72, 71, 68, _, _], [69, _, 76, 69, _, 76, 69, _, _, _, _, _]];
const AcA = [45, 43, 45, 40, 45, 43, 41, 40], AcB = [41, 48, 45, 40, 41, 48, 41, 45], TR = { 45: [57, 60, 64], 43: [55, 59, 62], 40: [56, 59, 64], 41: [57, 60, 65], 48: [55, 60, 64] };
function giro() {
  while (prossimo < ac.currentTime + .18) {
    const st = passo % 12, bar = Math.floor(passo / 12) % 32, b = bar % 8, p = Math.floor(bar / 8), t = prossimo, D = 60 / (128 + volano * 14) / 3, tema = p === 2 ? B : A, ac0 = (p === 2 ? AcB : AcA)[b], calmo = volano < 0;
    if (!calmo) { if (st % 3 === 0) cassa(t, st % 6 === 0 ? .55 : .32); colpo(t, 7800, 1.2, st % 3 === 0 ? .22 : st % 3 === 2 ? .13 : .07, .05); if (st === 3 || st === 9) colpo(t, 1900, .8, .3, .11); if (st % 6 === 0) nota(ac0 - 12, t, D * 2.4, 'triangle', .42, mus, 900); if (st % 6 === 3) nota(ac0 - 5, t, D * 1.6, 'triangle', .3, mus, 900); }
    else if (st === 0) nota(ac0 - 12, t, D * 9, 'triangle', .25, mus, 700);
    if (st % 3 === (calmo ? 0 : 2) || (!calmo && st % 3 === 1)) for (const n of TR[ac0]) nota(n, t, D * .8, 'sawtooth', calmo ? .02 : .028, mus, 1500);
    const m = tema[b][st]; if (m && !(p === 3 && b < 4 && st % 2)) { nota(m, t, D * (tema[b][(st + 1) % 12] ? 1 : 1.9), 'square', calmo ? .045 : .075, mus, 3000); if (p === 1 || p === 3) nota(m + 12, t, D, 'sawtooth', .025, mus, 4200); }
    prossimo += D; passo++;
  }
}
export function musica(v) { if (!avvia()) return; if (v === null) { clearInterval(timer); timer = 0; return; } volano = v; if (!timer) { prossimo = ac.currentTime + .06; passo = 0; timer = setInterval(giro, 45); } }
export function pausaAudio(p) { if (ac) p ? ac.suspend() : ac.resume(); }
export function muto() { suono.acceso = !suono.acceso; if (out) out.gain.setTargetAtTime(suono.acceso ? .8 : 0, ac.currentTime, .03); return suono.acceso; }
const E = { panino: n => { const k = [0, 2, 4, 7, 9, 12, 14, 16][Math.min(7, n % 8)], t = ac.currentTime; nota(81 + k, t, .07, 'triangle', .28, out, 6000); nota(88 + k, t + .05, .09, 'triangle', .2, out, 6000); },
  salto: () => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(280, t); o.frequency.exponentialRampToValueAtTime(720, t + .16); g.gain.setValueAtTime(.2, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(out); o.start(t); o.stop(t + .22); },
  scia: () => colpo(ac.currentTime, 900, .6, .4, .35, out), corsia: () => colpo(ac.currentTime, 2400, .9, .13, .09, out), terra: () => colpo(ac.currentTime, 240, .8, .5, .1, out),
  botta: () => { const t = ac.currentTime; colpo(t, 320, .5, .9, .3, out); nota(45, t, .25, 'sawtooth', .3, out, 800); nota(39, t + .1, .3, 'sawtooth', .3, out, 700); },
  pelo: () => { const t = ac.currentTime; nota(76, t, .08, 'square', .1, out); nota(83, t + .07, .14, 'square', .1, out); }, potere: () => [69, 73, 76, 81, 85].forEach((m, i) => nota(m, ac.currentTime + i * .055, .13, 'square', .11, out, 5000)),
  fine: () => [69, 67, 64, 57].forEach((m, i) => nota(m, ac.currentTime + i * .19, .24, 'square', .13, out)), bassi: () => { const t = ac.currentTime; for (let i = 0; i < 4; i++) { nota(33 + (i % 2) * 3, t + i * .2, .17, 'sawtooth', .4, out, 500); colpo(t + i * .2 + .1, 6000, 1, .15, .05, out); } }, bip: () => nota(69, ac.currentTime, .16, 'square', .16, out), via: () => { const t = ac.currentTime; for (const m of [76, 81, 85]) nota(m, t, .45, 'square', .1, out, 5000); }, botto: () => { colpo(ac.currentTime, 160, .5, .28, .7, out); colpo(ac.currentTime + .12, 3200, .6, .07, .8, out); }, vento: () => { for (let i = 0; i < 6; i++) colpo(ac.currentTime + i * .22, 500 + i * 90, .7, .3, .45, out); },
  acuto: () => { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(1500, t + .35); l.frequency.value = 7; lg.gain.value = 40; l.connect(lg).connect(o.frequency); g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .9); o.connect(g).connect(out); o.start(t); l.start(t); o.stop(t + .95); l.stop(t + .95); }, gabbiano: () => { const t = ac.currentTime; for (let i = 0; i < 3; i++) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(1300, t + i * .16); o.frequency.exponentialRampToValueAtTime(760, t + i * .16 + .13); g.gain.setValueAtTime(.08, t + i * .16); g.gain.exponentialRampToValueAtTime(.001, t + i * .16 + .15); o.connect(g).connect(out); o.start(t + i * .16); o.stop(t + i * .16 + .16); } },
  vittoria: () => [69, 73, 76, 81, 76, 81, 85, 88].forEach((m, i) => { nota(m, ac.currentTime + i * .11, .2, 'square', .12, out, 5000); nota(m - 12, ac.currentTime + i * .11, .2, 'sawtooth', .06, out); }), clacson: () => { const t = ac.currentTime; for (const d of [0, .17]) { nota(65, t + d, .11, 'square', .09, out, 1800); nota(69, t + d, .11, 'square', .09, out, 1800); } } };
let mot;
export function motore(v, der) { // ronzio del motore che sale con la velocità
  if (!ac || ac.state !== 'running') return; const t = ac.currentTime;
  if (!mot) { const o = ac.createOscillator(), o2 = ac.createOscillator(), q = ac.createBiquadFilter(), g = ac.createGain(), s = ac.createBufferSource(), b = ac.createBiquadFilter(), sg = ac.createGain(); o.type = 'sawtooth'; o2.type = 'square'; q.type = 'lowpass'; q.frequency.value = 420; g.gain.value = 0; o.connect(q); o2.connect(q); q.connect(g).connect(out); o.start(); o2.start(); s.buffer = noise; s.loop = true; b.type = 'bandpass'; b.frequency.value = 1500; b.Q.value = 2.2; sg.gain.value = 0; s.connect(b).connect(sg).connect(out); s.start(); mot = { o, o2, q, g, sg }; }
  const a = v >= 0; mot.g.gain.setTargetAtTime(a ? .055 : 0, t, .08); mot.sg.gain.setTargetAtTime(der ? .07 : 0, t, .05); if (a) { const f0 = 46 + v * 3.6 + (v % 8) * 2.5; mot.o.frequency.setTargetAtTime(f0, t, .05); mot.o2.frequency.setTargetAtTime(f0 * .5, t, .05); mot.q.frequency.setTargetAtTime(280 + v * 22, t, .08); }
}
export function fx(k, n) { if (ac && ac.state === 'running') try { E[k](n); } catch (e) {} }
