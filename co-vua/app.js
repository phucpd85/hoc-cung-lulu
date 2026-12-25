// Cờ vua cùng Lu lu — giao diện chính: bản đồ chương, bài học từng bước, thành tích
import { Board, fenToMap, moves, ALL_SQ, sqXY } from './board.js';
import { LESSONS, CHAPTERS, LEVELS, lessonById } from './lessons.js';
import { solve, levelPos, dangerSquares } from './stars.js';
import { playPage } from './play.js';
import { OPT_COLORS } from './quizart.js';
import { OPENINGS, OP_GROUPS, openingById } from './openings.js';
import { giftPage, parentPage, earned, spent } from './extra.js';
import { mountHero, reveal, countUp } from './hero.js';
import { bestMove, analyse, scoreOf } from './engine.js';
import { narrate, outcome, evalWord, sayMove } from './explain.js';
import { loadTB, bestWhite, sqIdx, sqName } from './tb.js';
import { Chess, accepts, sameMove, defenderMove, mateIn1, checkers, attackerMove, fenKey } from './rules.js';

const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ── lưu tiến độ ──
const KEY = 'lulu-chess-v1';
const S = Object.assign({ name: '', done: {}, days: [], best: {}, sound: true }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const today = () => new Date().toISOString().slice(0, 10);
function touchDay() { if (!S.days.includes(today())) { S.days.push(today()); S.days = S.days.slice(-400); save(); } }
function streak() { let n = 0; const d = new Date(); for (;;) { const k = d.toISOString().slice(0, 10); if (S.days.includes(k)) { n++; d.setDate(d.getDate() - 1); } else if (n === 0 && k === today()) d.setDate(d.getDate() - 1); else break; } return n; }
const totalStars = () => Object.values(S.done).reduce((a, b) => a + b, 0);
const chLessons = (n) => LESSONS.filter((l) => l.ch === n);
const isDone = (id) => !!S.done[id] || !!(S.skip || {})[id];   // đã học hoặc đã bỏ qua nhờ bài kiểm tra
const chDone = (n) => chLessons(n).length > 0 && chLessons(n).every((l) => isDone(l.id));
function chUnlocked(n) { if (n === 1) return true; const prev = CHAPTERS.filter((c) => c.n < n && chLessons(c.n).length); return prev.every((c) => chDone(c.n)) && chLessons(n).length > 0; }
function lessonUnlocked(l) { const ls = chLessons(l.ch), i = ls.indexOf(l); return chUnlocked(l.ch) && (i === 0 || isDone(ls[i - 1].id)); }

// ── âm thanh (WebAudio, không cần file) ──
let AC;
function tone(f, d = 0.12, type = 'sine', vol = 0.18, when = 0) {
  if (!S.sound) return; AC ||= new (window.AudioContext || window.webkitAudioContext)();
  const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d);
}
const SFX = {
  move: () => { tone(320, 0.07, 'triangle', 0.25); tone(180, 0.09, 'sine', 0.2, 0.01); },
  cap: () => { tone(260, 0.1, 'square', 0.12); tone(140, 0.14, 'triangle', 0.25, 0.02); },
  star: () => { tone(880, 0.1); tone(1320, 0.16, 'sine', 0.15, 0.07); },
  ok: () => { tone(660, 0.1); tone(990, 0.18, 'sine', 0.16, 0.08); },
  bad: () => { tone(220, 0.18, 'sawtooth', 0.08); tone(160, 0.22, 'sawtooth', 0.07, 0.1); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.18, i * 0.11)),
};
// đọc to bằng giọng tiếng Việt của trình duyệt (nếu máy có)
function speak(html) {
  if (!('speechSynthesis' in window)) return; speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(html.replace(/<[^>]+>/g, '').replace(/[⭐⚠️🤖]/g, '')); u.lang = 'vi-VN';
  const v = speechSynthesis.getVoices().find((v) => v.lang.startsWith('vi')); if (v) u.voice = v; u.rate = 0.95; speechSynthesis.speak(u);
}

// ── định tuyến ──
window.addEventListener('hashchange', route);
function route() {
  const h = location.hash.slice(2).split('/');
  document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === (h[0] || 'home')));
  window.scrollTo(0, 0);
  if (h[0] === 'c') return chapterPage(+h[1]);
  if (h[0] === 'l') return lessonPage(h[1]);
  if (h[0] === 'me') return mePage();
  if (h[0] === 'daily') return dailyPage();
  if (h[0] === 'mid') return h[1] ? midSession(h[1]) : midList();
  if (h[0] === 'skip') return skipPage(h[1]);
  if (h[0] === 'place') return placePage();
  if (h[0] === 'op') return h[1] ? openingPage(h[1]) : openingsList();
  if (h[0] === 'gift') return giftPage(CTX());
  if (h[0] === 'parent') return parentPage(CTX());
  if (h[0] === 'exam') return examPage(h[1]);
  if (h[0] === 'train') return trainPage(h[1]);
  if (h[0] === 'play') return playPage({ S, save, SFX, header, main, confetti });
  return homePage();
}

const CTX = () => ({ S, save, main, header, confetti, totalStars, CHAPTERS, LEVELS, chLessons, LESSONS });
// đếm phút học khi trang đang hiển thị
setInterval(() => { if (document.visibilityState !== 'visible') return; const d = today(); S.minutes ||= {}; S.minutes[d] = (S.minutes[d] || 0) + 1; for (const k of Object.keys(S.minutes)) if (k < new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10)) delete S.minutes[k]; save(); }, 60000);
function header() {
  $('#stars').textContent = '⭐ ' + totalStars(); $('#streak').textContent = '🔥 ' + streak(); const g = $('#gift'); if (g) g.textContent = '🎁 ' + (earned(S, totalStars()) - spent(S));
}

// ── trang chủ: bản đồ 3 cấp ──
function homePage() {
  header();
  if (!S.name) { const n = prompt('Chào em! Mình là Lu lu 🤖. Em tên là gì?'); if (n) { S.name = n.trim().slice(0, 30); save(); } }
  const nextL = LESSONS.find((l) => !isDone(l.id) && lessonUnlocked(l)), dailyDone = S.daily && S.daily.date === today() && S.daily.done;
  const allN = LESSONS.length, dn = LESSONS.filter((l) => isDone(l.id)).length;
  const step = dn >= allN ? 7 : Math.min(6, Math.floor((dn / allN) * 7)), queen = dn >= allN;
  let h = `<section class="hero3"><div class="hbg" aria-hidden="true">${['wN', 'bQ', 'wR', 'bP', 'wB', 'bN'].map((p, i) => `<img src="pieces/${p}.svg" class="fp fp${i}" alt="">`).join('')}</div>
   <div class="htext">
    <div class="eyebrow rv">♞ Học cờ vua từ con số 0 · ${allN} bài học</div>
    <h1 class="display rv" style="--d:.06s"><span class="grad">Cờ vua</span><br>cùng <span class="mascot"><span class="grad2">Lu lu</span><i>🤖</i></span></h1>
    <p class="lead rv" style="--d:.12s">${S.name ? 'Chào <b>' + esc(S.name) + '</b>! ' : ''}Từ cách quân đi tới chiếu hết và tàn cuộc – từng bước nhỏ, vừa học vừa chơi, có Lu lu giải thích từng nước.</p>
    <div class="cta rv" style="--d:.18s">${nextL ? `<a class="btn hot big" href="#/l/${nextL.id}">▶ ${dn ? 'Học tiếp' : 'Bắt đầu học'}: ${esc(nextL.title)}</a>` : `<a class="btn hot big" href="#/play">🏆 Đã học hết – chơi cờ thôi!</a>`}<a class="btn soft big" href="#/play">♚ Chơi với máy</a></div>
    <div class="promo-track rv" style="--d:.24s" title="Học hết các bài để Tốt phong thành Hậu">
      <div class="pt-row">${[...Array(8)].map((_, i) => `<i class="${i < step ? 'past' : ''} ${i % 2 ? 'd' : 'l'}">${i === 7 ? '<span class="crown">👑</span>' : ''}</i>`).join('')}<img class="pt-pawn ${queen ? 'q' : ''}" src="pieces/${queen ? 'wQ' : 'wP'}.svg" style="left:${step * 12.5}%" alt=""></div>
      <div class="pt-lbl">${queen ? '👑 Tốt của em đã <b>phong Hậu</b>!' : `Tốt của em ở ô <b>${step + 1}/8</b> – học hết bài sẽ <b>phong Hậu</b> 👑`}</div>
      <div class="pt-stats"><span><b data-count="${dn}">0</b>/${allN} bài</span><span>⭐ <b data-count="${totalStars()}">0</b> sao</span><span>🔥 <b data-count="${streak()}">0</b> ngày</span><span>🧩 <b data-count="${puzzleRating()}">0</b> điểm đố</span></div>
    </div>
   </div>
   <div class="hboard rv" style="--d:.1s" id="heroBoard"></div>
  </section>
  <section class="fan">
    <a class="fcard f1 rv" style="--d:0s" href="#/daily"><span class="no">01</span><span class="ic">🧩</span><img class="big-ic" src="pieces/wP.svg" alt=""><small>${dailyDone ? 'Đã xong hôm nay ✅' : 'Mỗi ngày 5 bài'}</small><h3>Đố mỗi ngày</h3><p>Bài đố từ ván cờ thật, vừa sức em · điểm đố ${puzzleRating()}.</p></a>
    <a class="fcard f2 rv" style="--d:.08s" href="#/play"><span class="no">02</span><span class="ic">🤖</span><img class="big-ic" src="pieces/wK.svg" alt=""><small>8 cấp độ</small><h3>Chơi với máy</h3><p>Từ Gà con 🐣 tới Rồng 🐉. Sau ván, Lu lu chỉ ra nước sai.</p></a>
    <a class="fcard f3 rv" style="--d:.16s" href="#/mid"><span class="no">03</span><span class="ic">🧠</span><img class="big-ic" src="pieces/bN.svg" alt=""><small>Phân tích từng nước</small><h3>Phòng luyện tập</h3><p>Khai cuộc, trung cuộc, chiếu hết, tàn cuộc từ ván thật.</p></a>
    <a class="fcard f4 rv" style="--d:.24s" href="#/op"><span class="no">04</span><span class="ic">📚</span><img class="big-ic" src="pieces/wR.svg" alt=""><small>${OPENINGS.length} khai cuộc</small><h3>Thư viện khai cuộc</h3><p>Kèm các lỗi sai kinh điển và hậu quả của chúng.</p></a>
  </section>`;
  const fresh = !Object.keys(S.done).length && !Object.keys(S.skip || {}).length;
  h += fresh ? `<a class="card placecard" href="#/place"><span class="em">🚀</span><div><b>Em đã biết chơi cờ rồi?</b> Làm <b>bài kiểm tra xếp lớp</b> (khoảng 5 phút) để bỏ qua các bài dễ và bắt đầu ở đúng trình độ.</div></a>` : `<p class="placelink"><a href="#/place">🚀 Kiểm tra xếp lớp</a> · trong mỗi chương cũng có nút ⏭️ kiểm tra để bỏ qua chương đã biết</p>`;
  let firstLock = 0;
  for (const lv of LEVELS) {
    const got = (S.belts || {})[lv.id], ready = levelDone(lv.id), lch = CHAPTERS.filter((c) => c.lv === lv.id), lls = lch.flatMap((c) => chLessons(c.n)), ldn = lls.filter((l) => isDone(l.id)).length;
    const lvPiece = { 1: 'P', 2: 'N', 3: 'Q' }[lv.id] || 'K';
    h += `<section class="lvpanel rv" style="--lv:${lv.color}"><div class="checker" aria-hidden="true"></div><div class="lvhead"><img class="lvpc" src="pieces/w${lvPiece}.svg" alt=""><div class="lvt"><div class="kicker">Cấp ${lv.id} · ${lv.belt}</div><h2>${lv.name}</h2><p class="sub">${lch.length} chương · ${ldn}/${lls.length} bài đã xong</p></div>
      ${got ? `<span class="belt got">${BELT[lv.id].icon} ${BELT[lv.id].name}</span>` : `<a class="belt ${ready ? '' : 'lock'}" href="#/exam/${lv.id}">🥋 Thi ${BELT[lv.id].name}${ready ? '' : ' 🔒'}</a>`}</div><div class="grid">`;
    for (const c of lch) {
      const ls = chLessons(c.n), dn = ls.filter((l) => isDone(l.id)).length, open = chUnlocked(c.n), nextLocked = !open && ls.length && !firstLock && (firstLock = c.n);
      const st = !ls.length ? '<span class="soon">sắp có</span>' : !open ? (nextLocked ? '🔒 <span class="skipln">⏭️ kiểm tra để mở</span>' : '🔒 chưa mở') : `${dn}/${ls.length} bài ${dn === ls.length ? '✅' : ''}`;
      h += `<a class="card chap rv ${open ? '' : nextLocked ? 'locked next' : 'locked'} ${open && dn === ls.length && ls.length ? 'done' : ''}" style="--d:${(lch.indexOf(c) % 5) * 0.05}s" ${open ? `href="#/c/${c.n}"` : nextLocked ? `href="#/skip/${c.n}"` : ''}><div class="em">${c.icon}</div><div class="n">Chương ${c.n}</div><h3>${c.title}</h3><div class="prog"><i style="width:${ls.length ? (dn / ls.length) * 100 : 0}%"></i></div><div class="st">${st}</div></a>`;
    }
    h += '</div></section>';
  }
  main.innerHTML = h;
  mountHero($('#heroBoard')); reveal(main); countUp(main);
}

function chapterPage(n) {
  header(); const c = CHAPTERS.find((c) => c.n === n); if (!c || !chUnlocked(n)) return (location.hash = '#/');
  let h = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>${c.icon} Chương ${n}: ${c.title}</h1><div class="grid">`;
  chLessons(n).forEach((l, i) => {
    const open = lessonUnlocked(l), st = S.done[l.id] || 0, sk = !st && (S.skip || {})[l.id];
    h += `<a class="card lesson ${open ? '' : 'locked'}" ${open ? `href="#/l/${l.id}"` : ''}><div class="em">${l.icon}</div><div class="n">Bài ${i + 1}</div><h3>${l.title}</h3><div class="stars">${!open ? '🔒' : sk ? '<span class="skiptag">⏭️ đã bỏ qua</span>' : '★'.repeat(st) + '<span class="off">' + '★'.repeat(3 - st) + '</span>'}</div></a>`;
  });
  main.innerHTML = h + '</div>' + (chDone(n) ? '' : `<div class="card skipbox">⏭️ <b>Em đã biết nội dung chương này?</b> Làm bài kiểm tra ngắn – đạt thì được bỏ qua cả chương. <a class="btn ghost" href="#/skip/${n}">Kiểm tra bỏ qua chương</a></div>`);
}

// ── trang bài học ──
let B = null, cur = null;
// kho đố lichess (CC0): puzzles.json = {chủ đề: [[id, fen, moves(uci cách nhau dấu cách), rating], ...]}
let PUZ = null;
export async function loadPuzzles() { if (!PUZ) PUZ = await (await fetch('puzzles.json')).json(); return PUZ; }
export const THEME_VI = { kingsideAttack: 'Tấn công cánh vua', attackingF2F7: 'Đánh vào f7/f2', exposedKing: 'Vua bị hở', greekGift: 'Món quà Hy Lạp', deflection: 'Đòn làm chệch', attraction: 'Đòn kéo dụ', interference: 'Đòn chặn đường', intermezzo: 'Nước trung gian', xRayAttack: 'Đòn X-quang', zugzwang: 'Ép hết nước', clearance: 'Đòn dọn đường', capturingDefender: 'Ăn quân phòng thủ', quietMove: 'Nước lặng', promotion: 'Phong cấp', underPromotion: 'Phong cấp thấp', advancedPawn: 'Tốt tiến xa', pawnEndgame: 'Tàn cuộc tốt', rookEndgame: 'Tàn cuộc xe', queenEndgame: 'Tàn cuộc hậu', bishopEndgame: 'Tàn cuộc tượng', knightEndgame: 'Tàn cuộc mã', fork: 'Đòn chĩa', pin: 'Đòn ghim', skewer: 'Đòn xiên', discoveredAttack: 'Tấn công lộ', doubleCheck: 'Chiếu đôi', hangingPiece: 'Quân không được bảo vệ', trappedPiece: 'Quân bị mắc kẹt', mateIn1: 'Chiếu hết 1 nước', mateIn2: 'Chiếu hết 2 nước', backRankMate: 'Chiếu hết hành lang cuối', smotheredMate: 'Chiếu hết ngộp', anastasiaMate: 'Chiếu hết Anastasia', arabianMate: 'Chiếu hết Ả Rập', bodenMate: 'Chiếu hết Boden', doubleBishopMate: 'Chiếu hết 2 tượng', opening: 'Đòn ở khai cuộc', defensiveMove: 'Nước phòng thủ', advantage: 'Giành ưu thế', mix: 'Tổng hợp' };
export function puzzleStep(p, text) {
  const [id, fen, moves, rating, theme] = p, mv = moves.split(' ');
  return { t: 'puzzle', fen, pre: mv[0], solution: mv.slice(1), text: text || 'Tìm nước hay nhất!', autoFlip: true, meta: `🧩 ${THEME_VI[theme] || ''} · độ khó ${rating}`, pid: id };
}
function pickPuzzles(theme, n, maxR = 9999) {
  const pool = (PUZ[theme] || []).filter((p) => p[3] <= maxR), seen = new Set(S.seenPuz || []);
  const fresh = pool.filter((p) => !seen.has(p[0])), src = fresh.length >= n ? fresh : pool;
  const easy = src.slice(0, Math.max(n, Math.ceil(src.length * 0.5)));   // pool đã xếp theo độ khó tăng dần
  const out = []; while (out.length < n && easy.length) out.push(easy.splice(Math.floor(Math.random() * easy.length), 1)[0]);
  return out.map((p) => [...p, theme]);
}
async function expandLesson(l) {
  if (!l.steps.some((s) => s.t === 'lpuz')) return l;
  await loadPuzzles();
  const steps = []; for (const s of l.steps) { if (s.t !== 'lpuz') { steps.push(s); continue; } for (const p of pickPuzzles(s.theme, s.n || 5, s.maxR)) steps.push(puzzleStep(p, s.text)); }
  return { ...l, steps };
}
async function lessonPage(id) {
  header(); let l = lessonById(id); if (!l || !lessonUnlocked(l)) return (location.hash = '#/');
  l = await expandLesson(l);
  runLesson(l, { back: '#/c/' + l.ch });
}
function runLesson(l, { back = '#/', onFinish = null } = {}) {
  cur = { l, i: Math.min(l.steps.length - 1, +new URLSearchParams(location.search).get('step') || 0), mistakes: 0, log: [], m0: 0, onFinish }; touchDay();
  window.__cur = cur;
  main.innerHTML = `<div class="lesson-top"><a href="${back}" class="btn ghost">✕</a><div class="dots">${l.steps.map(() => '<i></i>').join('')}</div></div>
  <div class="play"><div class="left"><div id="board"></div><div id="under"></div></div>
  <div class="right"><div class="bubble"><div class="lulu">🤖</div><div class="say" id="say"></div></div><div id="ctrl"></div></div></div>`;
  B = new Board($('#board'));
  showStep();
}
function say(html, cls = '') { const el = $('#say'); el.innerHTML = html; el.className = 'say ' + cls; }
function ctrl(html) { $('#ctrl').innerHTML = html; }
function next() { cur.log[cur.i] = cur.mistakes - cur.m0; cur.m0 = cur.mistakes; cur.i++; if (cur.i >= cur.l.steps.length) return cur.onFinish ? cur.onFinish(cur) : finish(); showStep(); }
function nextBtn(label = 'Tiếp →') { ctrl(`<button class="btn green big" id="nx">${label}</button>`); $('#nx').onclick = next; }
function miss() { cur.mistakes++; SFX.bad(); }
function resetBoard(fen = '8/8/8/8/8/8/8/8', coords = true) {
  B.setMover(null); B.onClick(null); B.clearMarks(); B.clearLabels(); B.setStars([]); B.arrows([]); B.setCoords(coords); B.setPosition(fen ? fenToMap(fen) : {});
  $('#under').innerHTML = ''; $('#board').classList.remove('hidden');
}
function showStep() {
  const s = cur.l.steps[cur.i];
  document.querySelectorAll('.dots i').forEach((d, k) => (d.className = k < cur.i ? 'on' : k === cur.i ? 'now' : ''));
  clearInterval(cur.timer);
  resetBoard(s.fen ?? (s.t === 'quiz' && !s.img ? null : '8/8/8/8/8/8/8/8')); B.flip(!!s.flip);
  if (s.t === 'quiz' && !s.fen) $('#board').classList.add('hidden');
  if (s.hl) B.mark(s.hl, 'hl');
  if (s.arrows) B.arrows(s.arrows);
  if (s.labels) for (const [sq, t] of Object.entries(s.labels)) B.label(sq, t, s.labelCorner ? 'corner' : '');
  ({ info: stepInfo, click: stepClick, moves: stepMoves, stars: stepStars, quiz: stepQuiz, findsq: stepFind, puzzle: stepPuzzle, play: stepPlay, replay: stepReplay })[s.t](s);
}
function stepInfo(s) { say(s.text); nextBtn(); }

function stepClick(s) {
  say(s.text); ctrl('');
  const want = new Set(s.answer), got = new Set(); const mode = s.mode || 'one';
  const pos = s.fen ? fenToMap(s.fen) : {};
  B.onClick((sq) => {
    if (got.has(sq)) return;
    if (want.has(sq)) {
      got.add(sq); B.mark(sq, 'ok');
      if (s.place) { pos[sq] = s.place; B.setPosition(pos); SFX.move(); } else SFX.star();
      if (mode !== 'all' || got.size === want.size) { B.onClick(null); say(praise() + (mode === 'all' ? '' : ''), 'good'); SFX.ok(); nextBtn(); }
      else if (mode === 'all') say(s.text + ` <span class="cnt">(${got.size}/${want.size})</span>`);
    } else { miss(); B.mark(sq, 'bad'); setTimeout(() => B.unmark('bad'), 500); if (mode !== 'all') say(s.text + '<br><span class="hint">Chưa đúng, thử lại nhé!</span>'); }
  });
}
function stepMoves(s) {
  const pos = {}; for (const o of s.own || []) pos[o] = 'wP'; Object.assign(pos, s.enemy || {}); pos[s.at] = s.piece;
  resetBoard(null); B.setPosition(pos); B.mark(s.at, 'sel');
  stepClick({ ...s, fen: null, answer: moves(s.piece, s.at, pos), mode: 'all' });
  B.setPosition(pos);
}
const PRAISE = ['Giỏi quá! 🎉', 'Chính xác! 👏', 'Tuyệt vời! 🌟', 'Đúng rồi! 💪', 'Xuất sắc! 🏅'];
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];

function stepQuiz(s) {
  say(s.text);
  if (s.img) { $('#board').classList.add('hidden'); $('#under').innerHTML = `<div class="quiz-img"><img src="pieces/${s.img}.svg"></div>`; }
  if (s.opt) {   // minh hoạ riêng cho từng lựa chọn, cùng màu với nút
    const ar = [...(s.arrows || [])];
    s.opt.forEach((o, k) => { const c = OPT_COLORS[k]; for (const [f, t] of o.a || []) ar.push([f, t, c]); if (o.sq) B.mark(o.sq, 'opt' + k); });
    B.arrows(ar);
  }
  ctrl(`<div class="opts">${s.options.map((o, k) => `<button class="btn opt" data-k="${k}">${s.opt ? `<i class="odot" style="background:${OPT_COLORS[k]}"></i>` : ''}${o}</button>`).join('')}</div>`);
  let wrong = false;
  document.querySelectorAll('.opt').forEach((b) => (b.onclick = () => {
    const k = +b.dataset.k;
    if (k === s.answer) { b.classList.add('right'); SFX.ok(); say(praise(), 'good'); document.querySelectorAll('.opt').forEach((x) => (x.disabled = true)); setTimeout(() => nextBtn(), 350); }
    else { b.classList.add('wrong'); b.disabled = true; if (!wrong) miss(); wrong = true; say(s.text + '<br><span class="hint">Chưa đúng, chọn lại nhé!</span>'); }
  }));
}

function stepStars(s) {
  const sol = solve(s), par = sol ? sol.par : 99, ens = Object.keys(s.enemy || {});
  let at = s.from, em = 0, left = new Set(s.stars || []), used = 0;
  const goalTxt = s.goal === 'capture' ? 'Ăn hết quân đen' : 'Nhặt hết sao';
  const draw = () => {
    const pos = levelPos(s, at, em); B.setPosition(pos); B.setStars([...left]);
    B.unmark('danger'); if (s.danger && s.showDanger !== false) B.mark([...dangerSquares(s, pos)].filter((q) => !pos[q]), 'danger');
    $('#under').innerHTML = `<div class="counter">Nước đi: <b>${used}</b> · ít nhất: <b>${par}</b> <button class="btn ghost small" id="rs">↺ Chơi lại</button> <button class="btn ghost small" id="hint">💡 Gợi ý</button></div>`;
    $('#rs').onclick = () => { if (used) cur.mistakes++; restart(); };
    $('#hint').onclick = () => { cur.mistakes++; const r = solve({ ...s, from: at, stars: [...left], enemy: Object.fromEntries(ens.filter((e, i) => !(em >> i & 1)).map((e) => [e, s.enemy[e]])) }); if (r && r.path[1]) { B.arrows([[at, r.path[1], '#ffb400']]); } };
  };
  const restart = () => { at = s.from; em = 0; left = new Set(s.stars || []); used = 0; B.arrows([]); draw(); say(s.text); };
  say(s.text); ctrl('');
  B.setMover({
    canPick: (sq) => sq === at,
    dests: (sq) => moves(s.piece, sq, levelPos(s, at, em)),
    onMove: (from, to) => {
      B.arrows([]); used++;
      const ei = ens.indexOf(to), capt = ei >= 0 && !(em >> ei & 1); if (capt) em |= 1 << ei;
      at = to; const pos = levelPos(s, at, em);
      B.setPosition(pos, [from, to]); capt ? SFX.cap() : SFX.move();
      if (dangerSquares(s, pos).has(to)) {   // bị ăn
        const killer = Object.entries(pos).find(([q, p]) => p[0] === 'b' && moves(p, q, pos).includes(to));
        miss(); setTimeout(() => { if (killer) { const p2 = { ...pos }; p2[to] = killer[1]; delete p2[killer[0]]; B.setPosition(p2, [killer[0], to]); SFX.cap(); } say('Ối! Ô đó bị quân đen canh – ' + (s.piece[1] === 'K' ? 'vua không được đi vào ô bị tấn công!' : 'quân của em bị ăn mất rồi!') + ' <br><span class="hint">Thử lại nhé.</span>', 'bad'); }, 260);
        setTimeout(restart, 1700); return;
      }
      if (left.has(to)) { left.delete(to); setTimeout(() => B.popStar(to), 150); SFX.star(); }
      draw(); B.mark(to, 'last');
      const doneGoal = s.goal === 'capture' ? em === (1 << ens.length) - 1 : left.size === 0;
      if (doneGoal) {
        B.setMover(null);
        if (used > par) { cur.mistakes++; say(`${goalTxt} rồi! Em dùng <b>${used}</b> nước, nhưng có cách chỉ cần <b>${par}</b> nước. Chơi lại cho ít nước hơn nhé?`, 'good'); ctrl('<button class="btn ghost big" id="again">↺ Thử lại</button><button class="btn green big" id="nx">Tiếp →</button>'); $('#again').onclick = () => { stepStars(s); }; $('#nx').onclick = next; }
        else { SFX.ok(); say(`${praise()} Chỉ <b>${used}</b> nước – ít nhất có thể!`, 'good'); nextBtn(); }
      } else if (s.piece[1] === 'P' && !moves(s.piece, at, pos).length) { miss(); say('Tốt bị kẹt rồi, không đi tiếp được! <span class="hint">Thử lại nhé.</span>', 'bad'); setTimeout(restart, 1500); }
    },
  });
  draw();
}

function stepFind(s) {
  say(s.text); resetBoard('8/8/8/8/8/8/8/8', s.coords);
  ctrl(`<button class="btn orange big" id="go">▶ Bắt đầu</button>`);
  $('#go').onclick = () => {
    let score = 0, t = s.time, target = null, prev = null;
    const pick = () => { do target = ALL_SQ[Math.floor(Math.random() * 64)]; while (target === prev); prev = target; $('#ctrl').innerHTML = `<div class="find-target">${target}</div><div class="counter">⏱️ <b id="tl">${t}</b>s · Đúng: <b>${score}</b></div>`; speak(target[0] + ' ' + target[1]); };
    pick(); say('Bấm vào ô:');
    B.onClick((sq) => {
      if (sq === target) { score++; SFX.star(); B.mark(sq, 'ok'); setTimeout(() => B.unmark('ok'), 250); pick(); }
      else { SFX.bad(); B.mark(sq, 'bad'); setTimeout(() => B.unmark('bad'), 300); }
    });
    cur.timer = setInterval(() => {
      t--; const e = $('#tl'); if (e) e.textContent = t;
      if (t <= 0) {
        clearInterval(cur.timer); B.onClick(null); const k = 'find' + (s.coords ? 1 : 0); S.best[k] = Math.max(S.best[k] || 0, score); save();
        if (score >= s.target) { SFX.win(); say(`Hết giờ! Em tìm đúng <b>${score}</b> ô. ${praise()} (kỷ lục: ${S.best[k]})`, 'good'); nextBtn(); }
        else { cur.mistakes++; say(`Hết giờ! Em tìm đúng <b>${score}</b> ô, cần <b>${s.target}</b> ô để qua màn. Thử lại nào!`, 'bad'); ctrl('<button class="btn orange big" id="go2">↺ Chơi lại</button><button class="btn ghost" id="skip">Bỏ qua</button>'); $('#go2').onclick = () => stepFind(s); $('#skip').onclick = () => { cur.mistakes += 2; next(); }; }
      }
    }, 1000);
  };
}

// ── bài dùng luật cờ đầy đủ (chess.js) ──
const turnName = (c) => (c === 'w' ? 'Trắng' : 'Đen');
function askPromo(color) {
  return new Promise((res) => {
    const d = document.createElement('div'); d.className = 'promo';
    d.innerHTML = '<div class="card"><b>Phong cấp thành:</b><div>' + ['q', 'r', 'b', 'n'].map((p) => `<img data-p="${p}" src="pieces/${color}${p.toUpperCase()}.svg">`).join('') + '</div></div>';
    d.onclick = (e) => { const p = e.target.dataset?.p; if (p) { d.remove(); res(p); } };
    document.body.appendChild(d);
  });
}
const gameMap = (g) => { const m = {}; for (const row of g.board()) for (const p of row) if (p) m[p.square] = p.color + p.type.toUpperCase(); return m; };
function showCheck(g) { B.unmark('bad'); if (g.inCheck()) { const k = g.board().flat().find((p) => p && p.type === 'k' && p.color === g.turn()); B.mark(k.square, 'bad'); } }
function chessMover(g, side, onMove) {
  B.setMover({
    canPick: (sq) => g.turn() === side && g.get(sq)?.color === side,
    dests: (sq) => g.moves({ square: sq, verbose: true }).map((m) => m.to),
    onMove: async (from, to) => {
      const cand = g.moves({ square: from, verbose: true }).filter((m) => m.to === to); if (!cand.length) return;
      let promo; if (cand[0].promotion) promo = await askPromo(side);
      const before = g.fen(); const m = g.move({ from, to, promotion: promo });
      B.setPosition(gameMap(g), [from, to]); B.unmark('last'); B.mark([from, to], 'last'); m.captured ? SFX.cap() : SFX.move(); showCheck(g);
      onMove(m, before);
    },
  });
}
function autoMove(g, san, then, delay = 550) {
  B.setMover(null);
  const U = typeof san === 'string' && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(san) ? { from: san.slice(0, 2), to: san.slice(2, 4), promotion: san[4] } : san;
  setTimeout(() => { const m = g.move(U); B.setPosition(gameMap(g), [m.from, m.to]); B.unmark('last'); B.mark([m.from, m.to], 'last'); m.captured ? SFX.cap() : SFX.move(); showCheck(g); then(m); }, delay);
}
// puzzle: {fen, text, solution?: [nước người, nước máy, ...], accept?: luật (cho nước đầu) hoặc mảng luật theo lượt, done?, wrong?}
function stepPuzzle(s) {
  const g = new Chess(s.fen); let ply = 0; window.__g = g;
  const preM = s.pre ? g.moves({ verbose: true }).find((x) => sameMove(x, s.pre)) : null;
  const side = preM ? (g.turn() === 'w' ? 'b' : 'w') : g.turn();
  if (s.autoFlip) B.flip(side === 'b');
  B.setPosition(gameMap(g)); showCheck(g); say(s.text + (s.meta ? `<div class="cnt">${s.meta}</div>` : '')); ctrl('');
  if (s.pid) { S.seenPuz = [...(S.seenPuz || []).slice(-3000), s.pid]; save(); }
  const rules = [].concat(s.accept || []);
  $('#under').innerHTML = `<div class="counter">Lượt đi: <b>${turnName(side)}</b> <button class="btn ghost small" id="hint">💡 Gợi ý</button></div>`;
  $('#hint').onclick = () => {
    cur.mistakes++; const want = s.solution?.[ply]; let m = null;
    if (want) m = g.moves({ verbose: true }).find((x) => sameMove(x, want));
    else if (rules[ply] === 'mate') m = mateIn1(g);
    else m = g.moves({ verbose: true }).find((x) => { const bf = g.fen(); g.move(x); const ok = accepts(rules[ply], bf, x, g, s); g.undo(); return ok; });
    if (m) { B.clearMarks(['last']); B.mark(m.from, 'hl'); setTimeout(() => B.arrows([[m.from, m.to, '#ffb400']]), 600); }
  };
  const note = () => { const k = ply; if (s.notes?.[k]) say(s.text + `<div class="note">💬 ${s.notes[k]}</div>`); };
  const played = [];
  const go = () => chessMover(g, side, (m, before) => {
    B.arrows([]); B.unmark('hl');
    const rule = rules[ply], want = s.solution?.[ply];
    const ok = g.isCheckmate() || (rule ? accepts(rule, before, m, g, s) : sameMove(m, want));
    if (!ok && s.explain) { explainWrong(m, before); return; }
    if (ok) played.push(m.lan);
    if (!ok) {
      miss(); let why = s.wrong || 'Chưa đúng rồi, thử lại nhé!';
      if (g.isStalemate()) why = 'Ối, <b>hòa pat</b> rồi! Đen không còn nước nào mà không bị chiếu. Thử nước khác!';
      else if (rule === 'mate' && g.inCheck()) why = 'Có chiếu nhưng vua đen vẫn thoát được. Tìm nước <b>chiếu hết</b>!';
      say(s.text + '<br><span class="hint">' + why + '</span>');
      setTimeout(() => { g.undo(); B.setPosition(gameMap(g)); B.unmark('last'); showCheck(g); go(); }, 900); B.setMover(null); return;
    }
    ply++; note();
    if (g.isCheckmate()) return win();
    const reply = s.solution?.[ply];
    if (reply && !g.isGameOver()) { ply++; autoMove(g, reply, (rm) => { played.push(rm.lan); note(); if (ply >= (s.solution?.length || 0)) win(); else go(); }); }
    else if (s.solution && ply < s.solution.length) go(); else win();
  });
  const startFen = () => { const t = new Chess(s.fen); if (preM) t.move(preM); return t.fen(); };
  const win = (alt) => {
    B.setMover(null); SFX.ok();
    if (s.explain) {   // giải thích vì sao đúng: diễn lại lời giải + diễn biến tiếp theo (Stockfish)
      const f0 = startFen(), sol = alt ? [...played, alt] : played;
      const a = narrate(f0, sol, 8), b = !alt && !a.mate && s.pay?.length ? narrate(a.end, s.pay, 4) : null, end = b ? b.end : a.end;
      say(`✅ <b>${alt ? 'Nước này cũng rất tốt!' : praise()}</b>${alt ? ` <span class="cnt">(trong ván thật người ta đi ${s.realFirst})</span>` : ''}<div class="why"><b>Vì sao đúng?</b><ol>${a.html}</ol>${b && b.html ? `<b>Diễn biến tiếp theo</b> <span class="cnt">(máy tính dự đoán)</span>:<ol>${b.html}</ol>` : ''}${outcome(f0, end, side, a.mate || (b && b.mate))}</div>${s.idea ? `<div class="note">💡 ${s.idea}</div>` : ''}`, 'good');
      if (s.onWin) s.onWin(); else nextBtn(); return;
    }
    say((g.isCheckmate() ? '♚ <b>Chiếu hết!</b> ' : '') + praise() + (s.done ? '<br>' + s.done : ''), 'good'); if (s.onWin) s.onWin(); else nextBtn();
  };
  // nước sai: Stockfish tìm cách đối phương trừng phạt, diễn lại trên bàn cờ rồi giải thích
  const explainWrong = async (m, before) => {
    B.setMover(null); say(`🤔 Lu lu đang phân tích nước <b>${m.san}</b>…`);
    let r; try { r = await analyse(g.fen(), { depth: 13 }); } catch { r = null; }
    const top = r && r.lines[0], mine = top ? -scoreOf(top) : (g.isCheckmate() ? 10000 : 0);
    if (top && s.best != null && mine >= 250 && mine >= s.best - 90) { s.realFirst = s.solution?.[ply]; const t = new Chess(before); const mm = t.move(m.lan); return win(mm.lan); }
    miss();
    const pv = top ? top.pv.slice(0, 4) : [];
    const a = narrate(g.fen(), pv, 4), anim = new Chess(g.fen());
    for (const [k, mv] of a.moves.entries()) { await new Promise((res) => setTimeout(res, k ? 750 : 400)); anim.move(mv.lan); B.setPosition(gameMap(anim), [mv.from, mv.to]); B.arrows([[mv.from, mv.to, mv.color === side ? '#2f6fd0' : '#e0453a']]); mv.captured ? SFX.cap() : SFX.move(); }
    say(`${s.text}<div class="why bad"><b>❌ ${m.san}?</b> – ${sayMove(m).replace(/^<b>[^<]*<\/b> – /, '')}.<br>Đối phương đáp lại:<ol>${a.html}</ol>${outcome(before, a.end, side, a.mate) || ''}<br>Đánh giá: sau nước này em <b>${evalWord(mine)}</b>${s.best != null ? `, trong khi nước đúng giúp em <b>${evalWord(s.best)}</b>` : ''}.</div>`);
    ctrl('<button class="btn orange big" id="retry">↩️ Thử lại</button><button class="btn ghost" id="sol">💡 Xem gợi ý</button>');
    const back = () => { g.load(before); B.setPosition(gameMap(g)); B.arrows([]); B.unmark('last'); showCheck(g); ctrl(''); say(s.text + (s.meta ? `<div class="cnt">${s.meta}</div>` : '')); go(); };
    $('#retry').onclick = back; $('#sol').onclick = () => { back(); $('#hint').click(); };
  };
  if (preM) { B.setMover(null); say((s.preText || 'Đối phương vừa đi…') + (s.meta ? `<div class="cnt">${s.meta}</div>` : '')); autoMove(g, preM, () => { say(s.text + (s.meta ? `<div class="cnt">${s.meta}</div>` : '')); go(); }, 700); }
  else go();
}
// gợi ý: tàn cuộc 3 quân dùng bảng tra (nước tối ưu), còn lại dùng tìm kiếm đơn giản
async function playHint(g, seen) {
  const ps = g.board().flat().filter(Boolean);
  if (ps.length === 3 && g.turn() === 'w') {
    const x = ps.find((p) => p.color === 'w' && p.type !== 'k'), wk = ps.find((p) => p.color === 'w' && p.type === 'k'), bk = ps.find((p) => p.color === 'b');
    if (x && bk && bk.type === 'k' && (x.type === 'q' || x.type === 'r')) {
      try { const T = await loadTB(x.type); const r = bestWhite(T, x.type, sqIdx(wk.square), sqIdx(x.square), sqIdx(bk.square)); if (r) return { from: sqName(r.from), to: sqName(r.to), dtm: r.dtm }; } catch {}
    }
  }
  return attackerMove(g, seen);
}
// play: chơi thế cờ với máy phòng thủ tới khi chiếu hết. {fen, text, max (số nước tối đa)}
// play: chơi thế cờ với máy. {fen, text, max, goal: 'mate'(mặc định)|'promote'|'hold', engine?: true (Stockfish thay máy phòng thủ đơn giản)}
//  promote: thắng khi phong cấp an toàn; hold: em giữ hòa đủ `max` nước (hoặc hòa pat / hết quân)
const PN = { q: 'hậu', r: 'xe', b: 'tượng', n: 'mã', p: 'tốt' };
function stepPlay(s) {
  const g = new Chess(s.fen), side = g.turn(), them = side === 'w' ? 'b' : 'w', goal = s.goal || 'mate'; let n = 0; window.__g = g;
  const seen = new Set([fenKey(g.fen())]); let busy = false;
  const draw = () => { $('#under').innerHTML = `<div class="counter">Nước đã đi: <b>${n}</b>${s.max ? ' / ' + s.max : ''} <button class="btn ghost small" id="rs">↺ Chơi lại</button> <button class="btn ghost small" id="hint">💡 Gợi ý</button></div>`; $('#rs').onclick = () => { cur.mistakes++; stepPlay(s); };
    $('#hint').onclick = async () => {
      if (g.turn() !== side || busy) return; cur.mistakes++; let m;
      if (s.engine) { busy = true; say(s.text + '<br><span class="cnt">Lu lu đang nghĩ… 🤖</span>'); m = await bestMove(g.fen(), 16); busy = false; say(s.text); }
      else m = await playHint(g, seen);
      if (m) { B.mark(m.from, 'hl'); setTimeout(() => B.arrows([[m.from, m.to, '#ffb400']]), 400); if (m.dtm) say(s.text + `<br><span class="cnt">Lu lu tính: đi đúng thì chiếu hết sau <b>${m.dtm / 2 + 1}</b> nước nữa.</span>`); }
    }; };
  B.setPosition(gameMap(g)); B.clearMarks(); B.arrows([]); showCheck(g); say(s.text); ctrl(''); draw();
  const fail = (msg) => { miss(); B.setMover(null); say(msg + '<br><span class="hint">Thử lại nhé!</span>', 'bad'); ctrl('<button class="btn orange big" id="again">↺ Chơi lại</button><button class="btn ghost" id="skip">Bỏ qua</button>'); $('#again').onclick = () => stepPlay(s); $('#skip').onclick = () => { cur.mistakes += 2; next(); }; };
  const win = (msg) => { B.setMover(null); SFX.win(); say(msg + ' ' + praise() + (s.done ? '<br>' + s.done : ''), 'good'); nextBtn(); };
  const mine = (t) => g.board().flat().filter((p) => p && p.color === side && p.type === t).length;
  const afterMine = (m) => {   // trả về true nếu đã kết thúc
    if (g.isCheckmate()) { win(`♚ <b>Chiếu hết</b> sau ${n} nước!`); return true; }
    if (goal === 'promote' && m.promotion && (!g.isAttacked(m.to, them) || g.isAttacked(m.to, side))) { win(`👑 <b>Phong cấp</b> thành công sau ${n} nước!`); return true; }
    if (goal === 'promote' && g.board().flat().filter((p) => p && p.color === them).length === 1 && (mine('q') || mine('r'))) { win('🏆 Bên kia chỉ còn trơ vua – em thắng chắc rồi!'); return true; }
    if (g.isStalemate()) { if (goal === 'hold') win('🤝 <b>Hòa pat</b> – em giữ hòa thành công!'); else fail('Ối, <b>hòa pat</b>! Bên kia không còn nước đi nhưng không bị chiếu.'); return true; }
    if (g.isInsufficientMaterial()) { if (goal === 'hold') win('🤝 Hết quân để thắng – <b>hòa</b>!'); else fail('Ván cờ <b>hòa</b> rồi – không còn đủ quân.'); return true; }
    if (s.max && n >= s.max) { if (goal === 'hold') win(`🛡️ Em đã giữ vững ${n} nước – <b>hòa</b>!`); else fail(`Đã đi ${n} nước mà chưa ${goal === 'promote' ? 'phong cấp' : 'chiếu hết'} được.`); return true; }
    return false;
  };
  const go = () => chessMover(g, side, async (m) => {
    n++; draw(); B.arrows([]); B.unmark('hl'); seen.add(fenKey(g.fen()));
    if (afterMine(m)) return;
    B.setMover(null); busy = true;
    const t0 = Date.now(); let r;
    if (s.engine) { const b = await bestMove(g.fen(), 16); r = g.move({ from: b.from, to: b.to, promotion: b.promotion }); }
    else r = g.move(defenderMove(g));
    await new Promise((res) => setTimeout(res, Math.max(0, 450 - (Date.now() - t0)))); busy = false;
    B.setPosition(gameMap(g), [r.from, r.to]); B.unmark('last'); B.mark([r.from, r.to], 'last'); r.captured ? SFX.cap() : SFX.move(); showCheck(g);
    if (g.isCheckmate()) return fail('Em bị <b>chiếu hết</b> rồi!');
    if (goal === 'hold' && r.promotion) return fail(`Bên kia <b>phong cấp</b> được rồi!`);
    if (r.captured && goal === 'mate') return fail(`Bên kia ăn mất ${PN[r.captured]} của em rồi! Nhớ giữ quân được bảo vệ.`);
    if (goal === 'promote' && !mine('p') && !mine('q') && !g.moves({ verbose: true }).some((x) => x.to === r.to)) return fail('Hết tốt rồi – không còn gì để phong cấp!');
    if (g.isInsufficientMaterial()) { if (goal === 'hold') return win('🤝 <b>Hòa</b>!'); return fail('Không còn đủ quân để thắng.'); }
    if (g.isStalemate()) { if (goal === 'hold') return win('🤝 <b>Hòa pat</b>!'); return fail('Hòa pat rồi.'); }
    seen.add(fenKey(g.fen())); go();
  });
  go();
}
// replay: xem lại ván cờ từng nước. {fen?, moves: [SAN], notes?: {chỉ số nước: lời bình}, text}
function stepReplay(s) {
  const g = new Chess(s.fen || undefined), hist = [g.fen()]; for (const mv of s.moves) { g.move(mv); hist.push(g.fen()); }
  let k = 0; const ms = new Chess(s.fen || undefined); const sans = s.moves;
  const show = (anim) => {
    const gg = new Chess(hist[k]); B.setPosition(gameMap(gg), anim); B.unmark('last'); showCheck(gg);
    if (k > 0) { const t = new Chess(hist[k - 1]); const m = t.move(sans[k - 1]); B.mark([m.from, m.to], 'last'); if (!anim) {} }
    const startNo = s.fen ? +s.fen.split(' ')[5] : 1, startBlack = s.fen && s.fen.split(' ')[1] === 'b';
    let html = '<div class="pgn">'; sans.forEach((x, i) => { const pi = i + (startBlack ? 1 : 0); if (pi % 2 === 0) html += `<span class="no">${startNo + pi / 2}.</span>`; else if (i === 0) html += `<span class="no">${startNo}...</span>`; html += `<span class="mv ${i === k - 1 ? 'on' : ''}">${x}</span> `; }); html += '</div>';
    const note = s.notes?.[k]; say((note || s.text) + html);
    ctrl(`<button class="btn ghost big" id="pv" ${k === 0 ? 'disabled' : ''}>◀</button><button class="btn orange big" id="nv" ${k === sans.length ? 'disabled' : ''}>▶ Nước tiếp</button>${k === sans.length ? '<button class="btn green big" id="nx">Tiếp →</button>' : ''}`);
    $('#pv').onclick = () => { k--; show(); }; $('#nv').onclick = () => { k++; const t = new Chess(hist[k - 1]); const m = t.move(sans[k - 1]); m.captured ? SFX.cap() : SFX.move(); show([m.from, m.to]); };
    if ($('#nx')) $('#nx').onclick = next;
  };
  show();
}

function finish() {
  const m = cur.mistakes, st = m === 0 ? 3 : m <= 3 ? 2 : 1, l = cur.l;
  const wasDone = !!S.done[l.id]; S.done[l.id] = Math.max(S.done[l.id] || 0, st); S.lessonLog ||= {}; S.lessonLog[l.id] = { mist: m, tries: (S.lessonLog[l.id]?.tries || 0) + 1, at: today() }; save(); header(); SFX.win(); confetti();
  const ls = chLessons(l.ch), nx = ls[ls.indexOf(l) + 1], chFinished = chDone(l.ch);
  const nextCh = CHAPTERS.find((c) => c.n > l.ch && chLessons(c.n).length);
  B.setMover(null); B.onClick(null);
  say(`<b>Hoàn thành bài "${l.title}"!</b><div class="bigstars">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${m ? `Số lần sai: ${m}. Học lại để được 3 sao nhé!` : 'Không sai lần nào – siêu quá!'}${chFinished && !wasDone && !nx ? `<br>🏅 Em đã xong <b>Chương ${l.ch}</b>!` : ''}`, 'good');
  ctrl(`${nx ? `<a class="btn green big" href="#/l/${nx.id}">Bài tiếp: ${nx.title} →</a>` : nextCh && chFinished ? `<a class="btn green big" href="#/c/${nextCh.n}">Chương ${nextCh.n}: ${nextCh.title} →</a>` : ''}<a class="btn ghost" href="#/l/${l.id}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')))">↺ Học lại</a><a class="btn ghost" href="#/c/${l.ch}">Danh sách bài</a>`);
}
// ── đố mỗi ngày & luyện theo chủ đề (kho lichess) ──
function puzzleRating() { return S.prating ?? 500; }
function ratePuzzles(c, steps) {
  let P = puzzleRating(), solved = 0;
  steps.forEach((st, i) => { const R = +(st.meta || '').split('độ khó ')[1] || 800, sc = (c.log[i] || 0) === 0 ? 1 : 0; solved += sc; const E = 1 / (1 + 10 ** ((R - P) / 400)); P += 32 * (sc - E); });
  S.prating = Math.round(Math.max(300, P)); S.puzOk = (S.puzOk || 0) + solved; S.prHist = [...(S.prHist || []).slice(-60), S.prating]; return solved;
}
async function dailyPage() {
  header(); await loadPuzzles();
  const d = today();
  if (!S.daily || S.daily.date !== d) {
    const P = puzzleRating(), seen = new Set(S.seenPuz || []), all = [];
    for (const [t, arr] of Object.entries(PUZ)) for (const p of arr) all.push([...p, t]);
    let pool = all.filter((p) => p[3] >= P - 200 && p[3] <= P + 250 && !seen.has(p[0]));
    if (pool.length < 5) pool = all.filter((p) => !seen.has(p[0]));
    const pick = []; const ids = new Set(); while (pick.length < 5 && pool.length) { const p = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; if (!ids.has(p[0])) { ids.add(p[0]); pick.push(p); } }
    pick.sort((a, b) => a[3] - b[3]);
    S.daily = { date: d, list: pick, done: false }; save();
  }
  if (S.daily.done) {
    main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>🧩 Đố mỗi ngày</h1><div class="card"><p>✅ Hôm nay em đã giải xong 5 bài (đúng ngay lần đầu: <b>${S.daily.solved}/5</b>).</p><p>Điểm giải đố của em: <b>${puzzleRating()}</b> · Chuỗi ngày giải đố: 🔥 <b>${S.dailyStreak || 1}</b></p><p>Mai quay lại nhé! Muốn luyện thêm thì chọn chủ đề bên dưới.</p></div>${trainGrid()}`;
    return;
  }
  const l = { id: 'daily', ch: 0, title: 'Đố mỗi ngày', icon: '🧩', steps: S.daily.list.map((p) => puzzleStep(p)) };
  runLesson(l, { back: '#/', onFinish: (c) => {
    const solved = ratePuzzles(c, l.steps), y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    S.dailyCount = (S.dailyCount || 0) + 1;
    S.dailyStreak = S.lastDaily === y ? (S.dailyStreak || 0) + 1 : 1; S.lastDaily = today();
    Object.assign(S.daily, { done: true, solved }); save(); header(); SFX.win(); confetti(); B.setMover(null);
    say(`<b>Xong 5 bài đố hôm nay!</b><br>Đúng ngay lần đầu: <b>${solved}/5</b><br>Điểm giải đố: <b>${puzzleRating()}</b> · Chuỗi ngày: 🔥 ${S.dailyStreak}`, 'good');
    ctrl('<a class="btn green big" href="#/train">🎯 Luyện thêm theo chủ đề</a><a class="btn ghost" href="#/">Về bản đồ</a>');
  } });
}
function trainGrid() {
  const T = ['mateIn1', 'hangingPiece', 'fork', 'pin', 'skewer', 'discoveredAttack', 'doubleCheck', 'trappedPiece', 'backRankMate', 'mateIn2', 'smotheredMate', 'opening', 'defensiveMove', 'mix'];
  const T2 = ['greekGift', 'kingsideAttack', 'attackingF2F7', 'exposedKing', 'deflection', 'attraction', 'capturingDefender', 'clearance', 'interference', 'intermezzo', 'xRayAttack', 'quietMove', 'zugzwang', 'promotion', 'advancedPawn', 'pawnEndgame', 'rookEndgame', 'queenEndgame'];
  const card = (t) => `<a class="card lesson" href="#/train/${t}"><h3>${THEME_VI[t]}</h3><div class="st">${(S.trainBest || {})[t] ? '🏆 kỷ lục ' + S.trainBest[t] + '/10' : '10 bài'}</div></a>`;
  return `<h2>🎯 Luyện theo chủ đề</h2><div class="grid">${T.map(card).join('')}</div><h2>🔥 Chủ đề nâng cao</h2><div class="grid">${T2.map(card).join('')}</div>`;
}
async function trainPage(theme) {
  header(); await loadPuzzles();
  if (!theme || !PUZ[theme]) { main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>🎯 Luyện đố</h1><p>Điểm giải đố của em: <b>${puzzleRating()}</b></p>${trainGrid()}`; return; }
  const P = puzzleRating(), seen = new Set(S.seenPuz || []);
  let pool = PUZ[theme].filter((p) => p[3] <= P + 300 && !seen.has(p[0])); if (pool.length < 10) pool = PUZ[theme].filter((p) => !seen.has(p[0])); if (pool.length < 10) pool = [...PUZ[theme]];
  const pick = []; while (pick.length < 10 && pool.length) pick.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  pick.sort((a, b) => a[3] - b[3]);
  const l = { id: 'train', ch: 0, title: THEME_VI[theme], icon: '🎯', steps: pick.map((p) => puzzleStep([...p, theme])) };
  runLesson(l, { back: '#/train', onFinish: (c) => {
    const solved = ratePuzzles(c, l.steps); S.trainBest ||= {}; S.trainBest[theme] = Math.max(S.trainBest[theme] || 0, solved); save(); header(); SFX.win(); confetti(); B.setMover(null);
    say(`<b>Xong 10 bài "${THEME_VI[theme]}"!</b><br>Đúng ngay lần đầu: <b>${solved}/10</b><br>Điểm giải đố: <b>${puzzleRating()}</b>`, 'good');
    ctrl(`<a class="btn green big" href="#/train/${theme}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')))">↺ 10 bài nữa</a><a class="btn ghost" href="#/train">Chủ đề khác</a>`);
  } });
}
// ── thi lấy đai: 10 bài đố, đúng ngay lần đầu ≥ 8 bài là đậu ──
const BELT = { 1: { name: 'Đai vàng', icon: '🟨' }, 2: { name: 'Đai xanh', icon: '🟦' }, 3: { name: 'Đai đen', icon: '⬛' } };
const EXAM = {
  1: [['mateIn1', 5, 900], ['hangingPiece', 5, 900]],
  2: [['fork', 2, 1200], ['pin', 2, 1200], ['skewer', 1, 1300], ['discoveredAttack', 1, 1300], ['backRankMate', 2, 1200], ['mateIn2', 2, 1300]],
  3: [['deflection', 2, 1700], ['attraction', 1, 1700], ['kingsideAttack', 2, 1600], ['intermezzo', 1, 1800], ['quietMove', 1, 1700], ['rookEndgame', 1, 1700], ['pawnEndgame', 1, 1600], ['mateIn2', 1, 1500]],
};
const levelDone = (lv) => CHAPTERS.filter((c) => c.lv === lv && chLessons(c.n).length).every((c) => chDone(c.n));
async function examPage(lv) {
  header(); lv = +lv; if (!EXAM[lv]) return (location.hash = '#/');
  if (!levelDone(lv)) { main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><div class="card">🔒 Học xong tất cả các chương của cấp ${lv} rồi mới thi lấy ${BELT[lv].name} nhé!</div>`; return; }
  await loadPuzzles();
  const steps = []; for (const [t, n, mx] of EXAM[lv]) for (const p of pickPuzzles(t, n, mx)) steps.push(puzzleStep(p, `🥋 Thi ${BELT[lv].name} – tìm nước hay nhất!`));
  for (let i = steps.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [steps[i], steps[j]] = [steps[j], steps[i]]; }
  steps.forEach((s) => (s.meta = s.meta.replace(/🧩 [^·]*· /, '🧩 ')));   // không lộ chủ đề
  const l = { id: 'exam' + lv, ch: 0, title: 'Thi ' + BELT[lv].name, icon: '🥋', steps };
  runLesson(l, { back: '#/', onFinish: (c) => {
    const ok = steps.filter((_, i) => (c.log[i] || 0) === 0).length, pass = ok >= 8; B.setMover(null);
    if (pass) { S.belts = { ...(S.belts || {}), [lv]: today() }; save(); header(); SFX.win(); confetti(); }
    say(pass ? `🥋 <b>Chúc mừng! Em đã đạt ${BELT[lv].icon} ${BELT[lv].name}!</b><br>Đúng ngay lần đầu ${ok}/10 bài.` : `Đúng ngay lần đầu <b>${ok}/10</b> bài – cần 8 bài để đạt ${BELT[lv].name}. Ôn lại rồi thi lần nữa nhé!`, pass ? 'good' : 'bad');
    ctrl(pass ? '<a class="btn green big" href="#/">Về bản đồ</a>' : `<a class="btn orange big" href="#/exam/${lv}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')))">↺ Thi lại</a><a class="btn ghost" href="#/train">🎯 Luyện thêm</a>`);
  } });
}
// ── thư viện khai cuộc (mở tự do, không cần học xong chương trước) ──
function openingsList() {
  header(); S.opDone ||= {};
  main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>📚 Thư viện khai cuộc</h1>
  <p>Mỗi khai cuộc: <b>ý tưởng</b> → xem <b>phương án chính</b> có lời bình → <b>tự đi lại</b> → các <b>lỗi sai kinh điển</b>: xem lỗi dẫn tới hậu quả gì, rồi tự tìm nước trừng phạt. Nên học xong chương 8–9 trước.</p>
  ${OP_GROUPS.map((g) => `<h2>${g.icon} ${g.name}</h2><div class="grid">${OPENINGS.filter((o) => o.group === g.id).map((o) => { const st = S.opDone[o.id] || 0; return `<a class="card lesson" href="#/op/${o.id}"><div class="em">${o.icon}</div><h3>${o.title}</h3><div class="st">❌ ${o.nMist} lỗi sai phân tích</div><div class="stars">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div></a>`; }).join('')}</div>`).join('')}`;
}
function openingPage(id) {
  header(); const o = openingById(id); if (!o) return (location.hash = '#/op');
  runLesson(o, { back: '#/op', onFinish: (c) => {
    const m = c.mistakes, st = m === 0 ? 3 : m <= 3 ? 2 : 1; S.opDone ||= {}; S.opDone[id] = Math.max(S.opDone[id] || 0, st); save(); header(); SFX.win(); confetti(); B.setMover(null);
    const i = OPENINGS.indexOf(o), nx = OPENINGS[i + 1];
    say(`<b>Xong "${o.title}"!</b><div class="bigstars">${'★'.repeat(st)}<span class="off">${'★'.repeat(3 - st)}</span></div>${m ? 'Số lần sai: ' + m : 'Không sai lần nào!'}`, 'good');
    ctrl(`${nx ? `<a class="btn green big" href="#/op/${nx.id}">Tiếp: ${nx.title} →</a>` : ''}<a class="btn ghost" href="#/op">📚 Thư viện</a>`);
  } });
}
// ── bỏ qua bài dễ: kiểm tra vượt chương & kiểm tra xếp lớp ──
const TESTABLE = ['puzzle', 'stars', 'moves', 'quiz', 'click', 'lpuz'];
function sampleChapter(n, k) {   // lấy k bước tương tác rải đều các bài trong chương (ưu tiên bài thực hành)
  const pool = [];
  for (const l of chLessons(n)) { const st = l.steps.filter((s) => TESTABLE.includes(s.t) && !s.place); const hard = st.filter((s) => s.t !== 'quiz'); const use = hard.length ? hard : st; if (use.length) pool.push(use); }
  const out = []; let r = 0;
  while (out.length < k && pool.some((p) => p.length)) { const p = pool[r++ % pool.length]; if (p.length) out.push(p.splice(Math.floor(Math.random() * p.length), 1)[0]); }
  return out;
}
async function expandSteps(steps) { const out = []; for (const s of steps) { if (s.t !== 'lpuz') { out.push(s); continue; } await loadPuzzles(); for (const p of pickPuzzles(s.theme, 1, s.maxR)) out.push(puzzleStep(p, s.text)); } return out; }
const okCount = (c, steps) => steps.filter((_, i) => (c.log[i] || 0) === 0).length;
const skipLessons = (pred) => { S.skip ||= {}; for (const l of LESSONS) if (pred(l) && !S.done[l.id]) S.skip[l.id] = today(); save(); };
async function skipPage(n) {
  header(); n = +n; const c = CHAPTERS.find((x) => x.n === n);
  const prevOk = CHAPTERS.filter((x) => x.n < n && chLessons(x.n).length).every((x) => chDone(x.n) || x.n === n);
  if (!c || !chLessons(n).length) return (location.hash = '#/');
  if (!chUnlocked(n) && !prevOk) { main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><div class="card">Chương này còn xa. Hãy làm <a href="#/place">🚀 kiểm tra xếp lớp</a> nhé!</div>`; return; }
  const steps = await expandSteps(sampleChapter(n, 6));
  const l = { id: 'skip' + n, ch: 0, title: 'Kiểm tra chương ' + n, icon: '⏭️', steps: steps.map((s) => ({ ...s, text: '⏭️ <small>Kiểm tra bỏ qua chương ' + n + '</small><br>' + s.text })) };
  const need = Math.max(1, steps.length - 1);
  runLesson(l, { back: '#/', onFinish: (cc) => {
    const ok = okCount(cc, steps); B.setMover(null);
    if (ok >= need) { skipLessons((x) => x.ch === n); header(); SFX.win(); confetti(); say(`⏭️ <b>Đạt!</b> Đúng ngay lần đầu ${ok}/${steps.length}. Chương ${n} đã được bỏ qua – em vẫn có thể vào học lại bất cứ lúc nào.`, 'good'); const nx = CHAPTERS.find((x) => x.n > n && chLessons(x.n).length); ctrl(`${nx ? `<a class="btn green big" href="#/c/${nx.n}">Chương ${nx.n}: ${nx.title} →</a>` : ''}<a class="btn ghost" href="#/">Về bản đồ</a>`); }
    else { say(`Đúng ngay lần đầu ${ok}/${steps.length} – cần ${need} để bỏ qua. Học chương này cho chắc nhé, cũng nhanh thôi! 💪`, 'bad'); ctrl(`<a class="btn green big" href="#/c/${n}">Học chương ${n}</a><a class="btn ghost" href="#/skip/${n}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')))">↺ Kiểm tra lại</a>`); }
  } });
}
async function placePage() {
  header(); await loadPuzzles();
  const lvChapters = (lv) => CHAPTERS.filter((c) => c.lv === lv && chLessons(c.n).length).map((c) => c.n);
  const partA = await expandSteps([...[2, 3, 4, 5, 6].flatMap((n) => sampleChapter(n, 1)), { t: 'lpuz', theme: 'mateIn1', maxR: 900 }]);
  const partB = await expandSteps([...['fork', 'pin', 'backRankMate', 'mateIn2', 'discoveredAttack'].map((t) => ({ t: 'lpuz', theme: t, maxR: 1250 })), ...sampleChapter(12, 1)]);
  const run = (steps, part, done) => runLesson({ id: 'place' + part, ch: 0, title: 'Kiểm tra xếp lớp', icon: '🚀', steps: steps.map((s) => ({ ...s, text: `🚀 <small>Xếp lớp – phần ${part}/2</small><br>` + s.text })) }, { back: '#/', onFinish: (c) => done(okCount(c, steps), steps.length) });
  const result = (lv, msg) => { B.setMover(null); header(); const first = CHAPTERS.find((c) => chLessons(c.n).length && !chDone(c.n)); say(msg + (first ? `<br>Em bắt đầu từ <b>Chương ${first.n}: ${first.title}</b>.` : ''), 'good'); ctrl(`${first ? `<a class="btn green big" href="#/c/${first.n}">Bắt đầu học →</a>` : ''}<a class="btn ghost" href="#/">Về bản đồ</a>`); };
  run(partA, 1, (ok, tot) => {
    if (ok < tot - 1) return result(0, `Phần 1: đúng ${ok}/${tot}. Em nên học từ <b>Cấp 1</b> – các bài đầu sẽ đi nhanh thôi! (Chương nào đã biết, em có thể bấm ⏭️ kiểm tra bỏ qua chương.)`);
    skipLessons((l) => lvChapters(1).includes(l.ch)); SFX.ok();
    say(`✅ Phần 1 đạt (${ok}/${tot}) – em được bỏ qua <b>Cấp 1</b>! Thử phần 2 (trung cấp) nhé.`, 'good');
    ctrl('<button class="btn green big" id="p2">Làm phần 2 →</button><a class="btn ghost" href="#/">Dừng ở đây</a>');
    $('#p2').onclick = () => run(partB, 2, (ok2, tot2) => {
      if (ok2 < tot2 - 1) return result(2, `Phần 2: đúng ${ok2}/${tot2}. Em bắt đầu ở <b>Cấp 2 – Trung cấp</b>.`);
      skipLessons((l) => lvChapters(2).includes(l.ch)); SFX.win(); confetti();
      result(3, `🏆 Phần 2 đạt (${ok2}/${tot2})! Em được bỏ qua cả Cấp 1 và Cấp 2, bắt đầu ở <b>Cấp 3 – Nâng cao</b>. Nhớ thử thi lấy đai nhé!`);
    });
  });
}
// ── 🧠 Phòng luyện trung cuộc: thế cờ thật + Stockfish phân tích nước đúng/sai ──
const MID_CATS = [
  { id: 'attack', icon: '🔥', name: 'Tấn công vua & thí quân', tip: 'Trước khi tấn công vua: <b>đếm</b> số quân mình tấn công và số quân đối phương phòng thủ. Tìm cách <b>mở cột</b> trước vua, dám <b>thí quân</b> để phá lớp tốt che vua – nhưng phải tính các nước chiếu tiếp theo.' },
  { id: 'combo', icon: '🧩', name: 'Đòn phối hợp', tip: 'Tìm "điểm yếu" của đối phương: quân <b>không được bảo vệ</b>, vua và hậu <b>thẳng hàng</b>, quân phòng thủ phải canh <b>2 việc cùng lúc</b>. Xét nước chiếu, ăn, dọa trước.' },
  { id: 'quiet', icon: '🤫', name: 'Nước lặng & nước trung gian', tip: 'Nước mạnh nhất đôi khi <b>không chiếu, không ăn</b> – mà tạo ra mối đe dọa không đỡ nổi, hoặc chen một nước mạnh hơn trước khi ăn lại.' },
  { id: 'defense', icon: '🛡️', name: 'Phòng thủ & cứu nguy', tip: 'Đối phương đang dọa! Đừng hoảng: tìm <b>tất cả</b> mối đe dọa, rồi chọn nước đỡ được hết. Nhiều khi <b>phản công</b> (chiếu, dọa quân lớn) là cách phòng thủ tốt nhất.' },
  { id: 'trap', icon: '🪤', name: 'Bắt quân & quân mắc kẹt', tip: 'Quân đối phương còn ít đường chạy? Chặn nốt đường lui rồi <b>vây bắt</b>. Quân không ai bảo vệ? Kiểm tra kỹ rồi <b>ăn</b>.' },
  { id: 'opening', g: 'Khai cuộc', icon: '🚀', name: 'Đòn ở khai cuộc', tip: 'Ở khai cuộc, đối phương hay để quân <b>không được bảo vệ</b>, vua còn ở giữa, ô f7/f2 yếu. Trừng phạt ngay những nước ra quân cẩu thả!' },
  { id: 'mate2', g: 'Chiếu hết', icon: '🎯', name: 'Chiếu hết 2 nước', tip: 'Nước đầu thường là <b>chiếu</b> hoặc <b>thí quân</b> để kéo vua ra hay phá lớp che chắn. Tưởng tượng trước: đối phương đáp gì?' },
  { id: 'mate3', g: 'Chiếu hết', icon: '👑', name: 'Chiếu hết 3 nước', tip: 'Tính 3 nước: dùng các nước <b>chiếu liên tục</b> để đối phương không kịp thở. Mỗi nước hỏi: vua đối phương còn ô nào?' },
  { id: 'pawnEnd', g: 'Tàn cuộc', icon: '♟️', name: 'Tàn cuộc tốt', tip: 'Nhớ: <b>ô vuông</b> của tốt, <b>đối vua</b>, vua đi trước tốt, đột phá tạo tốt thông. Đếm nước thật kỹ!' },
  { id: 'rookEnd', g: 'Tàn cuộc', icon: '🏰', name: 'Tàn cuộc xe', tip: 'Xe hoạt động hơn xe bị động. Xe đứng <b>sau</b> tốt thông, cắt vua đối phương, chiếu từ xa.' },
  { id: 'queenEnd', g: 'Tàn cuộc', icon: '♛', name: 'Tàn cuộc hậu', tip: 'Hậu chiếu liên tục rất nguy hiểm – coi chừng <b>chiếu mãi</b> và các đòn chĩa của hậu.' },
  { id: 'minorEnd', g: 'Tàn cuộc', icon: '🐴', name: 'Tàn cuộc tượng & mã', tip: 'Mã giỏi ở thế cờ đóng, tượng giỏi ở thế cờ mở. Vua phải tham chiến; tốt thông ở xa rất mạnh.' },
];
MID_CATS.forEach((c) => (c.g ||= 'Trung cuộc'));
let MID = null;
async function loadMid() { if (!MID) MID = await (await fetch('mid.json')).json(); return MID; }
async function midList() {
  header(); await loadMid(); S.midOk ||= {};
  const tot = MID.filter((x) => S.midOk[x[0]]).length;
  main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>🧠 Phòng luyện tập</h1>
  <p>${MID.length} thế cờ lấy từ ván cờ thật. Mỗi nước em đi, <b>Lu lu phân tích bằng máy Stockfish</b>: đi sai thì xem đối phương trừng phạt thế nào và mất bao nhiêu; đi đúng thì xem vì sao đúng và diễn biến tiếp theo. Đã giải đúng: <b>${tot}/${MID.length}</b>.</p>
  ${['Khai cuộc', 'Trung cuộc', 'Chiếu hết', 'Tàn cuộc'].map((grp) => `<h2>${grp}</h2><div class="grid">${MID_CATS.filter((c) => c.g === grp).map((c) => { const all = MID.filter((x) => x[4] === c.id), ok = all.filter((x) => S.midOk[x[0]]).length, rs = all.map((x) => x[3]); return all.length ? `<a class="card lesson" href="#/mid/${c.id}"><div class="em">${c.icon}</div><h3>${c.name}</h3><div class="prog"><i style="width:${(ok / all.length) * 100}%"></i></div><div class="st">${ok}/${all.length} thế · độ khó ${Math.min(...rs)}–${Math.max(...rs)}</div></a>` : ''; }).join('')}</div>`).join('')}`;
}
async function midSession(cat) {
  header(); await loadMid(); S.midOk ||= {}; const c = MID_CATS.find((x) => x.id === cat); if (!c) return (location.hash = '#/mid');
  const all = MID.filter((x) => x[4] === cat), fresh = all.filter((x) => !S.midOk[x[0]]), src = fresh.length >= 6 ? fresh : all;
  const pick = []; const pool = [...src]; while (pick.length < 6 && pool.length) pick.push(pool.splice(Math.floor(Math.random() * Math.min(pool.length, 12)), 1)[0]);
  pick.sort((a, b) => a[3] - b[3]);
  const steps = [{ t: 'info', text: `${c.icon} <b>${c.name}</b><br>${c.tip}<br><br>Có <b>${pick.length} thế cờ</b>. Đi sai cũng không sao – Lu lu sẽ cho em xem vì sao sai rồi thử lại.`, fen: pick[0][1] },
    ...pick.map(([id, fen, moves, r, , best, pay]) => { const mv = moves.split(' '); return { t: 'puzzle', fen, pre: mv[0], solution: mv.slice(1), text: 'Tìm nước <b>hay nhất</b>!', autoFlip: true, explain: true, best, pay: pay ? pay.split(' ') : [], meta: `🧠 ${c.name} · độ khó ${r}`, mid: id }; })];
  const l = { id: 'mid-' + cat, ch: 0, title: c.name, icon: c.icon, steps };
  runLesson(l, { back: '#/mid', onFinish: (cc) => {
    let ok = 0; steps.forEach((s, i) => { if (s.mid && (cc.log[i] || 0) === 0) { ok++; S.midOk[s.mid] = today(); } });
    S.puzOk = (S.puzOk || 0) + ok; save(); header(); SFX.win(); confetti(); B.setMover(null);
    say(`<b>Xong buổi luyện "${c.name}"!</b><br>Giải đúng ngay lần đầu: <b>${ok}/${pick.length}</b> thế.`, 'good');
    ctrl(`<a class="btn green big" href="#/mid/${cat}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')))">↺ Luyện tiếp</a><a class="btn ghost" href="#/mid">🧠 Chủ đề khác</a>`);
  } });
}
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti';
  for (let i = 0; i < 60; i++) { const p = document.createElement('i'); p.style.left = Math.random() * 100 + 'vw'; p.style.background = `hsl(${Math.random() * 360},90%,60%)`; p.style.animationDelay = Math.random() * 0.6 + 's'; p.style.animationDuration = 1.6 + Math.random() * 1.4 + 's'; c.appendChild(p); }
  document.body.appendChild(c); setTimeout(() => c.remove(), 3600);
}

// ── thành tích + sao lưu ──
function mePage() {
  header(); const all = LESSONS.length, dn = Object.keys(S.done).length;
  const badges = CHAPTERS.filter((c) => chLessons(c.n).length).map((c) => `<div class="badge ${chDone(c.n) ? 'got' : ''}"><div class="em">${c.icon}</div>${c.title}</div>`).join('');
  main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>🏆 Thành tích của ${esc(S.name || 'em')}</h1>
  <div class="grid stats"><div class="card"><div class="em">⭐</div><b>${totalStars()}</b> sao</div><div class="card"><div class="em">📚</div><b>${dn}/${all}</b> bài đã học</div><div class="card"><div class="em">🔥</div><b>${streak()}</b> ngày liên tiếp</div><div class="card"><div class="em">⏱️</div>Kỷ lục tìm ô: <b>${S.best.find1 || 0}</b> (có chữ) · <b>${S.best.find0 || 0}</b> (không chữ)</div></div>
  <h2>Đai</h2><div class="badges">${[1, 2, 3].map((k) => `<div class="badge ${(S.belts || {})[k] ? 'got' : ''}"><div class="em">${BELT[k].icon}</div>${BELT[k].name}</div>`).join('')}</div>
  <h2>Huy hiệu chương</h2><div class="badges">${badges}</div>
  <p><a class="btn" href="#/gift">🎁 Đổi quà</a> <a class="btn ghost" href="#/parent">👨‍👩‍👧 Trang phụ huynh</a></p>
  <h2>Cài đặt</h2><div class="card"><label><input type="checkbox" id="snd" ${S.sound ? 'checked' : ''}> Âm thanh</label> &nbsp; <button class="btn ghost" id="rn">✏️ Đổi tên</button>
  <p>Tiến độ lưu trong trình duyệt này. Sao lưu ra file để chuyển sang máy khác:</p><button class="btn" id="bk">💾 Sao lưu</button> <label class="btn ghost">📂 Khôi phục<input type="file" id="rsf" accept=".json" hidden></label></div>`;
  $('#snd').onchange = (e) => { S.sound = e.target.checked; save(); };
  $('#rn').onclick = () => { const n = prompt('Tên của em:', S.name); if (n) { S.name = n.trim().slice(0, 30); save(); mePage(); } };
  $('#bk').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'lulu-chess', at: new Date().toISOString(), data: S })], { type: 'application/json' })); a.download = `co-vua-lulu-${S.name || 'em'}-${today()}.json`; a.click(); };
  $('#rsf').onchange = async (e) => { try { const o = JSON.parse(await e.target.files[0].text()); if (o.app !== 'lulu-chess') throw 0; Object.assign(S, o.data); save(); alert('Đã khôi phục!'); mePage(); } catch { alert('File không đúng.'); } };
}

route();
