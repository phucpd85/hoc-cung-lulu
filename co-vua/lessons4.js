// Cấp 2: chương 8 (nguyên tắc khai cuộc), 9 (bẫy khai cuộc), 10 (chiến thuật), 11 (mẫu chiếu hết), 13 (tính toán & thói quen)
// Bước 'lpuz' {theme, n, text?, maxR?} = lấy n bài từ kho đố lichess theo chủ đề (puzzles.json)
const L = [];
const lesson = (ch, id, icon, title, steps) => L.push({ ch, id, icon, title, steps });
const S0 = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

// ═════════ Chương 8: Nguyên tắc khai cuộc ═════════
lesson(8, 'trung-tam', '🎯', 'Chiếm trung tâm', [
  { t: 'info', text: '<b>Khai cuộc</b> là khoảng 10 nước đầu ván. Nguyên tắc số 1: <b>chiếm trung tâm</b> – 4 ô giữa bàn d4, e4, d5, e5. Quân đứng ở giữa đi được nhiều hướng nhất!', fen: '8/8/8/8/8/8/8/8', hl: ['d4', 'e4', 'd5', 'e5'] },
  { t: 'info', text: 'So sánh: mã ở giữa bàn đi được <b>8</b> ô, mã ở góc chỉ đi được <b>2</b> ô. "Mã ở mép bàn là mã buồn!"', fen: '8/8/8/8/3N4/8/8/N7', arrows: [['d4', 'e6'], ['d4', 'f5'], ['d4', 'f3'], ['d4', 'e2'], ['d4', 'c2'], ['d4', 'b3'], ['d4', 'b5'], ['d4', 'c6'], ['a1', 'b3', '#e0453a'], ['a1', 'c2', '#e0453a']] },
  { t: 'puzzle', text: 'Nước đầu tiên: đẩy một con tốt <b>chiếm trung tâm</b>!', fen: S0, accept: 'good', good: ['e4', 'd4'], sfskip: true, wrong: 'Nước này không chiếm trung tâm. Thử tốt e hoặc tốt d!' },
  { t: 'puzzle', text: 'Cầm <b>Đen</b>: Trắng vừa đi e4. Em cũng tranh trung tâm nào!', fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1', accept: 'good', good: ['e5', 'd5', 'c5', 'e6', 'c6'], sfskip: true, flip: true, wrong: 'Hãy dùng tốt để tranh các ô giữa bàn!' },
  { t: 'quiz', text: 'Vì sao nên đưa quân vào trung tâm?', options: ['Vì quân ở giữa đi được nhiều ô hơn', 'Vì trông đẹp hơn', 'Vì luật bắt buộc'], answer: 0 },
]);
lesson(8, 'ra-quan', '🐎', 'Ra quân nhanh', [
  { t: 'info', text: 'Nguyên tắc số 2: <b>ra quân nhẹ</b> (mã, tượng) thật nhanh. Mẹo: <b>mã ra trước tượng</b>, mỗi quân chỉ đi <b>1 lần</b> ở khai cuộc rồi ra quân khác.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R', arrows: [['b1', 'c3'], ['f1', 'c4'], ['c1', 'g5', '#3a7bd5']] },
  { t: 'puzzle', text: 'Sau 1.e4 e5 – hãy <b>ra một quân nhẹ</b> tới ô tốt.', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', accept: 'good', good: ['Nf3', 'Nc3', 'Bc4', 'Bb5'], sfskip: true, wrong: 'Hãy đưa mã hoặc tượng ra!' },
  { t: 'puzzle', text: 'Trắng đã ra mã f3. Ra thêm quân nữa nào!', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', accept: 'good', good: ['Bc4', 'Bb5', 'Nc3', 'd4'], sfskip: true, wrong: 'Ra tượng hoặc mã còn lại, hoặc đánh vào trung tâm!' },
  { t: 'quiz', text: 'Nước nào <b>không nên</b> đi ở khai cuộc?', options: ['Nf3', 'Đẩy tốt a4, h4 lung tung', 'Bc4'], answer: 1 },
  { t: 'quiz', text: 'Đếm quân nhẹ đã ra: bên nào ra quân nhanh hơn?', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 5', options: ['Trắng (3 quân)', 'Đen (2 quân)', 'Bằng nhau'], answer: 0 },
]);
lesson(8, 'vua-an-toan', '🏰', 'Nhập thành sớm', [
  { t: 'info', text: 'Nguyên tắc số 3: <b>nhập thành sớm</b> để vua núp sau hàng tốt, an toàn, và đưa xe ra. Vua đứng giữa bàn lâu rất dễ bị tấn công!', fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1', hl: ['g1', 'f1'] },
  { t: 'puzzle', text: 'Quân nhẹ cánh vua đã ra. Giờ đưa vua vào nơi an toàn!', fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5', accept: 'castle' },
  { t: 'info', text: 'Nguyên tắc số 4: <b>đừng đưa hậu ra quá sớm</b>. Hậu quý nhất nên bị quân nhẹ của đối phương đuổi chạy, mất thời gian – trong khi đối phương vừa đuổi vừa ra quân!', fen: S0 },
  { t: 'replay', text: 'Xem hậu trắng ra sớm bị đuổi thế nào. Bấm ▶.', moves: ['e4', 'e5', 'Qh5', 'Nc6', 'Bc4', 'g6', 'Qf3', 'Nf6', 'Qb3', 'Nd4'], notes: { 3: 'Hậu ra quá sớm…', 6: 'Đen chặn bằng g6 – hậu phải chạy.', 8: 'Đen ra mã và dọa hậu lần nữa.', 10: 'Đen ra quân rất đẹp, hậu trắng chạy lòng vòng.' } },
  { t: 'quiz', text: '5 nguyên tắc khai cuộc: trung tâm, ra quân nhẹ, nhập thành, không ra hậu sớm, và…', options: ['Không đi một quân 2 lần khi chưa cần', 'Luôn đẩy hết tốt', 'Đi xe trước'], answer: 0 },
]);

// ═════════ Chương 9: Bẫy khai cuộc phải biết ═════════
lesson(9, 'bay-4-nuoc', '🪤', 'Đỡ đòn chiếu hết 4 nước', [
  { t: 'replay', text: 'Nhớ lại đòn "chiếu hết 4 nước": hậu + tượng cùng đánh vào f7.', moves: ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#'] },
  { t: 'puzzle', text: 'Cầm <b>Đen</b>. Trắng vừa đi Qh5, dọa Qxf7#. <b>Đỡ đòn</b> (bảo vệ f7 hoặc chặn hậu)!', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', accept: 'good', good: ['g6', 'Qe7', 'Qf6', 'Nh6'], flip: true, wrong: 'Chưa đỡ được – hậu trắng vẫn ăn f7 chiếu hết!' },
  { t: 'puzzle', text: 'Sau g6, hậu trắng phải chạy. Đen <b>ra quân dọa hậu</b>!', fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 4', accept: 'good', good: ['Nf6'], sfskip: true, flip: true },
]);
lesson(9, 'legal', '🎩', 'Bẫy Légal', [
  { t: 'replay', text: 'Bẫy Légal (1750): Trắng <b>hy sinh hậu</b> để chiếu hết! Bấm ▶.', moves: ['e4', 'e5', 'Nf3', 'd6', 'Bc4', 'Bg4', 'Nc3', 'g6', 'Nxe5', 'Bxd1', 'Bxf7+', 'Ke7', 'Nd5#'], notes: { 6: 'Tượng đen ghim mã f3 vào hậu… tưởng mã không dám đi.', 9: 'Nxe5!! Mã vẫn đi, bỏ mặc hậu!', 10: 'Đen tham ăn hậu…', 13: '<b>Nd5#</b> – 3 quân nhẹ chiếu hết!' } },
  { t: 'puzzle', text: 'Em tìm lại nước bất ngờ của Trắng!', fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5', accept: 'good', good: ['Nxe5'], solution: ['Nxe5', 'Bxd1', 'Bxf7+', 'Ke7', 'Nd5#'], done: 'Đen mà ăn hậu là bị chiếu hết. Bài học: đừng tham ăn khi chưa kiểm tra!' },
]);
lesson(9, 'bay-luyen', '🧪', 'Luyện đòn khai cuộc', [
  { t: 'info', text: 'Các bài sau lấy từ ván cờ thật của người chơi trên thế giới (kho đố lichess). Đối phương vừa đi một nước sai ở khai cuộc – em hãy trừng phạt!', fen: S0 },
  { t: 'lpuz', theme: 'opening', n: 6, text: 'Đối phương vừa sai ở khai cuộc. Tìm nước hay nhất!' },
]);

// ═════════ Chương 10: Chiến thuật ═════════
lesson(10, 'chia', '🍴', 'Đòn chĩa', [
  { t: 'info', text: '<b>Đòn chĩa</b>: một quân tấn công <b>2 quân</b> cùng lúc. Đối phương chỉ cứu được 1! Mã là "vua chĩa" vì nó nhảy kiểu lạ.', fen: 'r3k3/8/8/3N4/8/8/8/4K3', arrows: [['d5', 'c7'], ['c7', 'a8', '#e0453a'], ['c7', 'e8', '#e0453a']] },
  { t: 'puzzle', text: 'Tìm đòn chĩa bằng mã: chiếu vua và dọa xe!', fen: 'r3k3/8/8/3N4/8/8/4P3/4K3 w - - 0 1', accept: 'good', good: ['Nc7+'], done: 'Vua phải chạy, nước sau mã ăn xe!' },
  { t: 'puzzle', text: 'Chĩa bằng <b>tốt</b>: tấn công 2 quân đen cùng lúc! (xe d1 bảo vệ tốt)', fen: '6k1/5ppp/8/2n1b3/8/3P4/5PPP/3R2K1 w - - 0 1', accept: 'good', good: ['d4'] },
  { t: 'lpuz', theme: 'fork', n: 6, text: 'Tìm <b>đòn chĩa</b>!' },
]);
lesson(10, 'ghim', '📌', 'Đòn ghim', [
  { t: 'info', text: '<b>Đòn ghim</b>: quân đứng trước <b>không dám chạy</b> vì sẽ để lộ quân quý hơn phía sau. Ghim vào vua thì quân đó <b>không được</b> đi luôn!', fen: '4k3/8/2n5/8/B7/8/8/4K3', arrows: [['a4', 'e8', '#e0453a']] },
  { t: 'puzzle', text: 'Ghim mã đen vào vua – mã sẽ không chạy được và tốt trắng sẽ ăn nó!', fen: '4k3/8/2n5/8/3P4/8/8/3BK3 w - - 0 1', accept: 'good', good: ['Ba4'] },
  { t: 'lpuz', theme: 'pin', n: 6, text: 'Dùng <b>đòn ghim</b>!' },
]);
lesson(10, 'xien', '🍢', 'Đòn xiên', [
  { t: 'info', text: '<b>Đòn xiên</b> ngược với ghim: tấn công quân <b>quý</b> ở trước, nó chạy đi thì ăn quân ở <b>sau</b>.', fen: '8/8/2q5/8/4k3/8/8/1K5R', arrows: [['h1', 'h4', '#e0453a']] },
  { t: 'puzzle', text: 'Xiên vua và hậu đen!', fen: 'q7/8/8/3k4/8/8/8/1K3B2 w - - 0 1', accept: 'good', good: ['Bg2+'], wrong: 'Hãy chiếu vua sao cho phía sau vua là hậu!' },
  { t: 'lpuz', theme: 'skewer', n: 5, text: 'Dùng <b>đòn xiên</b>!' },
]);
lesson(10, 'lo', '💥', 'Tấn công lộ & chiếu đôi', [
  { t: 'info', text: '<b>Tấn công lộ</b>: một quân dời đi để <b>mở đường</b> cho quân phía sau tấn công. Nếu cả 2 quân cùng chiếu thì gọi là <b>chiếu đôi</b> – vua bắt buộc phải chạy!', fen: '4k3/8/8/8/4N3/8/8/4R1K1', arrows: [['e4', 'd6'], ['e1', 'e8', '#e0453a']] },
  { t: 'puzzle', text: 'Đi mã để <b>chiếu đôi</b> (mã chiếu + xe chiếu)!', fen: '4k3/8/8/8/4N3/8/8/4R1K1 w - - 0 1', accept: 'dcheck' },
  { t: 'lpuz', theme: 'discoveredAttack', n: 5, text: 'Tìm đòn <b>tấn công lộ</b>!' },
  { t: 'lpuz', theme: 'doubleCheck', n: 3, text: 'Tìm đòn <b>chiếu đôi</b>!' },
]);
lesson(10, 'mien-phi', '🎁', 'Quân miễn phí & quân mắc kẹt', [
  { t: 'info', text: 'Luôn kiểm tra: có quân đối phương nào <b>không được bảo vệ</b> mà em ăn được không? Có quân nào bị <b>mắc kẹt</b> – không còn đường chạy không?', fen: S0 },
  { t: 'lpuz', theme: 'hangingPiece', n: 5, text: 'Có quân đen để ăn miễn phí. Tìm đi!' },
  { t: 'lpuz', theme: 'trappedPiece', n: 3, text: 'Bắt quân bị <b>mắc kẹt</b>!' },
]);

// ═════════ Chương 11: Mẫu chiếu hết có tên ═════════
lesson(11, 'hanh-lang', '🚪', 'Chiếu hết hành lang cuối', [
  { t: 'info', text: '<b>Hành lang cuối</b>: vua núp sau 3 con tốt chưa đẩy – không có "lỗ thở". Xe hay hậu chiếu ở hàng cuối là chiếu hết! Mẹo phòng thủ: đẩy 1 tốt tạo lỗ thở cho vua.', fen: '3R2k1/5ppp/8/8/8/8/8/6K1', arrows: [['d8', 'g8', '#e0453a']] },
  { t: 'lpuz', theme: 'backRankMate', n: 6, text: 'Chiếu hết ở <b>hành lang cuối</b>!' },
]);
lesson(11, 'ngop', '😵', 'Chiếu hết ngộp', [
  { t: 'info', text: '<b>Chiếu hết ngộp</b>: vua bị chính quân nhà mình vây kín, chỉ cần 1 con mã chiếu là hết đường!', fen: '6rk/5Npp/8/8/8/8/8/6K1', hl: ['h8'] },
  { t: 'lpuz', theme: 'smotheredMate', n: 4, text: 'Tìm đòn <b>chiếu hết ngộp</b>!' },
]);
lesson(11, 'mau-hay', '🖼️', 'Anastasia, Ả Rập, Boden', [
  { t: 'info', text: '<b>Anastasia</b>: mã canh 2 ô thoát, xe (hoặc hậu) chiếu dọc mép bàn.', fen: '8/4N1pk/8/7R/8/8/8/6K1', arrows: [['h5', 'h7', '#e0453a']] },
  { t: 'info', text: '<b>Ả Rập</b>: xe chiếu ngay cạnh vua ở góc, mã vừa bảo vệ xe vừa canh ô thoát.', fen: '7k/7R/5N2/8/8/8/8/6K1', arrows: [['f6', 'h7', '#3a7bd5']] },
  { t: 'info', text: '<b>Boden</b>: hai tượng đan chéo nhau chiếu hết vua đã nhập thành cánh hậu.', fen: '2kr4/p2n4/B7/8/5B2/8/8/6K1', arrows: [['a6', 'c8', '#e0453a'], ['f4', 'b8', '#3a7bd5']] },
  { t: 'lpuz', theme: 'anastasiaMate', n: 2, text: 'Chiếu hết kiểu <b>Anastasia</b>!' },
  { t: 'lpuz', theme: 'arabianMate', n: 2, text: 'Chiếu hết kiểu <b>Ả Rập</b>!' },
  { t: 'lpuz', theme: 'bodenMate', n: 2, text: 'Chiếu hết kiểu <b>Boden</b>!' },
]);
lesson(11, 'mate2', '🎯', 'Chiếu hết 2 nước', [
  { t: 'info', text: 'Chiếu hết 2 nước: nước đầu thường là <b>chiếu</b> hoặc <b>hy sinh</b> để kéo vua ra chỗ chết. Hãy thử tưởng tượng trước: "nếu mình đi thế này, đối phương đi gì?"', fen: S0 },
  { t: 'lpuz', theme: 'mateIn1', n: 3, text: 'Khởi động: chiếu hết 1 nước!' },
  { t: 'lpuz', theme: 'mateIn2', n: 5, text: 'Chiếu hết trong <b>2 nước</b>!' },
]);

// ═════════ Chương 13: Tính toán & thói quen tốt ═════════
lesson(13, 'doa-gi', '🤔', '"Đối phương dọa gì?"', [
  { t: 'info', text: 'Thói quen quan trọng nhất: <b>mỗi khi đối phương đi xong</b>, hãy hỏi: "Nước đó <b>dọa</b> gì? Quân nào của mình đang bị tấn công?" Chỉ sau đó mới nghĩ nước của mình.', fen: S0 },
  { t: 'click', text: 'Đen vừa đi tượng tới b4. Quân trắng nào đang bị tấn công?', fen: 'r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4', answer: ['c3'] },
  { t: 'click', text: 'Đen vừa đi mã tới d4. Mã đó đang dọa ăn quân trắng nào?', fen: 'r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', answer: ['f3', 'c2'], mode: 'all' },
  { t: 'lpuz', theme: 'defensiveMove', n: 4, text: 'Đối phương đang dọa! Tìm nước <b>phòng thủ</b> tốt nhất.' },
]);
lesson(13, 'nuoc-buoc', '🔍', 'Chiếu – Ăn – Dọa', [
  { t: 'info', text: 'Khi đến lượt mình, xét các nước mạnh theo thứ tự:<br>1️⃣ <b>Chiếu</b> – có nước chiếu nào không?<br>2️⃣ <b>Ăn</b> – có quân nào ăn được không?<br>3️⃣ <b>Dọa</b> – có nước nào dọa quân lớn không?<br>Các nước này buộc đối phương phải đáp lại!', fen: S0 },
  { t: 'quiz', text: 'Thứ tự xét các nước mạnh là gì?', options: ['Chiếu → Ăn → Dọa', 'Dọa → Đi tốt → Chiếu', 'Đi bừa cho nhanh'], answer: 0 },
  { t: 'lpuz', theme: 'mix', n: 6, text: 'Dùng "Chiếu – Ăn – Dọa" để tìm nước hay nhất!' },
]);

export const L4 = L;
