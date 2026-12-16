// Chương 12: Tàn cuộc tốt. Đáp án "good" kiểm chứng bằng Stockfish (tools/sf_check.mjs).
const L = [];
const lesson = (ch, id, icon, title, steps) => L.push({ ch, id, icon, title, steps });
const SQ = (files, r1, r2) => { const o = []; for (const f of files) for (let r = r1; r <= r2; r++) o.push(f + r); return o; };

lesson(12, 'o-vuong', '⬛', 'Quy tắc ô vuông', [
  { t: 'info', text: 'Tốt chạy một mình, vua đen đuổi theo. Cách tính nhanh: vẽ <b>ô vuông</b> từ tốt tới hàng phong cấp. Nếu vua đen (đến lượt đi) <b>bước vào được</b> ô vuông → đuổi kịp. Không vào được → tốt phong hậu!', fen: '8/8/8/5k2/P7/8/8/K7', hl: SQ('abcde', 4, 8) },
  { t: 'quiz', text: 'Đến lượt <b>Trắng</b>. Vua đen có đuổi kịp tốt không? (Trắng đi a5 trước, ô vuông nhỏ lại.)', fen: '8/8/8/5k2/P7/8/8/K7 w - - 0 1', options: ['Có', 'Không – tốt chạy thoát'], answer: 1 },
  { t: 'quiz', text: 'Cũng thế cờ đó nhưng đến lượt <b>Đen</b>. Vua đen có đuổi kịp không?', fen: '8/8/8/5k2/P7/8/8/K7 b - - 0 1', options: ['Có – vua bước vào ô vuông (e5)', 'Không'], answer: 0 },
  { t: 'puzzle', text: 'Đến lượt Trắng. Đi nước <b>duy nhất</b> để thắng!', fen: '8/8/8/5k2/P7/8/8/K7 w - - 0 1', accept: 'good', good: ['a5'], wrong: 'Đi vua là chậm mất 1 nước – vua đen bước vào ô vuông!' },
  { t: 'play', text: 'Chạy tốt về đích và <b>phong hậu</b>! Máy cầm Đen (máy mạnh).', fen: '8/8/8/5k2/P7/8/8/K7 w - - 0 1', goal: 'promote', engine: true, max: 8 },
  { t: 'quiz', text: 'Tốt còn ở hàng 2 (chưa đi lần nào) thì tính ô vuông thế nào?', options: ['Từ hàng 2', 'Từ hàng 3 – vì lần đầu tốt được đi 2 ô'], answer: 1 },
]);
lesson(12, 'vua-truoc', '👑', 'Vua đi trước dẫn đường', [
  { t: 'info', text: 'Khi vua đen đứng chặn trước tốt, tốt không tự đi được. Bí quyết: đưa <b>vua mình lên trước tốt</b> để mở đường – vua chiếm các ô quan trọng ở phía trước.', fen: '4k3/8/4K3/4P3/8/8/8/8', arrows: [['e6', 'd7'], ['e6', 'f7']] },
  { t: 'puzzle', text: 'Đến lượt Trắng. Vua trắng phải đi đâu để thắng?', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', accept: 'good', good: ['Kd6', 'Kf6'], wrong: 'Lùi vua là mất chỗ đứng phía trước – hòa mất!' },
  { t: 'play', text: 'Đưa tốt lên <b>phong hậu</b>! (vua đi trước, tốt theo sau)', fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', goal: 'promote', engine: true, max: 15 },
  { t: 'play', text: 'Khó hơn: vua trắng còn ở xa. Đưa vua lên trước rồi phong hậu!', fen: '8/8/8/8/k7/8/2KP4/8 w - - 0 1', goal: 'promote', engine: true, max: 20 },
]);
lesson(12, 'doi-vua', '🧍', 'Đối vua', [
  { t: 'info', text: '<b>Đối vua</b>: hai vua đứng thẳng hàng, cách nhau <b>1 ô</b>. Bên <b>không phải đi</b> là bên "giữ đối vua" – có lợi, vì vua bên kia buộc phải nhường đường.', fen: '8/8/8/4k3/8/4K3/8/8', hl: ['e3', 'e5'], arrows: [['e3', 'e5', '#3a7bd5']] },
  { t: 'puzzle', text: 'Đến lượt Trắng: hãy <b>giành đối vua</b> để thắng!', fen: '8/8/3k4/8/2K5/3P4/8/8 w - - 0 1', accept: 'good', good: ['Kd4'], done: 'Kd4! Hai vua đối mặt và đến lượt Đen phải nhường đường.' },
  { t: 'quiz', text: 'Đến lượt Trắng. Trắng có thắng được không?', fen: '8/8/3k4/8/3K4/3P4/8/8 w - - 0 1', options: ['Có', 'Không – Đen đang giữ đối vua, chỉ hòa'], answer: 1 },
  { t: 'puzzle', text: 'Giờ em cầm <b>Đen</b> và phải <b>giữ hòa</b>. Đi nước duy nhất!', fen: '8/5k2/8/5PK1/8/8/8/8 b - - 0 1', accept: 'good', good: ['Kg7'], flip: true, wrong: 'Vua đen phải đứng đối mặt với vua trắng!', done: 'Kg7! Đen giữ đối vua – Trắng không tiến lên được.' },
  { t: 'play', text: 'Cầm <b>Đen</b>, giữ hòa trước máy trong <b>20 nước</b>! Mẹo: luôn đứng trước tốt, giành đối vua.', fen: '4k3/8/8/4P3/4K3/8/8/8 b - - 0 1', goal: 'hold', engine: true, max: 20, flip: true },
]);
lesson(12, 'tot-thong', '🏃', 'Tốt thông & đột phá', [
  { t: 'info', text: '<b>Tốt thông</b> là tốt không còn tốt đối phương nào chặn phía trước trên cột của nó và 2 cột bên cạnh. Tốt thông rất nguy hiểm – nó có thể chạy về phong hậu!', fen: '4k3/8/8/8/3P4/8/8/4K3', hl: SQ('cde', 5, 8) },
  { t: 'click', text: 'Tốt trắng nào là <b>tốt thông</b>?', fen: '4k3/3p1p2/1p6/4P3/P7/7P/8/4K3', answer: ['h3'] },
  { t: 'info', text: 'Khi 3 tốt đối mặt 3 tốt, có một đòn <b>đột phá</b> kinh điển: hy sinh tốt giữa để mở đường cho một tốt thông chạy về đích.', fen: '8/ppp5/8/PPP5/8/8/8/k6K' },
  { t: 'puzzle', text: 'Tìm nước <b>đột phá</b> thắng cờ!', fen: '8/ppp5/8/PPP5/8/8/8/k6K w - - 0 1', accept: 'good', good: ['b6'], done: 'b6! Đen ăn kiểu gì thì một tốt trắng cũng thành tốt thông và phong hậu.' },
  { t: 'play', text: 'Chơi tiếp sau đòn đột phá: <b>phong hậu</b> trước vua đen!', fen: '8/pp6/1p6/P1P5/8/8/8/k6K w - - 0 2', goal: 'promote', engine: true, max: 6 },
]);
lesson(12, 'tot-bien', '🚩', 'Tốt cột biên', [
  { t: 'info', text: 'Tốt ở <b>cột a hoặc h</b> rất khó thắng: nếu vua đen chiếm được <b>góc phong cấp</b> thì ván cờ hòa, kể cả khi vua trắng đứng ngay bên cạnh!', fen: '7k/8/6K1/7P/8/8/8/8', hl: ['h8'] },
  { t: 'quiz', text: 'Vua đen đã vào góc h8. Kết quả là gì?', fen: '7k/8/8/6KP/8/8/8/8 b - - 0 1', options: ['Trắng thắng', 'Hòa'], answer: 1 },
  { t: 'play', text: 'Cầm <b>Đen</b>: đứng ở góc, giữ hòa <b>15 nước</b>! (Coi chừng: đừng rời góc quá xa.)', fen: '7k/8/8/6KP/8/8/8/8 b - - 0 1', goal: 'hold', engine: true, max: 15, flip: true },
]);

export const L3 = L;
