// Bàn cờ dùng chung: vẽ 8x8, quân cờ, đánh dấu ô, ngôi sao, mũi tên, chạm/kéo quân.
export const FILES = 'abcdefgh';
export const sqXY = (sq) => [FILES.indexOf(sq[0]), +sq[1] - 1];
export const xySq = (x, y) => (x >= 0 && x < 8 && y >= 0 && y < 8 ? FILES[x] + (y + 1) : null);
export const ALL_SQ = [...Array(64)].map((_, i) => xySq(i % 8, Math.floor(i / 8)));
export const isLight = (sq) => { const [x, y] = sqXY(sq); return (x + y) % 2 === 1; };

export function fenToMap(fen) {
  const m = {}; const rows = fen.split(' ')[0].split('/');
  rows.forEach((r, i) => { let x = 0; for (const c of r) { if (/\d/.test(c)) x += +c; else { m[xySq(x, 7 - i)] = (c === c.toUpperCase() ? 'w' : 'b') + c.toUpperCase(); x++; } } });
  return m;
}

export class Board {
  constructor(host, { coords = true, flipped = false } = {}) {
    this.host = host; this.coords = coords; this.flipped = flipped; this.pos = {}; this.marks = {}; this.starSet = new Set(); this.arrowList = []; this.sel = null; this.mover = null; this.clickCb = null;
    host.innerHTML = ''; host.classList.add('board-wrap');
    this.el = document.createElement('div'); this.el.className = 'board'; host.appendChild(this.el);
    this.sqEl = {};
    for (let r = 7; r >= 0; r--) for (let f = 0; f < 8; f++) {
      const sq = xySq(f, r), d = document.createElement('div'); d.className = 'sq ' + (isLight(sq) ? 'light' : 'dark'); d.dataset.sq = sq; this.sqEl[sq] = d; this.el.appendChild(d);
    }
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.svg.setAttribute('viewBox', '0 0 800 800'); this.svg.classList.add('arrows'); this.el.appendChild(this.svg);
    this.layout();
    this.el.addEventListener('pointerdown', (e) => this.down(e));
  }
  layout() {
    for (const sq of ALL_SQ) { const [x, y] = sqXY(sq), d = this.sqEl[sq]; const cx = this.flipped ? 7 - x : x, cy = this.flipped ? y : 7 - y; d.style.gridColumn = cx + 1; d.style.gridRow = cy + 1; }
    this.renderCoords();
  }
  renderCoords() {
    for (const sq of ALL_SQ) { this.sqEl[sq].querySelectorAll('.co').forEach((c) => c.remove()); }
    if (!this.coords) return;
    for (const sq of ALL_SQ) {
      const [x, y] = sqXY(sq), d = this.sqEl[sq];
      if (y === (this.flipped ? 7 : 0)) { const s = document.createElement('span'); s.className = 'co f'; s.textContent = sq[0]; d.appendChild(s); }
      if (x === (this.flipped ? 7 : 0)) { const s = document.createElement('span'); s.className = 'co r'; s.textContent = sq[1]; d.appendChild(s); }
    }
  }
  setCoords(on) { this.coords = on; this.renderCoords(); }
  setPosition(map, animate = null) {
    this.pos = { ...map };
    for (const sq of ALL_SQ) {
      const d = this.sqEl[sq]; const old = d.querySelector('img.pc'); const want = this.pos[sq];
      if (old && old.dataset.p === want) continue;
      if (old) old.remove();
      if (want) { const im = document.createElement('img'); im.className = 'pc'; im.src = `pieces/${want}.svg`; im.dataset.p = want; im.draggable = false; d.appendChild(im); }
    }
    if (animate) this.animate(animate[0], animate[1]);
  }
  setFen(fen) { this.setPosition(fenToMap(fen)); }
  animate(from, to) {
    const im = this.sqEl[to].querySelector('img.pc'); if (!im) return;
    const a = this.sqEl[from].getBoundingClientRect(), b = this.sqEl[to].getBoundingClientRect();
    im.style.transition = 'none'; im.style.transform = `translate(${a.left - b.left}px, ${a.top - b.top}px)`;
    requestAnimationFrame(() => requestAnimationFrame(() => { im.style.transition = 'transform .22s ease'; im.style.transform = ''; }));
  }
  // đánh dấu: cls = 'hl' (vàng), 'ok' (xanh), 'bad' (đỏ), 'dot' (chấm ô đi được), 'cap' (vòng ô ăn được), 'danger', 'last', 'sel'
  mark(sqs, cls) { for (const sq of [].concat(sqs)) { this.sqEl[sq]?.classList.add(cls); (this.marks[cls] ||= new Set()).add(sq); } }
  unmark(cls) { for (const sq of this.marks[cls] || []) this.sqEl[sq].classList.remove(cls); delete this.marks[cls]; }
  clearMarks(keep = []) { for (const c of Object.keys(this.marks)) if (!keep.includes(c)) this.unmark(c); }
  setStars(sqs) {
    for (const sq of this.starSet) this.sqEl[sq].querySelector('.star')?.remove();
    this.starSet = new Set(sqs);
    for (const sq of this.starSet) { const s = document.createElement('div'); s.className = 'star'; s.textContent = '⭐'; this.sqEl[sq].appendChild(s); }
  }
  popStar(sq) { const s = this.sqEl[sq].querySelector('.star'); if (s) { s.classList.add('pop'); setTimeout(() => s.remove(), 450); } this.starSet.delete(sq); }
  label(sq, text, cls = '') { const s = document.createElement('div'); s.className = 'lbl ' + cls; s.textContent = text; this.sqEl[sq].appendChild(s); }
  clearLabels() { this.el.querySelectorAll('.lbl').forEach((l) => l.remove()); }
  arrows(list) {   // [[from, to, color?]]
    this.arrowList = list || []; const C = (sq) => { const [x, y] = sqXY(sq); return [((this.flipped ? 7 - x : x) + 0.5) * 100, ((this.flipped ? y : 7 - y) + 0.5) * 100]; };
    let h = '<defs>'; const cols = {};
    for (const [, , c = '#15a34a'] of this.arrowList) cols[c] = 1;
    Object.keys(cols).forEach((c, i) => { h += `<marker id="ah${i}" markerWidth="4" markerHeight="4" refX="2.2" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4 z" fill="${c}"/></marker>`; });
    h += '</defs>';
    for (const [a, b, c = '#15a34a'] of this.arrowList) {
      const [x1, y1] = C(a), [x2, y2] = C(b), L = Math.hypot(x2 - x1, y2 - y1), k = (L - 38) / L, i = Object.keys(cols).indexOf(c);
      h += `<line x1="${x1}" y1="${y1}" x2="${x1 + (x2 - x1) * k}" y2="${y1 + (y2 - y1) * k}" stroke="${c}" stroke-width="18" stroke-linecap="round" opacity=".8" marker-end="url(#ah${i})"/>`;
    }
    this.svg.innerHTML = h;
  }
  flip(f = !this.flipped) { this.flipped = f; this.layout(); this.arrows(this.arrowList); }
  onClick(cb) { this.clickCb = cb; }
  // mover: { canPick(sq) → bool, dests(sq) → [sq], onMove(from, to) }
  setMover(m) { this.mover = m; this.deselect(); }
  deselect() { this.sel = null; this.unmark('sel'); this.unmark('dot'); this.unmark('cap'); }
  select(sq) {
    this.deselect(); this.sel = sq; this.mark(sq, 'sel');
    const ds = this.mover.dests(sq); for (const d of ds) this.mark(d, this.pos[d] ? 'cap' : 'dot');
  }
  sqAt(x, y) { const el = document.elementFromPoint(x, y); const s = el && el.closest('.sq'); return s && this.el.contains(s) ? s.dataset.sq : null; }
  down(e) {
    const sq = this.sqAt(e.clientX, e.clientY); if (!sq) return;
    if (this.clickCb && !this.mover) { this.clickCb(sq); return; }
    if (!this.mover) return;
    e.preventDefault();
    if (this.sel && this.sel !== sq && this.mover.dests(this.sel).includes(sq)) { const f = this.sel; this.deselect(); this.mover.onMove(f, sq, true); return; }
    if (!this.mover.canPick(sq)) { if (this.sel) this.deselect(); this.clickCb?.(sq); return; }
    this.select(sq);
    // kéo quân
    const im = this.sqEl[sq].querySelector('img.pc'); if (!im) return;
    const r = this.sqEl[sq].getBoundingClientRect(), ghost = im.cloneNode(); ghost.className = 'pc ghost'; ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px';
    document.body.appendChild(ghost); let moved = false;
    const mv = (ev) => { moved = true; ghost.style.left = ev.clientX - r.width / 2 + 'px'; ghost.style.top = ev.clientY - r.height / 2 + 'px'; im.style.opacity = '.3'; };
    mv(e); moved = false;
    const up = (ev) => {
      window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); ghost.remove(); im.style.opacity = '';
      if (!moved) return;
      const to = this.sqAt(ev.clientX, ev.clientY);
      if (to && to !== sq && this.mover.dests(sq).includes(to)) { this.deselect(); this.mover.onMove(sq, to, false); }
    };
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
  }
}

// ── nước đi của 1 quân trên bàn đơn giản (dùng cho bài học, không cần vua) ──
const DIRS = { R: [[1, 0], [-1, 0], [0, 1], [0, -1]], B: [[1, 1], [1, -1], [-1, 1], [-1, -1]] };
DIRS.Q = [...DIRS.R, ...DIRS.B]; DIRS.K = DIRS.Q;
const NJ = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
// các ô quân `p` (vd 'wR') ở `sq` kiểm soát/tấn công trên bàn `pos`
export function attacks(p, sq, pos) {
  const [x, y] = sqXY(sq), t = p[1], out = [];
  if (t === 'N') { for (const [dx, dy] of NJ) { const s = xySq(x + dx, y + dy); if (s) out.push(s); } return out; }
  if (t === 'P') { const dy = p[0] === 'w' ? 1 : -1; for (const dx of [-1, 1]) { const s = xySq(x + dx, y + dy); if (s) out.push(s); } return out; }
  const slide = t !== 'K';
  for (const [dx, dy] of DIRS[t]) { let k = 1; for (;;) { const s = xySq(x + dx * k, y + dy * k); if (!s) break; out.push(s); if (pos[s] || !slide) break; k++; } }
  return out;
}
// ô quân có thể đi tới (không xét chiếu): ô trống hoặc có quân khác màu
export function moves(p, sq, pos) {
  if (p[1] !== 'P') return attacks(p, sq, pos).filter((s) => !pos[s] || pos[s][0] !== p[0]);
  const [x, y] = sqXY(sq), dy = p[0] === 'w' ? 1 : -1, out = [];
  const one = xySq(x, y + dy); if (one && !pos[one]) { out.push(one); const two = xySq(x, y + 2 * dy); if ((p[0] === 'w' ? y === 1 : y === 6) && two && !pos[two]) out.push(two); }
  for (const s of attacks(p, sq, pos)) if (pos[s] && pos[s][0] !== p[0]) out.push(s);
  return out;
}
// tất cả ô bị quân màu `color` tấn công
export function attackedBy(color, pos) { const s = new Set(); for (const [sq, p] of Object.entries(pos)) if (p[0] === color) for (const a of attacks(p, sq, pos)) s.add(a); return s; }
