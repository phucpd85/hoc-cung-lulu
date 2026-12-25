// Xoay Rubik cùng Lu lu — bài học 7 bước, sân tập, giải khối của em
import { CubeState, Cube3D, parseAlg, invertAlg, COLORS, CNAME, ORDER } from './cube.js';
import { LESSONS, MOVE_VI, GOALS } from './lessons.js';
import { mountHero, reveal, countUp, miniCube } from './hero.js';

const $ = (s, r = document) => r.querySelector(s), main = $('#main');
const KEY = 'lulu-rubik-v1', S = Object.assign({ done: {}, best: null }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const tokens = (alg) => parseAlg(alg).map((m) => m.raw);
const desc = (t) => MOVE_VI[t] || t;
let AC;
function beep(f = 660, d = 0.08) { try { AC ||= new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.12, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + d); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch {} }
function confetti() { const c = document.createElement('div'); c.className = 'confetti'; for (let i = 0; i < 70; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + 'vw'; p.style.background = Object.values(COLORS)[i % 6]; p.style.animationDelay = Math.random() * 0.6 + 's'; p.style.animationDuration = 1.6 + Math.random() * 1.4 + 's'; c.appendChild(p); } document.body.appendChild(c); setTimeout(() => c.remove(), 3600); }

// một khối 3D dùng chung cho mọi trang (tạo lại khi đổi trang)
let C = null;
function mountCube(host, state) { C = new Cube3D(host, state || new CubeState()); return C; }
const PAD = ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'"];
function padHtml(extra = true) { return `<div class="pad">${[...PAD, ...(extra ? ['y', "y'", 'R2', 'U2', 'F2', 'D2'] : [])].map((m) => `<button data-m="${m}" class="${m.includes("'") ? 'prime' : ''} ${'xyz'.includes(m[0]) ? 'rot' : ''}" title="${desc(m).replace(/<[^>]+>/g, '')}">${m}</button>`).join('')}</div>`; }
const KEYMAP = { r: 'R', l: 'L', u: 'U', d: 'D', f: 'F', b: 'B', y: 'y' };
let keyHandler = null;
window.addEventListener('keydown', (e) => { if (keyHandler && !e.target.closest('input') && KEYMAP[e.key.toLowerCase()]) { e.preventDefault(); keyHandler(KEYMAP[e.key.toLowerCase()] + (e.shiftKey ? "'" : '')); } });

// ── định tuyến ──
window.addEventListener('hashchange', route);
function route() {
  keyHandler = null; C?.stop();
  const h = location.hash.slice(2).split('/');
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === ({ l: 'home' }[h[0]] || h[0] || 'home')));
  window.scrollTo(0, 0); header();
  if (h[0] === 'l') return lessonPage(h[1]);
  if (h[0] === 'play') return playPage();
  if (h[0] === 'scan') return scanPage();
  return homePage();
}

function header() { const n = LESSONS.filter((l) => S.done[l.id]).length, a = $('#hdone'), b = $('#hbest'); if (a) a.textContent = `✅ ${n}/${LESSONS.length}`; if (b) b.textContent = S.best ? '⏱ ' + (S.best / 1000).toFixed(1) + 's' : '⏱ –'; }
const STK = ['#009b48', '#b71234', '#0046ad', '#ff5800', '#ffd500', '#ffffff'];
function homePage() {
  const n = LESSONS.filter((l) => S.done[l.id]).length, all = LESSONS.length, nx = LESSONS.find((l) => !S.done[l.id]), full = n >= all;
  // mặt Rubik tiến độ: mỗi bài xong 1 ô về màu xanh lá; ô chưa xong mang màu lộn xộn
  const mix = ['#b71234', '#ffd500', '#0046ad', '#ff5800', '#ffffff', '#b71234', '#0046ad', '#ffd500', '#ff5800'];
  const face = [...Array(9)].map((_, i) => `<b class="${i < n ? 'ok' : ''}" style="--c:${i < n ? '#009b48' : mix[i]};--k:${i}"></b>`).join('');
  main.innerHTML = `<section class="hero3"><div class="hbg" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => miniCube('fc fc' + i)).join('')}</div>
   <div class="htext">
    <div class="eyebrow rv">🧊 Rubik 3×3 cho người mới · ${all} bài · 7 bước</div>
    <h1 class="display rv" style="--d:.06s"><span class="grad">Xoay Rubik</span><br>cùng <span class="mascot"><span class="grad2">Lu lu</span><i>🤖</i></span></h1>
    <p class="lead rv" style="--d:.12s">Học giải khối Rubik bằng <b>phương pháp 7 bước</b> – xem từng nước trên khối 3D, rồi tự tay xoay. Bí thì Lu lu giải giúp cả khối Rubik thật của em.</p>
    <div class="cta rv" style="--d:.18s">${nx ? `<a class="btn hot big" href="#/l/${nx.id}">▶ ${n ? 'Học tiếp' : 'Bắt đầu học'}: ${/^Bước \d+/.test(nx.title) ? nx.title.match(/^Bước \d+/)[0] : nx.title}</a>` : `<a class="btn hot big" href="#/play">🏆 Đã học hết – ra sân tập!</a>`}<a class="btn soft big" href="#/play">🎮 Sân tập</a></div>
    <div class="facetrack rv" style="--d:.24s"><div class="ft-face ${full ? 'full' : ''}">${face}</div>
      <div><div class="pt-lbl">${full ? '🎉 Mặt Rubik của em đã <b>hoàn chỉnh</b>!' : `Mỗi bài học xong, một ô về đúng màu: <b>${n}/9</b> ô. Học hết để hoàn thành mặt Rubik!`}</div>
      <div class="pt-stats"><span><b data-count="${n}">0</b>/${all} bài</span><span>⏱ kỷ lục <b>${S.best ? fmtT(S.best) : '–'}</b></span></div></div></div>
   </div>
   <div class="hboard rv" style="--d:.1s" id="heroCube"></div>
  </section>
  <section class="fan fan3">
    <a class="fcard f1 rv" href="#/l/${(nx || LESSONS[0]).id}"><span class="no">01</span><span class="ic">📚</span>${miniCube('big-ic')}<small>${n}/${all} bài đã học</small><h3>Bài học 7 bước</h3><p>Từ dấu cộng trắng tới xoay góc vàng – có khối 3D minh hoạ từng nước.</p></a>
    <a class="fcard f2 rv" style="--d:.08s" href="#/play"><span class="no">02</span><span class="ic">🎮</span>${miniCube('big-ic')}<small>${S.best ? 'Kỷ lục ' + fmtT(S.best) : 'Bấm giờ'}</small><h3>Sân tập</h3><p>Xáo trộn, bấm giờ, tự giải. Bí thì bấm "Giải giúp".</p></a>
    <a class="fcard f3 rv" style="--d:.16s" href="#/scan"><span class="no">03</span><span class="ic">🎨</span>${miniCube('big-ic')}<small>Khối thật trên tay</small><h3>Giải khối của em</h3><p>Tô màu theo khối thật, Lu lu chỉ từng nước để giải.</p></a>
  </section>
  <section class="lvpanel rv"><div class="stkstrip" aria-hidden="true"></div><div class="lvhead">${miniCube('lvcube')}<div class="lvt"><div class="kicker">Hành trình ${all} bài</div><h2>Bài học</h2><p class="sub">2 bài làm quen + 7 bước giải · ${n}/${all} bài đã xong</p></div></div>
  <div class="grid path">${LESSONS.map((l, i) => `<a class="card lesson rv ${S.done[l.id] ? 'isdone' : ''} ${nx === l ? 'isnext' : ''}" style="--d:${(i % 4) * 0.05}s;--c:${STK[i % 6]}" href="#/l/${l.id}"><span class="stk">${i < 2 ? '★' : i - 1}</span><div class="em">${l.icon}</div><div class="n">${i < 2 ? 'Làm quen' : 'Bước ' + (i - 1)}</div><h3>${l.title.replace(/^Bước \d+: /, '')}</h3>${S.done[l.id] ? '<div class="done">✅ Đã học</div>' : nx === l ? '<div class="nexttag">▶ Học tiếp</div>' : ''}</a>`).join('')}</div></section>`;
  mountHero($('#heroCube')); reveal(main); countUp(main);
}
const fmtT = (ms) => (ms / 1000).toFixed(1) + ' giây';

// ── bài học: từng khối nội dung ──
let L = null;
function lessonPage(id) {
  const l = LESSONS.find((x) => x.id === id); if (!l) return (location.hash = '#/');
  L = { l, i: 0 };
  main.innerHTML = `<div class="top"><a href="#/" class="btn ghost">✕</a><div class="dots">${l.blocks.map(() => '<i></i>').join('')}</div></div>
  <div class="play"><div><div class="viewport" id="vp"></div><p class="cnt" style="text-align:center">👆 Kéo khối để xoay góc nhìn · <button class="btn ghost small" id="rv">Góc nhìn ban đầu</button></p></div>
  <div><div class="bubble"><div class="lulu">🤖</div><div class="say" id="say"></div></div><div id="body"></div><div id="nav" style="margin-top:12px"></div></div></div>`;
  mountCube($('#vp')); $('#rv').onclick = () => C.resetView();
  showBlock();
}
function showBlock() {
  const { l, i } = L, b = l.blocks[i]; keyHandler = null; C.stop();
  document.querySelectorAll('.dots i').forEach((d, k) => (d.className = k < i ? 'on' : k === i ? 'now' : ''));
  const last = i === l.blocks.length - 1;
  $('#nav').innerHTML = `${i ? '<button class="btn ghost" id="pv">← Quay lại</button>' : ''}<button class="btn green" id="nx">${last ? 'Hoàn thành ✓' : 'Tiếp →'}</button>`;
  if ($('#pv')) $('#pv').onclick = () => { L.i--; showBlock(); };
  $('#nx').onclick = () => { if (last) { S.done[l.id] = true; save(); confetti(); const k = LESSONS.indexOf(l), nx = LESSONS[k + 1]; $('#say').innerHTML = `🎉 Xong bài <b>${l.title}</b>!`; $('#body').innerHTML = ''; $('#nav').innerHTML = `${nx ? `<a class="btn green" href="#/l/${nx.id}">Bài tiếp: ${nx.title} →</a>` : '<a class="btn green" href="#/play">🎮 Ra sân tập →</a>'}<a class="btn ghost" href="#/">Danh sách bài</a>`; } else { L.i++; showBlock(); } };
  ({ text: blockText, moves: blockMoves, demo: blockDemo, try: blockTry })[b.t](b);
}
const freshState = (b) => new CubeState().apply(b.base || '').apply(b.setup || '');
function blockText(b) { $('#say').innerHTML = b.html; $('#body').innerHTML = ''; if (L.i === 0 || !C.state.isSolved()) C.setState(new CubeState()); }
function blockMoves(b) {
  $('#say').innerHTML = b.title; C.setState(new CubeState());
  $('#body').innerHTML = `<div class="pad">${b.list.map((m) => `<button data-m="${m}" class="${m.includes("'") ? 'prime' : ''}">${m}</button>`).join('')}</div><div class="note" id="mnote">Bấm một nút…</div><button class="btn ghost small" id="rs">↺ Về khối hoàn chỉnh</button>`;
  $('#body').querySelectorAll('[data-m]').forEach((el) => (el.onclick = () => { $('#mnote').innerHTML = `<b>${el.dataset.m}</b>: ${desc(el.dataset.m)}`; C.play(el.dataset.m); }));
  $('#rs').onclick = () => { C.stop(); C.setState(new CubeState()); };
}
function blockDemo(b) {
  const tk = tokens(b.alg); let k = 0, playing = false;
  C.setState(freshState(b)); $('#say').innerHTML = `<b>${b.title}</b>`;
  $('#body').innerHTML = `<div class="alg">${tk.map((t, j) => `<span data-j="${j}">${t}</span>`).join('')}</div><div class="note" id="dn"></div>
  <p><button class="btn ghost" id="d0" title="Về đầu">⏮</button><button class="btn ghost" id="db" title="Lùi 1 nước">◀</button><button class="btn orange" id="dp">▶ Chạy</button><button class="btn ghost" id="df" title="Tới 1 nước">▶|</button>
  <label class="cnt">Tốc độ <input type="range" id="sp" min="0.4" max="2.5" step="0.1" value="${C.speed}"></label></p>`;
  const paint = () => { if (!$('#dn')) return; document.querySelectorAll('.alg span').forEach((s, j) => (s.className = j < k ? 'past' : j === k && playing ? 'on' : '')); const nt = b.notes?.[k] ?? (k > 0 ? (b.notes && Object.keys(b.notes).filter((x) => +x <= k).map(Number).sort((a, c) => c - a).map((x) => b.notes[x])[0]) : null); $('#dn').innerHTML = (k < tk.length ? `Nước tiếp: <b>${tk[k]}</b> – ${desc(tk[k])}` : '✅ Xong công thức!') + (nt ? `<br>💬 ${nt}` : ''); };
  const fwd = async () => { if (k >= tk.length) return false; const t = tk[k]; playing = true; paint(); await C.play(t); beep(520 + 30 * (k % 8)); k++; paint(); return true; };
  $('#d0').onclick = () => { playing = false; C.stop(); k = 0; C.setState(freshState(b)); paint(); lab('▶ Chạy'); };
  $('#df').onclick = () => { if (!C.busy) fwd(); };
  $('#db').onclick = async () => { if (C.busy || k === 0) return; k--; await C.play(invertAlg(tk[k])); paint(); };
  const lab = (t) => { const e = $('#dp'); if (e) e.textContent = t; };
  const alive = () => !!$('#dn');
  $('#dp').onclick = async () => { if (playing) { playing = false; lab('▶ Chạy'); return; } if (k >= tk.length) $('#d0').click(); playing = true; lab('⏸ Dừng'); while (playing && alive() && (await fwd())) await new Promise((r) => setTimeout(r, 250 / C.speed)); playing = false; lab('▶ Chạy'); if (alive()) paint(); };
  $('#sp').oninput = (e) => (C.speed = +e.target.value);
  paint();
}
function blockTry(b) {
  const goal = GOALS[b.goal]; let n = 0, won = false; const hist = [];
  const start = (st) => { C.stop(); C.setState(st); n = 0; won = false; hist.length = 0; upd(); };
  $('#say').innerHTML = `<b>${b.title}</b><div class="cnt">Mục tiêu: ${goal.vi}. Bấm các nút (hoặc phím R, L, U, D, F, B – giữ Shift để xoay ngược).</div>`;
  $('#body').innerHTML = `${padHtml()}<div class="note" id="tn"></div><p><button class="btn ghost" id="un">↩️ Hoàn tác</button><button class="btn ghost" id="rs">↺ Làm lại</button><button class="btn ghost" id="hi">💡 Gợi ý</button>${b.gen ? '<button class="btn ghost" id="nw">🎲 Bài khác</button>' : ''}</p>`;
  const upd = (msg) => { $('#tn').innerHTML = msg || `Số nước đã xoay: <b>${n}</b>`; };
  const doMove = async (m) => {
    if (won || C.busy) return; hist.push(m); n++; await C.play(m); upd(`<b>${m}</b>: ${desc(m)} · số nước: <b>${n}</b>`);
    if (goal.ok(C.state)) { won = true; beep(880, 0.2); confetti(); upd(`🎉 <b>Giỏi quá!</b> Em đã đạt mục tiêu sau ${n} nước.`); }
  };
  keyHandler = doMove;
  $('#body').querySelectorAll('[data-m]').forEach((el) => (el.onclick = () => doMove(el.dataset.m)));
  $('#un').onclick = async () => { if (!hist.length || C.busy) return; const m = hist.pop(); n++; won = false; await C.play(invertAlg(m)); upd(); };
  $('#rs').onclick = () => start(freshState(b));
  $('#hi').onclick = () => upd(`💡 Công thức: <b>${b.hint}</b>${b.gen ? '' : ''}<br><span class="cnt">Bấm ↺ Làm lại nếu đã xoay lệch.</span>`);
  if ($('#nw')) $('#nw').onclick = () => {   // tạo bài ngẫu nhiên từ các công thức của bước này
    for (let tries = 0; tries < 50; tries++) {
      const st = new CubeState().apply(b.base || ''); const k = 2 + Math.floor(Math.random() * 3);
      for (let j = 0; j < k; j++) st.apply(invertAlg(b.gen[Math.floor(Math.random() * b.gen.length)]));
      if (!goal.ok(st)) { start(st); upd('🎲 Bài mới! Gợi ý có thể không khớp – hãy tự nghĩ nhé.'); return; }
    }
  };
  start(freshState(b));
}

// ── sân tập: xáo trộn, bấm giờ, giải giúp ──
let W = null, wid = 0; const wcb = {};
function solver() { if (!W) { W = new Worker('solver-worker.js'); W.onmessage = (e) => { const d = e.data; if (d.cmd === 'solve') { wcb[d.id]?.(d); delete wcb[d.id]; } }; W.postMessage({ cmd: 'init' }); } return W; }
const solve = (facelets) => new Promise((res) => { const id = ++wid; wcb[id] = res; solver().postMessage({ cmd: 'solve', id, facelets }); });
function solvePanel(host, getState, after) {   // nút "Giải giúp" + chạy từng nước lời giải
  host.innerHTML = '<button class="btn orange" id="sv">🤖 Giải giúp</button><div id="sol"></div>';
  $('#sv', host).onclick = async () => {
    const st = getState(); if (st.isSolved()) { $('#sol', host).innerHTML = '<p>Khối đã hoàn chỉnh rồi! 🎉</p>'; return; }
    $('#sol', host).innerHTML = '<p class="cnt">🤔 Lu lu đang tính… (lần đầu mất vài giây)</p>';
    const r = await solve(st.facelets());
    if (r.error) { $('#sol', host).innerHTML = `<p class="hint">Không giải được: màu tô chưa đúng với một khối Rubik thật. Kiểm tra lại nhé!</p>`; return; }
    const tk = tokens(r.alg); let k = 0, run = false;
    $('#sol', host).innerHTML = `<p>Lời giải <b>${tk.length} nước</b> (máy tìm, không theo 7 bước):</p><div class="alg">${tk.map((t) => `<span>${t}</span>`).join('')}</div><div class="note" id="sn"></div><p><button class="btn ghost" id="s1">▶| Từng nước</button><button class="btn orange" id="sa">▶ Chạy hết</button></p>`;
    const paint = () => { $('#sol', host).querySelectorAll('.alg span').forEach((s, j) => (s.className = j < k ? 'past' : j === k ? 'on' : '')); $('#sn', host).innerHTML = k < tk.length ? `Nước ${k + 1}: <b>${tk[k]}</b> – ${desc(tk[k])}` : '✅ Xong! Khối hoàn chỉnh.'; };
    const step = async () => { if (k >= tk.length || C.busy) return false; await C.play(tk[k]); k++; paint(); after?.(); return true; };
    $('#s1', host).onclick = step; $('#sa', host).onclick = async () => { if (run) return; run = true; while (await step()) await new Promise((r2) => setTimeout(r2, 200)); run = false; };
    paint();
  };
}
function playPage() {
  main.innerHTML = `<h1>🎮 Sân tập</h1><div class="play"><div><div class="viewport" id="vp"></div><p class="cnt" style="text-align:center">👆 Kéo để xoay góc nhìn · phím R L U D F B (Shift = xoay ngược)</p></div>
  <div><div class="card"><div class="timer" id="tm">0.0</div><div class="cnt" id="tc">Bấm "Xáo trộn" rồi bắt đầu xoay – đồng hồ tự chạy.${S.best ? ` Kỷ lục: <b>${fmtT(S.best)}</b>` : ''}</div>
  <p><button class="btn green" id="sc">🎲 Xáo trộn</button><button class="btn ghost" id="rs">↺ Khối mới</button><button class="btn ghost" id="un">↩️ Hoàn tác</button></p></div>
  ${padHtml()}<div class="note" id="pn">Bấm nút để xoay.</div><div class="card" id="sp" style="margin-top:12px"></div></div></div>`;
  mountCube($('#vp')); const hist = []; let t0 = 0, timer = null, armed = false, moves = 0;
  const stopT = () => { clearInterval(timer); timer = null; };
  const check = () => { if (armed && C.state.isSolved()) { const ms = Date.now() - t0; stopT(); armed = false; confetti(); beep(880, 0.25); const rec = !S.best || ms < S.best; if (rec) { S.best = ms; save(); } $('#tc').innerHTML = `🎉 Giải xong trong <b>${fmtT(ms)}</b>, ${moves} nước!${rec ? ' <b>Kỷ lục mới!</b>' : ''}`; } };
  const doMove = async (m) => { if (C.busy) return; if (armed && !timer) { t0 = Date.now(); timer = setInterval(() => ($('#tm').textContent = ((Date.now() - t0) / 1000).toFixed(1)), 100); } hist.push(m); moves++; await C.play(m); $('#pn').innerHTML = `<b>${m}</b>: ${desc(m)}`; check(); };
  keyHandler = doMove; document.querySelectorAll('.pad [data-m]').forEach((el) => (el.onclick = () => doMove(el.dataset.m)));
  $('#sc').onclick = () => { const fs = ['R', 'L', 'U', 'D', 'F', 'B']; let alg = [], last = ''; while (alg.length < 20) { const f = fs[Math.floor(Math.random() * 6)]; if (f === last) continue; last = f; alg.push(f + ['', "'", '2'][Math.floor(Math.random() * 3)]); } stopT(); C.setState(new CubeState().apply(alg.join(' '))); hist.length = 0; moves = 0; armed = true; $('#tm').textContent = '0.0'; $('#tc').innerHTML = `Xáo: <span class="cnt">${alg.join(' ')}</span><br>Bắt đầu xoay là đồng hồ chạy!`; solvePanel($('#sp'), () => C.state, () => { armed = false; stopT(); }); };
  $('#rs').onclick = () => { stopT(); armed = false; C.setState(new CubeState()); hist.length = 0; $('#tm').textContent = '0.0'; };
  $('#un').onclick = async () => { if (!hist.length || C.busy) return; await C.play(invertAlg(hist.pop())); };
  solvePanel($('#sp'), () => C.state, () => { armed = false; stopT(); });
}

// ── giải khối của em: tô màu theo khối thật ──
function scanPage() {
  const cols = 'WYGBRO', st = new CubeState(), f = st.colorString().split(''); let sel = 'W';
  const lay = [[null, 'U', null, null], ['L', 'F', 'R', 'B'], [null, 'D', null, null]];
  main.innerHTML = `<h1>🎨 Giải khối Rubik của em</h1><div class="play"><div><div class="viewport" id="vp"></div></div><div>
  <div class="bubble"><div class="lulu">🤖</div><div class="say">Cầm khối Rubik thật: <b>ô giữa trắng ở trên</b>, <b>ô giữa xanh lá ở trước</b>. Chọn màu rồi bấm vào các ô để tô giống khối của em (ô giữa đã có sẵn). Các mặt được trải ra như hình chữ thập.</div></div>
  <div class="palette">${[...cols].map((c) => `<b data-c="${c}" style="background:${COLORS[c]}" title="${CNAME[c]}" class="${c === sel ? 'sel' : ''}"></b>`).join('')}</div>
  <div class="net">${lay.flat().map((fc) => fc ? `<div class="face" data-f="${fc}">${[...Array(9)].map((_, i) => `<b data-i="${ORDER.indexOf(fc) * 9 + i}" class="${i === 4 ? 'c' : ''}"></b>`).join('')}</div>` : '<div class="face blank"></div>').join('')}</div>
  <p class="cnt" style="text-align:center">Mặt trên (U) · hàng giữa: trái (L) – trước (F) – phải (R) – sau (B) · mặt dưới (D)</p>
  <p><button class="btn ghost" id="clr">🧹 Xoá hết</button><button class="btn ghost" id="sol0">✅ Khối hoàn chỉnh</button><button class="btn green" id="ok">Xong – xem khối 3D</button></p><div class="note" id="sn2"></div><div class="card" id="sp" style="margin-top:12px"></div></div></div>`;
  mountCube($('#vp'), st);
  const paint = () => { document.querySelectorAll('.net b[data-i]').forEach((b) => (b.style.background = COLORS[f[+b.dataset.i]] || '#ddd')); const cnt = {}; for (const c of f) cnt[c] = (cnt[c] || 0) + 1; $('#sn2').innerHTML = [...cols].map((c) => `<span style="color:${c === 'W' ? '#999' : COLORS[c]}">■</span> ${cnt[c] || 0}/9`).join(' · '); };
  document.querySelectorAll('.palette b').forEach((b) => (b.onclick = () => { sel = b.dataset.c; document.querySelectorAll('.palette b').forEach((x) => x.classList.toggle('sel', x === b)); }));
  document.querySelectorAll('.net b[data-i]').forEach((b) => (b.onclick = () => { if (b.classList.contains('c')) return; f[+b.dataset.i] = sel; paint(); }));
  $('#clr').onclick = () => { for (let i = 0; i < 54; i++) if (i % 9 !== 4) f[i] = 'X'; paint(); };
  $('#sol0').onclick = () => { new CubeState().colorString().split('').forEach((c, i) => (f[i] = c)); paint(); };
  $('#ok').onclick = () => {
    const cnt = {}; for (const c of f) cnt[c] = (cnt[c] || 0) + 1;
    const badc = [...cols].filter((c) => cnt[c] !== 9); if (f.includes('X') || badc.length) { $('#sn2').innerHTML += `<br><span class="hint">Mỗi màu phải có đúng 9 ô${f.includes('X') ? ' và không còn ô trống' : ''}. Kiểm tra lại: ${badc.map((c) => CNAME[c]).join(', ')}.</span>`; return; }
    C.setState(new CubeState().setFacelets(f.join(''))); C.resetView();
    solvePanel($('#sp'), () => C.state);
    $('#sp').insertAdjacentHTML('afterbegin', '<p>Khối 3D bên cạnh đã giống khối của em chưa? Nếu đúng, bấm <b>Giải giúp</b> rồi làm theo từng nước trên khối thật (giữ trắng ở trên, xanh lá ở trước).</p>');
  };
  paint();
}

route();
