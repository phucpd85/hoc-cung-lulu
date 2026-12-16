// Cấp 3: chương 14 (khai cuộc cụ thể), 15 (trung cuộc), 16 (cấu trúc tốt), 17 (tấn công vua)
// puzzle nhiều nước + notes {số nửa-nước đã đi: lời bình} dùng làm "luyện thế khai cuộc"
const L = [];
const lesson = (ch, id, icon, title, steps) => L.push({ ch, id, icon, title, steps });
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const AFTER_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
const AFTER_D4 = 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1';

// ═════════ Chương 14: Khai cuộc cụ thể ═════════
lesson(14, 'van-co-y', '🇮🇹', 'Ván cờ Ý (cầm Trắng)', [
  { t: 'info', text: '<b>Ván cờ Ý</b> là khai cuộc hợp nhất cho người mới: 1.e4 e5 2.Nf3 Nc6 3.<b>Bc4</b>. Tượng c4 nhắm thẳng vào <b>ô f7</b> – ô yếu nhất của Đen.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R', arrows: [['c4', 'f7', '#e0453a']] },
  { t: 'replay', text: 'Phương án yên tĩnh (Giuoco Pianissimo): ra quân, nhập thành, xe vào e1. Bấm ▶.', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O', 'Re1'], notes: { 5: 'Bc4 – tượng nhắm f7.', 7: 'c3 – chuẩn bị đẩy d4 sau này, và cho tượng một đường lui.', 9: 'd3 – bảo vệ tốt e4 chắc chắn.', 11: 'Nhập thành – vua an toàn.', 13: 'Re1 – xe ủng hộ trung tâm. Trắng đã ra quân xong!' } },
  { t: 'puzzle', text: 'Giờ em tự đi! Cầm Trắng, đi đúng các nước của ván cờ Ý (Lu lu cầm Đen).', fen: START, solution: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O', 'Re1'], notes: { 1: 'Chiếm trung tâm!', 3: 'Mã ra, dọa tốt e5.', 5: 'Tượng nhắm f7!', 9: 'Giữ e4 thật chắc.', 11: 'Vua vào nơi an toàn.' }, done: 'Thuộc rồi! Kế hoạch tiếp theo của Trắng: Nbd2 – Nf1 – Ng3 và đẩy d4 khi thời cơ đến.' },
  { t: 'replay', text: 'Cẩn thận bẫy <b>"Gan rán"</b> (Fried Liver): nếu Đen phòng thủ sai, mã trắng thí vào f7!', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'Ng5', 'd5', 'exd5', 'Nxd5', 'Nxf7', 'Kxf7', 'Qf3+', 'Ke6', 'Nc3'], notes: { 7: 'Ng5 – hai quân trắng cùng đánh f7.', 10: 'Nxd5?! – Đen ăn lại tốt nhưng mở đường cho Trắng.', 11: 'Nxf7!! – thí mã!', 13: 'Qf3+ – vua đen phải ra giữa bàn.', 15: 'Vua đen bị phơi ra giữa bàn – rất nguy hiểm cho Đen.' } },
  { t: 'puzzle', text: 'Cầm <b>Đen</b>: sau 5.exd5, đừng ăn lại bằng mã! Tìm nước phòng thủ hay: đưa mã đi <b>dọa tượng c4</b>.', fen: 'r1bqkb1r/ppp2ppp/2n2n2/3Pp1N1/2B5/8/PPPP1PPP/RNBQK2R b KQkq - 0 5', accept: 'good', good: ['Na5'], sfskip: true, flip: true, done: 'Na5! – đuổi tượng trắng khỏi đường chéo nhắm f7. Đen mất 1 tốt nhưng ra quân nhanh hơn.' },
  { t: 'quiz', text: 'Trong ván cờ Ý, tượng c4 nhắm vào ô nào?', options: ['e6', 'f7', 'h7'], answer: 1 },
]);
lesson(14, 'hai-ma', '🐴', 'Phòng thủ hai mã (cầm Đen)', [
  { t: 'info', text: 'Khi Trắng đi 1.e4, em có thể đáp <b>1...e5</b> rồi ra mã c6, mã f6: <b>Phòng thủ hai mã</b>. Mã f6 phản công ngay tốt e4!', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R', arrows: [['f6', 'e4', '#e0453a']], flip: true },
  { t: 'puzzle', text: 'Cầm <b>Đen</b>, đi theo phương án chắc chắn: e5, Nc6, Nf6, Be7, nhập thành.', fen: AFTER_E4, solution: ['e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'd3', 'Be7', 'O-O', 'O-O'], flip: true, notes: { 1: 'Tranh trung tâm!', 3: 'Mã bảo vệ e5.', 5: 'Mã thứ hai ra, dọa e4.', 7: 'Tượng ra, chuẩn bị nhập thành.' }, done: 'Đen ra quân đẹp, vua an toàn – hai bên cân bằng.' },
  { t: 'quiz', text: 'Nếu Trắng đi 4.Ng5 tấn công f7, sau 4...d5 5.exd5, Đen nên đi gì?', options: ['Nxd5 ăn lại ngay', 'Na5 dọa tượng'], answer: 1 },
]);
lesson(14, 'london', '🇬🇧', 'Hệ thống London (cầm Trắng)', [
  { t: 'info', text: '<b>Hệ thống London</b>: Trắng xếp quân gần như giống nhau mọi ván – d4, <b>Bf4</b>, e3, Nf3, c3, Bd3, Nbd2. Dễ nhớ, chắc chắn! Ba tốt c3-d4-e3 tạo thành "tam giác" vững chãi.', fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R', hl: ['c3', 'd4', 'e3', 'f4'] },
  { t: 'puzzle', text: 'Cầm Trắng, xếp thế London (Lu lu cầm Đen).', fen: START, solution: ['d4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6', 'Nbd2', 'Bd6', 'Bg3', 'O-O', 'Bd3'], notes: { 3: 'Tượng ra TRƯỚC khi đẩy e3 – để tượng không bị nhốt.', 9: 'c3 – tam giác tốt c3-d4-e3.', 13: 'Bg3 – không cho Đen đổi tượng có lợi.' }, done: 'Xong thế London! Tiếp theo Trắng nhập thành và có thể tấn công bằng Ne5, Qf3 hoặc h4.' },
  { t: 'quiz', text: 'Vì sao trong London phải đi Bf4 <b>trước</b> e3?', options: ['Vì đi e3 trước sẽ nhốt tượng c1 lại', 'Vì luật bắt buộc', 'Không có lý do'], answer: 0 },
]);
lesson(14, 'caro-kann', '🛡️', 'Caro-Kann (cầm Đen)', [
  { t: 'info', text: '<b>Caro-Kann</b> (1.e4 c6): Đen chuẩn bị d5 bằng tốt c6, rồi ra <b>tượng ô trắng</b> ra ngoài <b>trước</b> khi đẩy e6. Rất chắc chắn – nhiều vua cờ thế giới dùng!', fen: 'rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR', arrows: [['c8', 'f5']], flip: true },
  { t: 'puzzle', text: 'Cầm <b>Đen</b>, đi phương án chính của Caro-Kann.', fen: AFTER_E4, solution: ['c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg6', 'Nf3', 'Nd7'], flip: true, notes: { 1: 'c6 – chuẩn bị d5.', 3: 'd5 – tranh trung tâm.', 7: 'Bf5 – tượng ra trước khi đi e6!', 9: 'Bg6 – tượng lui nhưng vẫn ở đường chéo đẹp.' }, done: 'Tiếp theo Đen đi Ngf6, e6, Be7 và nhập thành – thế cờ rất vững.' },
  { t: 'quiz', text: 'Trong Caro-Kann, vì sao Đen ra tượng c8 trước khi đẩy e6?', options: ['Để tượng không bị tốt e6 nhốt lại', 'Để chiếu vua', 'Để đổi hậu'], answer: 0 },
]);
lesson(14, 'gambit-hau', '♛', 'Gambit Hậu từ chối (cầm Đen)', [
  { t: 'info', text: '1.d4 d5 2.<b>c4</b> – Trắng "mời" Đen ăn tốt c4 (gambit = hy sinh để lấy thế). Cách chắc chắn: <b>từ chối</b> bằng 2...e6, giữ vững tốt d5.', fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR', arrows: [['c4', 'd5', '#e0453a'], ['e6', 'd5']], flip: true },
  { t: 'puzzle', text: 'Cầm <b>Đen</b>, đi Gambit Hậu từ chối.', fen: AFTER_D4, solution: ['d5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'O-O', 'Nf3', 'Nbd7'], flip: true, notes: { 3: 'e6 – từ chối, giữ d5.', 7: 'Be7 – gỡ ghim mã f6.' }, done: 'Thế cờ vững chắc. Đen sau này phản công bằng c5 hoặc e5.' },
  { t: 'replay', text: '<b>Bẫy con voi</b>: nếu Trắng tham ăn tốt d5, Đen thắng quân! Bấm ▶.', moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'cxd5', 'exd5', 'Nxd5', 'Nxd5', 'Bxd8', 'Bb4+', 'Qd2', 'Bxd2+', 'Kxd2', 'Kxd8'], notes: { 11: 'Nxd5?? – Trắng tưởng mã f6 bị ghim nên ăn tốt.', 12: 'Nxd5! – Đen bỏ hậu!', 13: 'Bxd8 – Trắng ăn hậu…', 14: 'Bb4+! – chiếu, và hậu trắng sẽ mất.', 18: 'Kết quả: Đen hơn một con mã!' } },
  { t: 'puzzle', text: 'Trắng vừa tham ăn: 6.Nxd5?? Cầm Đen, sập bẫy con voi!', fen: 'r1bqkb1r/pppn1ppp/5n2/3N2B1/3P4/8/PP2PPPP/R2QKBNR b KQkq - 0 6', solution: ['Nxd5', 'Bxd8', 'Bb4+', 'Qd2', 'Bxd2+', 'Kxd2', 'Kxd8'], flip: true, done: 'Đen hơn một mã. Bài học: đừng tưởng quân bị ghim là không đi được!' },
]);
lesson(14, 'scotch', '🏴', 'Khai cuộc Scotch (cầm Trắng)', [
  { t: 'info', text: '<b>Scotch</b>: 1.e4 e5 2.Nf3 Nc6 3.<b>d4</b> – Trắng mở trung tâm ngay. Sau khi đổi tốt, mã trắng đứng đẹp ở d4.', fen: 'r1bqkbnr/pppp1ppp/2n5/8/3NP3/8/PPP2PPP/RNBQKB1R', hl: ['d4', 'e4'] },
  { t: 'puzzle', text: 'Cầm Trắng, đi phương án Scotch.', fen: START, solution: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'e5', 'Qe7', 'Qe2', 'Nd5', 'c4'], notes: { 5: 'd4 – mở trung tâm!', 7: 'Mã ăn lại, đứng giữa bàn.', 11: 'e5 – đuổi mã f6.', 15: 'c4 – đuổi mã lần nữa, Trắng chiếm nhiều không gian.' } },
]);
lesson(14, 'khai-cuoc-on', '📋', 'Ôn tập khai cuộc', [
  { t: 'quiz', text: 'Khai cuộc nào bắt đầu bằng 1.e4 c6?', options: ['Ván cờ Ý', 'Caro-Kann', 'London'], answer: 1 },
  { t: 'quiz', text: 'Khai cuộc nào Trắng xếp tốt c3-d4-e3 và tượng f4?', options: ['London', 'Scotch', 'Gambit Hậu'], answer: 0 },
  { t: 'quiz', text: '"Gambit" nghĩa là gì?', options: ['Hy sinh quân (thường là tốt) để lấy thế', 'Chiếu hết nhanh', 'Đổi hậu'], answer: 0 },
  { t: 'quiz', text: 'Học khai cuộc thế nào là tốt nhất cho người mới?', options: ['Học thuộc thật dài 20 nước', 'Hiểu ý tưởng: trung tâm, ra quân, nhập thành, rồi học vài nước chính'], answer: 1 },
]);

// ═════════ Chương 15: Trung cuộc – lập kế hoạch ═════════
lesson(15, 'tuong-tot-xau', '🎭', 'Tượng tốt & tượng xấu', [
  { t: 'info', text: '<b>Tượng xấu</b>: tượng bị chính các tốt nhà mình đứng trên ô cùng màu chặn đường. Ở đây tốt trắng c3-d4-e5 đều ở ô tối → tượng ô tối c1 rất <b>xấu</b>, tượng ô trắng f1 thì <b>tốt</b>.', fen: '4k3/8/8/4P3/3P4/2P5/8/2B1KB2', hl: ['c3', 'd4', 'e5'] },
  { t: 'quiz', text: 'Trong thế cờ trên, tượng nào của Trắng là tượng xấu?', fen: '4k3/8/8/4P3/3P4/2P5/8/2B1KB2 w - - 0 1', options: ['Tượng c1 (ô tối)', 'Tượng f1 (ô trắng)'], answer: 0 },
  { t: 'quiz', text: 'Muốn tượng của mình "tốt" hơn, nên xếp tốt ở ô màu nào?', options: ['Cùng màu với tượng', 'Khác màu với tượng'], answer: 1 },
]);
lesson(15, 'tien-don', '🏯', 'Tiền đồn cho mã', [
  { t: 'info', text: '<b>Tiền đồn</b>: ô ở sâu trong đất đối phương, được tốt mình bảo vệ và <b>không tốt đối phương nào đuổi được</b>. Mã đứng ở tiền đồn mạnh ngang một con xe!', fen: 'r4rk1/pp3ppp/3p4/3N4/4P3/8/PPP2PPP/R4RK1', hl: ['d5'], arrows: [['e4', 'd5', '#3a7bd5']] },
  { t: 'click', text: 'Bấm vào ô <b>tiền đồn</b> tốt nhất cho mã trắng (ô được tốt bảo vệ, Đen không có tốt nào đuổi được).', fen: 'r4rk1/pp3ppp/3p4/8/4P3/2N5/PPP2PPP/R4RK1', answer: ['d5'] },
  { t: 'puzzle', text: 'Đưa mã vào tiền đồn!', fen: 'r4rk1/pp3ppp/3p4/8/4P3/2N5/PPP2PPP/R4RK1 w - - 0 1', accept: 'good', good: ['Nd5'], sfskip: true },
  { t: 'quiz', text: 'Vì sao ô f5 không phải tiền đồn tốt cho mã trắng trong thế cờ trên?', options: ['Tốt g7 đen đẩy g6 là đuổi được mã', 'Vì f5 quá xa'], answer: 0 },
]);
lesson(15, 'cot-mo', '🛣️', 'Cột mở & xe hàng 7', [
  { t: 'info', text: '<b>Cột mở</b>: cột không còn con tốt nào. Xe thích đứng ở cột mở để tiến sâu vào trận địa đối phương – đặc biệt là <b>hàng 7</b> (với Trắng), nơi có các tốt đen chưa đi.', fen: 'r5k1/pp3ppp/8/4p3/4P3/8/PP3PPP/3R2K1', hl: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'] },
  { t: 'click', text: 'Bấm 1 ô thuộc một <b>cột mở</b>.', fen: 'r5k1/pp3ppp/8/4p3/4P3/8/PP3PPP/R5K1', answer: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'], mode: 'any' },
  { t: 'puzzle', text: 'Đưa xe vào <b>cột mở</b>!', fen: 'r5k1/pp3ppp/8/4p3/4P3/8/PP3PPP/R5K1 w - - 0 1', accept: 'good', good: ['Rc1', 'Rd1'], sfskip: true },
  { t: 'puzzle', text: 'Xe đang ở cột mở. Giờ tiến lên <b>hàng 7</b> tấn công các tốt đen!', fen: 'r5k1/pp3ppp/8/4p3/4P3/8/PP3PPP/3R2K1 w - - 0 1', accept: 'good', good: ['Rd7'], sfskip: true, done: 'Xe hàng 7 tấn công tốt b7 và f7 – rất khó chịu cho Đen!' },
]);
lesson(15, 'ke-hoach', '🗺️', 'Lập kế hoạch & đổi quân', [
  { t: 'info', text: 'Khi không có đòn chiến thuật, hãy <b>lập kế hoạch</b>:<br>1️⃣ Tìm <b>điểm yếu</b> của đối phương (tốt yếu, vua hở, ô trống)<br>2️⃣ Tìm <b>quân kém</b> nhất của mình và đưa nó tới ô tốt hơn<br>3️⃣ Dồn quân tấn công điểm yếu', fen: 'r4rk1/pp3ppp/3p4/8/4P3/2N5/PPP2PPP/R4RK1' },
  { t: 'quiz', text: 'Em đang <b>hơn</b> một con xe. Đối phương đề nghị đổi hậu. Em nên…', options: ['Đồng ý đổi – càng ít quân, phần hơn càng rõ', 'Tránh đổi'], answer: 0 },
  { t: 'quiz', text: 'Em đang <b>thua</b> quân. Em nên…', options: ['Đổi hết quân cho nhanh', 'Tránh đổi quân, tìm cơ hội phản công'], answer: 1 },
  { t: 'quiz', text: 'Quân nào nên được "cải thiện" trước?', options: ['Quân đang đứng tốt nhất', 'Quân đang đứng kém nhất (ít ô đi nhất)'], answer: 1 },
]);

// ═════════ Chương 16: Cấu trúc tốt ═════════
lesson(16, 'co-lap', '🏝️', 'Tốt cô lập', [
  { t: 'info', text: '<b>Tốt cô lập</b>: không còn tốt cùng màu nào ở <b>2 cột bên cạnh</b> → không tốt nào bảo vệ được nó. Tốt cô lập thường là <b>điểm yếu</b>, nhưng cũng giúp quân mình có cột nửa mở.', fen: '4k3/pp3ppp/8/8/3P4/8/PP3PPP/4K3', hl: ['d4'] },
  { t: 'click', text: 'Bấm vào <b>các tốt trắng cô lập</b>.', fen: '4k3/8/8/8/8/8/P2P2PP/4K3', answer: ['a2', 'd2'], mode: 'all', verify: 'isolated' },
  { t: 'quiz', text: 'Ô ngay trước tốt cô lập của đối phương là chỗ tốt để đặt quân nào?', options: ['Mã (đối phương không đuổi được bằng tốt)', 'Vua'], answer: 0 },
]);
lesson(16, 'chong', '🗼', 'Tốt chồng', [
  { t: 'info', text: '<b>Tốt chồng</b>: 2 tốt cùng màu trên <b>một cột</b> (thường do ăn quân). Tốt chồng khó tự bảo vệ và khó đi tiến.', fen: '4k3/8/8/8/8/2P5/PPP3PP/4K3', hl: ['c2', 'c3'] },
  { t: 'click', text: 'Bấm vào <b>các tốt trắng bị chồng</b>.', fen: '4k3/8/8/8/5P2/1P3P2/PP4PP/4K3', answer: ['b2', 'b3', 'f3', 'f4'], mode: 'all', verify: 'doubled' },
  { t: 'quiz', text: 'Tốt chồng thường sinh ra khi nào?', options: ['Khi một tốt ăn quân sang cột có sẵn tốt mình', 'Khi nhập thành'], answer: 0 },
]);
lesson(16, 'lac-hau', '🐢', 'Tốt lạc hậu & chuỗi tốt', [
  { t: 'info', text: '<b>Tốt lạc hậu</b>: tốt bị bỏ lại phía sau, các tốt bên cạnh đã tiến lên nên không bảo vệ được nó, và ô trước nó bị đối phương kiểm soát. Ở đây tốt d6 đen lạc hậu, ô d5 là lỗ hổng.', fen: '4k3/8/3p4/4p3/4P3/8/8/4K3', hl: ['d6', 'd5'] },
  { t: 'info', text: '<b>Chuỗi tốt</b>: các tốt nối chéo nhau, tốt sau bảo vệ tốt trước. Mẹo tấn công chuỗi tốt: đánh vào <b>gốc</b> chuỗi (con tốt cuối cùng, không ai bảo vệ).', fen: '4k3/5p2/4p3/3pP3/3P4/8/8/4K3', hl: ['f7'], arrows: [['d5', 'e6', '#3a7bd5'], ['e6', 'f7', '#3a7bd5']] },
  { t: 'click', text: 'Chuỗi tốt đen d5-e6-f7: bấm vào <b>gốc</b> của chuỗi.', fen: '4k3/5p2/4p3/3pP3/3P4/8/8/4K3', answer: ['f7'] },
]);
lesson(16, 'da-so', '➕', 'Đa số tốt & tốt thông', [
  { t: 'info', text: 'Bên nào có <b>nhiều tốt hơn ở một cánh</b> (đa số tốt) thì có thể đẩy chúng lên để tạo ra <b>tốt thông</b>. Ở đây Trắng có 3 tốt đấu 2 ở cánh hậu.', fen: '6k1/pp3ppp/8/8/8/8/PPP2PPP/6K1', hl: ['a2', 'b2', 'c2', 'a7', 'b7'] },
  { t: 'quiz', text: 'Với đa số tốt 3 đấu 2 ở cánh hậu, Trắng nên đẩy tốt nào trước để tạo tốt thông?', fen: '6k1/pp3ppp/8/8/8/8/PPP2PPP/6K1 w - - 0 1', options: ['Tốt không bị đối diện (tốt c)', 'Tốt h'], answer: 0 },
  { t: 'play', text: 'Thử thách: dùng đa số tốt cánh hậu để <b>phong hậu</b>! (máy mạnh cầm Đen)', fen: '6k1/pp3ppp/8/8/8/8/PPP2PPP/6K1 w - - 0 1', goal: 'promote', engine: true, max: 45 },
]);

// ═════════ Chương 17: Tấn công vua ═════════
lesson(17, 'greek-gift', '🎁', 'Món quà Hy Lạp (Bxh7+)', [
  { t: 'info', text: '<b>Món quà Hy Lạp</b>: tượng thí vào h7 chiếu (Bxh7+), vua ăn tượng, rồi <b>mã g5+</b> và <b>hậu h5</b> tràn vào chiếu hết! Điều kiện: tượng d3, mã f3 nhảy được g5, hậu đi được h5, và Đen <b>không có mã f6</b> phòng thủ.', fen: 'r1bq1rk1/ppp2ppp/4p3/3pP3/3P4/3B1N2/PPP2PPP/R2QK2R', arrows: [['d3', 'h7', '#e0453a'], ['f3', 'g5', '#3a7bd5'], ['d1', 'h5', '#3a7bd5']] },
  { t: 'lpuz', theme: 'greekGift', n: 4, text: 'Tìm đòn <b>thí tượng vào h7 (hoặc h2)</b>!' },
]);
lesson(17, 'tan-cong-canh-vua', '⚔️', 'Tấn công cánh vua', [
  { t: 'info', text: 'Khi tấn công vua: <b>dồn nhiều quân</b> về phía vua đối phương (càng nhiều quân tấn công hơn quân phòng thủ càng tốt), <b>mở cột</b> trước vua, và sẵn sàng <b>thí quân</b> để phá lớp tốt che vua.', fen: 'r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1' },
  { t: 'lpuz', theme: 'kingsideAttack', n: 5, text: 'Tấn công vua!' },
  { t: 'lpuz', theme: 'attackingF2F7', n: 3, text: 'Đánh vào ô yếu <b>f7 / f2</b>!' },
]);
lesson(17, 'vua-ho', '🌬️', 'Vua bị hở & phòng thủ', [
  { t: 'info', text: 'Vua bị mất lớp tốt che chắn là <b>vua hở</b> – rất dễ bị chiếu. Bài học phòng thủ: <b>đừng đẩy bừa tốt trước vua</b>, giữ một quân nhẹ (mã f6/f3) gần vua, và đổi bớt quân tấn công của đối phương.', fen: 'r4rk1/ppp2p1p/6p1/8/8/8/PPP2PPP/R4RK1' },
  { t: 'lpuz', theme: 'exposedKing', n: 4, text: 'Vua đối phương bị hở – tấn công!' },
  { t: 'lpuz', theme: 'defensiveMove', n: 3, text: 'Giờ em phải <b>phòng thủ</b>!' },
]);

export const L5 = L;
