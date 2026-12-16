// Luật chấm nước đi cho bài đố + máy phòng thủ đơn giản (dùng chung trình duyệt và tools/check.mjs)
import { Chess } from './vendor/chess.js';
export { Chess };
export const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const opp = (c) => (c === 'w' ? 'b' : 'w');
const norm = (san) => san.replace(/[+#?!]/g, '');

// quân đang chiếu vua của bên `color`
export function checkers(g, color) {
  const k = g.board().flat().find((p) => p && p.type === 'k' && p.color === color);
  return k ? g.attackers(k.square, opp(color)) : [];
}

// rule: 'mate' | 'check' | 'capture' | 'king' | 'block' | 'take' | 'castle' | 'promote' | 'promote:q' | 'ep'
//       | 'safe:<ô>' (quân ở ô đó thoát khỏi bị dọa) | 'defend:<ô>' (quân ở ô đó được bảo vệ) | 'any'
// beforeFen = thế cờ trước nước đi; m = nước đi verbose của chess.js; g = thế cờ sau nước đi
export function accepts(rule, beforeFen, m, g, s = {}) {
  const [r, arg] = rule.split(':'), me = m.color, them = opp(me);
  switch (r) {
    case 'dcheck': return checkers(g, them).length >= 2;
    case 'good': return (s.good || []).some((x) => sameMove(m, x));
    case 'any': return true;
    case 'mate': return g.isCheckmate();
    case 'check': return g.inCheck();
    case 'capture': return !!m.captured;
    case 'king': return m.piece === 'k';
    case 'block': return m.piece !== 'k' && !m.captured;
    case 'take': { const b = new Chess(beforeFen); return checkers(b, me).includes(m.to); }
    case 'castle': return m.flags.includes('k') || m.flags.includes('q');
    case 'promote': return !!m.promotion && (!arg || m.promotion === arg);
    case 'ep': return m.flags.includes('e');
    case 'safe': { const at = m.from === arg ? m.to : arg; const p = g.get(at); return !!p && p.color === me && !g.isAttacked(at, them); }
    case 'defend': { const p = g.get(arg); return !!p && p.color === me && m.from !== arg && g.isAttacked(arg, me); }
  }
  return false;
}
export function sameMove(m, want) { return norm(m.san) === norm(want) || m.from + m.to + (m.promotion || '') === want; }

// máy phòng thủ (dùng cho bài "chiếu hết vua đơn độc"): tránh bị chiếu hết, thích ăn quân không được bảo vệ,
// thích hòa pat, ưu tiên ở giữa bàn và nhiều ô đi
export function defenderMove(g) {
  const ms = g.moves({ verbose: true }); let best = null, bs = -1e9;
  for (const m of ms) {
    g.move(m); let s = 0;
    if (g.isCheckmate()) s = -1e6; else if (g.isStalemate() || g.isInsufficientMaterial()) s = 1e5;
    else {
      if (m.captured) s += 1000 * VAL[m.captured];
      const k = g.board().flat().find((p) => p && p.type === 'k' && p.color === m.color);
      const f = k.square.charCodeAt(0) - 97, rk = +k.square[1] - 1; s -= (Math.abs(f - 3.5) + Math.abs(rk - 3.5)) * 10;
      // số nước của đối phương có thể chiếu hết ngay → tránh
      const replies = g.moves({ verbose: true }); let mateIn1 = false;
      for (const r of replies) { g.move(r); if (g.isCheckmate()) mateIn1 = true; g.undo(); if (mateIn1) break; }
      if (mateIn1) s -= 5e4;
      s += Math.random() * 3;
    }
    g.undo(); if (s > bs) { bs = s; best = m; }
  }
  return best;
}
// tìm 1 nước chiếu hết ngay (để gợi ý)
export function mateIn1(g) { for (const m of g.moves({ verbose: true })) { g.move(m); const ok = g.isCheckmate(); g.undo(); if (ok) return m; } return null; }

// gợi ý cho bên tấn công trong bài "chiếu hết vua đơn độc": tìm 3 lớp, dồn vua đen ra mép, giảm ô đi của nó,
// đưa vua mình lại gần; tránh lặp lại thế cờ đã gặp (seen: Set các fen rút gọn)
const kingSq = (g, c) => g.board().flat().find((p) => p && p.type === 'k' && p.color === c).square;
const sxy = (s) => [s.charCodeAt(0) - 97, +s[1] - 1];
function evalAtk(g, me) {
  const them = opp(me);
  if (g.isCheckmate()) return g.turn() === them ? 1e6 : -1e6;
  if (g.isStalemate() || g.isInsufficientMaterial()) return -1e5;
  const bk = sxy(kingSq(g, them)), wk = sxy(kingSq(g, me));
  const center = Math.abs(bk[0] - 3.5) + Math.abs(bk[1] - 3.5), dist = Math.max(Math.abs(bk[0] - wk[0]), Math.abs(bk[1] - wk[1]));
  let mob = 0; if (g.turn() === them) mob = g.moves().length; else { const f = g.fen().split(' '); f[1] = them; f[3] = '-'; try { mob = new Chess(f.join(' ')).moves().length; } catch { mob = 0; } }
  const mat = g.board().flat().filter((p) => p && p.color === me).reduce((a, p) => a + VAL[p.type], 0) * 1000;
  // "hộp": số ô vua đen chạy tới được mà không bước vào ô bị trắng canh → càng nhỏ càng tốt
  const start = kingSq(g, them), seenSq = new Set([start]), q = [start];
  while (q.length) { const [x, y] = sxy(q.pop()); for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx > 7 || ny > 7) continue; const sq = String.fromCharCode(97 + nx) + (ny + 1); if (seenSq.has(sq)) continue; const pc = g.get(sq); if ((pc && pc.color === me) || g.isAttacked(sq, me)) continue; seenSq.add(sq); q.push(sq); } }
  return mat + center * 10 - dist * 10 - mob * 6 - seenSq.size * 25;
}
function searchAtk(g, d, me) {
  if (d === 0 || g.isGameOver()) return evalAtk(g, me) + (g.isCheckmate() ? d * 1000 : 0);
  let best = g.turn() === me ? -1e9 : 1e9;
  for (const m of g.moves()) { g.move(m); const v = searchAtk(g, d - 1, me); g.undo(); best = g.turn() === me ? Math.max(best, v) : Math.min(best, v); }
  return best;
}
export const fenKey = (f) => f.split(' ').slice(0, 2).join(' ');
export function attackerMove(g, seen = new Set()) {
  const me = g.turn(); let bm = null, bv = -1e9;
  for (const m of g.moves({ verbose: true })) { g.move(m); let v = searchAtk(g, g.board().flat().filter(Boolean).length > 3 ? 2 : 1, me); if (seen.has(fenKey(g.fen()))) v -= 500; g.undo(); if (v > bv) { bv = v; bm = m; } }
  return bm;
}
