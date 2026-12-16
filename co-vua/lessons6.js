// Cấp 3: chương 18 (chiến thuật nâng cao), 19 (tàn cuộc nâng cao), 20 (ván cờ kinh điển)
const L = [];
const lesson = (ch, id, icon, title, steps) => L.push({ ch, id, icon, title, steps });
const E = '8/8/8/8/8/8/8/8';
const sp = (s) => s.split(' ');

// ═════════ Chương 18: Chiến thuật nâng cao ═════════
lesson(18, 'keo-du', '🧲', 'Kéo dụ & làm chệch', [
  { t: 'info', text: '<b>Kéo dụ</b>: thí quân để <b>kéo</b> quân đối phương (thường là vua) tới một ô xấu.<br><b>Làm chệch</b>: buộc một quân phòng thủ phải <b>rời</b> nhiệm vụ của nó – "kéo người gác cổng đi chỗ khác".', fen: E },
  { t: 'lpuz', theme: 'attraction', n: 3, text: 'Đòn <b>kéo dụ</b>: kéo quân đối phương tới ô chết!' },
  { t: 'lpuz', theme: 'deflection', n: 4, text: 'Đòn <b>làm chệch</b>: đuổi quân phòng thủ đi!' },
]);
lesson(18, 'an-phong-thu', '🛡️', 'Ăn quân phòng thủ & dọn đường', [
  { t: 'info', text: '<b>Ăn quân phòng thủ</b>: ăn (hoặc đổi) quân đang bảo vệ một quân khác/ô quan trọng – sau đó thứ được bảo vệ bị "bỏ trống".<br><b>Dọn đường</b>: dời quân mình ra khỏi một ô hay đường để quân khác dùng.', fen: E },
  { t: 'lpuz', theme: 'capturingDefender', n: 4, text: 'Ăn quân đang <b>phòng thủ</b>!' },
  { t: 'lpuz', theme: 'clearance', n: 3, text: 'Đòn <b>dọn đường</b>!' },
]);
lesson(18, 'chan-xquang', '🚧', 'Chặn đường & X-quang', [
  { t: 'info', text: '<b>Chặn đường</b>: đặt quân vào giữa 2 quân đối phương để cắt liên lạc phòng thủ.<br><b>X-quang</b>: quân tấn công "xuyên" qua một quân để kiểm soát ô phía sau.', fen: E },
  { t: 'lpuz', theme: 'interference', n: 3, text: 'Đòn <b>chặn đường</b>!' },
  { t: 'lpuz', theme: 'xRayAttack', n: 3, text: 'Đòn <b>X-quang</b>!' },
]);
lesson(18, 'trung-gian', '⏸️', 'Nước trung gian & nước lặng', [
  { t: 'info', text: '<b>Nước trung gian</b>: thay vì ăn lại ngay như đối phương chờ đợi, chen vào một nước <b>mạnh hơn</b> (chiếu, dọa) trước.<br><b>Nước lặng</b>: một nước không chiếu, không ăn – nhưng tạo ra mối đe dọa không đỡ nổi.', fen: E },
  { t: 'lpuz', theme: 'intermezzo', n: 3, text: 'Tìm <b>nước trung gian</b>!' },
  { t: 'lpuz', theme: 'quietMove', n: 3, text: 'Tìm <b>nước lặng</b> chết người!' },
]);
lesson(18, 'het-nuoc', '🔒', 'Ép hết nước & phong cấp thấp', [
  { t: 'info', text: '<b>Ép hết nước</b> (zugzwang): đối phương <b>phải</b> đi, mà nước nào cũng làm thế cờ tệ đi. Hay gặp ở tàn cuộc.<br><b>Phong cấp thấp</b>: phong mã/xe thay vì hậu – để chiếu, hoặc để tránh hòa pat.', fen: E },
  { t: 'lpuz', theme: 'zugzwang', n: 3, text: 'Ép đối phương <b>hết nước tốt</b>!' },
  { t: 'lpuz', theme: 'underPromotion', n: 2, text: 'Phong cấp – nhưng có phải hậu không?' },
  { t: 'quiz', text: 'Đang thua rất nhiều, có cách nào cứu hòa?', options: ['Chiếu mãi (chiếu liên tục không dứt) hoặc tạo hòa pat', 'Không có cách nào'], answer: 0 },
]);

// ═════════ Chương 19: Tàn cuộc nâng cao ═════════
lesson(19, 'lucena', '🌉', 'Thế Lucena – "bắc cầu"', [
  { t: 'info', text: '<b>Thế Lucena</b>: xe + tốt ở hàng 7 đấu xe. Vua trắng đứng trước tốt nhưng bị chiếu liên tục. Bí quyết <b>"bắc cầu"</b>: đưa xe lên hàng 4 để chặn các nước chiếu của xe đen, rồi phong hậu.', fen: '1K6/1P1k4/8/8/8/8/r7/5R2', arrows: [['f1', 'f4', '#3a7bd5']] },
  { t: 'play', text: 'Thử thắng thế Lucena! (máy mạnh cầm Đen) Mẹo: chiếu đẩy vua đen ra xa, xe lên hàng 4, rồi vua ra khỏi góc.', fen: '1K6/1P1k4/8/8/8/8/r7/5R2 w - - 0 1', goal: 'promote', engine: true, max: 30 },
]);
lesson(19, 'philidor', '🧱', 'Thế Philidor – thủ hòa', [
  { t: 'info', text: '<b>Thế Philidor</b>: bên yếu hơn (thiếu 1 tốt) vẫn hòa: giữ vua trước tốt, <b>xe ở hàng thứ 6</b> (hàng 3 nếu nhìn từ phía bị tấn công) để vua đối phương không tiến lên được. Khi tốt tiến lên hàng 6, xe chạy xuống <b>chiếu từ phía sau</b>.', fen: '4k3/1R6/7r/3KP3/8/8/8/8', hl: ['a6', 'b6', 'c6', 'd6', 'e6', 'f6', 'g6', 'h6'] },
  { t: 'play', text: 'Cầm <b>Đen</b>, giữ hòa <b>20 nước</b> trước máy! Nhớ: xe ở hàng 6, vua đứng trước tốt.', fen: '4k3/1R6/7r/3KP3/8/8/8/8 b - - 0 1', goal: 'hold', engine: true, max: 20, flip: true },
]);
lesson(19, 'nghien-cuu', '✨', 'Hai thế cờ kỳ diệu', [
  { t: 'info', text: '<b>Thế Réti (1921)</b>: vua trắng ở xa tốt đen, tưởng thua. Nhưng vua đi <b>chéo</b> có thể làm 2 việc cùng lúc: đuổi tốt đen <b>và</b> giúp tốt trắng!', fen: '7K/8/k1P5/7p/8/8/8/8' },
  { t: 'puzzle', text: 'Trắng đi trước và cứu được hòa! Tìm nước duy nhất.', fen: '7K/8/k1P5/7p/8/8/8/8 w - - 0 1', accept: 'good', good: ['Kg7'], done: 'Kg7! Vua đi chéo về phía cả 2 con tốt – thật kỳ diệu.' },
  { t: 'replay', text: '<b>Thế Saavedra</b> (1895) – nổi tiếng nhất lịch sử cờ vua. Bấm ▶.', fen: '8/8/1KP5/3r4/8/8/8/k7 w - - 0 1', moves: sp('c7 Rd6+ Kb5 Rd5+ Kb4 Rd4+ Kb3 Rd3+ Kc2 Rd4'), notes: { 1: 'Tốt sắp phong hậu, xe đen chiếu liên tục.', 9: 'Vua trắng tiến tới tốt, hết bị chiếu…', 10: 'Rd4! – Đen giăng bẫy: nếu c8=Q thì Rc4+! Qxc4 là hòa pat!' } },
  { t: 'puzzle', text: 'Đến lượt Trắng. Phong cấp thế nào để <b>thắng</b>? (phong hậu là hòa pat đấy!)', fen: '8/2P5/8/8/3r4/8/2K5/k7 w - - 9 6', accept: 'good', good: ['c8=R'], done: 'c8=R!! Phong <b>xe</b>: dọa Ra8# chiếu hết, Đen không còn hòa pat. Trắng thắng!' },
]);
lesson(19, 'tan-cuoc-khac', '🎓', 'Tàn cuộc xe & tượng', [
  { t: 'info', text: 'Ba lời khuyên vàng ở tàn cuộc:<br>1️⃣ <b>Vua là quân chiến đấu</b> – đưa vua ra giữa bàn!<br>2️⃣ Xe đứng <b>sau</b> tốt thông (của mình hay của đối phương)<br>3️⃣ <b>Tượng khác màu</b> (một bên tượng ô trắng, bên kia tượng ô đen) thường là <b>hòa</b>, dù hơn 1-2 tốt.', fen: '8/8/4k3/8/3PK3/8/8/R7' },
  { t: 'quiz', text: 'Xe nên đứng ở đâu so với tốt thông?', options: ['Phía sau tốt thông', 'Phía trước tốt thông'], answer: 0 },
  { t: 'quiz', text: 'Mỗi bên còn 1 tượng, khác màu ô, Trắng hơn 1 tốt. Kết quả thường là?', options: ['Trắng thắng dễ', 'Thường là hòa'], answer: 1 },
  { t: 'lpuz', theme: 'rookEndgame', n: 3, text: 'Tàn cuộc xe: tìm nước hay nhất!' },
  { t: 'lpuz', theme: 'pawnEndgame', n: 3, text: 'Tàn cuộc tốt: tìm nước hay nhất!' },
]);
lesson(19, 'tuong-ma', '🐉', 'Thử thách: tượng + mã chiếu hết', [
  { t: 'info', text: 'Chiếu hết bằng <b>tượng + mã + vua</b> là kỹ thuật khó nhất của người học cờ: phải dồn vua đen về <b>góc cùng màu với tượng</b>. Lu lu sẽ gợi ý khi em cần!', fen: '8/8/8/4k3/8/8/8/2B1KN2' },
  { t: 'play', text: 'Thử thách đai đen: chiếu hết bằng tượng + mã! (máy mạnh cầm Đen; bấm 💡 nếu cần)', fen: '8/8/8/4k3/8/8/8/2B1KN2 w - - 0 1', goal: 'mate', engine: true, max: 50, sfskip: true },
]);

// ═════════ Chương 20: Ván cờ kinh điển ═════════
const OPERA = sp('e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#');
const IMMORTAL = sp('e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#');
const CENTURY = sp('Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O Bf4 d5 Qb3 dxc4 Qxc4 c6 e4 Nbd7 Rd1 Nb6 Qc5 Bg4 Bg5 Na4 Qa3 Nxc3 bxc3 Nxe4 Bxe7 Qb6 Bc4 Nxc3 Bc5 Rfe8+ Kf1 Be6 Bxb6 Bxc4+ Kg1 Ne2+ Kf1 Nxd4+ Kg1 Ne2+ Kf1 Nc3+ Kg1 axb6 Qb4 Ra4 Qxb6 Nxd1 h3 Rxa2 Kh2 Nxf2 Re1 Rxe1 Qd8+ Bf8 Nxe1 Bd5 Nf3 Ne4 Qb8 b5 h4 h5 Ne5 Kg7 Kg1 Bc5+ Kf1 Ng3+ Ke1 Bb4+ Kd1 Bb3+ Kc1 Ne2+ Kb1 Nc3+ Kc1 Rc2#');
lesson(20, 'opera', '🎭', 'Ván Opera – Morphy (1858)', [
  { t: 'info', text: 'Năm 1858, tại nhà hát Opera ở Paris, thiên tài <b>Paul Morphy</b> (người Mỹ) đấu với hai nhà quý tộc ngay trong buổi diễn. Ván cờ này là bài học hoàn hảo về <b>ra quân nhanh</b> và <b>tấn công</b>.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR' },
  { t: 'replay', text: 'Xem nửa đầu ván cờ. Để ý Trắng ra quân rất nhanh, còn Đen đi hậu và tốt.', moves: OPERA.slice(0, 18), notes: { 6: 'Bg4 – ghim mã f3.', 9: 'Qxf3 – Trắng có hậu và tốt ở giữa, Đen mất tượng.', 13: 'Qb3! – hậu và tượng cùng nhắm f7 và b7.', 18: 'Đen vừa đi b5, đuổi tượng. Morphy sẽ làm gì?' } },
  { t: 'puzzle', text: '<b>Em sẽ đi gì?</b> Morphy không lùi tượng mà… (gợi ý: ra quân bằng mọi giá!)', fen: 'rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10', accept: 'good', good: ['Nxb5'], done: 'Nxb5! Thí mã để mở đường – vua đen còn kẹt ở giữa.' },
  { t: 'replay', text: 'Phần còn lại: Morphy liên tục thí quân. Bấm ▶.', moves: OPERA, notes: { 19: 'Nxb5!', 23: 'O-O-O – nhập thành, xe vào cột d.', 25: 'Rxd7!! – thí xe.', 30: 'Đen chỉ còn mã d7 che vua…' } },
  { t: 'puzzle', text: '<b>Em sẽ đi gì?</b> Morphy kết thúc ván bằng một cú thí hậu! Chiếu hết trong 2 nước.', fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16', solution: ['Qb8+', 'Nxb8', 'Rd8#'], done: 'Qb8+!! Nxb8 Rd8# – một trong những đòn kết thúc đẹp nhất mọi thời đại.' },
]);
lesson(20, 'bat-tu', '♾️', '"Ván cờ bất tử" – Anderssen (1851)', [
  { t: 'info', text: 'London, 1851: <b>Adolf Anderssen</b> thí cả 2 xe, 1 tượng và cả hậu – rồi vẫn chiếu hết! Người ta gọi đây là <b>"Ván cờ bất tử"</b>.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR' },
  { t: 'replay', text: 'Xem ván cờ. Bấm ▶ – đừng sợ khi thấy Trắng mất quân!', moves: IMMORTAL, notes: { 3: 'Gambit Vua: Trắng thí tốt f.', 21: 'Rg1 – Trắng bỏ mặc tượng b5.', 36: 'Bxg1 – Đen ăn xe.', 38: 'Qxa1+ – Đen ăn nốt xe thứ hai!', 42: 'Trắng chỉ còn hậu, tượng, 2 mã – nhưng tất cả đều nhắm vào vua đen.', 45: '<b>Be7#</b> – 3 quân nhẹ chiếu hết!' } },
  { t: 'puzzle', text: '<b>Em sẽ đi gì?</b> Trắng đã mất 2 xe. Giờ thí luôn hậu để chiếu hết trong 2 nước!', fen: 'r1bk2nr/p2p1pNp/n2B4/1p1NP2P/6P1/3P1Q2/P1P1K3/q5b1 w - - 1 22', solution: ['Qf6+', 'Nxf6', 'Be7#'] },
]);
lesson(20, 'the-ky', '👦', '"Ván đấu thế kỷ" – Fischer 13 tuổi (1956)', [
  { t: 'info', text: 'New York, 1956: cậu bé <b>Bobby Fischer 13 tuổi</b> cầm Đen thắng kiện tướng Donald Byrne. Sau này Fischer trở thành <b>vua cờ thế giới</b>. Ván cờ được gọi là "Ván đấu thế kỷ".', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', flip: true },
  { t: 'replay', text: 'Xem 17 nước đầu. Fischer (Đen) vừa thí mã ở nước 11 – Na4!', moves: CENTURY.slice(0, 33), flip: true, notes: { 22: 'Na4!! – thí mã thật táo bạo.', 26: 'Nxe4 – Đen phá trung tâm.', 32: 'Rfe8+ – xe chiếu, vua trắng phải chạy.', 33: 'Kf1. Giờ Fischer sẽ làm gì với hậu đang bị dọa?' } },
  { t: 'puzzle', text: '<b>Em sẽ đi gì?</b> (cầm Đen) Hậu đen đang bị tượng c5 dọa. Fischer <b>không cứu hậu</b> mà…', fen: 'r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17', accept: 'good', good: ['Be6'], flip: true, done: 'Be6!! – bỏ hậu! Đổi lại Đen được rất nhiều quân và tấn công vua trắng.' },
  { t: 'replay', text: 'Xem hết ván: Fischer dùng xe, tượng, mã "cối xay gió" ăn sạch quân Trắng rồi chiếu hết.', moves: CENTURY, flip: true, notes: { 34: 'Be6!!', 35: 'Bxb6 – Trắng ăn hậu…', 44: 'Mã đen ăn quân liên tục nhờ các nước chiếu – "cối xay gió"!', 82: '<b>Rc2#</b> – cậu bé 13 tuổi chiếu hết kiện tướng!' } },
]);
lesson(20, 'ket-thuc', '🏆', 'Tổng kết hành trình', [
  { t: 'quiz', text: 'Ai thắng "Ván Opera" năm 1858?', options: ['Paul Morphy', 'Bobby Fischer', 'Magnus Carlsen'], answer: 0 },
  { t: 'quiz', text: 'Fischer bao nhiêu tuổi khi chơi "Ván đấu thế kỷ"?', options: ['13 tuổi', '30 tuổi', '8 tuổi'], answer: 0 },
  { t: 'quiz', text: 'Điểm chung của các ván cờ kinh điển là gì?', options: ['Ra quân nhanh, tấn công vua, dám thí quân đúng lúc', 'Đi hậu thật sớm', 'Chỉ đẩy tốt'], answer: 0 },
  { t: 'info', text: '🎉 Em đã đi hết chương trình <b>"Cờ vua cùng Lu lu"</b>! Hãy tiếp tục chơi với máy, giải <b>đố mỗi ngày</b> và thử <b>thi lấy đai đen</b> nhé. Chúc em trở thành một kỳ thủ giỏi! ♞', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR' },
]);

export const L6 = L;
