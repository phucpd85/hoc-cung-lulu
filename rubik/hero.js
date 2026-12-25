// Khối Rubik 3D "sống" ở đầu trang chủ: tự xáo trộn rồi giải lại từng nước, chip ký hiệu sáng theo nước đang xoay,
// Lu lu giải thích; giải xong bung pháo sáng. Khối tự quay chậm, kéo được để xoay góc nhìn.
import { CubeState, Cube3D, parseAlg, invertAlg, COLORS } from './cube.js';

const FACES = ['R', 'L', 'U', 'D', 'F', 'B'];
function scramble(n = 10) { const a = []; let last = ''; while (a.length < n) { const f = FACES[Math.floor(Math.random() * 6)]; if (f === last) continue; last = f; a.push(f + ['', "'"][Math.floor(Math.random() * 2)]); } return a; }
const TIPS = { R: 'mặt <b>phải</b> đi lên', "R'": 'mặt <b>phải</b> đi xuống', L: 'mặt <b>trái</b> đi xuống', "L'": 'mặt <b>trái</b> đi lên', U: 'mặt <b>trên</b> sang trái', "U'": 'mặt <b>trên</b> sang phải',
  D: 'mặt <b>dưới</b> sang phải', "D'": 'mặt <b>dưới</b> sang trái', F: 'mặt <b>trước</b> xuôi kim đồng hồ', "F'": 'mặt <b>trước</b> ngược kim đồng hồ', B: 'mặt <b>sau</b> xuôi kim', "B'": 'mặt <b>sau</b> ngược kim' };

export function mountHero(el) {
  el.innerHTML = `<div class="rc-stage"><div class="rc-glow"></div><div class="rc-cube" id="rcCube"></div><div class="rc-shadow"></div><div class="rc-spark"></div></div>
  <div class="hb-float f-a">🧩 <b>7 bước</b> cho người mới</div><div class="hb-float f-b">👆 Kéo để xoay</div><div class="hb-float f-c">🎨 Giải khối thật</div>
  <div class="hb-cap"><div class="hb-ttl"><span class="hb-chip">🧊 Xem Lu lu xoay</span><span class="rc-count"></span></div><div class="rc-alg"></div><div class="hb-say"><span class="hb-lulu">🤖</span><span class="hb-txt"></span></div></div>`;
  const host = el.querySelector('#rcCube'), alg = el.querySelector('.rc-alg'), txt = el.querySelector('.hb-txt'), cnt = el.querySelector('.rc-count'), spark = el.querySelector('.rc-spark'), stage = el.querySelector('.rc-stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = new Cube3D(host, new CubeState());
  let hold = 0;
  host.addEventListener('pointerdown', () => (hold = performance.now() + 2500));
  const spin = (t) => { if (!el.isConnected) { C.stop(); C.r.setAnimationLoop?.(null); return; } if (!reduce && t > hold) { C.root.rotation.y += 0.0035; C.root.rotation.x += (0.5 + Math.sin(t / 2400) * 0.12 - C.root.rotation.x) * 0.02; } requestAnimationFrame(spin); };
  requestAnimationFrame(spin);
  function say(h) { txt.classList.remove('in'); void txt.offsetWidth; txt.innerHTML = h; txt.classList.add('in'); }
  const wait = (ms) => new Promise((r) => setTimeout(() => r(el.isConnected), ms));
  function chips(list) { alg.innerHTML = list.map((m, i) => `<span data-i="${i}">${m}</span>`).join(''); return [...alg.children]; }
  function burst() {
    spark.innerHTML = [...Array(26)].map((_, i) => { const a = (i / 26) * Math.PI * 2, d = 120 + Math.random() * 80, c = Object.values(COLORS)[i % 6]; return `<i style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;background:${c};animation-delay:${Math.random() * 0.12}s"></i>`; }).join('');
    stage.classList.remove('win'); void stage.offsetWidth; stage.classList.add('win');
  }
  async function loop() {
    for (;;) {
      C.setState(new CubeState()); C.speed = 1; stage.classList.remove('win');
      say('Đây là khối Rubik hoàn chỉnh: mỗi mặt <b>một màu</b>. Giờ Lu lu xáo trộn nhé…'); cnt.textContent = '';
      const sc = scramble(10), cs = chips(sc); alg.classList.add('scr');
      if (!(await wait(2200))) return;
      C.speed = reduce ? 6 : 2.6;
      for (let i = 0; i < sc.length; i++) { cs[i].classList.add('on'); await C.play(sc[i]); cs[i].classList.remove('on'); cs[i].classList.add('past'); if (!el.isConnected) return; }
      say('Rối tung rồi! 😵 Mỗi nước xoay có một <b>ký hiệu</b>: R, U, F… Giờ giải lại từng nước nhé!');
      if (!(await wait(2600))) return;
      const sol = parseAlg(invertAlg(sc.join(' '))).map((m) => m.raw || (m.face + (m.times === 3 ? "'" : m.times === 2 ? '2' : '')));
      const ss = chips(sol); alg.classList.remove('scr'); C.speed = reduce ? 3 : 1.1;
      for (let i = 0; i < sol.length; i++) {
        ss[i].classList.add('on'); cnt.textContent = `${i + 1}/${sol.length}`; say(`<b class="mv">${sol[i]}</b> – xoay ${TIPS[sol[i]] || sol[i]}`);
        await C.play(sol[i]); if (!el.isConnected) return; ss[i].classList.remove('on'); ss[i].classList.add('past');
        if (!(await wait(reduce ? 100 : 380))) return;
      }
      burst(); say('🎉 <b>Hoàn thành!</b> Em sẽ học cách tự giải khối bất kỳ bằng <b>7 bước</b> – không cần nhớ nhiều công thức.');
      if (!(await wait(5200))) return;
    }
  }
  loop();
}

export function reveal(root = document) {
  const els = root.querySelectorAll('.rv:not(.in)');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach((e) => io.observe(e));
}
export function countUp(root = document) {
  root.querySelectorAll('[data-count]').forEach((e) => {
    const to = +e.dataset.count, t0 = performance.now(), dur = 900;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); e.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
// khối CSS 3D nhỏ tự quay (trang trí)
export function miniCube(cls = '') {
  const F = [['f', 'G'], ['b', 'B'], ['r', 'R'], ['l', 'O'], ['u', 'W'], ['d', 'Y']];
  return `<span class="mcube ${cls}" aria-hidden="true"><span class="mc-in">${F.map(([f, c]) => `<b class="mf ${f}" style="--c:${COLORS[c]}"></b>`).join('')}</span></span>`;
}
