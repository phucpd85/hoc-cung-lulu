// Đổi quà (bé tự gom điểm, bố mẹ trao quà bên ngoài) + trang phụ huynh
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fmt = (iso) => new Date(iso).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });

// ── điểm thưởng ──
export const RULES = [
  ['⭐ Mỗi sao ở bài học', 10],
  ['🧩 Mỗi bài đố đúng ngay lần đầu', 2],
  ['📅 Mỗi ngày làm xong đố mỗi ngày', 10],
  ['🤖 Thắng máy cấp N', '5 × N'],
  ['🥋 Mỗi đai đạt được', 100],
];
export function earned(S, totalStars) {
  const wins = Object.entries(S.games || {}).reduce((a, [lv, r]) => a + 5 * +lv * (r.w || 0), 0);
  return totalStars * 10 + (S.puzOk || 0) * 2 + (S.dailyCount || 0) * 10 + wins + Object.keys(S.belts || {}).length * 100;
}
export const spent = (S) => (S.redeems || []).reduce((a, r) => a + r.pts, 0);

function askPin(S, why) {
  if (!S.pin) return true;
  const v = prompt(`Nhập mã phụ huynh để ${why}:`); if (v === null) return false;
  if (v.trim() !== S.pin) { alert('Mã không đúng.'); return false; } return true;
}

export function giftPage(ctx) {
  const { S, save, main, header, confetti } = ctx; header();
  S.redeems ||= [];
  const E = earned(S, ctx.totalStars()), R = E - spent(S), list = S.redeems.slice().reverse();
  main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>🎁 Đổi quà</h1>
  <p>Học bài, giải đố, thắng máy là được cộng điểm. Gom đủ điểm thì đổi lấy quà – bố mẹ hoặc thầy cô sẽ trao quà cho ${S.name ? '<b>' + esc(S.name) + '</b>' : 'em'}. Đổi quà <b>không làm mất sao, mất đai</b>.</p>
  <div class="grid stats"><div class="card"><div class="em">✨</div><b>${E}</b><br>tổng điểm đã kiếm</div><div class="card"><div class="em">🎀</div><b>${spent(S)}</b><br>điểm đã đổi · ${S.redeems.length} lần</div><div class="card gift-left"><div class="em">🎁</div><b>${R}</b><br>điểm còn lại</div></div>
  <div class="card"><h3>🛍️ Đổi điểm lấy quà</h3>
    <div class="giftform"><label>Số điểm cần đổi<br><input id="g-pts" type="number" inputmode="numeric" min="1" step="1" placeholder="ví dụ: 50"></label>
    <label>Quà gì? (không bắt buộc)<br><input id="g-name" maxlength="40" placeholder="ví dụ: 1 que kem, 30 phút xem phim"></label></div>
    <p>${[20, 50, 100, 200].map((n) => `<button class="btn ghost small gq" data-n="${n}" ${n > R ? 'disabled' : ''}>${n}</button>`).join('')}<button class="btn ghost small gq" data-n="${R}" ${R > 0 ? '' : 'disabled'}>Tất cả (${R})</button></p>
    <p><button class="btn orange big" id="g-go" ${R > 0 ? '' : 'disabled'}>🎁 Đổi quà</button> <span id="g-msg" class="hint"></span></p>
    ${R > 0 ? '' : '<small>Chưa có điểm để đổi – học thêm bài nhé! 💪</small>'}</div>
  <div class="card"><h3>💡 Cách kiếm điểm</h3><table class="gtable">${RULES.map(([a, b]) => `<tr><td>${a}</td><td><b>+${b}</b></td></tr>`).join('')}</table></div>
  <div class="card"><h3>📜 Lịch sử đổi quà</h3>
    ${list.length ? `<table class="gtable"><tr><th>Thời gian</th><th>Quà</th><th>Điểm</th><th></th></tr>${list.map((r) => `<tr><td>${fmt(r.at)}</td><td>${r.gift ? esc(r.gift) : '<i>(không ghi)</i>'}</td><td><b>−${r.pts}</b></td><td><button class="btn ghost small gundo" data-id="${r.id}">↩️ Hoàn lại</button></td></tr>`).join('')}<tr class="gsum"><td colspan="2">Tổng đã đổi</td><td><b>−${spent(S)}</b></td><td></td></tr></table>` : '<i class="cnt">Chưa đổi quà lần nào.</i>'}</div>
  <div class="card"><h3>🔒 Dành cho phụ huynh</h3><p>${S.pin ? 'Đã đặt mã phụ huynh: mỗi lần đổi quà hoặc hoàn lại phải nhập mã.' : 'Chưa đặt mã: bé tự bấm đổi quà được. Đặt mã (4–8 số) nếu muốn bố mẹ xác nhận mỗi lần đổi.'}</p><button class="btn ghost" id="g-pin">${S.pin ? '🔑 Đổi / bỏ mã phụ huynh' : '🔑 Đặt mã phụ huynh'}</button></div>`;
  const $ = (s) => main.querySelector(s), inp = $('#g-pts'), msg = $('#g-msg');
  main.querySelectorAll('.gq').forEach((b) => (b.onclick = () => { inp.value = b.dataset.n; msg.textContent = ''; }));
  $('#g-go').onclick = () => {
    const raw = inp.value.trim(), n = Number(raw), gift = $('#g-name').value.trim(), rem = earned(S, ctx.totalStars()) - spent(S);
    if (!/^\d+$/.test(raw) || n <= 0) { msg.textContent = 'Nhập số điểm là số nguyên lớn hơn 0.'; return; }
    if (n > rem) { msg.textContent = `Chỉ còn ${rem} điểm thôi.`; return; }
    if (!confirm(`Đổi ${n} điểm${gift ? ` lấy "${gift}"` : ''}?\nCòn lại sau khi đổi: ${rem - n} điểm.`)) return;
    if (!askPin(S, 'đổi quà')) return;
    const r = { id: Date.now().toString(36), at: new Date().toISOString(), pts: n, gift };
    S.redeems.push(r); save(); giftPage(ctx); confetti();
    const d = document.createElement('div'); d.className = 'promo';
    d.innerHTML = `<div class="card ticket"><div style="font-size:54px">🎁</div><h2>Phiếu nhận quà</h2><p><b>${esc(S.name || 'Em')}</b> đã đổi <b class="big">${n} điểm</b>${gift ? `<br>lấy: <b>${esc(gift)}</b>` : ''}</p><p><small>${fmt(r.at)} · mã phiếu ${r.id.toUpperCase()}</small></p><p>Đưa phiếu này cho bố mẹ / thầy cô để nhận quà nhé! Còn lại <b>${rem - n}</b> điểm.</p><button class="btn green">Đóng</button></div>`;
    d.querySelector('button').onclick = () => d.remove(); document.body.appendChild(d);
  };
  main.querySelectorAll('.gundo').forEach((b) => (b.onclick = () => {
    const r = S.redeems.find((x) => x.id === b.dataset.id); if (!r) return;
    if (!confirm(`Hoàn lại ${r.pts} điểm của lần đổi ${fmt(r.at)}${r.gift ? ` ("${r.gift}")` : ''}?`)) return;
    if (!askPin(S, 'hoàn lại điểm')) return;
    S.redeems = S.redeems.filter((x) => x !== r); save(); giftPage(ctx);
  }));
  $('#g-pin').onclick = () => {
    if (S.pin && !askPin(S, 'đổi mã')) return;
    const v = prompt(S.pin ? 'Nhập mã mới (4–8 số), để trống để BỎ mã:' : 'Đặt mã phụ huynh (4–8 số):'); if (v === null) return;
    const t = v.trim(); if (t && !/^\d{4,8}$/.test(t)) { alert('Mã phải gồm 4–8 chữ số.'); return; }
    S.pin = t; save(); alert(t ? 'Đã đặt mã phụ huynh. Nhớ kỹ mã nhé!' : 'Đã bỏ mã phụ huynh.'); giftPage(ctx);
  };
}

// ── trang phụ huynh ──
export function parentPage(ctx) {
  const { S, main, header, CHAPTERS, LEVELS, chLessons, LESSONS } = ctx; header();
  const days = [...Array(14)].map((_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10); return [d, (S.minutes || {})[d] || 0]; });
  const maxM = Math.max(10, ...days.map((d) => d[1])), week = days.slice(7).reduce((a, d) => a + d[1], 0);
  const done = LESSONS.filter((l) => S.done[l.id]).length;
  const log = S.lessonLog || {};
  const hard = Object.entries(log).filter(([, v]) => v.mist > 0).sort((a, b) => b[1].mist - a[1].mist).slice(0, 6);
  const name = (id) => LESSONS.find((l) => l.id === id)?.title || id;
  const g = S.games || {}, wl = Object.entries(g).filter(([, r]) => r.w + r.d + r.l > 0);
  const pr = (S.prHist || []).slice(-20);
  main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>👨‍👩‍👧 Dành cho phụ huynh</h1>
  <p>Tiến độ học của <b>${esc(S.name || 'bé')}</b> (lưu trong trình duyệt này).</p>
  <div class="grid stats">
    <div class="card"><div class="em">📚</div><b>${done}/${LESSONS.length}</b><br>bài đã học</div>
    <div class="card"><div class="em">⏱️</div><b>${week}</b> phút<br>7 ngày qua</div>
    <div class="card"><div class="em">🧩</div><b>${S.prating ?? 500}</b><br>điểm giải đố</div>
    <div class="card"><div class="em">🥋</div><b>${Object.keys(S.belts || {}).length}/3</b><br>đai</div>
  </div>
  <div class="card"><h3>⏱️ Thời gian học 14 ngày gần nhất</h3><div class="bars">${days.map(([d, m]) => `<div class="bar" title="${d}: ${m} phút"><i style="height:${(m / maxM) * 100}%"></i><span>${d.slice(8)}</span></div>`).join('')}</div><small class="cnt">Số phút có mở trang học (tính khi trang đang hiển thị).</small></div>
  <div class="card"><h3>📈 Tiến độ từng chương</h3><table class="gtable">${CHAPTERS.map((c) => { const ls = chLessons(c.n), dn = ls.filter((l) => S.done[l.id]).length, st = ls.reduce((a, l) => a + (S.done[l.id] || 0), 0); return `<tr><td>${c.icon} Chương ${c.n}: ${c.title}</td><td><div class="prog" style="width:120px"><i style="width:${ls.length ? (dn / ls.length) * 100 : 0}%"></i></div></td><td>${dn}/${ls.length} bài</td><td class="stars" style="font-size:15px">${'★'.repeat(Math.round(st / Math.max(1, ls.length)))}</td></tr>`; }).join('')}</table></div>
  <div class="card"><h3>🤔 Bài bé hay sai (nên ôn lại)</h3>${hard.length ? `<table class="gtable"><tr><th>Bài</th><th>Số lần sai (lần học gần nhất)</th><th>Số lần học</th><th></th></tr>${hard.map(([id, v]) => `<tr><td>${esc(name(id))}</td><td>${v.mist}</td><td>${v.tries}</td><td><a class="btn ghost small" href="#/l/${id}">Ôn lại</a></td></tr>`).join('')}</table>` : '<i class="cnt">Chưa có dữ liệu.</i>'}</div>
  <div class="card"><h3>🤖 Ván cờ với máy</h3>${wl.length ? `<table class="gtable"><tr><th>Cấp</th><th>Thắng</th><th>Hòa</th><th>Thua</th></tr>${wl.map(([lv, r]) => `<tr><td>Cấp ${lv}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td></tr>`).join('')}</table>` : '<i class="cnt">Chưa chơi ván nào.</i>'}</div>
  <div class="card"><h3>🧩 Điểm giải đố gần đây</h3>${pr.length > 1 ? `<div class="spark">${pr.map((v) => `<i style="height:${Math.max(5, ((v - Math.min(...pr)) / Math.max(1, Math.max(...pr) - Math.min(...pr))) * 100)}%" title="${v}"></i>`).join('')}</div><small class="cnt">${pr[0]} → ${pr.at(-1)}</small>` : '<i class="cnt">Chưa đủ dữ liệu – cho bé giải "Đố mỗi ngày" nhé.</i>'}</div>
  <div class="card"><h3>💡 Gợi ý cho bố mẹ</h3><ul><li>Mỗi ngày 15–20 phút là đủ: 1 bài học + đố mỗi ngày.</li><li>Chơi cùng con ở chế độ <b>2 người cùng máy</b>, để con giải thích vì sao đi nước đó.</li><li>Khen khi con tự tìm ra nước hay, không chỉ khi thắng.</li><li>Dùng mục <a href="#/gift">🎁 Đổi quà</a> để thưởng – có thể đặt mã phụ huynh.</li></ul></div>`;
}
