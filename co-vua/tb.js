// Bảng tra tàn cuộc 3 quân (vua + hậu/xe trắng đấu vua đen): số nước tới chiếu hết khi tối ưu.
// Mảng 262144 byte: chỉ số (wk*64 + wx)*64 + bk, ô 0..63 = a1..h8; giá trị = số nửa-nước tới chiếu hết khi TRẮNG đi
// (255 = hòa/không hợp lệ). Sinh bằng tools/build_tb.mjs.
const X = (s) => s & 7, Y = (s) => s >> 3;
const adj = (a, b) => Math.max(Math.abs(X(a) - X(b)), Math.abs(Y(a) - Y(b))) <= 1;
const KD = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const RD = KD.slice(0, 4), QD = KD;
// ô `t` có bị quân x (loại p: 'q'|'r') ở `wx` tấn công không (vua trắng wk chắn đường; ô `ignore` coi như trống)
export function pieceAttacks(p, wx, t, wk) {
  if (wx === t) return false; const dx = Math.sign(X(t) - X(wx)), dy = Math.sign(Y(t) - Y(wx));
  const straight = X(t) === X(wx) || Y(t) === Y(wx), diag = Math.abs(X(t) - X(wx)) === Math.abs(Y(t) - Y(wx));
  if (!(straight || (p === 'q' && diag))) return false;
  let x = X(wx) + dx, y = Y(wx) + dy;
  while (x !== X(t) || y !== Y(t)) { if (x + y * 8 === wk) return false; x += dx; y += dy; }
  return true;
}
export const idx = (wk, wx, bk) => (wk * 64 + wx) * 64 + bk;
// nước đi của vua đen (đến lượt đen): danh sách ô hợp lệ; 'cap' nếu ăn được quân trắng không được bảo vệ
export function blackMoves(p, wk, wx, bk) {
  const out = [];
  for (const [dx, dy] of KD) {
    const x = X(bk) + dx, y = Y(bk) + dy; if (x < 0 || y < 0 || x > 7 || y > 7) continue; const t = x + y * 8;
    if (adj(t, wk)) continue;
    if (t === wx) { out.push(t); continue; }   // ăn quân (không kề vua trắng vì đã loại ở trên)
    if (pieceAttacks(p, wx, t, wk)) continue;
    out.push(t);
  }
  return out;
}
export function whiteMoves(p, wk, wx, bk) {
  const out = [];
  for (const [dx, dy] of KD) { const x = X(wk) + dx, y = Y(wk) + dy; if (x < 0 || y < 0 || x > 7 || y > 7) continue; const t = x + y * 8; if (t === wx || adj(t, bk)) continue; out.push([wk, t]); }
  for (const [dx, dy] of p === 'q' ? QD : RD) { let x = X(wx) + dx, y = Y(wx) + dy; while (x >= 0 && y >= 0 && x < 8 && y < 8) { const t = x + y * 8; if (t === wk || t === bk) break; out.push([wx, t]); x += dx; y += dy; } }
  return out;
}
export const inCheck = (p, wk, wx, bk) => pieceAttacks(p, wx, bk, wk);

const cache = {};
export async function loadTB(p) {
  if (cache[p]) return cache[p];
  const r = await fetch(`tb_k${p}k.bin`); cache[p] = new Uint8Array(await r.arrayBuffer()); return cache[p];
}
// giá trị khi ĐEN đi (từ bảng trắng-đi): 0 = đen đã bị chiếu hết; 255 = hòa
export function btmValue(T, p, wk, wx, bk) {
  const ms = blackMoves(p, wk, wx, bk);
  if (!ms.length) return inCheck(p, wk, wx, bk) ? 0 : 255;
  let worst = -1; for (const t of ms) { if (t === wx) return 255; const v = T[idx(wk, wx, t)]; if (v === 255) return 255; worst = Math.max(worst, v); }
  return worst + 1;
}
// nước trắng tốt nhất: [from, to] (chỉ số ô)
export function bestWhite(T, p, wk, wx, bk) {
  let best = null, bv = 999;
  for (const [f, t] of whiteMoves(p, wk, wx, bk)) {
    const nk = f === wk ? t : wk, nx = f === wx ? t : wx; if (inCheck(p, nk, nx, bk) && false) {}
    const v = btmValue(T, p, nk, nx, bk); if (v !== 255 && v < bv) { bv = v; best = [f, t]; }
  }
  return best ? { from: best[0], to: best[1], dtm: bv } : null;
}
export const sqName = (s) => 'abcdefgh'[X(s)] + (Y(s) + 1);
export const sqIdx = (n) => n.charCodeAt(0) - 97 + (+n[1] - 1) * 8;
