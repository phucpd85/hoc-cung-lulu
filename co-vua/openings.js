// 📚 Thư viện khai cuộc: mỗi khai cuộc = ý tưởng → xem phương án chính → tự đi lại → các lỗi sai kinh điển
// (xem lỗi + hậu quả → tự tìm nước trừng phạt). Mọi bẫy đã kiểm chứng bằng Stockfish (tools/sf_check.mjs).
import { Chess } from './rules.js';
const sp = (s) => s.split(' ');
const fenAt = (moves, k) => { const g = new Chess(); moves.slice(0, k).forEach((m) => g.move(m)); return g.fen(); };

export const OP_GROUPS = [
  { id: 'w', name: 'Khai cuộc cầm Trắng', icon: '⬜' },
  { id: 'e4', name: 'Cầm Đen gặp 1.e4', icon: '⬛' },
  { id: 'd4', name: 'Cầm Đen gặp 1.d4', icon: '⬛' },
];
const OPS = [];
// o: { id, group, icon, name, side, idea, ideaFen, ideaArrows, main, notes, mistakes:[{title, who (bên mắc lỗi), line, at (chỉ số nước sai), punish (chỉ số nước phạt), good, notes, result}], quiz }
function op(o) {
  const main = sp(o.main), flip = o.side === 'b', steps = [];
  steps.push({ t: 'info', text: `<b>${o.name}</b><br>${o.idea}`, fen: o.ideaFen || fenAt(main, main.length), arrows: o.ideaArrows, flip });
  steps.push({ t: 'replay', text: `Phương án chính của <b>${o.name}</b>. Bấm ▶ xem từng nước.`, moves: main, notes: o.notes, flip });
  const k0 = o.side === 'b' ? 1 : 0;
  steps.push({ t: 'puzzle', text: `Giờ em tự đi! Cầm <b>${o.side === 'w' ? 'Trắng' : 'Đen'}</b>, đi đúng phương án vừa xem (Lu lu đi bên kia).`, fen: fenAt(main, k0), solution: main.slice(k0), flip, done: 'Thuộc phương án chính rồi! Giờ xem các <b>lỗi sai</b> hay gặp nhé.' });
  for (const m of o.mistakes) {
    const line = sp(m.line), loser = m.who === 'w' ? 'Trắng' : 'Đen', punisher = m.who === 'w' ? 'Đen' : 'Trắng';
    steps.push({ t: 'replay', text: `❌ <b>Lỗi sai: ${m.title}</b><br>Bấm ▶ xem ${loser} mắc lỗi và bị trừng phạt thế nào.`, moves: line, notes: m.notes, flip: m.who === 'w' });
    steps.push({ t: 'puzzle', text: m.punish === m.at + 1 ? `${loser} vừa đi <b>${line[m.at]}?</b> Em cầm <b>${punisher}</b>: tìm nước <b>trừng phạt</b>!` : `${loser} đã đi <b>${line[m.at]}?</b> mấy nước trước. Giờ em cầm <b>${punisher}</b>: tìm nước <b>trừng phạt</b>!`, fen: fenAt(line, m.punish), accept: 'good', good: m.good, flip: m.who === 'w', done: `✅ ${m.result}` });
  }
  for (const q of o.quiz || []) steps.push({ t: 'quiz', ...q });
  OPS.push({ id: 'op-' + o.id, ch: 0, group: o.group, icon: o.icon, title: o.name, side: o.side, steps, nMist: o.mistakes.length });
}

// ═══════════ Cầm Trắng ═══════════
op({
  id: 'ruy-lopez', group: 'w', icon: '🇪🇸', name: 'Tây Ban Nha (Ruy Lopez)', side: 'w',
  idea: '1.e4 e5 2.Nf3 Nc6 3.<b>Bb5</b>: tượng tấn công mã c6 – quân đang bảo vệ tốt e5. Đây là khai cuộc lâu đời và được các vua cờ dùng nhiều nhất. Kế hoạch: nhập thành, c3 rồi d4 chiếm trung tâm.',
  ideaFen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R', ideaArrows: [['b5', 'c6', '#e0453a'], ['c6', 'e5', '#3a7bd5']],
  main: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3',
  notes: { 5: 'Bb5 – dọa "ăn người bảo vệ" e5.', 6: 'a6 – Đen hỏi tượng: đổi hay lùi?', 7: 'Ba4 – giữ tượng, tiếp tục ghim mã.', 9: 'Nhập thành sớm – tốt e4 tạm để đó, Trắng có thể lấy lại sau.', 13: 'Bb3 – tượng về đường chéo đẹp nhắm f7.', 15: 'c3 – chuẩn bị d4.', 17: 'h3 – không cho tượng đen ra g4. Thế cờ chuẩn của Tây Ban Nha.' },
  mistakes: [{
    title: 'Hậu trắng ăn tốt d4 – "Bẫy con thuyền Noah"', who: 'w',
    line: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4', at: 14, punish: 15, good: ['c5'],
    notes: { 15: 'Qxd4?? – Trắng tưởng lấy lại tốt là xong…', 16: 'c5! – đuổi hậu, và tốt sẽ tiếp tục c4.', 18: 'Be6 – đuổi hậu lần nữa, hậu không kịp cứu tượng.', 22: 'c4 – tượng b3 bị nhốt trong "con thuyền" a6-b5-c4, không có đường thoát. Trắng <b>mất tượng</b>!' },
    result: 'c5! rồi c4 – tượng trắng b3 bị nhốt, Trắng mất 1 quân (3 điểm). Bài học: trước khi ăn, kiểm tra xem quân mình có còn đường lui không.',
  }],
  quiz: [{ text: 'Trong Tây Ban Nha, vì sao tượng đi b5?', options: ['Để tấn công mã c6 – quân bảo vệ tốt e5', 'Để chiếu vua', 'Để đổi lấy tốt'], answer: 0 }],
});
op({
  id: 'queens-gambit', group: 'w', icon: '♛', name: 'Gambit Hậu', side: 'w',
  idea: '1.d4 d5 2.<b>c4</b>: Trắng mời Đen ăn tốt c4 để kéo tốt d5 khỏi trung tâm. Nếu Đen ăn (Gambit Hậu chấp nhận), Trắng dễ dàng lấy lại tốt – Đen <b>đừng cố giữ</b> tốt thừa!',
  ideaFen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR', ideaArrows: [['c4', 'd5', '#e0453a']],
  main: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6',
  notes: { 3: 'c4 – gambit: mời Đen ăn.', 4: 'e6 – Đen từ chối, giữ d5 chắc chắn.', 7: 'Bg5 – ghim mã f6 vào hậu.', 9: 'e3 – mở đường cho tượng f1.', 12: 'h6 – hỏi tượng.', 14: 'b6 – Đen chuẩn bị ra tượng c8 lên b7 (phương án Tartakower).' },
  mistakes: [{
    title: 'Đen cố giữ tốt thừa bằng b5', who: 'b',
    line: 'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3', at: 5, punish: 10, good: ['Qf3'],
    notes: { 4: 'dxc4 – Đen ăn tốt, không sao cả.', 6: 'b5?! – cố giữ tốt thừa…', 7: 'a4! – đánh vào chuỗi tốt.', 10: 'cxb5 – Đen giữ được tốt nhưng đường chéo a8-h1 đã bị mở!', 11: 'Qf3! – hậu tấn công xe a8 qua đường chéo dài. Đen mất quân.' },
    result: 'Qf3! – hậu nhắm thẳng xe a8 (đường chéo dài đã trống). Đen sẽ mất xe hoặc mã. Bài học: tham giữ tốt thừa thường làm mở đường cho đối phương.',
  }],
  quiz: [{ text: '"Gambit" nghĩa là gì?', options: ['Thí một tốt để lấy thế cờ tốt hơn', 'Chiếu hết nhanh', 'Đổi hậu'], answer: 0 }],
});
op({
  id: 'london-trap', group: 'w', icon: '🇬🇧', name: 'Hệ thống London (và bẫy Qxb2)', side: 'w',
  idea: 'London: d4, <b>Bf4</b>, e3, Nf3, c3, Bd3, Nbd2 – xếp quân gần như giống nhau mọi ván. Điểm yếu là tốt b2 (tượng c1 đã ra ngoài). Nhưng nếu Đen tham ăn b2 không cẩn thận, Đen sẽ trả giá!',
  main: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3',
  notes: { 3: 'Bf4 – tượng ra trước khi đẩy e3.', 7: 'c3 – tam giác tốt c3-d4-e3 rất vững.', 13: 'Bg3 – giữ cặp tượng.', 15: 'Bd3 – Trắng ra quân xong, chuẩn bị nhập thành.' },
  mistakes: [{
    title: 'Đen tham ăn tốt b2', who: 'b',
    line: 'd4 d5 Bf4 c5 e3 Qb6 Nc3 Qxb2 Nxd5 cxd4 Bb5+ Bd7 Rb1 Qxa2 Nc7+ Kd8 Nxa8', at: 7, punish: 8, good: ['Nxd5'],
    notes: { 6: 'Qb6 – Đen nhắm tốt b2.', 7: 'Nc3!? – Trắng mặc kệ b2…', 8: 'Qxb2? – Đen tham ăn.', 9: 'Nxd5! – mã ăn tốt, dọa Nc7+ (chĩa vua và xe a8).', 11: 'Bb5+ – chiếu, đưa thêm quân vào trận.', 13: 'Rb1 – đuổi hậu.', 15: 'Nc7+ – đòn chĩa!', 17: 'Nxa8 – Trắng ăn xe. Đen mất 5 điểm và vua còn kẹt giữa bàn.' },
    result: 'Nxd5! – dọa Nc7+ chĩa vua và xe a8. Đen ăn 2 tốt nhưng mất xe. Bài học: hậu đi ăn tốt ở xa thì vua và các quân ở nhà bị bỏ trống.',
  }],
  quiz: [{ text: 'Điểm yếu thường gặp trong London của Trắng là gì?', options: ['Tốt b2 (vì tượng c1 đã ra)', 'Tốt h2', 'Vua'], answer: 0 }],
});

// ═══════════ Cầm Đen gặp 1.e4 ═══════════
op({
  id: 'sicilian', group: 'e4', icon: '🌋', name: 'Sicilian Rồng (Dragon)', side: 'b',
  idea: '1.e4 <b>c5</b> – phòng thủ Sicilian: Đen đánh vào ô d4 từ cánh, tạo thế cờ không cân bằng, nhiều cơ hội phản công. Phương án <b>Rồng</b>: tượng g7 trên đường chéo dài như "lưng rồng" phun lửa vào cánh hậu Trắng.',
  ideaFen: 'rnbqk2r/pp2ppbp/3p1np1/8/3NP3/2N1B3/PPP2PPP/R2QKB1R', ideaArrows: [['g7', 'a1', '#e0453a']],
  main: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6',
  notes: { 2: 'c5 – Sicilian!', 6: 'cxd4 – đổi tốt cánh lấy tốt trung tâm.', 8: 'Nf6 – dọa e4, buộc Nc3.', 10: 'g6 – chuẩn bị "rồng" g7.', 12: 'Bg7 – tượng rồng trên đường chéo dài.', 14: 'Nhập thành – vua an toàn.', 16: 'Nc6 – ra quân, chuẩn bị phản công cánh hậu.' },
  mistakes: [{
    title: 'Đen đuổi tượng e3 bằng Ng4?', who: 'b',
    line: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Ng4 Bb5+ Bd7 Qxg4', at: 11, punish: 12, good: ['Bb5+'],
    notes: { 12: 'Ng4? – Đen muốn đổi tượng e3…', 13: 'Bb5+! – chiếu! Tượng d7 phải che, và đường của hậu d1 tới g4 được mở.', 15: 'Qxg4 – hậu trắng ăn mã g4. Đen mất 3 điểm.' },
    result: 'Bb5+! – chiếu, Đen phải che, rồi hậu trắng ăn mã g4 không ai bảo vệ. Bài học: quân nhảy lên sâu mà không được bảo vệ rất dễ bị ăn sau một nước chiếu.',
  }],
  quiz: [{ text: 'Vì sao gọi là phương án "Rồng"?', options: ['Vì chuỗi tốt và tượng g7 trông như con rồng', 'Vì đi rất nhanh', 'Vì do người Trung Quốc nghĩ ra'], answer: 0 }],
});
op({
  id: 'french', group: 'e4', icon: '🇫🇷', name: 'Phòng thủ Pháp', side: 'b',
  idea: '1.e4 <b>e6</b> 2.d4 d5 – Đen đánh vào trung tâm Trắng. Phương án Tiến (3.e5): Đen tấn công <b>gốc</b> chuỗi tốt d4 bằng c5, Nc6, Qb6.',
  ideaFen: 'r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R', ideaArrows: [['c5', 'd4', '#e0453a'], ['c6', 'd4', '#e0453a'], ['b6', 'd4', '#e0453a']],
  main: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 Na5',
  notes: { 2: 'e6 – Phòng thủ Pháp.', 5: 'e5 – Trắng đẩy tốt, chiếm không gian.', 6: 'c5! – đánh vào gốc chuỗi tốt d4.', 10: 'Qb6 – ba quân cùng tấn công d4.', 12: 'c4 – Đen khóa cánh hậu, chiếm ô b3.', 14: 'Na5 – mã nhắm ô b3.' },
  mistakes: [{
    title: 'Đen ăn tốt d4 bằng mã, rồi bằng hậu', who: 'b',
    line: 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 Bd3 cxd4 cxd4 Nxd4 Nxd4 Qxd4 Bb5+ Kd8 Qxd4', at: 15, punish: 16, good: ['Bb5+'],
    notes: { 11: 'Bd3 – Trắng để tốt d4 "treo"…', 14: 'Nxd4? – mã ăn tốt.', 16: 'Qxd4?? – hậu ăn lại, tưởng lời 1 tốt.', 17: 'Bb5+! – tượng chiếu vua, đồng thời <b>mở đường</b> cho hậu d1 nhìn thẳng hậu d4 (tấn công lộ).', 19: 'Qxd4 – Trắng ăn hậu! Đen mất 9 điểm.' },
    result: 'Bb5+! – tượng chiếu và mở đường cho hậu d1 tấn công hậu d4 (đòn tấn công lộ). Đen mất hậu! Bài học: khi hậu đứng cùng cột với hậu đối phương, coi chừng quân ở giữa "dời đi" để lộ đòn.',
  }],
  quiz: [{ text: 'Trong Phòng thủ Pháp phương án Tiến, Đen nên tấn công vào đâu?', options: ['Gốc chuỗi tốt Trắng (d4)', 'Đỉnh chuỗi tốt (e5)', 'Vua trắng'], answer: 0 }],
});
op({
  id: 'petrov', group: 'e4', icon: '🇷🇺', name: 'Phòng thủ Nga (Petrov)', side: 'b',
  idea: '1.e4 e5 2.Nf3 <b>Nf6</b> – thay vì bảo vệ e5, Đen phản công tốt e4. Rất chắc chắn. Nhưng nhớ thứ tự: sau 3.Nxe5 phải đi <b>3...d6</b> đuổi mã trước, rồi mới ăn lại e4!',
  ideaFen: 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R', ideaArrows: [['f6', 'e4', '#e0453a'], ['f3', 'e5', '#e0453a']],
  main: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7',
  notes: { 4: 'Nf6 – phản công e4.', 5: 'Nxe5 – Trắng ăn tốt trước.', 6: 'd6! – đuổi mã trước (đúng thứ tự!).', 8: 'Nxe4 – giờ mới ăn lại tốt, hai bên cân bằng.', 10: 'd5 – mã e4 được bảo vệ chắc chắn.' },
  mistakes: [{
    title: 'Đen bắt chước Trắng: 3...Nxe4?, rồi lui mã 4...Nf6??', who: 'b',
    line: 'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+', at: 7, punish: 8, good: ['Nc6+'],
    notes: { 6: 'Nxe4?! – bắt chước Trắng, quên đuổi mã e5.', 7: 'Qe2! – hậu tấn công mã e4 và đứng thẳng cột e với vua đen.', 8: 'Nf6?? – mã chạy về, tưởng an toàn…', 9: 'Nc6+! – mã nhảy đi <b>chiếu lộ</b> (hậu e2 chiếu vua e8) và mở đường cho hậu ăn hậu đen d8!' },
    result: 'Nc6+! – mã dời đi: hậu e2 chiếu vua (chiếu lộ), và mã c6 tấn công hậu d8. Đen mất hậu! Bài học: khi vua đứng chung cột với hậu đối phương, rất nguy hiểm.',
  }],
  quiz: [{ text: 'Sau 1.e4 e5 2.Nf3 Nf6 3.Nxe5, nước đúng của Đen là gì?', options: ['3...d6 – đuổi mã trước', '3...Nxe4 – ăn lại ngay'], answer: 0 }],
});
op({
  id: 'caro-trap', group: 'e4', icon: '🛡️', name: 'Caro-Kann (và bẫy chiếu hết ngộp)', side: 'b',
  idea: '1.e4 <b>c6</b> 2.d4 d5 – rất vững chắc. Khi Trắng đổi ở e4, Đen ra tượng Bf5 trước khi đẩy e6. Nếu đi Nd7, <b>coi chừng ô d6</b>!',
  main: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7',
  notes: { 2: 'c6 – chuẩn bị d5.', 6: 'dxe4 – đổi tốt trung tâm.', 8: 'Bf5 – tượng ra trước khi đi e6.', 10: 'Bg6 – tượng lui, vẫn trên đường chéo đẹp.', 12: 'h6 – cho tượng có ô lui h7.' },
  mistakes: [{
    title: 'Đen đi Nd7 rồi Ngf6?? – mất ô d6', who: 'b',
    line: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6#', at: 9, punish: 10, good: ['Nd6#'],
    notes: { 8: 'Nd7 – nước hợp lệ (phương án Karpov).', 9: 'Qe2!? – giăng bẫy: hậu đứng cột e với vua đen.', 10: 'Ngf6?? – Đen ra mã, quên mất ô d6.', 11: '<b>Nd6#</b> – chiếu hết ngộp! Tốt e7 không ăn được mã (đang bị hậu e2 ghim), vua bị quân nhà vây kín.' },
    result: 'Nd6#! – chiếu hết ngay ở nước thứ 6. Tốt e7 bị hậu e2 ghim nên không ăn được mã. Bài học: khi vua và hậu đối phương cùng cột, các quân che trên cột đó bị ghim!',
  }],
  quiz: [{ text: 'Vì sao tốt e7 không ăn được mã d6?', options: ['Vì tốt bị hậu e2 ghim vào vua e8', 'Vì tốt không ăn chéo được', 'Vì mã được bảo vệ'], answer: 0 }],
});
op({
  id: 'scandinavian', group: 'e4', icon: '🇩🇰', name: 'Phòng thủ Scandinavia', side: 'b',
  idea: '1.e4 <b>d5</b> – Đen đánh thẳng vào e4 ngay nước đầu. Sau 2.exd5 Qxd5, hậu đen ra sớm và sẽ bị đuổi – Đen phải đưa hậu tới ô <b>an toàn</b> (a5) và nhớ hậu luôn là mục tiêu.',
  ideaFen: 'rnb1kbnr/ppp1pppp/8/q7/8/2N5/PPPP1PPP/R1BQKBNR', ideaArrows: [['c3', 'd5', '#e0453a']],
  main: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6',
  notes: { 2: 'd5 – đánh thẳng vào e4.', 4: 'Qxd5 – hậu ăn lại.', 5: 'Nc3 – Trắng ra quân và đuổi hậu.', 6: 'Qa5 – ô an toàn, vẫn ghim mã c3.', 10: 'c6 – cho hậu đường lui c7 và giữ d5.', 12: 'Bf5 – tượng ra trước khi đẩy e6.' },
  mistakes: [{
    title: 'Quên hậu đang bị đuổi', who: 'b',
    line: 'e4 d5 exd5 Qxd5 Nc3 Nc6 Nxd5', at: 5, punish: 6, good: ['Nxd5'],
    notes: { 5: 'Nc3 – mã tấn công hậu d5!', 6: 'Nc6?? – Đen ra quân như bình thường, quên mất hậu.', 7: 'Nxd5 – Trắng ăn hậu. Đen mất 9 điểm chỉ sau 3 nước.' },
    result: 'Nxd5 – ăn hậu! Bài học: sau mỗi nước của đối phương, hỏi ngay "nó đang dọa gì?".',
  }, {
    title: 'Hậu chiếu bừa: 5...Qe5+??', who: 'b',
    line: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Qe5+ dxe5', at: 9, punish: 10, good: ['dxe5', 'Nxe5'],
    notes: { 10: 'Qe5+?? – chiếu cho "oai"…', 11: 'dxe5 – ô e5 bị cả tốt d4 lẫn mã f3 canh. Trắng ăn hậu.' },
    result: 'Ăn hậu! – hậu đứng vào ô bị cả tốt d4 lẫn mã f3 canh. Bài học: chiếu không phải lúc nào cũng tốt – kiểm tra ô mình định đứng có bị canh không!',
  }],
  quiz: [{ text: 'Trong Scandinavia, vì sao hậu đen đi a5?', options: ['Ô an toàn, khó bị đuổi, và ghim mã c3', 'Để chiếu vua', 'Để ăn tốt a2'], answer: 0 }],
});
op({
  id: 'alekhine', group: 'e4', icon: '🐴', name: 'Phòng thủ Alekhine', side: 'b',
  idea: '1.e4 <b>Nf6</b> – mã mời tốt trắng đuổi. Trắng có nhiều tốt trung tâm nhưng chúng có thể thành mục tiêu. Mã đen phải luôn có <b>đường lui an toàn</b>.',
  main: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6',
  notes: { 2: 'Nf6 – mời tốt đuổi!', 3: 'e5 – Trắng đuổi mã.', 6: 'd6 – đánh vào tốt e5.', 8: 'Bg4 – ghim mã f3.', 13: 'c4 – lại đuổi mã.', 14: 'Nb6 – mã lui về ô an toàn.' },
  mistakes: [{
    title: 'Mã nhảy vào ô bị canh: Nf4?', who: 'b',
    line: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 Nf4 Bxf4', at: 9, punish: 10, good: ['Bxf4'],
    notes: { 10: 'Nf4? – mã nhảy lên, đuổi tượng e2…', 11: 'Bxf4 – nhưng ô f4 bị tượng c1 canh! Trắng ăn mã.' },
    result: 'Bxf4 – mã đứng vào ô bị tượng c1 canh. Đen mất 3 điểm. Bài học: trước khi đi, đếm xem ô đó có quân đối phương nào canh không.',
  }],
});

// ═══════════ Cầm Đen gặp 1.d4 ═══════════
op({
  id: 'kings-indian', group: 'd4', icon: '👑', name: 'Phòng thủ Ấn Độ cổ (King\'s Indian)', side: 'b',
  idea: '1.d4 Nf6 2.c4 <b>g6</b> – Đen để Trắng chiếm trung tâm, rồi phản công bằng e5 hoặc c5. Vua núp sau tượng g7. Khi tốt trắng đẩy d5, <b>mã c6 phải chạy ngay</b>!',
  main: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7',
  notes: { 4: 'g6 – chuẩn bị tượng g7.', 7: 'e4 – Trắng chiếm trung tâm lớn.', 10: 'Nhập thành sớm.', 12: 'e5! – phản công trung tâm.', 15: 'd5 – tốt đuổi mã c6.', 16: 'Ne7 – mã chạy, chuẩn bị f5 tấn công cánh vua.' },
  mistakes: [{
    title: 'Quên mã c6 bị tốt đuổi', who: 'b',
    line: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Bg4 dxc6', at: 15, punish: 16, good: ['dxc6'],
    notes: { 15: 'd5 – tốt tấn công mã c6!', 16: 'Bg4? – Đen ra tượng, quên mất mã.', 17: 'dxc6 – tốt ăn mã. Đen mất 3 điểm.' },
    result: 'dxc6 – tốt ăn mã! Bài học: một con tốt đuổi là quân bị đuổi phải chạy ngay (tốt chỉ 1 điểm, mã 3 điểm).',
  }],
});
op({
  id: 'budapest', group: 'd4', icon: '🇭🇺', name: 'Gambit Budapest (bẫy chiếu hết bằng mã)', side: 'b',
  idea: '1.d4 Nf6 2.c4 <b>e5!?</b> – Đen thí tốt để ra quân nhanh, rồi lấy lại tốt e5. Khai cuộc chứa một cái bẫy chiếu hết bằng mã rất đẹp nếu Trắng tham ăn tượng.',
  main: 'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5 Nxe5 Nxe5 Be2',
  notes: { 4: 'e5!? – thí tốt.', 6: 'Ng4 – tấn công tốt e5.', 10: 'Bb4+ – ra tượng có chiếu.', 12: 'Qe7 – thêm quân tấn công e5.', 14: 'Ngxe5 – lấy lại tốt, Đen ra quân tốt.' },
  mistakes: [{
    title: 'Trắng đi a3 rồi tham ăn tượng: axb4??', who: 'w',
    line: 'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 Nxe5 Nxe5 axb4 Nd3#', at: 16, punish: 17, good: ['Nd3#'],
    notes: { 13: 'a3 – đuổi tượng b4.', 14: 'Ngxe5! – Đen mặc kệ tượng.', 17: 'axb4?? – Trắng ăn tượng…', 18: '<b>Nd3#</b> – chiếu hết! Vua trắng bị chính tốt e2, hậu d1 và mã d2 vây kín, tượng f4 không còn canh ô d3.' },
    result: 'Nd3# – chiếu hết bằng mã! Vua trắng bị quân nhà vây kín (chiếu hết ngộp). Bài học: trước khi ăn quân, xem đối phương có nước chiếu nguy hiểm nào không.',
  }],
});
op({
  id: 'englund', group: 'd4', icon: '🎣', name: 'Gambit Englund (bẫy cho người tham)', side: 'b',
  idea: '1.d4 <b>e5?!</b> – một gambit "liều": về lý thuyết không tốt cho Đen, nhưng chứa cái bẫy nổi tiếng. Học để biết: cầm Trắng thì <b>đừng</b> mắc bẫy, cầm Đen thì biết cách giăng.',
  main: 'd4 e5 dxe5 Nc6 Nf3 Qe7 Qd5 f6 exf6 Nxf6',
  notes: { 2: 'e5?! – thí tốt.', 4: 'Nc6 – tấn công e5.', 6: 'Qe7 – thêm quân tấn công e5.', 7: 'Qd5! – cách đúng của Trắng: giữ tốt e5 và không mắc bẫy.' },
  mistakes: [{
    title: 'Trắng giữ tốt bằng Bf4, rồi Bc3??', who: 'w',
    line: 'd4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#', at: 10, punish: 11, good: ['Bb4'],
    notes: { 7: 'Bf4?! – bảo vệ e5 nhưng bỏ trống b2.', 8: 'Qb4+ – chiếu và tấn công b2.', 10: 'Qxb2 – hậu ăn tốt, dọa ăn xe a1.', 11: 'Bc3?? – đuổi hậu…', 12: 'Bb4!! – ghim tượng c3!', 13: 'Qd2? – che…', 16: '<b>Qc1#</b> – chiếu hết!' },
    result: 'Bb4!! – ghim tượng c3 vào vua. Nếu Qd2 thì Bxc3 Qxc3 Qc1# chiếu hết! Bài học: hậu đối phương chui sâu vào nhà mình rất nguy hiểm – đừng chỉ lo đuổi nó.',
  }],
  quiz: [{ text: 'Cầm Trắng gặp 1.d4 e5, cách an toàn là gì?', options: ['Ăn tốt rồi giữ bằng Qd5 hoặc Nf3, cẩn thận ô b2', 'Đi Bf4 và Bc3 thật nhanh'], answer: 0 }],
});

import { applyArt } from './quizart.js';
applyArt(OPS);
export const OPENINGS = OPS;
export const openingById = (id) => OPS.find((o) => o.id === id);
