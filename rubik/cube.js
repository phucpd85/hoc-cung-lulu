// Mô hình khối Rubik 3x3 (54 ô dán) + hình 3D (three.js) có hoạt ảnh xoay.
// Toạ độ: x phải, y lên, z hướng về người xem (mặt trước). Màu: U trắng, D vàng, F xanh lá, B xanh dương, R đỏ, L cam.
import * as THREE from './vendor/three.module.js';

export const COLORS = { W: '#ffffff', Y: '#ffd500', G: '#009b48', B: '#0046ad', R: '#b71234', O: '#ff5800', X: '#2a2a2a' };
export const CNAME = { W: 'trắng', Y: 'vàng', G: 'xanh lá', B: 'xanh dương', R: 'đỏ', O: 'cam' };
// mặt: pháp tuyến, trục "phải", trục "xuống" (theo thứ tự ô của Kociemba / cubejs)
export const FACES = {
  U: { n: [0, 1, 0], r: [1, 0, 0], d: [0, 0, 1] },
  R: { n: [1, 0, 0], r: [0, 0, -1], d: [0, -1, 0] },
  F: { n: [0, 0, 1], r: [1, 0, 0], d: [0, -1, 0] },
  D: { n: [0, -1, 0], r: [1, 0, 0], d: [0, 0, -1] },
  L: { n: [-1, 0, 0], r: [0, 0, 1], d: [0, -1, 0] },
  B: { n: [0, 0, -1], r: [-1, 0, 0], d: [0, -1, 0] },
};
export const ORDER = ['U', 'R', 'F', 'D', 'L', 'B'];
const START = { U: 'W', R: 'R', F: 'G', D: 'Y', L: 'O', B: 'B' };
// nước xoay: trục, lớp (null = cả khối), hướng (+1 = ngược chiều kim đồng hồ quanh trục dương)
const MOVES = {
  R: ['x', 1, -1], L: ['x', -1, 1], U: ['y', 1, -1], D: ['y', -1, 1], F: ['z', 1, -1], B: ['z', -1, 1],
  M: ['x', 0, 1], E: ['y', 0, 1], S: ['z', 0, -1], x: ['x', null, -1], y: ['y', null, -1], z: ['z', null, -1],
};
const AX = { x: 0, y: 1, z: 2 };
const key = (p, n) => p.join(',') + '|' + n.join(',');
// quay vector nguyên quanh trục 90° * dir (dir = +1 ngược chiều kim đồng hồ khi nhìn từ phía dương của trục)
function rot([x, y, z], axis, dir) {
  if (axis === 'x') return [x, -dir * z, dir * y];
  if (axis === 'y') return [dir * z, y, -dir * x];
  return [-dir * y, dir * x, z];
}
export function parseAlg(s) {
  return (s || '').replace(/[()]/g, ' ').trim().split(/\s+/).filter(Boolean).map((t) => {
    const m = /^([RLUDFBMESxyz])(w?)(2|'|2')?$/.exec(t); if (!m) throw new Error('nước lạ: ' + t);
    return { face: m[1], times: m[3] === '2' || m[3] === "2'" ? 2 : m[3] === "'" ? 3 : 1, raw: t };
  });
}
export const invertAlg = (s) => parseAlg(s).reverse().map((m) => m.face + (m.times === 1 ? "'" : m.times === 2 ? '2' : '')).join(' ');

export class CubeState {
  constructor() { this.reset(); }
  reset() {
    this.st = [];   // {p:[x,y,z], n:[..], c:'W'}
    for (const f of ORDER) { const F = FACES[f]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const p = F.n.map((v, k) => v + F.r[k] * (j - 1) + F.d[k] * (i - 1)); this.st.push({ p, n: [...F.n], c: START[f] }); } }
    return this;
  }
  clone() { const c = new CubeState(); c.st = this.st.map((s) => ({ p: [...s.p], n: [...s.n], c: s.c })); return c; }
  turn(face, times = 1) {
    const [axis, layer, dir] = MOVES[face];
    for (let t = 0; t < times; t++) for (const s of this.st) if (layer === null || s.p[AX[axis]] === layer) { s.p = rot(s.p, axis, dir); s.n = rot(s.n, axis, dir); }
    return this;
  }
  apply(alg) { for (const m of typeof alg === 'string' ? parseAlg(alg) : alg) this.turn(m.face, m.times); return this; }
  map() { const m = {}; for (const s of this.st) m[key(s.p, s.n)] = s.c; return m; }
  // màu ô thứ i (0..8) của mặt f trong hướng nhìn hiện tại
  faceColors(f) { const F = FACES[f], m = this.map(), out = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out.push(m[key(F.n.map((v, k) => v + F.r[k] * (j - 1) + F.d[k] * (i - 1)), F.n)]); return out; }
  center(f) { return this.faceColors(f)[4]; }
  // chuỗi 54 ký tự kiểu cubejs (U R F D L B), gắn nhãn theo màu ô giữa
  facelets() { const lab = {}; for (const f of ORDER) lab[this.center(f)] = f; return ORDER.map((f) => this.faceColors(f).map((c) => lab[c]).join('')).join(''); }
  setFacelets(str) {   // str: 54 màu (W,Y,...) theo thứ tự U R F D L B
    this.st = []; let k = 0;
    for (const f of ORDER) { const F = FACES[f]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const p = F.n.map((v, q) => v + F.r[q] * (j - 1) + F.d[q] * (i - 1)); this.st.push({ p, n: [...F.n], c: str[k++] }); } }
    return this;
  }
  colorString() { return ORDER.map((f) => this.faceColors(f).join('')).join(''); }
  isSolved() { return ORDER.every((f) => new Set(this.faceColors(f)).size === 1); }
  // ── kiểm tra từng giai đoạn (mặt `top` là mặt đang làm) ──
  edgeOk(f, side) { const a = this.faceColors(f), s = this.faceColors(side); const idx = { U: { F: 7, R: 5, B: 1, L: 3 }, D: { F: 1, R: 5, B: 7, L: 3 } }[f][side]; return a[idx] === a[4] && s[f === 'U' ? 1 : 7] === s[4]; }
  cross(f = 'U') { return ['F', 'R', 'B', 'L'].every((s) => this.edgeOk(f, s)); }
  layerDone(f) { const a = this.faceColors(f); if (new Set(a).size !== 1) return false; const row = f === 'U' ? [0, 1, 2] : [6, 7, 8]; return ['F', 'R', 'B', 'L'].every((s) => { const c = this.faceColors(s); return row.every((i) => c[i] === c[4]); }); }
  twoLayers(bottom = 'D') { if (!this.layerDone(bottom)) return false; return ['F', 'R', 'B', 'L'].every((s) => { const c = this.faceColors(s); return [3, 4, 5].every((i) => c[i] === c[4]); }); }
  topCross(top = 'U') { const a = this.faceColors(top); return [1, 3, 5, 7].every((i) => a[i] === a[4]); }
  topEdges(top = 'U') { return this.topCross(top) && ['F', 'R', 'B', 'L'].every((s) => this.faceColors(s)[1] === this.faceColors(s)[4]); }
  cornersPlaced() {   // mỗi góc tầng trên nằm đúng vị trí (màu khớp 3 mặt, chưa cần đúng hướng)
    const m = this.map(), cen = {}; for (const f of ORDER) cen[f] = this.center(f);
    return [[1, 1, 1], [-1, 1, 1], [1, 1, -1], [-1, 1, -1]].every((p) => {
      const cols = new Set(this.st.filter((s) => s.p.join() === p.join()).map((s) => s.c));
      const want = new Set([cen.U, p[0] > 0 ? cen.R : cen.L, p[2] > 0 ? cen.F : cen.B]);
      return [...want].every((c) => cols.has(c));
    });
  }
}

// ── hình 3D ──
export class Cube3D {
  constructor(host, state) {
    this.host = host; this.state = state || new CubeState(); this.queue = []; this.busy = false; this.speed = 1; this.onMove = null;
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, devicePixelRatio)); host.appendChild(r.domElement); this.r = r;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100); this.cam.position.set(0, 0, 11);
    this.scene.add(new THREE.AmbientLight(0xffffff, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.4); dl.position.set(4, 6, 8); this.scene.add(dl);
    this.root = new THREE.Group(); this.root.rotation.set(0.5, -0.65, 0); this.scene.add(this.root);
    this.cubies = []; this.stickers = {};
    const body = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.6 }), bg = new THREE.BoxGeometry(0.96, 0.96, 0.96), sg = new THREE.PlaneGeometry(0.82, 0.82);
    // bo góc ô dán bằng texture
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.beginPath(); cx.roundRect(2, 2, 60, 60, 12); cx.fill();
    const alpha = new THREE.CanvasTexture(cv);
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      if (!x && !y && !z) continue;
      const g = new THREE.Group(); g.position.set(x, y, z); g.userData.p = [x, y, z]; g.add(new THREE.Mesh(bg, body));
      for (const f of ORDER) {
        const n = FACES[f].n; if (!((n[0] && n[0] === x) || (n[1] && n[1] === y) || (n[2] && n[2] === z))) continue;
        const m = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.35, alphaMap: alpha, transparent: true }));
        m.position.set(n[0] * 0.485, n[1] * 0.485, n[2] * 0.485); m.lookAt(n[0] * 2, n[1] * 2, n[2] * 2); g.add(m);
        this.stickers[key([x, y, z], n)] = m;
      }
      this.root.add(g); this.cubies.push(g);
    }
    this.paint(); this.resize(); new ResizeObserver(() => this.resize()).observe(host);
    this.drag(); const loop = () => { if (host.isConnected) this.live = true; else if (this.live) { this.queue = []; this.r.dispose(); this.r.forceContextLoss?.(); return; } requestAnimationFrame(loop); this.r.render(this.scene, this.cam); }; loop();
  }
  resize() { const w = this.host.clientWidth, h = this.host.clientHeight || w; this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  paint() { const m = this.state.map(); for (const [k, mesh] of Object.entries(this.stickers)) mesh.material.color.set(COLORS[m[k] || 'X']); }
  setState(st) { this.state = st; this.paint(); }
  drag() {   // kéo để xoay góc nhìn
    let d = null; const el = this.r.domElement; el.style.touchAction = 'none';
    el.addEventListener('pointerdown', (e) => { d = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => { if (!d) return; this.root.rotation.y += (e.clientX - d[0]) * 0.01; this.root.rotation.x = Math.max(-1.4, Math.min(1.4, this.root.rotation.x + (e.clientY - d[1]) * 0.01)); d = [e.clientX, e.clientY]; });
    el.addEventListener('pointerup', () => (d = null));
  }
  resetView() { this.root.rotation.set(0.5, -0.65, 0); }
  // xếp hàng nước xoay có hoạt ảnh; trả Promise khi xong
  play(alg, { instant = false } = {}) {
    const ms = typeof alg === 'string' ? parseAlg(alg) : alg;
    if (instant) { for (const m of ms) this.state.turn(m.face, m.times); this.paint(); return Promise.resolve(); }
    return new Promise((res) => { this.queue.push(...ms.map((m, i) => ({ ...m, done: i === ms.length - 1 ? res : null }))); if (!ms.length) res(); this.next(); });
  }
  stop() { this.queue = []; }
  next() {
    if (this.busy || !this.queue.length) return;
    const m = this.queue.shift(), [axis, layer, dir] = MOVES[m.face], ai = AX[axis];
    this.busy = true;
    const pivot = new THREE.Group(); this.root.add(pivot);
    const sel = this.cubies.filter((c) => layer === null || c.userData.p[ai] === layer); sel.forEach((c) => pivot.attach(c));
    const target = (m.times === 3 ? -1 : m.times) * dir * Math.PI / 2, dur = (m.times === 2 ? 420 : 300) / this.speed, t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      pivot.rotation[axis] = target * e;
      if (k < 1) return requestAnimationFrame(step);
      sel.forEach((c) => { this.root.attach(c); c.position.set(...c.userData.p); c.rotation.set(0, 0, 0); });
      this.root.remove(pivot); this.state.turn(m.face, m.times); this.paint(); this.busy = false;
      this.onMove?.(m); m.done?.(); this.next();
    };
    requestAnimationFrame(step);
  }
}
