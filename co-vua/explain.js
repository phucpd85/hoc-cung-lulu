// Giải thích nước đi bằng lời (tiếng Việt) từ một chuỗi nước + đánh giá Stockfish. Dùng cho Phòng luyện trung cuộc.
import { Chess } from './rules.js';
const PN = { p: 'tốt', n: 'mã', b: 'tượng', r: 'xe', q: 'hậu', k: 'vua' }, VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
export const side = (c) => (c === 'w' ? 'Trắng' : 'Đen');
const toMove = (g, mv) => (typeof mv === 'string' && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(mv) ? g.move({ from: mv.slice(0, 2), to: mv.slice(2, 4), promotion: mv[4] }) : g.move(mv));
export function material(fen) { const m = { w: 0, b: 0 }; for (const c of fen.split(' ')[0]) { const l = c.toLowerCase(); if (VAL[l] !== undefined) m[c === l ? 'b' : 'w'] += VAL[l]; } return m; }
// một nước → câu: "Trắng: mã ăn tượng ở e5, chiếu!"
export function sayMove(m) {
  let s = `<b>${m.san}</b> – ${PN[m.piece]}`;
  if (m.flags.includes('k')) s = `<b>${m.san}</b> – nhập thành ngắn`;
  else if (m.flags.includes('q')) s = `<b>${m.san}</b> – nhập thành dài`;
  else if (m.captured) s += ` ăn ${PN[m.captured]} ở ${m.to}`;
  else s += ` đi ${m.to}`;
  if (m.promotion) s += `, phong ${PN[m.promotion]}`;
  if (m.san.includes('#')) s += ', <b>chiếu hết!</b>'; else if (m.san.includes('+')) s += ', chiếu';
  return s;
}
// diễn giải chuỗi nước từ fen; trả {html, moves (verbose), end (fen)}
export function narrate(fen, list, max = 6) {
  const g = new Chess(fen), out = [], ms = [];
  for (const mv of list.slice(0, max)) { let m; try { m = toMove(g, mv); } catch { break; } if (!m) break; ms.push(m); out.push(`${side(m.color)}: ${sayMove(m)}`); if (g.isGameOver()) break; }
  return { html: out.map((x) => `<li>${x}</li>`).join(''), moves: ms, end: g.fen(), mate: g.isCheckmate() };
}
// kết quả theo góc nhìn bên `me`: so sánh vật chất trước/sau
export function outcome(fenBefore, fenAfter, me, mate) {
  if (mate) { const g = new Chess(fenAfter); return g.turn() === me ? '💀 Kết quả: <b>em bị chiếu hết</b>.' : '🏆 Kết quả: <b>chiếu hết</b>!'; }
  const a = material(fenBefore), b = material(fenAfter), opp = me === 'w' ? 'b' : 'w';
  const d = (b[me] - b[opp]) - (a[me] - a[opp]);
  if (d >= 1) return `📈 Kết quả: em <b>lời ${d} điểm</b>${d >= 9 ? ' (như ăn được hậu)' : d >= 5 ? ' (như ăn được xe)' : d >= 3 ? ' (như ăn được mã/tượng)' : ''}.`;
  if (d <= -1) return `📉 Kết quả: em <b>mất ${-d} điểm</b>${-d >= 9 ? ' (như mất hậu)' : -d >= 5 ? ' (như mất xe)' : -d >= 3 ? ' (như mất mã/tượng)' : ''}.`;
  return '';
}
export function evalWord(cp) {   // điểm stockfish (góc nhìn bên mình) → lời
  if (cp >= 9000) return 'thắng chắc (có đòn chiếu hết)';
  if (cp <= -9000) return 'sẽ bị chiếu hết';
  if (cp >= 300) return `hơn hẳn (khoảng +${(cp / 100).toFixed(1)})`;
  if (cp >= 100) return `nhỉnh hơn (khoảng +${(cp / 100).toFixed(1)})`;
  if (cp > -100) return 'gần cân bằng';
  if (cp > -300) return `kém hơn (khoảng ${(cp / 100).toFixed(1)})`;
  return `thua thiệt nặng (khoảng ${(cp / 100).toFixed(1)})`;
}
