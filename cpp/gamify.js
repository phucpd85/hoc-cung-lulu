// Hệ thống điểm & động lực: điểm kinh nghiệm (XP), cấp độ, 1–3 sao mỗi bài, chuỗi ngày học, mục tiêu hằng ngày,
// huy hiệu, pháo giấy chúc mừng, trang "Thành tích" và giấy khen in được. Lưu trong localStorage (không cần tài khoản).
(function () {
  'use strict';
  const KEY = 'cppkids_game';
  const today = () => new Date().toLocaleDateString('sv');            // YYYY-MM-DD theo giờ máy
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  let S = Object.assign({ name: '', avatar: '🦊', xp: 0, ex: {}, days: {}, badges: {}, debugSteps: 0, goal: 3, streak: 0, lastDay: null, best: 0, redeems: [], pin: '' }, load());
  // chuyển dữ liệu "đã giải" cũ (trước khi có hệ thống điểm) thành 1 sao
  try { const old = JSON.parse(localStorage.getItem('cppkids_solved') || '{}'); for (const id of Object.keys(old)) if (!S.ex[id]) S.ex[id] = { attempts: 1, stars: 1, solvedAt: today(), xp: 10 }; } catch {}
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  const LEVELS = [[0, 'Tập sự', '🐣'], [60, 'Lập trình viên nhí', '🌱'], [160, 'Thợ code', '🔧'], [320, 'Hiệp sĩ vòng lặp', '🛡️'],
    [520, 'Phù thủy rẽ nhánh', '🧙'], [780, 'Bậc thầy thuật toán', '🧠'], [1100, 'Siêu lập trình viên', '🚀'], [1500, 'Huyền thoại C++', '👑']];
  function level(xp = S.xp) {
    let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
    const [from, name, icon] = LEVELS[i], to = LEVELS[i + 1] ? LEVELS[i + 1][0] : null;
    return { n: i + 1, name, icon, from, to, pct: to ? (xp - from) / (to - from) : 1 };
  }
  // ── đổi quà: S.xp là tổng điểm đã kiếm (giữ nguyên để không tụt cấp); đổi quà chỉ trừ vào "điểm còn lại" ──
  const spent = () => S.redeems.reduce((a, r) => a + r.pts, 0);
  const remain = () => Math.max(0, S.xp - spent());
  const allEx = () => LESSONS.flatMap((l, li) => l.exercises.map((e) => ({ ...e, lesson: l, li })));
  const solvedIds = () => Object.keys(S.ex).filter((k) => S.ex[k].stars > 0);
  const lessonDone = (l) => l.exercises.length && l.exercises.every((e) => S.ex[e.id] && S.ex[e.id].stars > 0);

  // ── huy hiệu ──
  const loopIds = ['for', 'while', 'dowhile'];
  const BADGES = [
    ['first', '🎈', 'Chương trình đầu tiên', 'Giải đúng bài tập đầu tiên', () => solvedIds().length >= 1],
    ['ten', '🔟', 'Mười bài', 'Giải đúng 10 bài tập', () => solvedIds().length >= 10],
    ['thirty', '🏅', 'Ba mươi bài', 'Giải đúng 30 bài tập', () => solvedIds().length >= 30],
    ['all', '🏆', 'Chinh phục tất cả', 'Giải đúng mọi bài tập', () => solvedIds().length >= allEx().length],
    ['three', '🌟', 'Hoàn hảo', 'Đạt 3 sao (đúng ngay lần đầu, không xem gợi ý)', () => Object.values(S.ex).some((x) => x.stars === 3)],
    ['tenthree', '💫', 'Mười lần hoàn hảo', '10 bài đạt 3 sao', () => Object.values(S.ex).filter((x) => x.stars === 3).length >= 10],
    ['persist', '💪', 'Kiên trì', 'Giải đúng sau ít nhất 5 lần thử', () => Object.values(S.ex).some((x) => x.stars > 0 && x.solveAttempts >= 5)],
    ['nohint', '🧩', 'Tự lực', 'Giải 10 bài không xem gợi ý', () => Object.values(S.ex).filter((x) => x.stars > 0 && !x.hint).length >= 10],
    ['fast', '⚡', 'Tia chớp', 'Giải một bài trong vòng 2 phút', () => Object.values(S.ex).some((x) => x.stars > 0 && x.solveSec && x.solveSec <= 120)],
    ['debug', '🔍', 'Thám tử', 'Soi từng bước 100 lần', () => S.debugSteps >= 100],
    ['streak3', '🔥', 'Lửa 3 ngày', 'Học 3 ngày liên tiếp', () => S.best >= 3],
    ['streak7', '🌋', 'Lửa 7 ngày', 'Học 7 ngày liên tiếp', () => S.best >= 7],
    ['goal', '🎯', 'Mục tiêu ngày', 'Hoàn thành mục tiêu trong một ngày', () => Object.values(S.days).some((d) => d >= S.goal)],
    ['if', '🔀', 'Bậc thầy if', 'Giải hết bài "Rẽ nhánh với if"', () => lessonDone(LESSONS.find((l) => l.id === 'if') || { exercises: [] })],
    ['switch', '🎛️', 'Bậc thầy switch', 'Giải hết bài "switch…case"', () => lessonDone(LESSONS.find((l) => l.id === 'switch') || { exercises: [] })],
    ['loops', '🌀', 'Vua vòng lặp', 'Giải hết các bài for, while, do…while', () => loopIds.every((id) => lessonDone(LESSONS.find((l) => l.id === id) || { exercises: [] }))],
    ['grid', '🧮', 'Bậc thầy bảng', 'Giải hết bài "Mảng 2 chiều"', () => lessonDone(LESSONS.find((l) => l.id === 'array2d') || { exercises: [] })],
    ['vector', '🎒', 'Balo thần kỳ', 'Giải hết bài "Vector" và "Vector 2 chiều"', () => ['vector', 'vector2d'].every((id) => lessonDone(LESSONS.find((l) => l.id === id) || { exercises: [] }))],
    ['string', '🔤', 'Phù thủy chữ', 'Giải hết 2 bài về chuỗi ký tự (string)', () => ['string', 'string2'].every((id) => lessonDone(LESSONS.find((l) => l.id === id) || { exercises: [] }))],
    ['func', '🧪', 'Nhà phát minh', 'Giải hết bài "Hàm"', () => lessonDone(LESSONS.find((l) => l.id === 'func') || { exercises: [] })],
    ['lvl5', '🧠', 'Cấp 5', 'Đạt cấp độ 5', () => level().n >= 5],
    ['sort', '📊', 'Thợ sắp xếp', 'Giải hết bài "Thuật toán sắp xếp"', () => lessonDone(LESSONS.find((l) => l.id === 'algo4') || { exercises: [] })],
    ['recur', '🪆', 'Búp bê Nga', 'Giải hết bài "Đệ quy"', () => lessonDone(LESSONS.find((l) => l.id === 'algo6') || { exercises: [] })],
    ['dp', '🧱', 'Kiến trúc sư', 'Giải hết bài "Quy hoạch động"', () => lessonDone(LESSONS.find((l) => l.id === 'algo8') || { exercises: [] })],
    ['algo', '🎓', 'Nhà thuật toán', 'Giải hết mọi bài phần Thuật toán', () => LESSONS.filter((l) => l.section === 'algo').every((l) => lessonDone(l)) && LESSONS.some((l) => l.section === 'algo')],
  ];
  function checkBadges() {
    const got = [];
    for (const [id, icon, name, desc, fn] of BADGES) if (!S.badges[id] && fn()) { S.badges[id] = today(); got.push({ icon, name, desc }); }
    return got;
  }

  // ── chuỗi ngày ──
  function touchDay() {
    const d = today();
    if (S.lastDay !== d) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      S.streak = S.lastDay === y.toLocaleDateString('sv') ? S.streak + 1 : 1;
      S.lastDay = d; S.best = Math.max(S.best, S.streak);
    }
  }
  const streakNow = () => { const y = new Date(); y.setDate(y.getDate() - 1); return (S.lastDay === today() || S.lastDay === y.toLocaleDateString('sv')) ? S.streak : 0; };

  // ── sự kiện từ trang bài tập ──
  const open = {};
  function onOpen(id) { open[id] = Date.now(); }
  function onHint(id) { const x = S.ex[id] || (S.ex[id] = { attempts: 0, stars: 0 }); if (!x.stars) x.hint = true; save(); }
  function onDebugStep() { S.debugSteps++; if (S.debugSteps % 10 === 0) { const g = checkBadges(); save(); g.forEach(toastBadge); } else save(); }
  // kết quả 1 lần bấm Kiểm tra → {stars, gained, levelUp, badges, msg}
  function onCheck(ex, passed, total) {
    const x = S.ex[ex.id] || (S.ex[ex.id] = { attempts: 0, stars: 0 });
    x.attempts++;
    if (passed < total) { save(); return { stars: x.stars, gained: 0, partial: passed / total }; }
    const tries = x.stars ? 1 : x.attempts;                                // làm lại bài đã giải: tính như 1 lần
    const stars = tries === 1 && !x.hint ? 3 : tries <= 3 ? 2 : 1;
    const base = 10 + 2 * Math.min(10, ex.li);                              // bài sau nhiều điểm hơn
    const target = Math.round(base * (stars === 3 ? 1.6 : stars === 2 ? 1.3 : 1));
    const gained = Math.max(0, target - (x.xp || 0));                      // chỉ cộng phần vượt điểm cũ (làm lại để lên sao)
    const before = level();
    const first = !x.stars;
    if (stars > x.stars) x.stars = stars;
    if (first) { x.solvedAt = today(); x.solveAttempts = x.attempts; x.solveSec = open[ex.id] ? Math.round((Date.now() - open[ex.id]) / 1000) : null; S.days[today()] = (S.days[today()] || 0) + 1; touchDay(); }
    x.xp = Math.max(x.xp || 0, target); S.xp += gained;
    const after = level(), badges = checkBadges();
    save();
    return { stars, gained, first, levelUp: after.n > before.n ? after : null, badges, goalDone: first && S.days[today()] === S.goal };
  }

  // ── hiệu ứng ──
  function confetti(n = 120) {
    const c = document.createElement('canvas'); c.className = 'confetti'; c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
    const g = c.getContext('2d'), cols = ['#6c4cff', '#ff7a59', '#ffd640', '#1fae6a', '#3d8bff', '#ff5aa8'];
    const P = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 4, r: Math.random() * 6 + 4, a: Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
    let t = 0;
    (function f() {
      g.clearRect(0, 0, c.width, c.height);
      for (const p of P) { p.vy += 0.35; p.x += p.vx; p.y += p.vy; p.a += 0.2; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); g.restore(); }
      if (++t < 140) requestAnimationFrame(f); else c.remove();
    })();
  }
  function toast(html, cls = '') {
    let box = document.getElementById('toasts'); if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
    const t = document.createElement('div'); t.className = 'toast ' + cls; t.innerHTML = html; box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 3800); setTimeout(() => t.remove(), 4400);
  }
  const toastBadge = (b) => toast(`<span class="tb">${b.icon}</span><div><b>Huy hiệu mới: ${b.name}</b><br>${b.desc}</div>`, 'badge');
  function modal(html) {
    const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="modal-box">${html}<button class="btn" onclick="this.closest('.modal').remove()">Tuyệt quá! 🎉</button></div>`;
    m.onclick = (e) => { if (e.target === m) m.remove(); }; document.body.appendChild(m);
  }
  function celebrate(res) {
    if (res.gained > 0) toast(`<span class="tb">✨</span><div><b>+${res.gained} điểm</b><br>${'⭐'.repeat(res.stars)}${'☆'.repeat(3 - res.stars)}</div>`, 'xp');
    if (res.first || res.gained > 0) confetti(res.stars === 3 ? 180 : 110);
    if (res.goalDone) toast(`<span class="tb">🎯</span><div><b>Xong mục tiêu hôm nay!</b><br>${S.goal} bài — giỏi lắm!</div>`, 'badge');
    (res.badges || []).forEach((b, i) => setTimeout(() => toastBadge(b), 600 + i * 700));
    if (res.levelUp) setTimeout(() => { confetti(250); modal(`<div class="lvl-big">${res.levelUp.icon}</div><h2>Lên cấp ${res.levelUp.n}!</h2><p>Bạn giờ là <b>${res.levelUp.name}</b>.</p>`); }, 900);
    renderHud();
  }
  function starsHtml(id, big) { const s = (S.ex[id] || {}).stars || 0; return `<span class="stars${big ? ' big' : ''}" title="${s} sao">${'★'.repeat(s)}<span class="dim">${'★'.repeat(3 - s)}</span></span>`; }
  function resultMsg(res) {
    if (res.gained === undefined || res.partial !== undefined) return '';
    const nm = S.name ? ', ' + escH(S.name) : '';
    const msg = res.stars === 3 ? `Hoàn hảo${nm}! Đúng ngay lần đầu mà không cần gợi ý!` : res.stars === 2 ? `Rất tốt${nm}! Chỉ cần vài lần thử.` : `Làm được rồi${nm}! Kiên trì là chìa khoá đấy.`;
    const how = res.stars < 3 ? '<br><small>Mẹo lấy 3 sao: giải đúng ngay ở lần bấm Kiểm tra đầu tiên và không mở gợi ý.</small>' : '';
    return `<div class="celebrate"><span class="bigstars">${'⭐'.repeat(res.stars)}${'☆'.repeat(3 - res.stars)}</span><br>${msg}${res.gained ? ` <b>+${res.gained} điểm</b>` : ''}${how}</div>`;
  }
  function partialMsg(passed, total) {
    const p = passed / total;
    return `<div class="meter"><div class="meter-fill" style="width:${Math.round(p * 100)}%"></div><span>Đúng ${passed}/${total} bộ dữ liệu</span></div>
      <p>${p === 0 ? 'Chưa đúng bộ nào — đừng nản! Thử soi từng bước xem máy chạy thế nào nhé. 🔍' : p < 0.5 ? 'Đã đúng một phần rồi, cố lên! 💪' : 'Gần xong rồi! Chỉ còn vài trường hợp nữa thôi. 🔥'}</p>`;
  }

  // ── thanh trạng thái trên đầu trang ──
  function renderHud() {
    const el = document.getElementById('hud'); if (!el) return;
    const L = level(), st = streakNow(), td = S.days[today()] || 0;
    el.innerHTML = `<a href="#/thanh-tich" class="hud" title="Xem thành tích">
      <span class="hud-av">${S.avatar}</span><span class="hud-nm">${S.name ? escH(S.name) : 'Bạn'}</span>
      <span class="hud-lv">${L.icon} Cấp ${L.n}</span>
      <span class="hud-xp"><span class="hud-bar"><span style="width:${Math.round(L.pct * 100)}%"></span></span>${S.xp} điểm</span>
      <span class="hud-gift" title="Điểm còn lại để đổi quà">🎁${remain()}</span>
      <span class="hud-st" title="Chuỗi ngày học">🔥${st}</span>
      <span class="hud-goal" title="Mục tiêu hôm nay">🎯${Math.min(td, S.goal)}/${S.goal}</span></a>`;
  }

  // ── trang thành tích ──
  function profilePage(app) {
    const L = level(), solved = solvedIds().length, total = allEx().length, st = streakNow(), td = S.days[today()] || 0;
    const three = Object.values(S.ex).filter((x) => x.stars === 3).length;
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); const k = d.toLocaleDateString('sv'); return { k, n: S.days[k] || 0, w: 'CN T2 T3 T4 T5 T6 T7'.split(' ')[d.getDay()] }; });
    const mx = Math.max(3, ...days.map((d) => d.n));
    const AV = ['🦊', '🐼', '🐯', '🐸', '🐧', '🦄', '🐙', '🦖', '🐨', '🐵', '🤖', '👾'];
    app.innerHTML = `<h1>🏅 Thành tích của ${S.name ? escH(S.name) : 'bạn'} <button class="btn ghost" id="rename" style="font-size:15px">✏️ Đổi tên</button></h1>
      <div class="card prof">
        <div class="prof-av">${S.avatar}</div>
        <div style="flex:1;min-width:220px">
          <div><input id="pname" class="pname" placeholder="Nhập tên của bạn" value="${escH(S.name)}" maxlength="24"></div>
          <div class="avs">${AV.map((a) => `<button class="av ${a === S.avatar ? 'on' : ''}" data-a="${a}">${a}</button>`).join('')}</div>
        </div>
      </div>
      <div class="statgrid">
        <div class="card stat"><div class="si">${L.icon}</div><div class="sv">Cấp ${L.n}</div><div class="sl">${L.name}</div>
          <div class="meter"><div class="meter-fill" style="width:${Math.round(L.pct * 100)}%"></div><span>${L.to ? `${S.xp}/${L.to} điểm` : 'Cấp cao nhất!'}</span></div></div>
        <div class="card stat"><div class="si">✨</div><div class="sv">${S.xp}</div><div class="sl">điểm kinh nghiệm</div></div>
        <a class="card stat" href="#/doi-qua" style="text-decoration:none;color:inherit"><div class="si">🎁</div><div class="sv">${remain()}</div><div class="sl">điểm còn lại để đổi quà · đã đổi ${spent()}</div></a>
        <div class="card stat"><div class="si">✅</div><div class="sv">${solved}/${total}</div><div class="sl">bài đã giải · ${three} bài 3 sao</div></div>
        <div class="card stat"><div class="si">🔥</div><div class="sv">${st} ngày</div><div class="sl">chuỗi học liên tiếp (kỷ lục ${S.best})</div></div>
        <div class="card stat"><div class="si">🎯</div><div class="sv">${Math.min(td, S.goal)}/${S.goal}</div><div class="sl">mục tiêu hôm nay
          <select id="goal">${[1, 2, 3, 5, 8].map((g) => `<option ${g === S.goal ? 'selected' : ''}>${g}</option>`).join('')}</select> bài/ngày</div></div>
        <div class="card stat"><div class="si">🔍</div><div class="sv">${S.debugSteps}</div><div class="sl">bước đã soi</div></div>
      </div>
      <div class="card"><h3>📅 14 ngày gần đây</h3><div class="days">${days.map((d) => `<div class="day ${d.k === today() ? 'today' : ''}"><div class="dbar" style="height:${Math.round((d.n / mx) * 90)}px" title="${d.n} bài">${d.n || ''}</div><div class="dl">${d.w}</div></div>`).join('')}</div></div>
      <h2>🎖️ Huy hiệu (${Object.keys(S.badges).length}/${BADGES.length})</h2>
      <div class="badges">${BADGES.map(([id, icon, name, desc]) => `<div class="badgec ${S.badges[id] ? 'got' : ''}" title="${escH(desc)}"><div class="bi">${S.badges[id] ? icon : '🔒'}</div><b>${name}</b><small>${desc}</small></div>`).join('')}</div>
      <h2>📚 Tiến độ từng bài</h2>
      ${LESSONS.map((l, i) => { const n = l.exercises.length, d = l.exercises.filter((e) => (S.ex[e.id] || {}).stars).length, s = l.exercises.reduce((a, e) => a + ((S.ex[e.id] || {}).stars || 0), 0);
        return `<a class="card lrow" href="#/bai/${l.id}"><span class="lem">${l.emoji}</span><div style="flex:1"><b>Bài ${i + 1}: ${l.title}</b>
          <div class="meter small"><div class="meter-fill" style="width:${n ? Math.round(d / n * 100) : 0}%"></div><span>${d}/${n} bài · ${s}/${n * 3} sao</span></div></div>
          ${lessonDone(l) ? `<button class="btn green cert" data-l="${l.id}">📜 Giấy khen</button>` : ''}</a>`; }).join('')}
      <h2>💾 Sao lưu tiến độ</h2>
      <div class="card">${backupNote()}
        <p><button class="btn green" id="bk-save">💾 Tải file sao lưu</button><button class="btn" id="bk-load">📂 Khôi phục từ file</button>
        <button class="btn ghost" id="bk-copy">📋 Sao chép mã sao lưu</button><button class="btn ghost" id="bk-paste">📥 Dán mã để khôi phục</button></p>
        <input type="file" id="bk-file" accept=".json,application/json,text/plain" style="display:none">
        <small>File sao lưu chứa tên, điểm, sao, huy hiệu và code các bài đang làm. Mở trên máy khác rồi bấm "Khôi phục" là học tiếp được. Trên điện thoại khó lưu file thì dùng "Sao chép mã" rồi dán vào Zalo/ghi chú.</small></div>
      <p style="margin-top:20px"><button class="btn ghost" id="resetall">Xoá toàn bộ tiến độ</button></p>`;
    app.querySelector('#rename').onclick = () => askName(true);
    app.querySelector('#pname').oninput = (e) => { S.name = e.target.value.trim(); save(); renderHud(); };
    app.querySelectorAll('.av').forEach((b) => b.onclick = () => { S.avatar = b.dataset.a; save(); renderHud(); profilePage(app); });
    app.querySelector('#goal').onchange = (e) => { S.goal = +e.target.value; save(); renderHud(); profilePage(app); };
    app.querySelectorAll('.cert').forEach((b) => b.onclick = (e) => { e.preventDefault(); certificate(LESSONS.find((l) => l.id === b.dataset.l)); });
    app.querySelector('#bk-save').onclick = () => {
      const blob = new Blob([JSON.stringify(backupData(), null, 1)], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `lulu-cpp-${(S.name || 'ban').replace(/[^\w\u00C0-\u1EF9]+/g, '-')}-${today()}.json`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000); markBackup(); toast('<span class="tb">💾</span><div><b>Đã tải file sao lưu</b><br>Cất file này cẩn thận nhé!</div>', 'badge'); profilePage(app);
    };
    app.querySelector('#bk-load').onclick = () => app.querySelector('#bk-file').click();
    app.querySelector('#bk-file').onchange = (e) => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => restore(r.result); r.readAsText(f); };
    app.querySelector('#bk-copy').onclick = async () => {
      const code = 'LULU1:' + btoa(unescape(encodeURIComponent(JSON.stringify(backupData()))));
      try { await navigator.clipboard.writeText(code); markBackup(); toast('<span class="tb">📋</span><div><b>Đã sao chép mã sao lưu</b><br>Dán vào ghi chú hoặc Zalo để cất.</div>', 'badge'); profilePage(app); }
      catch { prompt('Sao chép đoạn mã này và cất đi:', code); markBackup(); }
    };
    app.querySelector('#bk-paste').onclick = () => { const s = prompt('Dán mã sao lưu (bắt đầu bằng LULU1:) vào đây:'); if (s) restore(s.trim()); };
    app.querySelector('#resetall').onclick = () => { if (confirm('Xoá hết điểm, sao, huy hiệu và bài đã làm?')) { localStorage.removeItem(KEY); localStorage.removeItem('cppkids_solved'); location.reload(); } };
  }
  const escH = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  // ── sao lưu / khôi phục: mọi khoá localStorage bắt đầu bằng cppkids_ ──
  // ── trang đổi quà ──
  const fmtTime = (iso) => { const d = new Date(iso); return `${d.toLocaleDateString('vi-VN')} ${d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`; };
  function askPin(why) {
    if (!S.pin) return true;
    const v = prompt(`🔒 Cần mã phụ huynh để ${why}:`); if (v === null) return false;
    if (v.trim() !== S.pin) { alert('Mã phụ huynh chưa đúng.'); return false; }
    return true;
  }
  function giftPage(app) {
    const R = remain(), list = S.redeems.slice().reverse();
    app.innerHTML = `<h1>🎁 Đổi quà</h1>
      <p>Mỗi bài giải đúng được cộng điểm. Gom đủ điểm thì đổi lấy quà — bố mẹ hoặc thầy cô sẽ trao quà cho ${S.name ? '<b>' + escH(S.name) + '</b>' : 'bạn'}. Đổi quà <b>không làm tụt cấp</b>: cấp độ vẫn tính theo tổng điểm đã kiếm.</p>
      <div class="statgrid">
        <div class="card stat"><div class="si">✨</div><div class="sv">${S.xp}</div><div class="sl">tổng điểm đã kiếm</div></div>
        <div class="card stat"><div class="si">🎀</div><div class="sv">${spent()}</div><div class="sl">điểm đã đổi · ${S.redeems.length} lần</div></div>
        <div class="card stat gift-left"><div class="si">🎁</div><div class="sv">${R}</div><div class="sl">điểm còn lại</div></div>
      </div>
      <div class="card"><h3>🛍️ Đổi điểm lấy quà</h3>
        <div class="giftform">
          <label>Số điểm cần đổi<br><input id="g-pts" class="pname" type="number" inputmode="numeric" min="1" max="${R}" step="1" placeholder="ví dụ: 50"></label>
          <label>Quà gì? (không bắt buộc)<br><input id="g-name" class="pname" maxlength="40" placeholder="ví dụ: 1 que kem, 30 phút chơi game"></label>
        </div>
        <p class="gquick">${[10, 20, 50, 100].map((n) => `<button class="btn ghost gq" data-n="${n}" ${n > R ? 'disabled' : ''}>${n}</button>`).join('')}<button class="btn ghost gq" data-n="${R}" ${R ? '' : 'disabled'}>Tất cả (${R})</button></p>
        <p><button class="btn orange" id="g-go" ${R ? '' : 'disabled'}>🎁 Đổi quà</button> <span id="g-msg" class="fail"></span></p>
        ${R ? '' : '<small>Chưa có điểm để đổi — giải thêm bài tập nhé! 💪</small>'}</div>
      <div class="card"><h3>📜 Lịch sử đổi quà</h3>
        ${list.length ? `<table class="gtable"><tr><th>Thời gian</th><th>Quà</th><th>Điểm</th><th></th></tr>${list.map((r) => `<tr><td>${fmtTime(r.at)}</td><td>${r.gift ? escH(r.gift) : '<i>(không ghi)</i>'}</td><td><b>−${r.pts}</b></td><td><button class="btn ghost gundo" data-id="${r.id}" title="Hoàn lại điểm nếu đổi nhầm">↩️ Hoàn lại</button></td></tr>`).join('')}
          <tr class="gsum"><td colspan="2">Tổng đã đổi</td><td><b>−${spent()}</b></td><td></td></tr></table>` : '<i style="color:#9a8f80">Chưa đổi quà lần nào.</i>'}</div>
      <div class="card"><h3>🔒 Dành cho phụ huynh</h3>
        <p>${S.pin ? 'Đã đặt mã phụ huynh: mỗi lần đổi quà hoặc hoàn lại phải nhập mã.' : 'Chưa đặt mã: bé tự bấm đổi quà được. Đặt mã (4–8 số) nếu muốn bố mẹ xác nhận mỗi lần đổi.'}</p>
        <button class="btn ghost" id="g-pin">${S.pin ? '🔑 Đổi / bỏ mã phụ huynh' : '🔑 Đặt mã phụ huynh'}</button></div>`;
    const inp = app.querySelector('#g-pts'), msg = app.querySelector('#g-msg');
    app.querySelectorAll('.gq').forEach((b) => b.onclick = () => { inp.value = b.dataset.n; msg.textContent = ''; });
    app.querySelector('#g-go').onclick = () => {
      const raw = inp.value.trim(), n = Number(raw), gift = app.querySelector('#g-name').value.trim();
      if (!/^\d+$/.test(raw) || n <= 0) { msg.textContent = 'Nhập số điểm là số nguyên lớn hơn 0.'; inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 500); return; }
      if (n > remain()) { msg.textContent = `Chỉ còn ${remain()} điểm thôi.`; inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 500); return; }
      if (!confirm(`Đổi ${n} điểm${gift ? ` lấy "${gift}"` : ''}?\nCòn lại sau khi đổi: ${remain() - n} điểm.`)) return;
      if (!askPin('đổi quà')) return;
      const r = { id: Date.now().toString(36), at: new Date().toISOString(), pts: n, gift };
      S.redeems.push(r); save(); renderHud(); giftPage(app); confetti(90);
      modal(`<div class="gticket"><div style="font-size:54px">🎁</div><h2>Phiếu nhận quà</h2>
        <p><b>${S.avatar} ${escH(S.name || 'Bạn')}</b> đã đổi <b class="big">${n} điểm</b>${gift ? `<br>lấy: <b>${escH(gift)}</b>` : ''}</p>
        <p><small>${fmtTime(r.at)} · mã phiếu ${r.id.toUpperCase()}</small></p>
        <p>Đưa phiếu này cho bố mẹ / thầy cô để nhận quà nhé! Còn lại <b>${remain()}</b> điểm.</p></div>`);
    };
    app.querySelectorAll('.gundo').forEach((b) => b.onclick = () => {
      const r = S.redeems.find((x) => x.id === b.dataset.id); if (!r) return;
      if (!confirm(`Hoàn lại ${r.pts} điểm của lần đổi ${fmtTime(r.at)}${r.gift ? ` ("${r.gift}")` : ''}?`)) return;
      if (!askPin('hoàn lại điểm')) return;
      S.redeems = S.redeems.filter((x) => x !== r); save(); renderHud(); giftPage(app);
    });
    app.querySelector('#g-pin').onclick = () => {
      if (S.pin && !askPin('đổi mã')) return;
      const v = prompt(S.pin ? 'Nhập mã mới (4–8 số), để trống để BỎ mã:' : 'Đặt mã phụ huynh (4–8 số):'); if (v === null) return;
      const t = v.trim();
      if (t && !/^\d{4,8}$/.test(t)) { alert('Mã phải gồm 4–8 chữ số.'); return; }
      S.pin = t; save(); alert(t ? 'Đã đặt mã phụ huynh. Nhớ kỹ mã nhé!' : 'Đã bỏ mã phụ huynh.'); giftPage(app);
    };
  }
  function backupData() {
    const data = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('cppkids_') && k !== 'cppkids_lastbackup') data[k] = localStorage.getItem(k); }
    return { app: 'lulu-cpp', version: 1, savedAt: new Date().toISOString(), name: S.name, xp: S.xp, data };
  }
  const markBackup = () => localStorage.setItem('cppkids_lastbackup', today());
  function backupNote() {
    const last = localStorage.getItem('cppkids_lastbackup');
    if (!last) return '<p>⚠️ Bạn <b>chưa sao lưu</b> lần nào. Tiến độ chỉ nằm trong trình duyệt này — hãy sao lưu để không bị mất!</p>';
    const days = Math.round((new Date(today()) - new Date(last)) / 864e5);
    return `<p>${days >= 7 ? '⚠️' : '✅'} Lần sao lưu gần nhất: <b>${days === 0 ? 'hôm nay' : days + ' ngày trước'}</b>${days >= 7 ? ' — nên sao lưu lại nhé!' : '.'}</p>`;
  }
  function restore(text) {
    let obj;
    try { obj = text.startsWith('LULU1:') ? JSON.parse(decodeURIComponent(escape(atob(text.slice(6))))) : JSON.parse(text); }
    catch { alert('File hoặc mã sao lưu không đọc được. Kiểm tra lại nhé!'); return; }
    if (!obj || obj.app !== 'lulu-cpp' || !obj.data || typeof obj.data !== 'object') { alert('Đây không phải file sao lưu của "Học C++ cùng Lu lu".'); return; }
    let g2 = {}; try { g2 = JSON.parse(obj.data[KEY] || '{}'); } catch {}
    const solvedN = Object.values(g2.ex || {}).filter((x) => x.stars > 0).length;
    if (!confirm(`Khôi phục tiến độ của "${obj.name || 'bạn'}" (${g2.xp || 0} điểm, ${solvedN} bài đã giải, lưu ngày ${String(obj.savedAt).slice(0, 10)})?\n\nTiến độ hiện tại trên máy này sẽ được thay bằng bản sao lưu.`)) return;
    for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k.startsWith('cppkids_')) localStorage.removeItem(k); }
    for (const [k, v] of Object.entries(obj.data)) if (k.startsWith('cppkids_') && typeof v === 'string') localStorage.setItem(k, v);
    markBackup();
    alert('Đã khôi phục xong! 🎉'); location.hash = '#/thanh-tich'; location.reload();
  }
  // giấy khen in được
  function certificate(l) {
    const name = S.name || prompt('Tên của bạn để ghi lên giấy khen:') || 'Bạn nhỏ';
    if (!S.name) { S.name = name; save(); }
    const s = l.exercises.reduce((a, e) => a + ((S.ex[e.id] || {}).stars || 0), 0);
    const w = window.open('', '_blank');
    w.document.write(`<!doctype html><meta charset="utf-8"><title>Giấy khen</title><style>
      body{margin:0;font-family:Georgia,serif;background:#f4ecd8;display:flex;align-items:center;justify-content:center;min-height:100vh}
      .c{width:900px;max-width:96vw;padding:50px;background:#fffdf5;border:14px double #6c4cff;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.2)}
      h1{font-size:54px;color:#6c4cff;margin:0;letter-spacing:4px} .n{font-size:44px;color:#c0392b;margin:20px 0;font-style:italic}
      .t{font-size:22px;line-height:1.6} .s{font-size:40px;color:#ffb400} .f{margin-top:30px;display:flex;justify-content:space-between;font-size:18px}
      @media print{body{background:#fff}button{display:none}}</style>
      <div class="c"><div style="font-size:60px">🏆</div><h1>GIẤY KHEN</h1><div class="t">Chứng nhận bạn</div><div class="n">${escH(name)}</div>
      <div class="t">đã hoàn thành xuất sắc bài học<br><b>${escH(l.emoji + ' ' + l.title)}</b><br>trong khoá "Học C++ cùng Lu lu"</div>
      <div class="s">${'★'.repeat(Math.round(s / l.exercises.length))}</div><div class="t">${s}/${l.exercises.length * 3} sao · Cấp ${level().n} – ${level().name}</div>
      <div class="f"><span>Ngày ${new Date().toLocaleDateString('vi-VN')}</span><span>🤖 Robot Lu lu</span></div>
      <p><button onclick="print()" style="font-size:18px;padding:8px 18px">🖨️ In giấy khen</button></p></div>`);
    w.document.close();
  }

  // lần đầu vào trang (hoặc bấm đổi tên): Lu lu hỏi tên người học
  const AVATARS = ['🦊', '🐼', '🐯', '🐸', '🐧', '🦄', '🐙', '🦖', '🐨', '🐵', '🐱', '🐶'];
  function askName(force) {
    if (S.name && !force) return;
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="modal-box welcome"><div class="lvl-big">🤖</div><h2>Xin chào! Mình là <b>Lu lu</b>.</h2>
      <p>Mình sẽ cùng bạn học lập trình C++. Bạn tên là gì?</p>
      <input class="pname" id="wname" maxlength="24" placeholder="Nhập tên của bạn" value="${escH(S.name)}">
      <p style="margin:12px 0 4px">Chọn một bạn đồng hành:</p>
      <div class="avs" style="justify-content:center">${AVATARS.map((a) => `<button class="av ${a === S.avatar ? 'on' : ''}" data-a="${a}">${a}</button>`).join('')}</div>
      <p><button class="btn" id="wgo">Bắt đầu học thôi! 🚀</button></p></div>`;
    document.body.appendChild(m);
    const inp = m.querySelector('#wname'); setTimeout(() => inp.focus(), 50);
    m.querySelectorAll('.av').forEach((b) => b.onclick = () => { S.avatar = b.dataset.a; m.querySelectorAll('.av').forEach((x) => x.classList.toggle('on', x === b)); });
    const go = () => { const v = inp.value.trim(); if (!v) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 500); inp.focus(); return; }
      S.name = v; save(); m.remove(); renderHud(); window.dispatchEvent(new HashChangeEvent('hashchange')); };
    m.querySelector('#wgo').onclick = go; inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
  }
  const name = () => S.name;

  window.Game = { askName, name, S: () => S, level, onOpen, onHint, onCheck, onDebugStep, celebrate, starsHtml, resultMsg, partialMsg, renderHud, profilePage, giftPage, lessonDone, solvedIds, streakNow };
})();
