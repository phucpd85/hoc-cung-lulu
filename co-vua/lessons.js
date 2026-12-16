// Chương trình học. Mỗi bài = danh sách bước (step):
//  info  {text, fen?, hl?, arrows?, labels?}                      – Lu lu giảng, bấm "Tiếp"
//  click {text, fen?, answer:[ô], mode:'one'|'any'|'all', place?} – bấm ô (place: đặt quân vào ô đúng)
//  moves {text, piece, at, own?, enemy?}                          – bấm hết các ô quân đi được
//  stars {text, piece, from, stars, own?, enemy?, danger?, showDanger?, goal?} – đi quân nhặt sao
//  quiz  {text, fen?, img?, hl?, options, answer}                 – chọn đáp án
//  findsq {text, time, coords, target}                            – trò tìm ô tính giờ
export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
const RANK = (r) => [...'abcdefgh'].map((f) => f + r), FILE = (f) => [1, 2, 3, 4, 5, 6, 7, 8].map((r) => f + r);
const DIAG = ['a1', 'b2', 'c3', 'd4', 'e5', 'f6', 'g7', 'h8'];

export const LEVELS = [
  { id: 1, name: 'Nhập môn', belt: 'Đai trắng → vàng', color: '#f5c542' },
  { id: 2, name: 'Trung cấp', belt: 'Đai cam → xanh', color: '#3aa0ff' },
  { id: 3, name: 'Nâng cao', belt: 'Đai nâu → đen', color: '#5b3a29' },
];
export const CHAPTERS = [
  { n: 1, lv: 1, icon: '🏁', title: 'Làm quen bàn cờ' },
  { n: 2, lv: 1, icon: '♞', title: 'Quân cờ đi thế nào' },
  { n: 3, lv: 1, icon: '⚔️', title: 'Ăn quân & giá trị quân' },
  { n: 4, lv: 1, icon: '👑', title: 'Chiếu & chiếu hết' },
  { n: 5, lv: 1, icon: '✨', title: 'Luật đặc biệt' },
  { n: 6, lv: 1, icon: '🎯', title: 'Chiếu hết cơ bản' },
  { n: 7, lv: 1, icon: '📝', title: 'Ghi nước cờ' },
  { n: 8, lv: 2, icon: '🚀', title: 'Nguyên tắc khai cuộc' },
  { n: 9, lv: 2, icon: '🪤', title: 'Bẫy khai cuộc phải biết' },
  { n: 10, lv: 2, icon: '🍴', title: 'Chiến thuật: chĩa, ghim, xiên' },
  { n: 11, lv: 2, icon: '🧩', title: 'Mẫu chiếu hết có tên' },
  { n: 12, lv: 2, icon: '♟️', title: 'Tàn cuộc tốt' },
  { n: 13, lv: 2, icon: '🧠', title: 'Tính toán & thói quen tốt' },
  { n: 14, lv: 3, icon: '📖', title: 'Khai cuộc cụ thể' },
  { n: 15, lv: 3, icon: '🗺️', title: 'Trung cuộc: lập kế hoạch' },
  { n: 16, lv: 3, icon: '🧱', title: 'Cấu trúc tốt' },
  { n: 17, lv: 3, icon: '🔥', title: 'Tấn công vua' },
  { n: 18, lv: 3, icon: '🎩', title: 'Chiến thuật nâng cao' },
  { n: 19, lv: 3, icon: '🏰', title: 'Tàn cuộc nâng cao' },
  { n: 20, lv: 3, icon: '🏆', title: 'Ván cờ kinh điển' },
];

const L = [];
const lesson = (ch, id, icon, title, steps) => L.push({ ch, id, icon, title, steps });

// ═════════ Chương 1: Làm quen bàn cờ ═════════
lesson(1, 'ban-co', '🏁', 'Bàn cờ', [
  { t: 'info', text: 'Chào em! Mình là <b>Lu lu</b> 🤖. Đây là <b>bàn cờ vua</b>: có <b>64 ô vuông</b>, ô sáng và ô tối xếp xen kẽ nhau.', fen: '8/8/8/8/8/8/8/8' },
  { t: 'info', text: 'Khi đặt bàn cờ, ô ở <b>góc dưới bên phải</b> phải là ô <b>SÁNG</b>. Mẹo nhớ: <i>"sáng bên phải"</i>.', fen: '8/8/8/8/8/8/8/8', hl: ['h1'] },
  { t: 'click', text: 'Em bấm vào ô <b>góc dưới bên phải</b> nhé.', fen: '8/8/8/8/8/8/8/8', answer: ['h1'] },
  { t: 'click', text: 'Giỏi! Giờ bấm vào ô <b>góc trên bên trái</b>.', fen: '8/8/8/8/8/8/8/8', answer: ['a8'] },
  { t: 'quiz', text: 'Bàn cờ vua có bao nhiêu ô?', options: ['32 ô', '64 ô', '100 ô'], answer: 1 },
  { t: 'quiz', text: 'Ô ở góc dưới bên phải có màu gì?', options: ['Sáng', 'Tối'], answer: 0 },
]);
lesson(1, 'hang-cot', '📏', 'Hàng, cột, đường chéo', [
  { t: 'info', text: '<b>Cột</b> là các ô xếp <b>dọc</b> từ dưới lên trên. Có 8 cột, tên là chữ cái <b>a, b, c, d, e, f, g, h</b>. Đây là cột <b>e</b>.', fen: '8/8/8/8/8/8/8/8', hl: FILE('e') },
  { t: 'info', text: '<b>Hàng</b> là các ô xếp <b>ngang</b>. Có 8 hàng, tên là số <b>1 đến 8</b>. Hàng 1 ở phía bên Trắng. Đây là hàng <b>4</b>.', fen: '8/8/8/8/8/8/8/8', hl: RANK(4) },
  { t: 'info', text: '<b>Đường chéo</b> là các ô cùng màu nối đỉnh với nhau theo đường xiên. Đây là đường chéo dài nhất, từ a1 đến h8.', fen: '8/8/8/8/8/8/8/8', hl: DIAG },
  { t: 'click', text: 'Bấm vào <b>một ô bất kỳ</b> thuộc <b>cột c</b>.', fen: '8/8/8/8/8/8/8/8', answer: FILE('c'), mode: 'any' },
  { t: 'click', text: 'Bấm vào <b>một ô bất kỳ</b> thuộc <b>hàng 6</b>.', fen: '8/8/8/8/8/8/8/8', answer: RANK(6), mode: 'any' },
  { t: 'click', text: 'Bấm <b>hết các ô</b> trên đường chéo từ <b>h1 lên a8</b>.', fen: '8/8/8/8/8/8/8/8', answer: ['h1', 'g2', 'f3', 'e4', 'd5', 'c6', 'b7', 'a8'], mode: 'all' },
  { t: 'quiz', text: 'Các ô xếp <b>dọc</b> từ dưới lên gọi là gì?', options: ['Hàng', 'Cột', 'Đường chéo'], answer: 1 },
]);
lesson(1, 'ten-o', '🔤', 'Tên các ô cờ', [
  { t: 'info', text: 'Mỗi ô có một cái tên = <b>chữ của cột</b> + <b>số của hàng</b>. Ô này nằm ở cột <b>e</b>, hàng <b>4</b> nên tên là <b>e4</b>.', fen: '8/8/8/8/8/8/8/8', hl: [...FILE('e'), ...RANK(4)], labels: { e4: 'e4' } },
  { t: 'info', text: 'Thêm vài ví dụ nữa. Nhìn chữ ở cạnh dưới và số ở cạnh trái bàn cờ để đọc tên ô.', fen: '8/8/8/8/8/8/8/8', labels: { a1: 'a1', h8: 'h8', d5: 'd5', g2: 'g2', b7: 'b7' } },
  { t: 'click', text: 'Tìm ô <b>c3</b>.', fen: '8/8/8/8/8/8/8/8', answer: ['c3'] },
  { t: 'click', text: 'Tìm ô <b>f6</b>.', fen: '8/8/8/8/8/8/8/8', answer: ['f6'] },
  { t: 'click', text: 'Tìm ô <b>h5</b>.', fen: '8/8/8/8/8/8/8/8', answer: ['h5'] },
  { t: 'click', text: 'Tìm ô <b>b7</b>.', fen: '8/8/8/8/8/8/8/8', answer: ['b7'] },
  { t: 'quiz', text: 'Ô tô vàng tên là gì?', fen: '8/8/8/8/8/8/8/8', hl: ['g2'], options: ['b7', 'g2', 'g7'], answer: 1 },
  { t: 'quiz', text: 'Ô tô vàng tên là gì?', fen: '8/8/8/8/8/8/8/8', hl: ['d6'], options: ['d6', 'e6', 'd3'], answer: 0 },
  { t: 'findsq', text: 'Trò chơi: tìm thật nhanh các ô Lu lu đọc tên trong <b>30 giây</b>!', time: 30, coords: true, target: 8 },
]);
const PNAME = { K: 'Vua', Q: 'Hậu', R: 'Xe', B: 'Tượng', N: 'Mã', P: 'Tốt' };
lesson(1, 'quan-co', '♛', 'Các quân cờ', [
  { t: 'info', text: '<b>Vua</b> – quân quan trọng nhất! Mất vua là <b>thua</b> cả ván.', fen: '8/8/8/8/3K4/8/8/8' },
  { t: 'info', text: '<b>Hậu</b> – quân <b>mạnh nhất</b>, đi được rất nhiều hướng.', fen: '8/8/8/8/3Q4/8/8/8' },
  { t: 'info', text: '<b>Xe</b> – trông như cái tháp của lâu đài.', fen: '8/8/8/8/3R4/8/8/8' },
  { t: 'info', text: '<b>Tượng</b> – có cái mũ nhọn với vết khía.', fen: '8/8/8/8/3B4/8/8/8' },
  { t: 'info', text: '<b>Mã</b> – hình đầu ngựa, biết <b>nhảy</b>!', fen: '8/8/8/8/3N4/8/8/8' },
  { t: 'info', text: '<b>Tốt</b> – nhỏ nhất nhưng đông nhất, mỗi bên có 8 con.', fen: '8/8/8/8/3P4/8/8/8' },
  { t: 'info', text: 'Mỗi bên có <b>16 quân</b>: 1 vua, 1 hậu, 2 xe, 2 tượng, 2 mã và 8 tốt. Bên <b>Trắng</b> và bên <b>Đen</b>.', fen: START },
  { t: 'quiz', text: 'Đây là quân gì?', img: 'wN', options: ['Tượng', 'Mã', 'Xe'], answer: 1 },
  { t: 'quiz', text: 'Đây là quân gì?', img: 'bR', options: ['Xe', 'Vua', 'Tốt'], answer: 0 },
  { t: 'quiz', text: 'Đây là quân gì?', img: 'wQ', options: ['Vua', 'Hậu', 'Tượng'], answer: 1 },
  { t: 'quiz', text: 'Đây là quân gì?', img: 'bB', options: ['Tốt', 'Mã', 'Tượng'], answer: 2 },
  { t: 'quiz', text: 'Đây là quân gì?', img: 'wK', options: ['Vua', 'Hậu', 'Xe'], answer: 0 },
  { t: 'quiz', text: 'Mỗi bên có mấy con tốt?', options: ['4', '6', '8'], answer: 2 },
]);
lesson(1, 'xep-quan', '🧩', 'Xếp quân đầu ván', [
  { t: 'info', text: 'Đây là thế cờ <b>lúc bắt đầu</b> ván. Trắng ở dưới, Đen ở trên. <b>Trắng luôn đi trước.</b> Mình cùng xếp quân Trắng nhé!', fen: START },
  { t: 'click', text: 'Đặt 2 <b>xe</b> vào <b>2 góc</b> hàng 1.', fen: '8/8/8/8/8/8/8/8', place: 'wR', answer: ['a1', 'h1'], mode: 'all' },
  { t: 'click', text: 'Đặt 2 <b>mã</b> đứng <b>cạnh xe</b>.', fen: '8/8/8/8/8/8/8/R6R', place: 'wN', answer: ['b1', 'g1'], mode: 'all' },
  { t: 'click', text: 'Đặt 2 <b>tượng</b> đứng <b>cạnh mã</b>.', fen: '8/8/8/8/8/8/8/RN4NR', place: 'wB', answer: ['c1', 'f1'], mode: 'all' },
  { t: 'click', text: '<b>Hậu đứng ô cùng màu với mình</b>: hậu trắng đứng ô sáng còn lại ở giữa.', fen: '8/8/8/8/8/8/8/RNB2BNR', place: 'wQ', answer: ['d1'] },
  { t: 'click', text: 'Ô cuối cùng ở hàng 1 dành cho <b>vua</b>.', fen: '8/8/8/8/8/8/8/RNBQ1BNR', place: 'wK', answer: ['e1'] },
  { t: 'click', text: '8 con <b>tốt</b> xếp thành hàng <b>phía trước</b> (hàng 2).', fen: '8/8/8/8/8/8/8/RNBQKBNR', place: 'wP', answer: RANK(2), mode: 'all' },
  { t: 'info', text: 'Tuyệt vời! Bên Đen xếp <b>giống hệt</b> ở phía đối diện: hậu đen đứng ô tối <b>d8</b>, đối mặt với hậu trắng.', fen: START, hl: ['d1', 'd8', 'e1', 'e8'] },
  { t: 'quiz', text: 'Lúc đầu ván, hậu trắng đứng ở ô nào?', fen: START, options: ['c1', 'd1', 'e1'], answer: 1 },
  { t: 'quiz', text: 'Bên nào được đi trước?', options: ['Trắng', 'Đen', 'Bên nào cũng được'], answer: 0 },
]);
lesson(1, 'tim-o', '⏱️', 'Trò chơi: Tìm ô', [
  { t: 'findsq', text: 'Tìm thật nhanh các ô trong <b>30 giây</b>! Cố gắng đạt <b>10 ô</b>.', time: 30, coords: true, target: 10 },
  { t: 'findsq', text: 'Khó hơn: lần này <b>không có chữ và số</b> trên bàn cờ! Đạt 6 ô là giỏi lắm.', time: 30, coords: false, target: 6 },
]);

// ═════════ Chương 2: Quân cờ đi thế nào ═════════
lesson(2, 'xe', '♜', 'Quân Xe', [
  { t: 'info', text: '<b>Xe</b> đi <b>thẳng</b>: ngang hoặc dọc, đi bao nhiêu ô cũng được.', fen: '8/8/8/8/3R4/8/8/8', arrows: [['d4', 'd8'], ['d4', 'd1'], ['d4', 'a4'], ['d4', 'h4']] },
  { t: 'info', text: 'Xe <b>không nhảy qua</b> quân khác. Gặp <b>quân mình</b> thì dừng trước nó. Gặp <b>quân đối phương</b> thì có thể <b>ăn</b> nó – đứng vào ô của nó.', fen: '8/8/2P5/8/8/2R2n2/8/8', arrows: [['c3', 'c5'], ['c3', 'f3', '#e0453a']] },
  { t: 'moves', text: 'Bấm <b>hết các ô</b> xe có thể đi tới.', piece: 'wR', at: 'c3', own: ['c6'], enemy: { f3: 'bN' } },
  { t: 'stars', text: 'Trò <b>ăn sao</b>! Kéo (hoặc chạm) xe để nhặt ngôi sao.', piece: 'wR', from: 'a1', stars: ['a6'] },
  { t: 'stars', text: 'Nhặt hết sao với <b>ít nước nhất</b>.', piece: 'wR', from: 'a1', stars: ['a6', 'f6'] },
  { t: 'stars', text: 'Ba ngôi sao!', piece: 'wR', from: 'b2', stars: ['b7', 'g7', 'g2'] },
  { t: 'stars', text: 'Có quân mình chắn đường – phải đi vòng.', piece: 'wR', from: 'a1', stars: ['h8', 'd5'], own: ['a5', 'e1', 'd8'] },
  { t: 'stars', text: '<b>Ăn hết</b> quân đen!', piece: 'wR', from: 'h1', enemy: { h6: 'bP', c6: 'bN', c2: 'bB' }, goal: 'capture' },
  { t: 'stars', text: 'Cẩn thận! Ô có <b>⚠️</b> bị quân đen canh – đứng vào là bị ăn mất.', piece: 'wR', from: 'a1', stars: ['a8', 'h8'], enemy: { d7: 'bP' }, danger: true },
]);
lesson(2, 'tuong', '♝', 'Quân Tượng', [
  { t: 'info', text: '<b>Tượng</b> đi <b>chéo</b>, bao nhiêu ô cũng được.', fen: '8/8/8/8/3B4/8/8/8', arrows: [['d4', 'h8'], ['d4', 'a7'], ['d4', 'a1'], ['d4', 'g1']] },
  { t: 'info', text: 'Vì đi chéo nên tượng <b>luôn ở ô cùng một màu</b> suốt cả ván. Mỗi bên có 1 tượng ô sáng và 1 tượng ô tối.', fen: '8/8/8/8/8/8/8/2B2B2', hl: ['c1', 'f1'] },
  { t: 'moves', text: 'Bấm <b>hết các ô</b> tượng có thể đi tới.', piece: 'wB', at: 'd4', own: ['f6'], enemy: { b2: 'bP' } },
  { t: 'stars', text: 'Nhặt sao bằng tượng.', piece: 'wB', from: 'c1', stars: ['h6'] },
  { t: 'stars', text: 'Hai ngôi sao.', piece: 'wB', from: 'c1', stars: ['a3', 'f8'] },
  { t: 'stars', text: 'Bốn ngôi sao!', piece: 'wB', from: 'f1', stars: ['b5', 'e8', 'h5', 'd1'] },
  { t: 'stars', text: 'Đi vòng qua quân mình.', piece: 'wB', from: 'a1', stars: ['h8', 'b8'], own: ['d4', 'f4'] },
  { t: 'stars', text: '<b>Ăn hết</b> quân đen!', piece: 'wB', from: 'c1', enemy: { g5: 'bN', e7: 'bP', b4: 'bR' }, goal: 'capture' },
  { t: 'stars', text: 'Tránh các ô <b>⚠️</b> bị canh!', piece: 'wB', from: 'f1', stars: ['a6', 'h3', 'c8'], enemy: { e6: 'bP' }, danger: true },
]);
lesson(2, 'hau', '♛', 'Quân Hậu', [
  { t: 'info', text: '<b>Hậu</b> = <b>Xe + Tượng</b>: đi thẳng <b>và</b> đi chéo, bao nhiêu ô cũng được. Vì thế hậu là quân mạnh nhất!', fen: '8/8/8/8/3Q4/8/8/8', arrows: [['d4', 'd8'], ['d4', 'd1'], ['d4', 'a4'], ['d4', 'h4'], ['d4', 'h8'], ['d4', 'a7'], ['d4', 'a1'], ['d4', 'g1']] },
  { t: 'moves', text: 'Bấm <b>hết các ô</b> hậu có thể đi tới.', piece: 'wQ', at: 'b2', own: ['b5', 'd4'], enemy: { e2: 'bP' } },
  { t: 'stars', text: 'Nhặt sao bằng hậu.', piece: 'wQ', from: 'd1', stars: ['h5', 'a4'] },
  { t: 'stars', text: 'Bốn ngôi sao!', piece: 'wQ', from: 'd1', stars: ['d7', 'g4', 'a7', 'b1'] },
  { t: 'stars', text: '<b>Ăn hết</b> quân đen!', piece: 'wQ', from: 'd1', enemy: { d6: 'bP', a3: 'bN', g7: 'bB', h2: 'bR' }, goal: 'capture' },
  { t: 'stars', text: 'Tránh ô <b>⚠️</b>!', piece: 'wQ', from: 'a1', stars: ['h8', 'h1', 'e6'], enemy: { f6: 'bN' }, danger: true },
  { t: 'stars', text: 'Lần này <b>không hiện ⚠️</b> nữa – em tự nhìn xem ô nào bị quân đen canh nhé!', piece: 'wQ', from: 'd1', stars: ['d8', 'a5', 'h4'], enemy: { c6: 'bP', f6: 'bP' }, danger: true, showDanger: false },
]);
lesson(2, 'vua', '♚', 'Quân Vua', [
  { t: 'info', text: '<b>Vua</b> đi <b>1 ô</b> theo mọi hướng: thẳng hoặc chéo.', fen: '8/8/8/8/3K4/8/8/8', arrows: [['d4', 'd5'], ['d4', 'e5'], ['d4', 'e4'], ['d4', 'e3'], ['d4', 'd3'], ['d4', 'c3'], ['d4', 'c4'], ['d4', 'c5']] },
  { t: 'info', text: 'Luật quan trọng: vua <b>không bao giờ được đi vào ô bị quân đối phương tấn công</b>. Ở đây vua không được đi vào các ô xe đen canh.', fen: '8/8/8/2r5/8/3K4/8/8', hl: ['c4', 'c3', 'c2'] },
  { t: 'moves', text: 'Bấm <b>hết các ô</b> vua có thể đi tới.', piece: 'wK', at: 'e4', own: ['e5'], enemy: { d4: 'bP' } },
  { t: 'stars', text: 'Đưa vua đi nhặt sao.', piece: 'wK', from: 'e1', stars: ['e4'] },
  { t: 'stars', text: 'Ba ngôi sao.', piece: 'wK', from: 'e1', stars: ['c3', 'e4', 'g3'] },
  { t: 'stars', text: 'Vua <b>không</b> được bước vào ô <b>⚠️</b>!', piece: 'wK', from: 'e1', stars: ['e8'], enemy: { d5: 'bR' }, danger: true },
  { t: 'stars', text: '<b>Ăn hết</b> tốt đen – nhưng đừng đứng vào ô bị canh.', piece: 'wK', from: 'e1', enemy: { d4: 'bP', f5: 'bP', e6: 'bP' }, goal: 'capture', danger: true },
]);
lesson(2, 'ma', '♞', 'Quân Mã', [
  { t: 'info', text: '<b>Mã</b> đi hình chữ <b>L</b>: 2 ô thẳng rồi rẽ 1 ô. Mã luôn nhảy từ ô sáng sang ô tối và ngược lại.', fen: '8/8/8/8/3N4/8/8/8', arrows: [['d4', 'e6'], ['d4', 'f5'], ['d4', 'f3'], ['d4', 'e2'], ['d4', 'c2'], ['d4', 'b3'], ['d4', 'b5'], ['d4', 'c6']] },
  { t: 'info', text: 'Mã là quân duy nhất <b>nhảy qua</b> được quân khác!', fen: '8/8/8/8/2PPP3/2PNP3/2PPP3/8', arrows: [['d3', 'e5'], ['d3', 'b2']] },
  { t: 'moves', text: 'Bấm <b>hết các ô</b> mã có thể đi tới.', piece: 'wN', at: 'e4', own: ['f6'], enemy: { c3: 'bP' } },
  { t: 'stars', text: 'Nhảy mã tới ngôi sao.', piece: 'wN', from: 'b1', stars: ['c3'] },
  { t: 'stars', text: 'Ngôi sao xa hơn một chút.', piece: 'wN', from: 'b1', stars: ['d4'] },
  { t: 'stars', text: 'Ba ngôi sao!', piece: 'wN', from: 'g1', stars: ['e2', 'f4', 'h5'] },
  { t: 'stars', text: 'Mã ở góc rất khó đi: ô b2 ngay cạnh mà phải nhảy mấy nước?', piece: 'wN', from: 'a1', stars: ['b2'] },
  { t: 'stars', text: '<b>Ăn hết</b> quân đen!', piece: 'wN', from: 'b1', enemy: { c3: 'bP', e4: 'bB', g5: 'bR', f7: 'bQ' }, goal: 'capture' },
  { t: 'stars', text: 'Tránh ô <b>⚠️</b>!', piece: 'wN', from: 'g1', stars: ['e6', 'c4'], enemy: { d6: 'bP' }, danger: true },
]);
lesson(2, 'tot', '♟', 'Quân Tốt', [
  { t: 'info', text: '<b>Tốt</b> đi <b>thẳng về phía trước 1 ô</b>, không bao giờ đi lùi. Riêng <b>lần đi đầu tiên</b>, tốt được chọn đi 1 hoặc 2 ô.', fen: '8/8/8/8/8/5P2/3P4/8', arrows: [['d2', 'd4'], ['f3', 'f4']] },
  { t: 'info', text: 'Tốt <b>ăn chéo</b>: ăn quân đối phương ở ô chéo phía trước. Quân đứng ngay trước mặt thì tốt <b>bị chặn</b>, không ăn được.', fen: '8/8/8/2n1b3/3P4/8/8/8', arrows: [['d4', 'c5', '#e0453a'], ['d4', 'e5', '#e0453a']] },
  { t: 'moves', text: 'Bấm <b>hết các ô</b> tốt có thể đi tới.', piece: 'wP', at: 'e2', enemy: { d3: 'bN', f3: 'bP' } },
  { t: 'moves', text: 'Còn tốt này thì sao?', piece: 'wP', at: 'c4', enemy: { c5: 'bP', b5: 'bB' } },
  { t: 'stars', text: 'Đẩy tốt tới ngôi sao.', piece: 'wP', from: 'e2', stars: ['e5'] },
  { t: 'stars', text: 'Phải <b>ăn quân</b> để tới được ngôi sao!', piece: 'wP', from: 'd2', stars: ['e6'], enemy: { e3: 'bP' } },
  { t: 'stars', text: 'Vừa đi vừa ăn.', piece: 'wP', from: 'b2', stars: ['d7'], enemy: { c4: 'bN', d5: 'bP', b4: 'bP' } },
  { t: 'info', text: 'Bí mật nhỏ: tốt đi tới <b>hàng cuối</b> (hàng 8) sẽ <b>phong cấp</b> – biến thành hậu, xe, tượng hoặc mã! Mình sẽ học kỹ ở chương 5.', fen: '4Q3/8/8/8/8/8/8/8', hl: ['e8'] },
]);
lesson(2, 'on-tap', '🎓', 'Ôn tập các quân', [
  { t: 'quiz', text: 'Quân nào <b>nhảy qua</b> được quân khác?', options: ['Xe', 'Mã', 'Hậu'], answer: 1 },
  { t: 'quiz', text: 'Quân nào chỉ đi <b>chéo</b>?', options: ['Tượng', 'Xe', 'Vua'], answer: 0 },
  { t: 'quiz', text: 'Quân nào <b>mạnh nhất</b>?', options: ['Vua', 'Xe', 'Hậu'], answer: 2 },
  { t: 'quiz', text: 'Tốt ăn quân theo hướng nào?', options: ['Thẳng phía trước', 'Chéo phía trước', 'Ngang'], answer: 1 },
  { t: 'quiz', text: 'Vua đi được mấy ô mỗi nước?', options: ['1 ô', '2 ô', 'Bao nhiêu cũng được'], answer: 0 },
  { t: 'click', text: 'Mã trắng ăn được những quân đen nào? Bấm <b>hết</b> các quân đó.', fen: '8/8/2p1r3/1b3p2/3N4/1q3n2/4p3/8', answer: ['c6', 'e6', 'b5', 'f5', 'b3', 'f3', 'e2'], mode: 'all' },
  { t: 'click', text: 'Xe trắng ăn được những quân đen nào? (Nhớ: xe không nhảy qua quân!)', fen: '3n4/8/3p4/8/1b1R2p1/8/3b4/8', answer: ['d6', 'b4', 'g4', 'd2'], mode: 'all' },
  { t: 'click', text: 'Tượng trắng ăn được những quân đen nào?', fen: '8/6r1/1n6/8/3B4/2p5/8/6q1', answer: ['g7', 'b6', 'c3', 'g1'], mode: 'all' },
]);

import { L2 } from './lessons2.js';
import { L3 } from './lessons3.js';
import { L4 } from './lessons4.js';
import { L5 } from './lessons5.js';
import { L6 } from './lessons6.js';
// sắp theo chương
export const LESSONS = [...L, ...L2, ...L3, ...L4, ...L5, ...L6].map((l, i) => [l, i]).sort((a, b) => a[0].ch - b[0].ch || a[1] - b[1]).map((x) => x[0]);
import { applyArt } from './quizart.js';
applyArt(LESSONS);
export const lessonById = (id) => LESSONS.find((l) => l.id === id);
