// Bài học phương pháp 7 bước cho người mới (giải từng tầng).
// Mỗi bài: các khối { t: 'text'|'demo'|'try'|'moves' }.
//  demo: { title, base (thế ban đầu, mặc định khối hoàn chỉnh), setup (đảo ngược thuật toán), alg, notes: {chỉ số nước: lời} }
//  try : { title, base, setup, goal: tên giai đoạn, hint (thuật toán), gen: [các thuật toán dùng để tạo bài ngẫu nhiên] }
import { invertAlg } from './cube.js';
export const MOVE_VI = {
  R: 'xoay mặt <b>phải</b> đi <b>lên</b>', "R'": 'xoay mặt <b>phải</b> đi <b>xuống</b>', R2: 'xoay mặt <b>phải</b> 2 lần',
  L: 'xoay mặt <b>trái</b> đi <b>xuống</b>', "L'": 'xoay mặt <b>trái</b> đi <b>lên</b>', L2: 'xoay mặt <b>trái</b> 2 lần',
  U: 'xoay mặt <b>trên</b> sang <b>trái</b>', "U'": 'xoay mặt <b>trên</b> sang <b>phải</b>', U2: 'xoay mặt <b>trên</b> 2 lần',
  D: 'xoay mặt <b>dưới</b> sang <b>phải</b>', "D'": 'xoay mặt <b>dưới</b> sang <b>trái</b>', D2: 'xoay mặt <b>dưới</b> 2 lần',
  F: 'xoay mặt <b>trước</b> theo chiều kim đồng hồ', "F'": 'xoay mặt <b>trước</b> ngược chiều kim đồng hồ', F2: 'xoay mặt <b>trước</b> 2 lần',
  B: 'xoay mặt <b>sau</b> theo chiều kim đồng hồ (nhìn từ phía sau)', "B'": 'xoay mặt <b>sau</b> ngược chiều kim đồng hồ (nhìn từ phía sau)', B2: 'xoay mặt <b>sau</b> 2 lần',
  x: 'lật <b>cả khối</b> ra phía sau (như R)', "x'": 'lật cả khối về phía trước', y: 'xoay <b>cả khối</b> sang trái (như U)', "y'": 'xoay cả khối sang phải', z: 'nghiêng cả khối sang phải (như F)', "z'": 'nghiêng cả khối sang trái', z2: '<b>lật ngược</b> cả khối (trắng xuống dưới)', x2: 'lật ngược cả khối', y2: 'quay cả khối nửa vòng',
};
const Z = 'z2';   // sau bước 2: lật khối, mặt trắng xuống dưới, mặt vàng lên trên
export const GOALS = {
  cross: { vi: 'dấu cộng trắng ở mặt trên (màu cạnh khớp với ô giữa bên cạnh)', ok: (s) => s.cross('U') },
  layer1: { vi: 'mặt trắng ở trên hoàn chỉnh cả tầng 1', ok: (s) => s.layerDone('U') },
  layer2: { vi: 'hai tầng dưới hoàn chỉnh', ok: (s) => s.twoLayers('D') },
  ycross: { vi: 'dấu cộng vàng ở mặt trên', ok: (s) => s.topCross('U') },
  yedges: { vi: 'dấu cộng vàng và 4 cạnh khớp màu bên cạnh', ok: (s) => s.topEdges('U') },
  corners: { vi: '4 góc vàng nằm đúng chỗ (chưa cần đúng hướng)', ok: (s) => s.topEdges('U') && s.cornersPlaced() },
  solved: { vi: 'khối Rubik hoàn chỉnh', ok: (s) => s.isSolved() },
};
const SEXY = "R' D' R D";
export const LESSONS = [
  { id: 'lam-quen', icon: '🧊', title: 'Làm quen khối Rubik', blocks: [
    { t: 'text', html: 'Khối Rubik có <b>6 mặt</b>, mỗi mặt một màu: trắng, vàng, đỏ, cam, xanh lá, xanh dương. Trắng luôn đối diện vàng, đỏ đối diện cam, xanh lá đối diện xanh dương.<br>Em có thể <b>kéo</b> khối Rubik bên cạnh để nhìn các mặt.' },
    { t: 'text', html: 'Khối Rubik gồm 3 loại mảnh:<br>⬛ <b>Ô giữa</b> (6 ô): <b>không bao giờ di chuyển</b> – màu ô giữa chính là màu của cả mặt đó!<br>🟥🟦 <b>Cạnh</b> (12 mảnh): có 2 màu.<br>🟥🟦🟨 <b>Góc</b> (8 mảnh): có 3 màu.' },
    { t: 'text', html: 'Bí quyết giải Rubik: <b>không</b> giải từng mặt, mà giải từng <b>tầng</b> – tầng trên, tầng giữa, tầng dưới – qua <b>7 bước</b>. Mỗi bước chỉ cần nhớ một "công thức" ngắn. Bắt đầu thôi!' },
  ] },
  { id: 'ky-hieu', icon: '🔤', title: 'Ký hiệu các nước xoay', blocks: [
    { t: 'text', html: 'Mỗi mặt có một chữ cái (tiếng Anh):<br><b>R</b> phải · <b>L</b> trái · <b>U</b> trên · <b>D</b> dưới · <b>F</b> trước · <b>B</b> sau.<br>Chữ một mình = xoay <b>theo chiều kim đồng hồ</b> (khi nhìn thẳng vào mặt đó). Có dấu phẩy <b>\'</b> (đọc là "phẩy") = xoay <b>ngược</b> lại. Số <b>2</b> = xoay 2 lần.' },
    { t: 'moves', title: 'Bấm từng nút để xem khối xoay thế nào', list: ['R', "R'", 'U', "U'", 'F', "F'", 'L', "L'", 'D', "D'", 'B', "B'", 'R2', 'U2'] },
    { t: 'demo', free: true, title: 'Công thức đầu tiên: R U R\' U\'', alg: "R U R' U'", notes: { 0: 'R – mặt phải đi lên', 1: 'U – mặt trên sang trái', 2: "R' – mặt phải đi xuống", 3: "U' – mặt trên sang phải. Lặp lại 6 lần là khối trở về như cũ!" } },
    { t: 'try', title: 'Khối đang bị lệch. Bấm đúng R U R\' U\' để đưa về như cũ', base: '', setup: "U R U' R'", goal: 'solved', hint: "R U R' U'" },
  ] },
  { id: 'buoc-1', icon: '➕', title: 'Bước 1: Dấu cộng trắng', blocks: [
    { t: 'text', html: 'Cầm khối Rubik với <b>ô giữa màu trắng ở trên</b>. Mục tiêu: đưa 4 <b>cạnh có màu trắng</b> lên mặt trên thành dấu cộng ➕, và <b>màu còn lại</b> của mỗi cạnh phải khớp với <b>ô giữa</b> của mặt bên cạnh.<br>Bước này không cần công thức – hãy thử tự nghĩ! Dưới đây là 3 trường hợp hay gặp.' },
    { t: 'demo', title: 'Trường hợp 1: cạnh trắng ở mặt dưới', setup: 'F2', alg: 'F2', notes: { 0: 'Cạnh trắng-xanh lá đang ở dưới, ngay dưới ô giữa xanh lá. Xoay mặt trước 2 lần là nó lên đúng chỗ!' } },
    { t: 'demo', title: 'Trường hợp 2: cạnh trắng ở tầng giữa', setup: 'F', alg: "F'", notes: { 0: "Cạnh trắng-xanh lá ở tầng giữa, màu trắng quay sang phải. F' đưa nó lên trên, màu trắng quay lên." } },
    { t: 'demo', title: 'Trường hợp 3: cạnh đúng chỗ nhưng bị lật', setup: "U' R' U F'", alg: "F U' R U", notes: { 0: 'Cạnh trắng-xanh lá đang ở trên nhưng màu trắng quay ra trước. F – đưa cạnh xuống tầng giữa.', 1: "U' – tạm dời cạnh bên phải (trắng-đỏ) đi chỗ khác.", 2: 'R – đưa cạnh trắng-xanh lá lên mặt trên, lần này màu trắng quay lên.', 3: 'U – trả cạnh trắng-đỏ về chỗ cũ. Xong!' } },
    { t: 'try', title: 'Tự làm dấu cộng trắng', setup: "F2 R'", goal: 'cross', hint: 'R F2', gen: ['F2', 'R2', 'L2', 'B2', 'F', "R'", 'D', "D'", "F U' R U"] },
  ] },
  { id: 'buoc-2', icon: '⬜', title: 'Bước 2: Góc trắng (hoàn thành tầng 1)', blocks: [
    { t: 'text', html: 'Vẫn giữ <b>mặt trắng ở trên</b>. Tìm một <b>góc có màu trắng</b> ở tầng dưới. Xoay mặt dưới (D) để góc đó nằm <b>ngay dưới chỗ của nó</b> (vị trí trước-phải). Rồi lặp lại công thức <b>R\' D\' R D</b> cho tới khi góc vào đúng chỗ với màu trắng quay lên (1, 3 hoặc 5 lần).' },
    { t: 'demo', title: 'Công thức góc: R\' D\' R D (lặp 3 lần)', setup: invertAlg(`${SEXY} ${SEXY} ${SEXY}`), alg: `${SEXY} ${SEXY} ${SEXY}`, notes: { 0: "Góc trắng-xanh-đỏ nằm ngay dưới chỗ của nó, màu trắng quay xuống dưới. Làm R' D' R D…", 4: 'Lần 2: góc đã lên nhưng màu trắng chưa quay lên. Làm tiếp!', 8: 'Lần 3…', 11: 'Góc vào đúng chỗ, màu trắng quay lên! Đừng lo khi các mảnh khác bị xáo trong lúc làm – chúng sẽ tự về.' } },
    { t: 'try', title: 'Tự đưa góc trắng về đúng chỗ', setup: invertAlg(`D ${SEXY} ${SEXY} ${SEXY}`), goal: 'layer1', hint: `D ${SEXY} ${SEXY} ${SEXY}`, gen: ['D', "D'", `${SEXY}`, "D R' D' R"] },
  ] },
  { id: 'buoc-3', icon: '🎚️', title: 'Bước 3: Tầng giữa', blocks: [
    { t: 'text', html: '<b>Lật ngược khối</b>: mặt trắng xuống dưới, mặt <b>vàng lên trên</b> (từ giờ luôn giữ như vậy). Tìm một cạnh ở tầng trên <b>không có màu vàng</b>. Xoay U để màu mặt trước của nó khớp ô giữa mặt trước – tạo thành chữ "T" ngược. Rồi xem màu trên của cạnh khớp với mặt <b>phải</b> hay <b>trái</b> để chọn công thức.' },
    { t: 'demo', title: 'Đưa cạnh sang PHẢI: U R U\' R\' U\' F\' U F', base: Z, setup: "F' U' F U R U R' U'", alg: "U R U' R' U' F' U F", notes: { 0: 'Cạnh xanh lá-cam ở trên, màu trước khớp mặt trước, màu trên khớp mặt phải → dùng công thức "sang phải".', 4: 'Nửa đầu xong: cạnh tạm xuống tầng dưới cùng góc.', 8: 'Nửa sau đưa góc trắng về và cạnh vào đúng chỗ tầng giữa!' } },
    { t: 'demo', title: 'Đưa cạnh sang TRÁI: U\' L\' U L U F U\' F\'', base: Z, setup: "F U F' U' L' U' L U", alg: "U' L' U L U F U' F'", notes: { 0: 'Lần này màu trên của cạnh khớp mặt trái → công thức "sang trái" (đối xứng với công thức sang phải).', 8: 'Xong!' } },
    { t: 'try', title: 'Tự làm tầng giữa', base: Z, setup: "F' U' F U R U R' U'", goal: 'layer2', hint: "U R U' R' U' F' U F", gen: ['U', "U'", "U R U' R' U' F' U F", "U' L' U L U F U' F'"] },
  ] },
  { id: 'buoc-4', icon: '✳️', title: 'Bước 4: Dấu cộng vàng', blocks: [
    { t: 'text', html: 'Nhìn mặt vàng ở trên (chỉ xét các <b>cạnh</b>, không xét góc). Có 3 hình: <b>chấm</b> ·, <b>chữ L</b>, <b>đường thẳng</b>. Dùng công thức <b>F R U R\' U\' F\'</b>:<br>• Đường thẳng: để nằm <b>ngang</b> rồi làm 1 lần.<br>• Chữ L: để L ở góc <b>trên-trái</b> (phía sau và bên trái) rồi làm 2 lần.<br>• Chấm: làm 1 lần sẽ ra chữ L ở phía trước-phải, xoay <b>U2</b> cho L về phía sau-trái rồi làm thêm 2 lần.' },
    { t: 'demo', title: 'Đường thẳng ngang → dấu cộng', base: Z, setup: "F U R U' R' F'", alg: "F R U R' U' F'", notes: { 0: 'Đường thẳng vàng nằm ngang. Làm F R U R\' U\' F\'…', 6: 'Dấu cộng vàng!' } },
    { t: 'demo', title: 'Chữ L → dấu cộng (làm 2 lần)', base: Z, setup: "F U R U' R' F' F U R U' R' F'", alg: "F R U R' U' F' F R U R' U' F'", notes: { 0: 'Chữ L ở phía sau-trái. Làm công thức lần 1…', 6: '…được đường thẳng ngang. Làm lần 2…', 12: 'Dấu cộng vàng!' } },
    { t: 'try', title: 'Tự làm dấu cộng vàng', base: Z, setup: "F U R U' R' F' F U R U' R' F'", goal: 'ycross', hint: "F R U R' U' F' F R U R' U' F'", gen: ['U', "U'", "F R U R' U' F'"] },
  ] },
  { id: 'buoc-5', icon: '🔄', title: 'Bước 5: Khớp các cạnh vàng', blocks: [
    { t: 'text', html: 'Xoay U để <b>càng nhiều cạnh</b> khớp màu với ô giữa bên cạnh càng tốt. Nếu 2 cạnh khớp nằm <b>cạnh nhau</b>: để chúng ở <b>sau</b> và <b>phải</b>, làm <b>R U R\' U R U2 R\'</b> rồi xoay thêm <b>U</b> một lần. Nếu 2 cạnh khớp <b>đối diện</b>: làm công thức 1 lần rồi làm lại.' },
    { t: 'demo', title: 'Công thức R U R\' U R U2 R\'', base: Z, setup: "R U2 R' U' R U' R'", alg: "R U R' U R U2 R'", notes: { 0: 'Hai cạnh vàng đổi chỗ cho nhau…', 7: 'Cả 4 cạnh vàng khớp màu! (có thể cần xoay U thêm)' } },
    { t: 'try', title: 'Tự khớp các cạnh vàng', base: Z, setup: "R U2 R' U' R U' R'", goal: 'yedges', hint: "R U R' U R U2 R'", gen: ["R U R' U R U2 R'", 'U'] },
  ] },
  { id: 'buoc-6', icon: '📍', title: 'Bước 6: Đưa góc vàng về đúng chỗ', blocks: [
    { t: 'text', html: 'Tìm một góc vàng đã nằm <b>đúng chỗ</b> (3 màu của nó khớp 3 ô giữa xung quanh, dù bị xoay). Giữ góc đó ở vị trí <b>trước-phải</b>, làm <b>U R U\' L\' U R\' U\' L</b> – 3 góc còn lại đổi chỗ vòng tròn. Làm 1–2 lần tới khi cả 4 góc đúng chỗ. Nếu chưa góc nào đúng chỗ: làm 1 lần với bất kỳ góc nào.' },
    { t: 'demo', title: 'Công thức U R U\' L\' U R\' U\' L', base: Z, setup: "L' U R U' L U R' U'", alg: "U R U' L' U R' U' L", notes: { 0: 'Góc trước-phải đã đúng chỗ, 3 góc kia đổi chỗ vòng tròn…', 8: 'Cả 4 góc vàng đã đúng chỗ (có góc còn bị xoay – sẽ xử lý ở bước cuối).' } },
    { t: 'try', title: 'Tự đưa góc vàng về đúng chỗ', base: Z, setup: "L' U R U' L U R' U'", goal: 'corners', hint: "U R U' L' U R' U' L", gen: ["U R U' L' U R' U' L"] },
  ] },
  { id: 'buoc-7', icon: '🏆', title: 'Bước 7: Xoay góc vàng – hoàn thành!', blocks: [
    { t: 'text', html: 'Giữ mặt vàng ở trên. Đưa một góc <b>chưa đúng hướng</b> tới vị trí <b>trước-phải</b>, làm <b>R\' D\' R D</b> (2 hoặc 4 lần) cho tới khi màu vàng của góc quay lên trên. Rồi <b>chỉ xoay U</b> (không xoay cả khối!) để đưa góc tiếp theo tới trước-phải, lặp lại.<br>⚠️ Trong lúc làm, các tầng dưới sẽ bị rối – <b>đừng sợ</b>, làm đủ thì chúng tự về chỗ!' },
    { t: 'demo', title: 'Xoay 2 góc vàng', base: Z, setup: invertAlg(`${SEXY} ${SEXY} U ${SEXY} ${SEXY} ${SEXY} ${SEXY} U'`), alg: `${SEXY} ${SEXY} U ${SEXY} ${SEXY} ${SEXY} ${SEXY} U'`, notes: { 0: "Góc trước-phải bị xoay. R' D' R D…", 8: 'Hai lần: màu vàng đã quay lên! Tầng dưới đang rối – kệ nó. Xoay U để đưa góc tiếp theo tới trước-phải.', 9: 'Góc này cần 4 lần.', 25: "U' – trả mặt trên về. Khối Rubik hoàn chỉnh! 🎉" } },
    { t: 'try', title: 'Tự hoàn thành khối Rubik!', base: Z, setup: invertAlg(`${SEXY} ${SEXY} U ${SEXY} ${SEXY} ${SEXY} ${SEXY} U'`), goal: 'solved', hint: `${SEXY} ${SEXY} U ${SEXY} ${SEXY} ${SEXY} ${SEXY} U'` },
  ] },
];
