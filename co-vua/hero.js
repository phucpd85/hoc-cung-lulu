// Bàn cờ "sống" ở đầu trang chủ: tự diễn vài bài mẫu (chiếu hết 4 nước, đòn chĩa của mã, phong cấp),
// quân trượt mượt, ăn quân mờ dần, vua bị chiếu nhấp nháy đỏ, Lu lu giải thích từng nước. Có nghiêng 3D theo chuột.
import { Chess } from './rules.js';

const SCENES = [
  { title: 'Chiếu hết 4 nước', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', moves: [
    ['e4', 'Trắng mở đầu: tốt e tiến 2 ô, mở đường cho Hậu và Tượng.'], ['e5', 'Đen đáp lại y như vậy.'],
    ['Bc4', 'Tượng nhắm thẳng vào ô <b>f7</b> – điểm yếu nhất của Đen!'], ['Nc6', 'Đen ra Mã…'],
    ['Qh5', 'Hậu xuất hiện, cùng Tượng dọa <b>f7</b>.'], ['Nf6', 'Ối! Đen quên bảo vệ f7…'],
    ['Qxf7#', '♛ <b>Chiếu hết!</b> Vua Đen không còn đường chạy. Em sẽ học cách đánh – và cách chặn – đòn này!']] },
  { title: 'Đòn chĩa của Mã', fen: '3q3k/8/8/4N3/8/8/8/6K1 w - - 0 1', moves: [
    ['Nf7+', 'Mã nhảy tới <b>f7</b>: vừa <b>chiếu Vua</b>, vừa <b>dọa Hậu</b> – gọi là <b>đòn chĩa</b>!'], ['Kg8', 'Vua bị chiếu thì phải chạy trước…'],
    ['Nxd8', 'Mã ăn Hậu! 🎉 Một con Mã nhỏ đổi được quân mạnh nhất.']] },
  { title: 'Tốt phong cấp', fen: '8/2P5/8/1k6/8/8/8/5K2 w - - 0 1', moves: [
    ['c8=Q', '👑 Tốt đi tới hàng cuối cùng thì được <b>phong cấp</b> – biến thành Hậu! Học hết các bài, Tốt của em cũng sẽ thành Hậu.']] },
];

const sqPos = (sq) => [sq.charCodeAt(0) - 97, 8 - +sq[1]];   // [cột, hàng tính từ trên]
const img = (p) => `pieces/${p}.svg`;

export function mountHero(el) {
  el.innerHTML = `<div class="hb-tilt"><div class="hb-board">${[...Array(64)].map((_, i) => `<i class="${((i >> 3) + i) % 2 ? 'd' : 'l'}"></i>`).join('')}<div class="hb-fx"></div><div class="hb-pcs"></div><div class="hb-files">${'abcdefgh'.split('').map((f) => `<span>${f}</span>`).join('')}</div></div></div>
  <div class="hb-float f-a">⭐ <b>3 sao</b> mỗi bài</div><div class="hb-float f-b">🧩 Đố mỗi ngày</div><div class="hb-float f-c">🐣 → 🐉 8 cấp máy</div>
  <div class="hb-cap"><div class="hb-ttl"><span class="hb-chip"></span><span class="hb-dots">${SCENES.map((_, i) => `<button data-i="${i}" aria-label="Bài mẫu ${i + 1}"></button>`).join('')}</span></div><div class="hb-say"><span class="hb-lulu">🤖</span><span class="hb-txt"></span></div></div>`;
  const board = el.querySelector('.hb-board'), pcs = el.querySelector('.hb-pcs'), fx = el.querySelector('.hb-fx'), tilt = el.querySelector('.hb-tilt');
  const txt = el.querySelector('.hb-txt'), chip = el.querySelector('.hb-chip'), dots = [...el.querySelectorAll('.hb-dots button')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let map = {}, timer = null, scene = 0, token = 0;
  const place = (node, sq) => { const [x, y] = sqPos(sq); node.style.transform = `translate(${x * 100}%, ${y * 100}%)`; };
  function setup(fen) {
    pcs.innerHTML = ''; fx.innerHTML = ''; map = {};
    const g = new Chess(fen);
    for (const row of g.board()) for (const p of row) if (p) { const n = document.createElement('img'); n.src = img(p.color + p.type.toUpperCase()); n.alt = ''; n.draggable = false; place(n, p.square); pcs.appendChild(n); map[p.square] = n; }
    return g;
  }
  function mark(sq, cls) { const d = document.createElement('div'); d.className = 'hb-m ' + cls; place(d, sq); fx.appendChild(d); return d; }
  function say(h) { txt.classList.remove('in'); void txt.offsetWidth; txt.innerHTML = h; txt.classList.add('in'); }
  const wait = (ms, t) => new Promise((r) => { timer = setTimeout(() => r(t === token && el.isConnected), ms); });
  async function run(i) {
    const t = ++token; scene = i; clearTimeout(timer);
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
    const S = SCENES[i]; chip.textContent = '♟ Bài mẫu: ' + S.title;
    const g = setup(S.fen); say('Xem nhé! 👀');
    if (!(await wait(reduce ? 400 : 1100, t))) return;
    for (const [san, why] of S.moves) {
      const m = g.move(san); fx.innerHTML = '';
      mark(m.from, 'from'); mark(m.to, 'to');
      const n = map[m.from]; delete map[m.from];
      if (map[m.to]) { const dead = map[m.to]; dead.classList.add('dead'); setTimeout(() => dead.remove(), 600); }
      place(n, m.to); map[m.to] = n; n.classList.add('moving'); setTimeout(() => n.classList.remove('moving'), 650);
      if (m.flags.includes('k') || m.flags.includes('q')) { const r = m.color === 'w' ? '1' : '8', [rf, rt] = m.flags.includes('k') ? ['h' + r, 'f' + r] : ['a' + r, 'd' + r]; const rn = map[rf]; delete map[rf]; place(rn, rt); map[rt] = rn; }
      if (m.promotion) setTimeout(() => { n.src = img(m.color + m.promotion.toUpperCase()); n.classList.add('promo'); mark(m.to, 'burst'); }, 450);
      if (g.inCheck()) { const k = g.board().flat().find((p) => p && p.type === 'k' && p.color === g.turn()); setTimeout(() => mark(k.square, g.isCheckmate() ? 'mate' : 'check'), 350); }
      if (g.isCheckmate()) setTimeout(() => board.classList.add('shake'), 380), setTimeout(() => board.classList.remove('shake'), 1000);
      say(why);
      if (!(await wait(reduce ? 1500 : 2300, t))) return;
    }
    if (!(await wait(reduce ? 1500 : 2600, t))) return;
    run((i + 1) % SCENES.length);
  }
  dots.forEach((d) => (d.onclick = () => run(+d.dataset.i)));
  // nghiêng 3D theo chuột (máy tính)
  if (!reduce && matchMedia('(hover: hover)').matches) {
    el.addEventListener('mousemove', (e) => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; tilt.style.transform = `rotateX(${14 - y * 10}deg) rotateY(${x * 12}deg)`; });
    el.addEventListener('mouseleave', () => (tilt.style.transform = ''));
  }
  run(0);
}

// Hiện dần khi cuộn tới (thêm class .rv cho phần tử, có thể đặt --d làm độ trễ)
export function reveal(root = document) {
  const els = root.querySelectorAll('.rv:not(.in)');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((e) => io.observe(e));
}
// số đếm tăng dần
export function countUp(root = document) {
  root.querySelectorAll('[data-count]').forEach((e) => {
    const to = +e.dataset.count, t0 = performance.now(), dur = 900;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); e.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
