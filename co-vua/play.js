// Trang chơi cờ: với máy (8 cấp, Stockfish) hoặc 2 người cùng máy. Sau ván: xem 3 lỗi sai lớn nhất.
import { Board } from './board.js';
import { Chess } from './rules.js';
import { LEVELS, botMove, bestMove, evalWhite } from './engine.js';

const $ = (s) => document.querySelector(s);
const NAME = { p: 'tốt', n: 'mã', b: 'tượng', r: 'xe', q: 'hậu', k: 'vua' }, VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const gameMap = (g) => { const m = {}; for (const row of g.board()) for (const p of row) if (p) m[p.square] = p.color + p.type.toUpperCase(); return m; };

export function playPage(ctx) {   // ctx: { S, save, SFX, header, main, confetti }
  const { S, save } = ctx; ctx.header();
  S.games ||= {};
  const st = S.playState;
  if (st && !st.over) return startGame(ctx, st);
  const lv = (n) => S.games[n] || { w: 0, d: 0, l: 0 };
  ctx.main.innerHTML = `<p><a href="#/" class="btn ghost">← Bản đồ</a></p><h1>🤖 Chơi cờ</h1>
  <div class="card"><h3>Chọn chế độ</h3><div class="seg" id="mode"><button data-v="bot" class="on">🤖 Chơi với máy</button><button data-v="two">👥 2 người cùng máy</button></div>
  <div id="botopts"><h3>Đối thủ</h3><div class="lvgrid">${LEVELS.map((l) => `<button class="lv ${l.n === (S.lastLevel || 1) ? 'on' : ''}" data-n="${l.n}"><div class="em">${l.icon}</div><b>Cấp ${l.n}: ${l.name}</b><small>${l.desc}</small><small class="rec">${lv(l.n).w ? '🏆 thắng ' + lv(l.n).w : ''}</small></button>`).join('')}</div>
  <h3>Em cầm quân</h3><div class="seg" id="color"><button data-v="w" class="on">⬜ Trắng (đi trước)</button><button data-v="b">⬛ Đen</button><button data-v="r">🎲 Ngẫu nhiên</button></div></div>
  <p><button class="btn green big" id="start">▶ Bắt đầu</button></p></div>`;
  let mode = 'bot', level = S.lastLevel || 1, color = 'w';
  const seg = (id, cb) => document.querySelectorAll(`#${id} button`).forEach((b) => (b.onclick = () => { document.querySelectorAll(`#${id} button`).forEach((x) => x.classList.remove('on')); b.classList.add('on'); cb(b.dataset.v); }));
  seg('mode', (v) => { mode = v; $('#botopts').style.display = v === 'bot' ? '' : 'none'; });
  seg('color', (v) => (color = v));
  document.querySelectorAll('.lv').forEach((b) => (b.onclick = () => { document.querySelectorAll('.lv').forEach((x) => x.classList.remove('on')); b.classList.add('on'); level = +b.dataset.n; }));
  $('#start').onclick = () => {
    const c = color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : color;
    S.lastLevel = level; S.playState = { mode, level, color: c, moves: [], over: false, hints: 0 }; save(); startGame(ctx, S.playState);
  };
}

function startGame(ctx, st) {
  const { S, save, SFX } = ctx;
  const g = new Chess(); for (const m of st.moves) g.move(m); window.__pg = g;
  const L = LEVELS[st.level - 1], bot = st.mode === 'bot';
  ctx.main.innerHTML = `<div class="play game"><div class="left"><div class="capbar" id="capTop"></div><div id="board"></div><div class="capbar" id="capBot"></div></div>
  <div class="right"><div class="bubble"><div class="lulu">${bot ? L.icon : '👥'}</div><div class="say" id="say"></div></div>
  <div class="pgn card" id="pgn"></div>
  <div id="ctrl"><button class="btn ghost" id="hint">💡 Gợi ý</button><button class="btn ghost" id="undo">↩️ Đi lại</button><button class="btn ghost" id="flip">🔄 Lật bàn</button><button class="btn ghost" id="resign">🏳️ Xin thua</button><a class="btn ghost" id="newg">➕ Ván mới</a></div><div id="post"></div></div></div>`;
  const B = new Board($('#board')); B.flip(bot ? st.color === 'b' : false);
  let thinking = false;
  const say = (h, cls = '') => { const e = $('#say'); e.innerHTML = h; e.className = 'say ' + cls; };
  const status = () => {
    const turn = g.turn() === 'w' ? 'Trắng' : 'Đen';
    if (bot) say(g.turn() === st.color ? `Đến lượt <b>em</b> (${turn})${g.inCheck() ? ' – <b>em đang bị chiếu!</b>' : ''}` : `<b>${L.name}</b> đang nghĩ… 🤔`);
    else say(`Lượt <b>${turn}</b>${g.inCheck() ? ' – <b>đang bị chiếu!</b>' : ''}`);
  };
  const drawPgn = () => {
    const h = g.history(); let s = '';
    h.forEach((x, i) => { if (i % 2 === 0) s += `<span class="no">${i / 2 + 1}.</span>`; s += `<span class="mv ${i === h.length - 1 ? 'on' : ''}">${x}</span> `; });
    $('#pgn').innerHTML = s || '<span class="cnt">Chưa có nước nào</span>'; $('#pgn').scrollTop = 1e6;
    // quân đã ăn + chênh lệch điểm
    const cnt = { w: { p: 8, n: 2, b: 2, r: 2, q: 1 }, b: { p: 8, n: 2, b: 2, r: 2, q: 1 } };
    for (const p of g.board().flat()) if (p && p.type !== 'k') cnt[p.color][p.type]--;
    const capOf = (c) => Object.entries(cnt[c]).flatMap(([t, n]) => Array(Math.max(0, n)).fill(c + t.toUpperCase()));
    const mat = (c) => Object.entries(cnt[c === 'w' ? 'b' : 'w']).reduce((a, [t, n]) => a + VAL[t] * n, 0);
    const diff = mat('w') - mat('b'), me = bot ? st.color : 'w', top = me === 'w' ? 'b' : 'w';
    const bar = (c) => capOf(c === 'w' ? 'b' : 'w').map((p) => `<img src="pieces/${p}.svg">`).join('') + ((c === 'w' ? diff : -diff) > 0 ? ` <b>+${Math.abs(diff)}</b>` : '');
    const flipped = B.flipped; $('#capTop').innerHTML = bar(flipped ? 'w' : 'b'); $('#capBot').innerHTML = bar(flipped ? 'b' : 'w');
  };
  const showCheck = () => { B.unmark('bad'); if (g.inCheck()) { const k = g.board().flat().find((p) => p && p.type === 'k' && p.color === g.turn()); B.mark(k.square, 'bad'); } };
  const lastMark = () => { B.unmark('last'); const h = g.history({ verbose: true }); if (h.length) B.mark([h.at(-1).from, h.at(-1).to], 'last'); };
  const refresh = (anim) => { B.setPosition(gameMap(g), anim); lastMark(); showCheck(); drawPgn(); status(); };
  const persist = () => { st.moves = g.history(); save(); };
  const finish = (res, why) => {   // res: 'w' | 'b' | 'd'
    st.over = true; persist(); B.setMover(null); thinking = false;
    let msg;
    if (bot) {
      const rec = (S.games[st.level] ||= { w: 0, d: 0, l: 0 });
      if (res === 'd') { rec.d++; msg = `🤝 <b>Hòa</b> (${why}).`; }
      else if (res === st.color) { rec.w++; msg = `🏆 <b>Em thắng ${L.name}!</b> (${why}) ${st.hints ? '' : 'Không dùng gợi ý – giỏi quá!'}`; SFX.win(); ctx.confetti(); }
      else { rec.l++; msg = `😢 Em thua rồi (${why}). Thử lại nhé – mỗi ván thua là một bài học!`; SFX.bad(); }
    } else msg = res === 'd' ? `🤝 <b>Hòa</b> (${why}).` : `🏆 <b>${res === 'w' ? 'Trắng' : 'Đen'} thắng!</b> (${why})`;
    save(); ctx.header(); say(msg, res === 'd' ? '' : !bot || res === st.color ? 'good' : 'bad');
    $('#ctrl').style.display = 'none';
    $('#post').innerHTML = `${bot && g.history().length >= 6 ? '<button class="btn orange big" id="anal">🔍 Xem lỗi sai của em</button>' : ''}<button class="btn green big" id="again">➕ Ván mới</button>`;
    $('#again').onclick = () => { S.playState = null; save(); playPage(ctx); };
    if ($('#anal')) $('#anal').onclick = () => analyse(ctx, g, st, B);
  };
  const checkEnd = () => {
    if (g.isCheckmate()) { finish(g.turn() === 'w' ? 'b' : 'w', 'chiếu hết'); return true; }
    if (g.isStalemate()) { finish('d', 'hòa pat'); return true; }
    if (g.isInsufficientMaterial()) { finish('d', 'không đủ quân chiếu hết'); return true; }
    if (g.isThreefoldRepetition()) { finish('d', 'lặp lại thế cờ 3 lần'); return true; }
    if (g.isDraw()) { finish('d', 'luật 50 nước'); return true; }
    return false;
  };
  const human = () => {
    if (st.over) return;
    const side = bot ? st.color : g.turn();
    B.setMover({
      canPick: (sq) => !thinking && g.turn() === side && g.get(sq)?.color === side,
      dests: (sq) => g.moves({ square: sq, verbose: true }).map((m) => m.to),
      onMove: async (from, to) => {
        const cand = g.moves({ square: from, verbose: true }).filter((m) => m.to === to); if (!cand.length) return;
        let promo; if (cand[0].promotion) promo = await askPromo(side);
        const m = g.move({ from, to, promotion: promo }); m.captured ? SFX.cap() : SFX.move(); B.arrows([]);
        refresh([from, to]); persist(); if (checkEnd()) return;
        if (bot) machine(); else human();
      },
    });
  };
  const machine = async () => {
    if (st.over || g.turn() === st.color) return human();
    thinking = true; B.setMover(null); status();
    const t0 = Date.now(); let m;
    try { m = await botMove(g, st.level); } catch (e) { m = g.moves({ verbose: true })[0]; }
    await new Promise((r) => setTimeout(r, Math.max(0, 500 - (Date.now() - t0))));
    if (st.over || g.history().length !== st.moves.length) return;   // ván đã đổi (đi lại / xin thua)
    const mv = g.move(m); mv.captured ? SFX.cap() : SFX.move(); thinking = false;
    refresh([mv.from, mv.to]); persist(); if (checkEnd()) return; human();
  };
  $('#flip').onclick = () => { B.flip(); refresh(); };
  $('#newg').onclick = () => { if (!st.over && g.history().length > 2 && !confirm('Bỏ ván đang chơi?')) return; S.playState = null; save(); playPage(ctx); };
  $('#resign').onclick = () => { if (st.over) return; if (!confirm('Em chắc chắn muốn xin thua?')) return; finish(bot ? (st.color === 'w' ? 'b' : 'w') : (g.turn() === 'w' ? 'b' : 'w'), 'xin thua'); };
  $('#undo').onclick = () => {
    if (st.over || thinking) return;
    if (bot) { if (g.turn() === st.color && g.history().length >= 2) { g.undo(); g.undo(); } else if (g.turn() === st.color && g.history().length === 1) g.undo(); }
    else if (g.history().length) g.undo();
    persist(); refresh(); human();
  };
  $('#hint').onclick = async () => {
    if (st.over || thinking || (bot && g.turn() !== st.color)) return;
    st.hints++; save(); say('Lu lu đang nghĩ… 🤖');
    const r = await bestMove(g.fen(), 12); B.unmark('hl'); B.mark(r.from, 'hl'); B.arrows([[r.from, r.to, '#ffb400']]);
    say(`💡 Thử đi <b>${NAME[g.get(r.from).type]}</b> từ ${r.from} tới ${r.to}.`);
  };
  refresh(); if (!checkEnd()) (bot && g.turn() !== st.color ? machine() : human());
}

function askPromo(color) {
  return new Promise((res) => {
    const d = document.createElement('div'); d.className = 'promo';
    d.innerHTML = '<div class="card"><b>Phong cấp thành:</b><div>' + ['q', 'r', 'b', 'n'].map((p) => `<img data-p="${p}" src="pieces/${color}${p.toUpperCase()}.svg">`).join('') + '</div></div>';
    d.onclick = (e) => { const p = e.target.dataset?.p; if (p) { d.remove(); res(p); } };
    document.body.appendChild(d);
  });
}

// phân tích sau ván: chấm từng nước của em bằng Stockfish, chỉ ra 3 nước làm mất nhiều điểm nhất
async function analyse(ctx, g, st, B) {
  const hist = g.history({ verbose: true }); const fens = [new Chess().fen(), ...hist.map((m) => m.after)];
  const post = $('#post'); post.innerHTML = '<div class="card">🔍 Lu lu đang xem lại ván cờ… <b id="ap">0</b>%</div>';
  const ev = [];
  for (let i = 0; i < fens.length; i++) {
    const t = new Chess(fens[i]);
    if (t.isCheckmate()) ev.push({ score: t.turn() === 'w' ? -10000 : 10000, best: null }); else if (t.isDraw()) ev.push({ score: 0, best: null });
    else ev.push(await evalWhite(fens[i], 10));
    const e = $('#ap'); if (e) e.textContent = Math.round(((i + 1) / fens.length) * 100); else return;
  }
  const clamp = (x) => Math.max(-1500, Math.min(1500, x)), sign = st.color === 'w' ? 1 : -1, mist = [];
  hist.forEach((m, i) => { if (m.color !== st.color) return; const loss = (clamp(ev[i].score) - clamp(ev[i + 1].score)) * sign; if (loss >= 120) mist.push({ i, m, loss, best: ev[i].best, fen: fens[i] }); });
  mist.sort((a, b) => b.loss - a.loss); const top = mist.slice(0, 3);
  const pts = (cp) => (cp >= 1200 ? 'rất nhiều (gần như thua luôn)' : cp >= 700 ? 'khoảng một con xe hay hơn' : cp >= 300 ? 'khoảng một con mã/tượng' : 'khoảng 1–2 con tốt');
  if (!top.length) { post.innerHTML = '<div class="card">🌟 Lu lu không thấy nước nào sai nặng. Em chơi rất chắc chắn!</div><button class="btn green big" id="again2">➕ Ván mới</button>'; }
  else post.innerHTML = `<div class="card"><b>${top.length} nước đáng tiếc nhất của em:</b>${top.map((x, k) => {
    const t = new Chess(x.fen); const bm = x.best ? t.move({ from: x.best.slice(0, 2), to: x.best.slice(2, 4), promotion: x.best[4] || 'q' }) : null;
    return `<div class="mist"><button class="btn ghost small" data-k="${k}">👀 Xem</button> Nước ${Math.floor(x.i / 2) + 1}: em đi <b>${x.m.san}</b> – mất ${pts(x.loss)}.${bm ? ` Nước tốt hơn: <b>${bm.san}</b>.` : ''}</div>`;
  }).join('')}<p class="cnt">Mũi tên đỏ = nước em đã đi, mũi tên xanh = nước Lu lu gợi ý.</p></div><button class="btn green big" id="again2">➕ Ván mới</button>`;
  post.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => { const x = top[+b.dataset.k]; const t = new Chess(x.fen); B.setPosition(gameMap(t)); B.unmark('last'); B.unmark('bad'); B.arrows([[x.m.from, x.m.to, '#e0453a'], ...(x.best ? [[x.best.slice(0, 2), x.best.slice(2, 4), '#15a34a']] : [])]); }));
  $('#again2').onclick = () => { ctx.S.playState = null; ctx.save(); playPage(ctx); };
}
