// Chương 3–7 (cấp 1). Bước mới:
//  puzzle {text, fen (đủ FEN), solution?: [SAN người, SAN máy, ...], accept?: luật|[luật theo lượt], done?, wrong?, flip?}
//  play   {text, fen, max}  – chơi với máy phòng thủ tới khi chiếu hết
//  replay {text, fen?, moves: [SAN], notes?: {k: lời bình sau nước thứ k}}
const L = [];
const lesson = (ch, id, icon, title, steps) => L.push({ ch, id, icon, title, steps });
const E = '8/8/8/8/8/8/8/8';

// ═════════ Chương 3: Ăn quân & giá trị quân ═════════
lesson(3, 'gia-tri', '💰', 'Giá trị các quân', [
  { t: 'info', text: 'Mỗi quân có một <b>giá trị</b> (điểm) để em biết quân nào quý hơn:<br>♟ Tốt = <b>1</b> · ♞ Mã = <b>3</b> · ♝ Tượng = <b>3</b> · ♜ Xe = <b>5</b> · ♛ Hậu = <b>9</b>', fen: '8/8/8/8/1PNBRQ2/8/8/8', labels: { b4: '1', c4: '3', d4: '3', e4: '5', f4: '9' }, labelCorner: true },
  { t: 'info', text: '<b>Vua</b> không có điểm vì vua là <b>vô giá</b> – mất vua là thua cả ván!', fen: '8/8/8/8/4K3/8/8/8' },
  { t: 'quiz', text: 'Một con mã bằng mấy con tốt?', options: ['1', '3', '5'], answer: 1 },
  { t: 'quiz', text: 'Quân nào giá trị hơn?', options: ['Xe (5)', 'Tượng (3)', 'Bằng nhau'], answer: 0 },
  { t: 'quiz', text: 'Em đổi 1 <b>tượng</b> của mình lấy 1 <b>xe</b> của bạn. Em lời hay lỗ?', options: ['Lời 2 điểm', 'Lỗ 2 điểm', 'Hòa vốn'], answer: 0 },
  { t: 'quiz', text: 'Em mất <b>hậu</b> nhưng ăn được 2 <b>mã</b> của bạn. Kết quả?', options: ['Lời', 'Lỗ 3 điểm', 'Hòa vốn'], answer: 1 },
  { t: 'quiz', text: 'Đếm điểm các quân (không tính vua). Bên nào nhiều điểm hơn?', fen: '3q2k1/6p1/8/8/8/8/5PPP/3RB1K1 w - - 0 1', options: ['Trắng', 'Đen', 'Bằng nhau'], answer: 0 },
]);
lesson(3, 'an-quan', '⚔️', 'Ăn quân', [
  { t: 'info', text: '<b>Ăn quân</b>: đi quân của em vào ô có quân đối phương, quân đó bị nhấc ra khỏi bàn. Quân nào ăn cũng giống cách nó đi (riêng tốt ăn chéo).', fen: '4k3/8/8/3n4/8/8/8/3RK3', arrows: [['d1', 'd5', '#e0453a']] },
  { t: 'puzzle', text: 'Xe trắng ăn mã đen!', fen: '4k3/8/8/3n4/8/8/8/3RK3 w - - 0 1', solution: ['Rxd5'] },
  { t: 'puzzle', text: 'Mã trắng ăn được 2 quân. Hãy ăn quân <b>giá trị hơn</b>!', fen: '4k3/8/8/1p1r4/8/2N5/8/4K3 w - - 0 1', solution: ['Nxd5'], wrong: 'Tốt chỉ 1 điểm, còn quân kia 5 điểm!' },
  { t: 'puzzle', text: 'Tốt ăn chéo. Ăn quân lớn nhất!', fen: '4k3/8/8/3n1q2/4P3/8/8/4K3 w - - 0 1', solution: ['exf5'] },
  { t: 'puzzle', text: 'Quân trắng nào ăn được <b>hậu đen</b>? Ăn đi!', fen: '4k3/8/5q2/8/8/8/1B6/3RK3 w - - 0 1', solution: ['Bxf6'] },
  { t: 'puzzle', text: 'Cẩn thận! Một quân đen <b>được bảo vệ</b>, một quân thì <b>không</b>. Ăn quân không ai bảo vệ.', fen: '4k3/2p5/3p4/8/n7/8/8/3QK3 w - - 0 1', solution: ['Qxa4'], wrong: 'Tốt d6 được tốt c7 bảo vệ – ăn nó là mất hậu!', done: 'Mã a4 không ai bảo vệ nên ăn miễn phí. Ăn d6 thì tốt c7 ăn lại hậu!' },
]);
lesson(3, 'bi-doa', '😱', 'Quân bị tấn công', [
  { t: 'info', text: 'Một quân <b>bị tấn công</b> (bị dọa) khi quân đối phương có thể ăn nó ở nước tiếp theo. Ở đây xe đen đang dọa mã trắng.', fen: '4k3/8/8/8/1r2N3/8/8/4K3', arrows: [['b4', 'e4', '#e0453a']] },
  { t: 'click', text: 'Quân trắng nào đang bị tấn công?', fen: '4k3/8/8/2b5/8/8/8/R3K1N1', answer: ['g1'] },
  { t: 'click', text: 'Mã đen tấn công <b>2</b> quân trắng cùng lúc. Bấm cả hai!', fen: '4k3/8/8/5B2/3n4/8/2R5/4K3', answer: ['c2', 'f5'], mode: 'all' },
  { t: 'puzzle', text: 'Mã trắng bị xe đen dọa. Đưa mã tới <b>ô an toàn</b> (không bị quân đen nào tấn công)!', fen: '4k3/8/8/8/1r2N3/8/8/4K3 w - - 0 1', accept: 'safe:e4' },
  { t: 'puzzle', text: 'Hậu trắng bị tốt đen dọa! Cứu hậu đi.', fen: '4k3/8/8/4p3/3Q4/8/8/4K3 w - - 0 1', accept: 'safe:d4', done: 'Đúng rồi – đừng để quân 9 điểm bị một con tốt 1 điểm ăn mất!' },
  { t: 'puzzle', text: 'Tượng trắng bị mã đen dọa. Tìm ô an toàn cho tượng.', fen: '4k3/8/3n4/8/2B5/8/8/4K3 w - - 0 1', accept: 'safe:c4' },
]);
lesson(3, 'bao-ve', '🛡️', 'Bảo vệ quân', [
  { t: 'info', text: 'Quân được <b>bảo vệ</b> khi có quân mình đứng canh: nếu đối phương ăn nó, em <b>ăn lại</b> được. Tốt c3 đang bảo vệ tốt d4.', fen: '4k3/8/2n5/8/3P4/2P5/8/4K3', arrows: [['c3', 'd4'], ['c6', 'd4', '#e0453a']] },
  { t: 'puzzle', text: 'Tốt d4 bị mã đen tấn công. <b>Bảo vệ</b> nó!', fen: 'r3k3/8/2n5/8/3P4/8/2P1P3/6K1 w - - 0 1', accept: 'defend:d4' },
  { t: 'puzzle', text: 'Xe a5 bị tượng đen tấn công. Lần này hãy <b>bảo vệ</b> xe bằng quân khác (đừng chạy).', fen: '3bk3/8/8/R7/8/8/8/6KR w - - 0 1', accept: 'defend:a5' },
  { t: 'click', text: 'Quân đen nào <b>không được bảo vệ</b> (có thể ăn miễn phí)?', fen: '4k3/3p1p2/2n5/8/7b/8/8/K7', answer: ['h4'] },
  { t: 'puzzle', text: 'Ăn quân đen không được bảo vệ!', fen: '4k3/3p1p2/2n5/8/7b/8/8/K6R w - - 0 1', solution: ['Rxh4'] },
]);
lesson(3, 'doi-quan', '⚖️', 'Đổi quân: lời hay lỗ?', [
  { t: 'info', text: 'Trước khi ăn, hãy <b>đếm</b>: quân của em ăn xong có bị ăn lại không? Ăn 1 tốt mà mất hậu là <b>lỗ to</b>!', fen: '4k3/8/3p4/4p3/8/8/8/4QK2', arrows: [['e1', 'e5', '#e0453a'], ['d6', 'e5', '#e0453a']] },
  { t: 'quiz', text: 'Hậu trắng có nên ăn tốt e5 không?', fen: '4k3/8/3p4/4p3/8/8/8/4QK2 w - - 0 1', options: ['Có, ăn được thì ăn', 'Không – tốt d6 ăn lại, mất hậu 9 điểm'], answer: 1 },
  { t: 'puzzle', text: 'Mã đen được tốt f6 bảo vệ. Tốt trắng ăn mã có lời không? Hãy ăn thử!', fen: '4k3/8/5p2/4n3/3P4/8/8/4K3 w - - 0 1', solution: ['dxe5'], done: 'Lời 2 điểm! Em mất tốt (1) nhưng ăn được mã (3). Quân rẻ ăn quân đắt thì luôn lời.' },
  { t: 'quiz', text: 'Xe trắng (5) ăn mã đen (3), rồi bị tốt đen ăn lại. Kết quả?', options: ['Lời 3 điểm', 'Lỗ 2 điểm', 'Hòa vốn'], answer: 1 },
  { t: 'puzzle', text: 'Mã trắng ăn được xe hoặc tượng. Chọn nước <b>lời nhất</b>!', fen: 'k7/1p6/2r3b1/4N3/8/8/8/4K3 w - - 0 1', solution: ['Nxg6'], wrong: 'Ăn xe được 5 nhưng tốt b7 ăn lại mã (mất 3) – chỉ lời 2. Có nước lời hơn!', done: 'Tượng không ai bảo vệ nên lời trọn 3 điểm. Ăn xe thì bị tốt ăn lại mã, chỉ lời 2.' },
]);

// ═════════ Chương 4: Chiếu & chiếu hết ═════════
lesson(4, 'chieu', '⚠️', 'Chiếu vua', [
  { t: 'info', text: '<b>Chiếu</b> = vua đang bị tấn công. Bên bị chiếu <b>bắt buộc</b> phải thoát chiếu ngay ở nước tiếp theo.', fen: '4k3/8/8/8/8/8/8/4R1K1', arrows: [['e1', 'e8', '#e0453a']], hl: ['e8'] },
  { t: 'click', text: 'Quân đen nào đang <b>chiếu</b> vua trắng?', fen: 'r3k3/8/5n2/8/1b6/8/8/4K3', answer: ['b4'] },
  { t: 'puzzle', text: 'Hãy <b>chiếu</b> vua đen bằng xe!', fen: '4k3/8/8/8/8/8/8/R5K1 w - - 0 1', accept: 'check' },
  { t: 'puzzle', text: 'Chiếu vua đen bằng <b>mã</b>!', fen: '8/8/3k4/8/8/2N5/8/4K3 w - - 0 1', accept: 'check' },
  { t: 'puzzle', text: 'Chiếu vua đen bằng <b>tượng</b>!', fen: '8/8/8/1k6/8/7B/8/4K3 w - - 0 1', accept: 'check' },
]);
lesson(4, 'thoat-chieu', '🏃', '3 cách thoát chiếu', [
  { t: 'info', text: 'Khi bị chiếu có <b>3 cách</b> thoát:<br>1️⃣ <b>Chạy</b> vua sang ô an toàn<br>2️⃣ <b>Chặn</b>: đặt quân vào giữa<br>3️⃣ <b>Ăn</b> quân đang chiếu', fen: '4r2k/8/8/8/8/8/8/4K3', arrows: [['e8', 'e1', '#e0453a']] },
  { t: 'puzzle', text: 'Cách 1: <b>chạy vua</b> ra khỏi đường chiếu.', fen: '4r2k/8/8/8/8/8/8/4K3 w - - 0 1', accept: 'king' },
  { t: 'puzzle', text: 'Cách 2: vua không chạy được – hãy <b>chặn</b>!', fen: '6k1/5ppp/8/8/2B5/8/5PPP/r5K1 w - - 0 1', accept: 'block' },
  { t: 'puzzle', text: 'Cách 3: <b>ăn</b> quân đang chiếu!', fen: '6k1/8/8/8/8/5n2/6PP/6K1 w - - 0 1', accept: 'take' },
  { t: 'puzzle', text: 'Vua trắng bị chiếu. Chọn cách thoát <b>tốt nhất</b>!', fen: '4k3/8/8/8/8/8/4q3/4K3 w - - 0 1', solution: ['Kxe2'], wrong: 'Thoát được, nhưng có cách hay hơn: hậu đen không ai bảo vệ!', done: 'Hậu đen đứng sát vua mà không ai bảo vệ – vua ăn luôn!' },
]);
lesson(4, 'chieu-het', '🏆', 'Chiếu hết', [
  { t: 'info', text: '<b>Chiếu hết</b> = bị chiếu mà <b>không có cách nào</b> thoát (không chạy, không chặn, không ăn được). Bên bị chiếu hết <b>thua</b>!', fen: '3R2k1/5ppp/8/8/8/8/8/6K1', arrows: [['d8', 'g8', '#e0453a']], hl: ['g8'] },
  { t: 'quiz', text: 'Đen bị chiếu. Đây có phải <b>chiếu hết</b> không?', fen: '3R2k1/5ppp/8/8/8/8/8/6K1 b - - 0 1', options: ['Có – vua đen hết đường', 'Không'], answer: 0 },
  { t: 'quiz', text: 'Còn thế này thì sao?', fen: '3R2k1/5pp1/7p/8/8/8/8/6K1 b - - 0 1', options: ['Chiếu hết', 'Không – vua đen chạy ra h7 được'], answer: 1 },
  { t: 'puzzle', text: '<b>Chiếu hết</b> trong 1 nước!', fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết bằng hậu!', fen: '6k1/8/6K1/8/8/8/8/7Q w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Đây là thế cờ sau 3 nước đầu ván. Tìm nước chiếu hết!', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', accept: 'mate', done: 'Đây là "chiếu hết 4 nước" nổi tiếng. Ở chương 9 em sẽ học cách <b>không bị</b> lừa như vậy!' },
]);
lesson(4, 'hoa-pat', '🤝', 'Hòa pat', [
  { t: 'info', text: '<b>Hòa pat</b>: đến lượt đi mà <b>không có nước nào hợp lệ</b>, nhưng vua <b>không bị chiếu</b> → ván cờ <b>hòa</b>! Ở đây đến lượt Đen: vua đen đi đâu cũng bị hậu ăn.', fen: 'k7/8/1Q6/8/8/8/8/7K', hl: ['a8', 'a7', 'b7', 'b8'] },
  { t: 'quiz', text: 'Đến lượt Đen. Chiếu hết hay hòa pat?', fen: 'k7/1Q6/2K5/8/8/8/8/8 b - - 0 1', options: ['Chiếu hết (Trắng thắng)', 'Hòa pat'], answer: 0 },
  { t: 'quiz', text: 'Còn thế này? (đến lượt Đen)', fen: 'k7/8/1Q6/8/8/8/8/7K b - - 0 1', options: ['Chiếu hết', 'Hòa pat'], answer: 1 },
  { t: 'puzzle', text: 'Đang hơn rất nhiều – đừng để <b>hòa pat</b>! Chiếu hết đi.', fen: 'k7/8/2K5/8/8/8/8/1Q6 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Thêm một bài: chiếu hết, cẩn thận hòa pat!', fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', accept: 'mate' },
]);

// ═════════ Chương 5: Luật đặc biệt ═════════
lesson(5, 'nhap-thanh', '🏰', 'Nhập thành', [
  { t: 'info', text: '<b>Nhập thành</b>: vua đi <b>2 ô</b> về phía xe, xe nhảy qua đứng sát bên kia vua. Đây là nước duy nhất vua đi 2 ô và 2 quân cùng đi một lúc!', fen: 'r3k2r/8/8/8/8/8/8/R3K2R', arrows: [['e1', 'g1'], ['h1', 'f1', '#3a7bd5'], ['e1', 'c1'], ['a1', 'd1', '#3a7bd5']] },
  { t: 'info', text: 'Điều kiện được nhập thành:<br>✔ Vua và xe đó <b>chưa đi</b> lần nào<br>✔ Giữa vua và xe <b>không có quân</b><br>✔ Vua <b>không đang bị chiếu</b><br>✔ Vua không <b>đi qua</b> hay <b>đứng vào</b> ô bị tấn công', fen: 'r3k2r/8/8/8/8/8/8/R3K2R' },
  { t: 'puzzle', text: 'Nhập thành <b>cánh vua</b> (nhập thành ngắn): kéo vua sang phải 2 ô.', fen: '4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1', accept: 'castle' },
  { t: 'puzzle', text: 'Nhập thành <b>cánh hậu</b> (nhập thành dài): kéo vua sang trái 2 ô.', fen: '4k3/8/8/8/8/8/PPP5/R3K3 w Q - 0 1', accept: 'castle' },
  { t: 'quiz', text: 'Trắng có nhập thành ngắn được không?', fen: '4k3/8/8/8/2b5/8/5PPP/4K2R w K - 0 1', options: ['Được', 'Không – vua phải đi qua ô f1 đang bị tượng tấn công'], answer: 1 },
  { t: 'quiz', text: 'Vua trắng đang bị chiếu. Có nhập thành để thoát chiếu được không?', fen: '4r1k1/8/8/8/8/8/5PPP/4K2R w K - 0 1', options: ['Được', 'Không – đang bị chiếu thì không được nhập thành'], answer: 1 },
]);
lesson(5, 'phong-cap', '👑', 'Phong cấp', [
  { t: 'info', text: 'Tốt đi tới <b>hàng cuối cùng</b> phải <b>phong cấp</b>: biến thành hậu, xe, tượng hoặc mã (không thành vua). Hầu như luôn chọn <b>hậu</b> – quân mạnh nhất!', fen: '4k3/1P6/8/8/8/8/8/4K3', arrows: [['b7', 'b8']] },
  { t: 'puzzle', text: 'Đẩy tốt lên và <b>phong hậu</b>!', fen: '4k3/1P6/8/8/8/8/8/4K3 w - - 0 1', accept: 'promote:q' },
  { t: 'puzzle', text: 'Phong cấp và <b>chiếu hết</b> luôn!', fen: '6k1/4Pppp/8/8/8/8/8/4K3 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Bí mật: đôi khi phong <b>mã</b> mới hay! Phong mã để vừa <b>chiếu vua</b> vừa <b>dọa hậu</b> đen.', fen: '8/2P1k3/1q6/8/8/8/8/K7 w - - 0 1', accept: 'promote:n', done: 'Mã chiếu vua và tấn công hậu cùng lúc – vua chạy xong là mã ăn hậu! Gọi là <b>đòn chĩa</b>.' },
  { t: 'quiz', text: 'Tốt có được phong thành <b>vua</b> không?', options: ['Được', 'Không'], answer: 1 },
]);
lesson(5, 'qua-duong', '👻', 'Bắt tốt qua đường', [
  { t: 'info', text: 'Luật lạ nhất: khi tốt đối phương đi <b>2 ô</b> và dừng <b>ngay cạnh</b> tốt của em, em được ăn nó <b>như thể nó chỉ đi 1 ô</b>. Chỉ được làm <b>ngay nước sau</b>!', fen: '4k3/8/8/3pP3/8/8/8/4K3', arrows: [['e5', 'd6', '#e0453a']], hl: ['d5'] },
  { t: 'puzzle', text: 'Tốt đen vừa đi d7→d5. <b>Bắt tốt qua đường</b>!', fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', accept: 'ep' },
  { t: 'puzzle', text: 'Giờ em cầm <b>Đen</b>: tốt trắng vừa đi f2→f4. Bắt qua đường đi!', fen: '4k3/8/8/8/5Pp1/8/8/4K3 b - f3 0 1', accept: 'ep', flip: true },
  { t: 'quiz', text: 'Bắt tốt qua đường phải làm lúc nào?', options: ['Ngay nước tiếp theo', 'Lúc nào cũng được'], answer: 0 },
]);
lesson(5, 'hoa', '🤝', 'Các kiểu hòa', [
  { t: 'info', text: 'Ván cờ <b>hòa</b> khi: hòa pat · không đủ quân chiếu hết · một thế cờ lặp lại 3 lần · 50 nước liền không ai ăn quân hay đi tốt · hai bên đồng ý hòa.', fen: '8/8/8/3k4/8/3K4/8/8' },
  { t: 'quiz', text: 'Chỉ còn <b>vua đấu vua</b>. Kết quả?', fen: '8/8/8/3k4/8/3K4/8/8 w - - 0 1', options: ['Hòa – không ai chiếu hết được', 'Bên nào đi trước thắng'], answer: 0 },
  { t: 'quiz', text: 'Vua + <b>mã</b> đấu vua. Có chiếu hết được không?', options: ['Được', 'Không – hòa'], answer: 1 },
  { t: 'quiz', text: 'Vua + <b>xe</b> đấu vua. Có chiếu hết được không?', options: ['Được', 'Không – hòa'], answer: 0 },
  { t: 'quiz', text: 'Một thế cờ lặp lại <b>3 lần</b>. Kết quả?', options: ['Hòa', 'Bên nào lặp trước thua'], answer: 0 },
]);

// ═════════ Chương 6: Chiếu hết cơ bản ═════════
lesson(6, 'hau-vua', '♛', 'Hậu + vua chiếu hết', [
  { t: 'info', text: 'Hậu + vua chiếu hết được vua đơn độc. Cách làm: dùng hậu <b>dồn</b> vua đen ra <b>mép bàn</b> (hậu đi cách vua đen một bước mã), rồi đưa <b>vua mình lại gần</b> để giúp hậu.', fen: '8/8/8/8/4k3/8/2Q5/4K3' },
  { t: 'puzzle', text: 'Chiếu hết trong 1 nước!', fen: '7k/8/6K1/8/8/8/8/1Q6 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết trong 1 nước!', fen: 'k7/8/1K6/8/8/8/7Q/8 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết trong 1 nước!', fen: '4k3/8/4K3/8/8/8/8/Q7 w - - 0 1', accept: 'mate' },
  { t: 'play', text: 'Tự chiếu hết vua đen! Máy cầm Đen. Nhớ: <b>đừng để hòa pat</b> và giữ hậu không bị vua đen ăn.', fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1', max: 30 },
]);
lesson(6, 'hai-xe', '♜', 'Hai xe "bậc thang"', [
  { t: 'info', text: 'Hai xe chiếu hết rất dễ: hai xe thay nhau chiếu, mỗi lần đẩy vua đen lùi 1 hàng – như leo <b>bậc thang</b> – tới khi vua đen ở mép bàn.', fen: '8/8/8/3k4/8/8/R7/1R2K3', arrows: [['a2', 'a5'], ['b1', 'b6', '#3a7bd5']] },
  { t: 'puzzle', text: 'Chiếu hết trong 1 nước!', fen: '6k1/R7/8/8/8/8/8/1R4K1 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết trong 1 nước!', fen: '3k4/1R6/8/8/8/8/8/R5K1 w - - 0 1', accept: 'mate' },
  { t: 'play', text: 'Dùng 2 xe leo bậc thang chiếu hết vua đen! (Coi chừng vua đen ăn xe đứng gần nó.)', fen: '8/8/3k4/8/8/8/8/R3K2R w - - 0 1', max: 20 },
]);
lesson(6, 'xe-vua', '🏰', 'Xe + vua chiếu hết', [
  { t: 'info', text: 'Xe + vua: dùng xe <b>nhốt</b> vua đen trong một vùng, thu nhỏ dần. Khi vua đen ở mép bàn và <b>hai vua đối mặt</b>, xe chiếu dọc mép là chiếu hết.', fen: '3k4/8/3K4/8/8/8/8/7R', arrows: [['h1', 'h8', '#e0453a']] },
  { t: 'puzzle', text: 'Chiếu hết trong 1 nước!', fen: '3k4/8/3K4/8/8/8/8/7R w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết trong 1 nước!', fen: '7k/8/7K/8/8/8/8/R7 w - - 0 1', accept: 'mate' },
  { t: 'play', text: 'Thử thách: xe + vua chiếu hết vua đen! Mẹo: xe chặn 1 hàng, đưa vua lên đối mặt, rồi xe chiếu.', fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', max: 40 },
]);
lesson(6, 'mate1', '🎯', 'Luyện chiếu hết 1 nước', [
  { t: 'puzzle', text: 'Chiếu hết! (vua đen bị tốt nhà mình chặn đường)', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết!', fen: '1k6/ppp5/8/8/8/8/8/K2R4 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết! (tượng đang canh ô quan trọng)', fen: '6k1/5p1p/6pB/8/8/8/5PPP/3Q2K1 w - - 0 1', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết bằng <b>mã</b>!', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', accept: 'mate', done: 'Đây gọi là <b>chiếu hết ngộp</b>: vua bị chính quân nhà mình vây kín!' },
  { t: 'puzzle', text: 'Đen vừa đi 2 nước rất tệ. Chiếu hết ngay!', fen: 'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq g6 0 3', accept: 'mate' },
  { t: 'puzzle', text: 'Chiếu hết! Hậu và tượng cùng nhắm vào một ô cạnh vua đen.', fen: 'r4rk1/ppp2pp1/8/7Q/8/3B4/PPP2PPP/R5K1 w - - 0 1', accept: 'mate' },
]);

// ═════════ Chương 7: Ghi nước cờ ═════════
lesson(7, 'ky-hieu', '📝', 'Ký hiệu nước đi', [
  { t: 'info', text: 'Người chơi cờ ghi nước đi bằng chữ cái tiếng Anh:<br><b>K</b> vua · <b>Q</b> hậu · <b>R</b> xe · <b>B</b> tượng · <b>N</b> mã · tốt <b>không có chữ</b>.<br>Ví dụ <b>Nf3</b> = mã đi tới ô f3. <b>e4</b> = tốt đi tới e4.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR', arrows: [['g1', 'f3'], ['e2', 'e4', '#3a7bd5']] },
  { t: 'info', text: '<b>x</b> = ăn (Bxc6: tượng ăn quân ở c6)<br><b>+</b> = chiếu · <b>#</b> = chiếu hết<br><b>O-O</b> = nhập thành ngắn · <b>O-O-O</b> = nhập thành dài<br><b>e8=Q</b> = tốt lên e8 phong hậu', fen: '4k3/8/8/8/8/8/8/4K2R' },
  { t: 'puzzle', text: 'Hãy đi nước <b>e4</b>.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', solution: ['e4'] },
  { t: 'puzzle', text: 'Giờ em cầm <b>Đen</b>: đi nước <b>e5</b>.', fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1', solution: ['e5'], flip: true },
  { t: 'puzzle', text: 'Cầm Trắng: đi <b>Nf3</b>.', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', solution: ['Nf3'] },
  { t: 'puzzle', text: 'Đi <b>Bc4</b>.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', solution: ['Bc4'] },
  { t: 'quiz', text: '<b>Bxc6</b> nghĩa là gì?', options: ['Tượng ăn quân ở ô c6', 'Mã đi tới c6', 'Tượng đi c6 và chiếu'], answer: 0 },
  { t: 'quiz', text: '<b>Qh5+</b> nghĩa là gì?', options: ['Hậu ăn quân ở h5', 'Hậu đi tới h5 và chiếu', 'Hậu đi h5 chiếu hết'], answer: 1 },
  { t: 'quiz', text: 'Ký hiệu nào là <b>nhập thành ngắn</b>?', options: ['O-O-O', 'O-O', 'K-R'], answer: 1 },
]);
lesson(7, 'doc-van', '📖', 'Đọc một ván cờ', [
  { t: 'replay', text: 'Cùng xem ván cờ ngắn nhất có thể: <b>chiếu hết 2 nước</b> (Trắng đi rất tệ). Bấm ▶ để xem từng nước.', moves: ['f3', 'e5', 'g4', 'Qh4#'], notes: { 2: 'Trắng đẩy tốt f3 làm hở đường chéo của vua…', 3: 'Trắng lại đẩy g4 – sai lầm nặng!', 4: '<b>Qh4#</b> – chiếu hết! Vua trắng không chạy, không chặn, không ăn được hậu.' } },
  { t: 'replay', text: 'Ván "chiếu hết 4 nước" mà người mới hay bị. Bấm ▶ để xem.', moves: ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#'], notes: { 5: 'Hậu trắng và tượng cùng nhắm vào ô <b>f7</b> – ô yếu nhất của Đen (chỉ có vua bảo vệ).', 6: 'Đen đi Nf6?? dọa hậu nhưng quên bảo vệ f7…', 7: '<b>Qxf7#</b> – hậu ăn tốt f7, được tượng bảo vệ nên vua đen không ăn lại được. Chiếu hết!' } },
  { t: 'puzzle', text: 'Đi theo biên bản: <b>1.e4 e5 2.Nf3 Nc6 3.Bc4</b> (em cầm Trắng, Lu lu đi Đen).', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', solution: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4'], done: 'Đây là khai cuộc <b>ván cờ Ý</b> – em sẽ học ở cấp 3!' },
  { t: 'quiz', text: 'Trong ván "chiếu hết 4 nước", ô nào là ô yếu của Đen?', options: ['e5', 'f7', 'h7'], answer: 1 },
]);

export const L2 = L;
