// Trò "ăn sao": 1 quân trắng đi nhặt hết sao. own = quân trắng chắn đường (không ăn được),
// enemy = quân đen (ăn được; nếu lv.danger thì ô chúng tấn công là ô nguy hiểm — đứng vào là bị ăn).
// goal: 'stars' (mặc định) hoặc 'capture' (ăn hết quân đen).
import { moves, attacks } from './board.js';

export function levelPos(lv, at, capturedMask = 0) {
  const pos = {}; for (const s of lv.own || []) pos[s] = 'wP';
  Object.entries(lv.enemy || {}).forEach(([s, p], i) => { if (!(capturedMask >> i & 1)) pos[s] = p; });
  pos[at] = lv.piece; return pos;
}
export function dangerSquares(lv, pos) {
  const out = new Set(); if (!lv.danger) return out;
  for (const [sq, p] of Object.entries(pos)) if (p[0] === 'b') for (const a of attacks(p, sq, pos)) out.add(a);
  return out;
}
// tìm số nước ít nhất (BFS trên trạng thái: ô, sao đã nhặt, quân đen đã ăn). Trả về {par, path} hoặc null
export function solve(lv) {
  const stars = lv.stars || [], ens = Object.keys(lv.enemy || {}), full = (1 << stars.length) - 1, fullE = (1 << ens.length) - 1;
  const goal = (sm, em) => (lv.goal === 'capture' ? em === fullE : sm === full);
  const key = (a, sm, em) => a + ':' + sm + ':' + em;
  const start = [lv.from, 0, 0]; const prev = new Map([[key(...start), null]]); let q = [start], d = 0;
  if (goal(0, 0)) return { par: 0, path: [] };
  while (q.length && d < 40) {
    d++; const nq = [];
    for (const [a, sm, em] of q) {
      const pos = levelPos(lv, a, em);
      for (const to of moves(lv.piece, a, pos)) {
        let em2 = em; const ei = ens.indexOf(to); if (ei >= 0 && !(em >> ei & 1)) em2 |= 1 << ei;
        const pos2 = levelPos(lv, to, em2); if (dangerSquares(lv, pos2).has(to)) continue;
        let sm2 = sm; const si = stars.indexOf(to); if (si >= 0) sm2 |= 1 << si;
        if (lv.piece[1] === 'P' && to[1] === '8' && !goal(sm2, em2)) continue;   // tốt lên hàng cuối thì hết đường
        const k = key(to, sm2, em2); if (prev.has(k)) continue; prev.set(k, key(a, sm, em));
        if (goal(sm2, em2)) { const path = []; let c = k; while (c) { path.unshift(c.split(':')[0]); c = prev.get(c); } return { par: d, path }; }
        nq.push([to, sm2, em2]);
      }
    }
    q = nq;
  }
  return null;
}
