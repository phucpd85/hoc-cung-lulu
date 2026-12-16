// Giao diện: trang chủ (danh sách bài), trang bài học, trang bài tập (tự chấm), trang "Soi từng bước" (debug theo dõi biến).
(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const app = $('#app');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('cppkids_' + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem('cppkids_' + k, JSON.stringify(v)) };
  const solved = () => Object.fromEntries(Game.solvedIds().map((k) => [k, true]));
  const allEx = () => LESSONS.flatMap((l, li) => l.exercises.map((e) => ({ ...e, lesson: l, li })));
  const nextEx = (after) => { const all = allEx(), sv = solved(); const k = after ? all.findIndex((x) => x.id === after) : -1; return all.slice(k + 1).find((x) => !sv[x.id]) || all.find((x) => !sv[x.id]); };

  // ── tô màu cú pháp ──
  const KW = new Set(['if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'const', 'using', 'namespace', 'true', 'false', 'switch', 'case', 'default']);
  const TY = new Set(['int', 'double', 'float', 'char', 'bool', 'string', 'void', 'long', 'auto', 'unsigned', 'short']);
  const IO = new Set(['cout', 'cin', 'endl']);
  function highlightLine(line) {
    if (/^\s*#/.test(line)) return `<span class="tk-pp">${esc(line)}</span>`;
    let out = '', i = 0;
    while (i < line.length) {
      const rest = line.slice(i);
      let m;
      if ((m = rest.match(/^\/\/.*/))) { out += `<span class="tk-com">${esc(m[0])}</span>`; break; }
      if ((m = rest.match(/^"(\\.|[^"\\])*"?|^'(\\.|[^'\\])*'?/))) { out += `<span class="tk-str">${esc(m[0])}</span>`; i += m[0].length; continue; }
      if ((m = rest.match(/^\d+(\.\d+)?/))) { out += `<span class="tk-num">${m[0]}</span>`; i += m[0].length; continue; }
      if ((m = rest.match(/^[A-Za-z_]\w*/))) { const w = m[0]; out += KW.has(w) ? `<span class="tk-kw">${w}</span>` : TY.has(w) ? `<span class="tk-ty">${w}</span>` : IO.has(w) ? `<span class="tk-io">${w}</span>` : w; i += w.length; continue; }
      out += esc(line[i]); i++;
    }
    return out;
  }
  // ── khung soạn code: textarea trong suốt đè lên bản tô màu, có số dòng, dòng hiện tại/lỗi ──
  function makeEditor(host, code, opts = {}) {
    host.innerHTML = `<div class="editor"><div class="gutter"></div><div class="codewrap"><pre></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></div></div>`;
    const ta = $('textarea', host), pre = $('pre', host), gut = $('.gutter', host);
    let cur = 0, err = 0;
    const render = () => {
      const lines = ta.value.split('\n');
      pre.innerHTML = lines.map((l, i) => `<span class="ln${i + 1 === cur ? ' cur' : ''}${i + 1 === err ? ' err' : ''}">${highlightLine(l) || ' '}</span>`).join('');
      gut.innerHTML = lines.map((_, i) => `<div class="${i + 1 === cur ? 'cur' : ''}${i + 1 === err ? ' err' : ''}">${i + 1 === cur ? '▶' : ''}${i + 1}</div>`).join('');
      ta.style.height = pre.scrollHeight + 'px';
    };
    ta.value = code; ta.readOnly = !!opts.readOnly;
    ta.addEventListener('input', () => { cur = err = 0; render(); opts.onChange && opts.onChange(ta.value); });
    ta.addEventListener('keydown', (e) => {                          // Tab = 4 dấu cách, Enter giữ thụt lề
      if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
      if (e.key === 'Enter') { e.preventDefault(); const s = ta.selectionStart, before = ta.value.slice(0, s), indent = (before.split('\n').pop().match(/^\s*/) || [''])[0] + (/\{\s*$/.test(before) ? '    ' : ''); ta.setRangeText('\n' + indent, s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
    });
    render();
    return {
      get value() { return ta.value; }, set value(v) { ta.value = v; render(); },
      mark(c, e) { cur = c || 0; err = e || 0; render(); const el = pre.children[(c || e || 1) - 1]; if (el && opts.scroll !== false) el.scrollIntoView({ block: 'nearest' }); },
      readOnly(v) { ta.readOnly = v; },
    };
  }
  const norm = (s) => s.replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');

  // ── trang chủ ──
  function home() {
    const sv = solved();
    app.innerHTML = `
      <div class="hero"><div class="big">🤖</div><div><h1>Chào ${Game.name() ? esc(Game.name()) : 'bạn'}! Mình là Lu lu.</h1>
      <p>Cùng Lu lu học lập trình <b>C++</b> nhé: đọc bài ngắn, xem máy tính chạy <b>từng dòng lệnh</b>, rồi tự giải bài tập. Máy sẽ chấm điểm ngay!</p></div></div>
      ${(() => { const G = Game.S(), L = Game.level(), nx = nextEx(), td = G.days[new Date().toLocaleDateString('sv')] || 0;
        return `<div class="card prog"><div class="pl"><span class="pav">${G.avatar}</span><div><b>${G.name ? esc(G.name) : 'Bạn'}</b> · ${L.icon} Cấp ${L.n} — ${L.name}
          <div class="meter"><div class="meter-fill" style="width:${Math.round(L.pct * 100)}%"></div><span>${G.xp}${L.to ? '/' + L.to : ''} điểm</span></div>
          <div class="mini">🔥 ${Game.streakNow()} ngày liên tiếp · 🎯 hôm nay ${Math.min(td, G.goal)}/${G.goal} bài · ✅ ${Game.solvedIds().length}/${allEx().length} bài</div></div></div>
          ${nx ? `<a class="btn orange" href="#/bt/${nx.id}">▶ Làm tiếp: ${esc(nx.title)}</a>` : '<b>🏆 Bạn đã giải hết mọi bài!</b>'}</div>`; })()}
      ${(() => { const card = (l, i) => {
        const n = l.exercises.length, d = l.exercises.filter((e) => sv[e.id]).length, s = l.exercises.reduce((t, e) => t + ((Game.S().ex[e.id] || {}).stars || 0), 0);
        return `<a class="card lesson ${Game.lessonDone(l) ? 'ldone' : ''}" href="#/bai/${l.id}"><div class="em">${l.emoji}</div><div class="n">BÀI ${i + 1}${Game.lessonDone(l) ? ' · ✅ XONG' : ''}</div><h3>${l.title}</h3>
          <div class="meter small"><div class="meter-fill" style="width:${n ? Math.round(d / n * 100) : 0}%"></div><span>${d}/${n} bài · ⭐ ${s}/${n * 3}</span></div></a>`;
      };
        const basic = LESSONS.map((l, i) => [l, i]).filter(([l]) => l.section !== 'algo'), algo = LESSONS.map((l, i) => [l, i]).filter(([l]) => l.section === 'algo');
        return `<h2>📘 Phần 1: Cơ bản</h2><div class="grid">${basic.map(([l, i]) => card(l, i)).join('')}</div>`
          + (algo.length ? `<h2>🧠 Phần 2: Thuật toán — từ dễ đến khó</h2><p>Học xong phần cơ bản thì thử sức với các thuật toán nổi tiếng nhé! Mỗi bài khó hơn bài trước một chút.</p><div class="grid">${algo.map(([l, i]) => card(l, i)).join('')}</div>` : ''); })()}
      <div class="card"><h3>🔍 Soi từng bước</h3><p>Muốn biết máy tính "nghĩ" gì? Dán chương trình vào trang <b>Soi từng bước</b>, bấm ▶ để chạy từng lệnh và xem các hộp biến thay đổi.</p><a class="btn orange" href="#/soi">Mở trang Soi từng bước</a></div>`;
  }
  // ── trang bài học ──
  function lesson(id) {
    const i = LESSONS.findIndex((l) => l.id === id), l = LESSONS[i]; if (!l) return home();
    const sv = solved();
    app.innerHTML = `<a class="crumb" href="#/">← Tất cả bài học</a>
      <h1>${l.emoji} Bài ${i + 1}: ${l.title}</h1>
      <div class="card">${l.theory}</div>
      <h2>📺 Ví dụ</h2>
      ${l.examples.map((ex, k) => `<div class="card"><h3>${ex.title}</h3><div class="exed" id="exed${k}"></div>
        ${ex.input ? `<p>Dữ liệu nhập mẫu: <code>${esc(ex.input)}</code></p>` : ''}
        <a class="btn orange" href="#/soi?bai=${l.id}&vd=${k}">🔍 Soi từng bước</a></div>`).join('')}
      <h2>✏️ Bài tập</h2>
      ${l.exercises.map((e) => `<div class="card ex"><div><h3>${Game.starsHtml(e.id)} ${e.title}</h3><div class="desc">${e.desc}</div></div>
        <a class="btn ${sv[e.id] ? 'green' : ''}" href="#/bt/${e.id}">${sv[e.id] ? 'Làm lại' : 'Làm bài'} →</a></div>`).join('')}
      <div style="margin-top:16px">${i > 0 ? `<a class="btn ghost" href="#/bai/${LESSONS[i - 1].id}">← Bài trước</a>` : ''}${i < LESSONS.length - 1 ? `<a class="btn" href="#/bai/${LESSONS[i + 1].id}">Bài tiếp →</a>` : ''}</div>`;
    l.examples.forEach((ex, k) => makeEditor($('#exed' + k), ex.code, { readOnly: true }));
  }
  // ── trang bài tập ──
  function exercise(id) {
    const e = allEx().find((x) => x.id === id); if (!e) return home();
    const saved = store.get('code_' + id, e.starter);
    app.innerHTML = `<a class="crumb" href="#/bai/${e.lesson.id}">← ${e.lesson.emoji} ${e.lesson.title}</a>
      <h1>✏️ ${e.title}</h1>
      <div class="card desc">${e.desc}</div>
      <div id="ed"></div>
      <div style="margin:10px 0"><button class="btn green" id="check">✅ Kiểm tra</button><button class="btn orange" id="debug">🔍 Soi từng bước</button>
        <button class="btn ghost" id="hint">💡 Gợi ý</button><button class="btn ghost" id="reset">↺ Làm lại từ đầu</button></div>
      <div id="hintbox"></div><div id="result"></div>`;
    const ed = makeEditor($('#ed'), saved, { onChange: (v) => store.set('code_' + id, v) });
    Game.onOpen(id);
    $('h1').insertAdjacentHTML('beforeend', ' ' + Game.starsHtml(id, true));
    $('#hint').onclick = () => { if (!((Game.S().ex[id] || {}).stars) && !confirm('Xem gợi ý thì bài này tối đa 2 sao. Vẫn xem nhé?')) return; Game.onHint(id); $('#hintbox').innerHTML = `<div class="tip">💡 ${esc(e.hint)}</div>`; };
    $('#reset').onclick = () => { if (confirm('Xoá bài đang làm và bắt đầu lại?')) { ed.value = e.starter; store.set('code_' + id, e.starter); } };
    $('#debug').onclick = () => { store.set('soi', { code: ed.value, input: e.tests[0].in }); location.hash = '#/soi'; };
    $('#check').onclick = () => {
      const rows = e.tests.map((t) => { const r = CppKids.run(ed.value, t.in, { maxSteps: 300000, noTrace: true }); const ok = r.ok && norm(r.output) === norm(t.out); return { t, r, ok }; });
      const first = rows.find((x) => !x.r.ok);
      ed.mark(0, first ? first.r.errLine : 0);
      const all = rows.every((x) => x.ok), passed = rows.filter((x) => x.ok).length;
      const res = Game.onCheck(e, passed, rows.length);
      const nx = all ? nextEx(id) : null;
      $('#result').innerHTML = `<div class="card">${all ? Game.resultMsg(res) : Game.partialMsg(passed, rows.length)}
        ${first ? `<div class="note err"><div class="bot">🤖</div><div><b>Lu lu thấy lỗi:</b> ${esc(first.r.error)}</div></div>` : ''}
        <table class="tests"><tr><th>#</th><th>Nhập</th><th>Cần in ra</th><th>Bạn in ra</th><th></th></tr>
        ${rows.map((x, k) => `<tr><td>${k + 1}</td><td><pre>${esc(x.t.in) || '(không)'}</pre></td><td><pre>${esc(x.t.out)}</pre></td><td><pre>${esc(x.r.output)}</pre></td><td class="${x.ok ? 'pass' : 'fail'}">${x.ok ? '✔ Đúng' : '✘ Sai'}</td></tr>`).join('')}</table>
        ${all ? `${nx ? `<a class="btn orange" href="#/bt/${nx.id}">Bài tiếp: ${esc(nx.title)} →</a>` : ''}<a class="btn ghost" href="#/bai/${e.lesson.id}">Về bài học</a>` : ''}</div>`;
      if (all) Game.celebrate(res);
      $('h1 .stars') && ($('h1 .stars').outerHTML = Game.starsHtml(id, true));
    };
  }
  // ── trang soi từng bước ──
  const DEMO = '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 3, b = 5;\n    int tong = 0;\n    for (int i = a; i <= b; i++) {\n        tong += i;\n    }\n    cout << "Tong tu " << a << " den " << b << " la " << tong << endl;\n    return 0;\n}';
  function debugPage(q) {
    let code = DEMO, input = '';
    if (q.bai) { const l = LESSONS.find((x) => x.id === q.bai), ex = l && l.examples[+q.vd || 0]; if (ex) { code = ex.code; input = ex.input || ''; } }
    else { const s = store.get('soi', null); if (s) { code = s.code; input = s.input || ''; } }
    app.innerHTML = `<h1>🔍 Soi từng bước</h1>
      <p>Bấm <b>▶ Bước tiếp</b> để máy chạy từng lệnh. Dòng <span style="background:#fff1a8;padding:0 6px;border-radius:6px">vàng</span> là lệnh vừa chạy; các hộp biến vừa đổi sẽ <b>nhấp nháy</b>.</p>
      <div class="debug">
        <div>
          <div class="toolbar">
            <button class="btn ghost" id="first" title="Về đầu">⏮</button><button class="btn ghost" id="prev" title="Lùi 1 bước">◀ Lùi</button>
            <button class="btn" id="next">▶ Bước tiếp</button><button class="btn orange" id="play">⏩ Tự chạy</button><button class="btn ghost" id="last" title="Tới cuối">⏭</button>
            <input type="range" class="speed" id="speed" min="1" max="10" value="4" title="Tốc độ tự chạy"><span class="stepinfo" id="stepinfo"></span>
          </div>
          <div id="ed"></div>
          <div class="note" id="note"><div class="bot">🤖</div><div id="notetext">Sửa chương trình thoải mái, rồi bấm ▶ để bắt đầu!</div></div>
        </div>
        <div>
          <div class="card panel"><h3>📦 Các hộp biến</h3><div id="vars"><i>Chưa chạy</i></div></div>
          <div class="card panel"><h3>🖥️ Màn hình</h3><div class="console" id="console"></div></div>
          <div class="card panel"><h3>⌨️ Dữ liệu nhập (cho cin)</h3><textarea class="input" id="input" placeholder="Ví dụ: 5 7">${esc(input)}</textarea></div>
        </div>
      </div>`;
    const ed = makeEditor($('#ed'), code, { onChange: () => { res = null; idx = -1; show(); store.set('soi', { code: ed.value, input: $('#input').value }); } });
    let res = null, idx = -1, timer = null;
    $('#input').oninput = () => { res = null; idx = -1; show(); store.set('soi', { code: ed.value, input: $('#input').value }); };
    const ensure = () => { if (!res) { res = CppKids.run(ed.value, $('#input').value, { maxSteps: 3000 }); idx = -1; } return res; };
    function varsHtml(step, prev) {
      if (!step) return '<i>Chưa chạy</i>';
      const prevMap = new Map(); (prev ? prev.frames : []).forEach((f, fi) => f.vars.forEach((v) => prevMap.set(fi + '|' + f.fn + '|' + v.name + '|' + v.depth, v)));
      return step.frames.map((f, fi) => `<div class="frame"><div class="fn">${f.fn === 'main' ? '🏠 hàm main' : f.fn === '(toàn cục)' ? '🌍 biến toàn cục' : '🧩 trong hàm ' + esc(f.fn)}</div>
        ${f.vars.length ? `<table class="vars">${f.vars.map((v) => {
          const pv = prevMap.get(fi + '|' + f.fn + '|' + v.name + '|' + v.depth);
          if (v.isArr) {
            const nm = `<td class="nm">${esc(v.name)}${v.ref ? ' <span class="ty">(&amp;)</span>' : ''}</td><td class="ty">${esc(v.t)}${v.vec ? `<br><span class="vsz">${v.v.length ? v.v.length + (v.grid ? ' hàng' : ' phần tử') : 'rỗng'}</span>` : ''}</td>`;
            if (v.grid) {
              const cols = Math.max(0, ...v.v.map((r) => r.length));
              return `<tr>${nm}<td><table class="grid2"><tr><th></th>${Array.from({ length: cols }, (_, j) => `<th>[${j}]</th>`).join('')}</tr>${v.v.map((row, i) => `<tr><th>[${i}]</th>${row.map((x, j) => { const old = pv && pv.grid && pv.v[i] ? pv.v[i][j] : undefined; return `<td class="box ${prev && old !== x ? 'new' : ''} ${x === '?' ? 'unset' : ''}">${esc(x)}</td>`; }).join('')}${row.length ? '' : '<td class="emptyrow">rỗng</td>'}</tr>`).join('')}</table></td></tr>`;
            }
            return `<tr>${nm}<td><div class="arr">${v.v.map((x, k) => `<div class="cellw"><div class="box ${pv && pv.v[k] !== x ? 'new' : ''} ${x === '?' ? 'unset' : ''}">${esc(x)}</div><div class="idx">[${k}]</div></div>`).join('')}${v.vec && !v.v.length ? '<i class="emptyrow">(chưa có phần tử nào)</i>' : ''}</div></td></tr>`;
          }
          const changed = !pv || pv.v !== v.v;
          return `<tr><td class="nm">${esc(v.name)}${v.ref ? ' <span class="ty">(&amp;)</span>' : ''}</td><td class="ty">${esc(v.t)}</td><td>${pv && pv.v !== v.v ? `<span class="old">${esc(pv.v)}</span>` : ''}<span class="box ${changed && prev ? 'new' : ''} ${v.v === '?' ? 'unset' : ''}">${esc(v.v)}</span></td></tr>`;
        }).join('')}</table>` : '<i style="color:#9a8f80">(chưa có biến)</i>'}</div>`).join('');
    }
    function show() {
      if (!res || idx < 0) {
        ed.mark(0, 0); $('#vars').innerHTML = '<i>Chưa chạy</i>'; $('#console').textContent = ''; $('#stepinfo').textContent = '';
        $('#note').className = 'note'; $('#notetext').textContent = 'Sửa chương trình thoải mái, rồi bấm ▶ để bắt đầu!';
        if (res && !res.trace.length) { $('#note').className = 'note err'; $('#notetext').textContent = '❌ ' + res.error; ed.mark(0, res.errLine); }
        return;
      }
      const s = res.trace[idx], prev = idx > 0 ? res.trace[idx - 1] : null;
      ed.mark(s.error ? 0 : s.line, s.error ? s.line : 0);
      $('#vars').innerHTML = varsHtml(s, prev);
      $('#console').textContent = s.out || '';
      $('#stepinfo').textContent = `Bước ${idx + 1}/${res.trace.length}`;
      $('#note').className = 'note' + (s.error ? ' err' : '');
      $('#notetext').innerHTML = '<b>Lu lu:</b> ' + esc((s.error ? '' : `Dòng ${s.line}: `) + (s.note || 'chạy xong lệnh này'));
      $('#prev').disabled = $('#first').disabled = idx <= 0; $('#next').disabled = $('#last').disabled = idx >= res.trace.length - 1;
    }
    const go = (i) => { if (i > idx) Game.onDebugStep(); ensure(); if (!res.trace.length) { idx = -1; show(); return; } idx = Math.max(0, Math.min(res.trace.length - 1, i)); show(); };
    const stop = () => { clearInterval(timer); timer = null; $('#play').textContent = '⏩ Tự chạy'; };
    $('#next').onclick = () => { stop(); go(idx + 1); }; $('#prev').onclick = () => { stop(); go(idx - 1); };
    $('#first').onclick = () => { stop(); go(0); }; $('#last').onclick = () => { stop(); go(1e9); };
    $('#play').onclick = () => {
      if (timer) return stop();
      ensure(); if (idx >= res.trace.length - 1) idx = -1;
      $('#play').textContent = '⏸ Dừng';
      const tick = () => { if (!res || idx >= res.trace.length - 1) return stop(); go(idx + 1); };
      tick(); timer = setInterval(tick, 1300 / +$('#speed').value);
    };
    $('#speed').oninput = () => { if (timer) { stop(); $('#play').click(); } };
    show();
  }
  // ── điều hướng ──
  function route() {
    const h = location.hash.slice(1) || '/', [path, qs] = h.split('?'), q = Object.fromEntries(new URLSearchParams(qs || ''));
    const parts = path.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    Game.renderHud(); Game.askName();
    if (parts[0] === 'thanh-tich') Game.profilePage(app); else if (parts[0] === 'doi-qua') Game.giftPage(app); else if (parts[0] === 'bai') lesson(parts[1]); else if (parts[0] === 'bt') exercise(parts[1]); else if (parts[0] === 'soi') debugPage(q); else home();
  }
  addEventListener('hashchange', route); route();
})();
