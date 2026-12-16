// Trình chạy C++ thu nhỏ cho trẻ em (chạy ngay trong trình duyệt, không cần máy chủ).
// Hỗ trợ: int / long long / double / float / bool / char / string, mảng nhiều chiều, vector (vector lồng nhau), const, hàm (tham số thường + tham chiếu &),
// if / else, while, do-while, for, break, continue, return, cout << ... , cin >> ..., ++ --, += -= ..., toán tử ba ngôi,
// for (x : v), sqrt abs pow max min swap sort reverse accumulate max_element min_element. Ghi lại "dấu vết" từng bước: dòng vừa chạy, giá trị mọi biến, màn hình, lời giải thích.
(function (global) {
  'use strict';
  class CppError extends Error { constructor(msg, line) { super(msg); this.line = line; } }

  // ───────────── tách từ (token) ─────────────
  const TYPES = new Set(['int', 'long', 'double', 'float', 'bool', 'char', 'string', 'void', 'unsigned', 'short', 'auto', 'vector', 'size_t']);
  const KEYWORDS = new Set(['if', 'else', 'while', 'for', 'do', 'return', 'break', 'continue', 'const', 'true', 'false', 'using', 'namespace']);
  const OPS = ['<<=', '>>=', '<<', '>>', '<=', '>=', '==', '!=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '::', '+', '-', '*', '/', '%', '=', '<', '>', '!', '(', ')', '{', '}', '[', ']', ';', ',', '?', ':', '&', '|', '^', '.', '~'];
  function tokenize(src) {
    const toks = []; let i = 0, line = 1;
    while (i < src.length) {
      const c = src[i];
      if (c === '\n') { line++; i++; continue; }
      if (/\s/.test(c)) { i++; continue; }
      if (c === '#') { while (i < src.length && src[i] !== '\n') i++; continue; }          // #include …
      if (src.startsWith('//', i)) { while (i < src.length && src[i] !== '\n') i++; continue; }
      if (src.startsWith('/*', i)) { const j = src.indexOf('*/', i + 2); const end = j < 0 ? src.length : j + 2; for (let k = i; k < end; k++) if (src[k] === '\n') line++; i = end; continue; }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1]))) {
        let j = i; while (j < src.length && /[0-9.]/.test(src[j])) j++;
        if (/[eE]/.test(src[j])) { j++; if (/[+-]/.test(src[j])) j++; while (/[0-9]/.test(src[j])) j++; }
        const text = src.slice(i, j); while (/[lLuUfF]/.test(src[j] || '')) j++;
        toks.push({ k: 'num', v: Number(text), isFloat: /[.eE]/.test(text), line }); i = j; continue;
      }
      if (/[A-Za-z_]/.test(c)) { let j = i; while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++; toks.push({ k: 'id', v: src.slice(i, j), line }); i = j; continue; }
      if (c === '"' || c === "'") {
        let j = i + 1, s = '';
        while (j < src.length && src[j] !== c) {
          if (src[j] === '\n') throw new CppError(`Dòng ${line}: thiếu dấu ${c} đóng chuỗi`, line);
          if (src[j] === '\\') { j++; s += ({ n: '\n', t: '\t', '\\': '\\', '"': '"', "'": "'", 0: '\0' })[src[j]] ?? src[j]; } else s += src[j];
          j++;
        }
        if (j >= src.length) throw new CppError(`Dòng ${line}: thiếu dấu ${c} đóng`, line);
        toks.push(c === '"' ? { k: 'str', v: s, line } : { k: 'chr', v: s.charCodeAt(0) || 0, line }); i = j + 1; continue;
      }
      const op = OPS.find((o) => src.startsWith(o, i));
      if (!op) throw new CppError(`Dòng ${line}: ký tự lạ "${c}"`, line);
      toks.push({ k: 'op', v: op, line }); i += op.length;
    }
    toks.push({ k: 'eof', v: '', line });
    return toks;
  }

  // ───────────── phân tích cú pháp → cây ─────────────
  function parse(src) {
    const T = tokenize(src); let p = 0;
    const peek = (o = 0) => T[p + o], next = () => T[p++];
    const is = (v, o = 0) => T[p + o].v === v && (T[p + o].k === 'op' || T[p + o].k === 'id');
    const eat = (v) => { if (is(v)) return next(); const t = peek(); throw new CppError(`Dòng ${t.line}: cần "${v}" nhưng gặp "${t.v || 'hết chương trình'}"${v === ';' ? ' (quên dấu chấm phẩy ; ở cuối lệnh trước?)' : ''}`, t.line); };
    const isType = (o = 0) => { let q = o; if (is('const', q)) q++; if (is('std', q) && is('::', q + 1)) q += 2; return T[p + q].k === 'id' && TYPES.has(T[p + q].v); };
    function parseType() {
      let isConst = false; if (is('const')) { next(); isConst = true; }
      if (is('std') && is('::', 1)) { next(); next(); }
      if (is('vector')) {
        next(); eat('<'); const inner = parseType().t;
        if (is('>>')) T[p] = { k: 'op', v: '>', line: peek().line }; else eat('>');   // vector<vector<int>>
        return { t: `vector<${inner}>`, isConst };
      }
      let parts = [];
      while (peek().k === 'id' && TYPES.has(peek().v) && peek().v !== 'vector') parts.push(next().v);
      let t = parts.join(' ');
      if (/long/.test(t)) t = 'long long'; else if (/short|unsigned|size_t/.test(t)) t = 'int'; else if (t === 'float') t = 'double';
      return { t: t || 'int', isConst };
    }
    function program() {
      const funcs = {}, globals = [];
      while (peek().k !== 'eof') {
        if (is('using')) { while (!is(';')) next(); next(); continue; }
        if (!isType()) { const t = peek(); throw new CppError(`Dòng ${t.line}: không hiểu "${t.v}" ở đây (thiếu kiểu dữ liệu?)`, t.line); }
        let q = 0; if (is('const')) q++; if (is('std', q) && is('::', q + 1)) q += 2;
        if (is('vector', q)) { let d = 0; q++; do { const v = T[p + q].v; if (v === '<') d++; else if (v === '>') d--; else if (v === '>>') d -= 2; q++; } while (d > 0 && T[p + q].k !== 'eof'); }
        else while (T[p + q].k === 'id' && TYPES.has(T[p + q].v)) q++;
        if (T[p + q].k === 'id' && is('(', q + 1)) {
          const line = peek().line, ty = parseType(), name = next().v; eat('(');
          const params = [];
          while (!is(')')) {
            const pt = parseType(); let ref = false; if (is('&')) { next(); ref = true; }
            const pn = next().v; let arr = false; while (is('[')) { next(); if (!is(']')) next(); eat(']'); arr = true; }
            params.push({ t: pt.t, name: pn, ref: ref || arr, arr }); if (is(',')) next();
          }
          eat(')');
          if (is(';')) { next(); continue; }                       // khai báo trước (prototype)
          funcs[name] = { name, ret: ty.t, params, body: block(), line };
        } else globals.push(decl());
      }
      if (!funcs.main) throw new CppError('Chương trình cần có hàm int main() { ... }', 1);
      return { funcs, globals };
    }
    function block() { const line = eat('{').line, body = []; while (!is('}')) { if (peek().k === 'eof') throw new CppError(`Dòng ${line}: thiếu dấu } đóng khối`, line); body.push(stmt()); } eat('}'); return { k: 'block', body, line }; }
    function decl(noSemi) {
      const line = peek().line, ty = parseType(), items = [];
      do {
        const name = next(); if (name.k !== 'id') throw new CppError(`Dòng ${name.line}: cần tên biến`, name.line);
        let sizes = null, init = null, list = null, ctor = null;
        while (is('[')) { next(); (sizes = sizes || []).push(is(']') ? null : expr()); eat(']'); }
        if (sizes && sizes.slice(1).some((x) => !x)) throw new CppError(`Dòng ${line}: mảng nhiều chiều cần ghi kích thước các chiều sau, ví dụ a[][3]`, line);
        if (is('=')) { next(); if (is('{')) list = initList(); else init = assign(); }
        else if (is('{')) list = initList();
        else if (is('(')) { next(); ctor = []; while (!is(')')) { ctor.push(assign()); if (is(',')) next(); } eat(')'); }
        if (sizes && !sizes[0] && !list) throw new CppError(`Dòng ${line}: mảng cần kích thước`, line);
        if (!sizes && list && !ty.t.startsWith('vector')) { if (list.items.length > 1) throw new CppError(`Dòng ${line}: biến "${name.v}" chỉ chứa 1 giá trị (muốn nhiều giá trị thì dùng mảng)`, line); init = list.items[0] || { k: 'lit', v: { t: 'int', v: 0 }, line }; list = null; }
        if (ctor && !ty.t.startsWith('vector')) { init = ty.t === 'string' && ctor.length === 2 ? { k: 'strrep', n: ctor[0], c: ctor[1], line } : ctor[0]; ctor = null; }
        items.push({ name: name.v, sizes, init, list, ctor });
      } while (is(',') && next());
      if (!noSemi) eat(';');
      return { k: 'decl', t: ty.t, isConst: ty.isConst, items, line };
    }
    function initList() { const line = eat('{').line, items = []; while (!is('}')) { items.push(is('{') ? initList() : ternary()); if (is(',')) next(); } eat('}'); return { k: 'list', items, line }; }
    function stmt() {
      const t = peek(), line = t.line;
      if (is('{')) return block();
      if (is(';')) { next(); return { k: 'empty', line }; }
      if (isType()) return decl();
      if (is('if')) { next(); eat('('); const c = expr(); eat(')'); const th = stmt(); let el = null; if (is('else')) { const eline = next().line; el = stmt(); el.eline = eline; } return { k: 'if', c, th, el, line }; }
      if (is('while')) { next(); eat('('); const c = expr(); eat(')'); return { k: 'while', c, body: stmt(), line }; }
      if (is('switch')) {
        next(); eat('('); const c = expr(); eat(')'); eat('{'); const cases = [];
        while (!is('}')) {
          if (peek().k === 'eof') throw new CppError(`Dòng ${line}: thiếu dấu } đóng switch`, line);
          if (is('case')) { const cl = next().line; const v = ternary(); eat(':'); cases.push({ v, body: [], line: cl }); }
          else if (is('default')) { const cl = next().line; eat(':'); cases.push({ def: true, body: [], line: cl }); }
          else { if (!cases.length) throw new CppError(`Dòng ${peek().line}: trong switch, lệnh phải nằm sau "case ...:"`, peek().line); cases[cases.length - 1].body.push(stmt()); }
        }
        eat('}'); return { k: 'switch', c, cases, line };
      }
      if (is('do')) { next(); const body = stmt(); const wl = eat('while').line; eat('('); const c = expr(); eat(')'); eat(';'); return { k: 'dowhile', c, body, line, wl }; }
      if (is('for')) {
        next(); eat('('); let init = null;
        if (isType()) {                                             // for (int x : v)
          const save = p, ty = parseType(); let ref = false; if (is('&')) { next(); ref = true; }
          if (peek().k === 'id' && is(':', 1)) { const name = next().v; next(); const e = expr(); eat(')'); return { k: 'rfor', t: ty.t, ref, name, e, body: stmt(), line }; }
          p = save;
        }
        if (!is(';')) init = isType() ? decl(true) : { k: 'expr', e: expr(), line };
        eat(';'); const c = is(';') ? null : expr(); eat(';'); const inc = is(')') ? null : expr(); eat(')');
        return { k: 'for', init, c, inc, body: stmt(), line };
      }
      if (is('return')) { next(); const e = is(';') ? null : expr(); eat(';'); return { k: 'return', e, line }; }
      if (is('break')) { next(); eat(';'); return { k: 'break', line }; }
      if (is('continue')) { next(); eat(';'); return { k: 'continue', line }; }
      const e = expr(); eat(';'); return { k: 'expr', e, line };
    }
    // biểu thức theo độ ưu tiên
    function expr() { let e = assign(); while (is(',')) { next(); e = { k: 'comma', a: e, b: assign(), line: e.line }; } return e; }
    function assign() {
      const l = ternary();
      if (peek().k === 'op' && ['=', '+=', '-=', '*=', '/=', '%='].includes(peek().v)) { const op = next().v; return { k: 'assign', op, l, r: op === '=' && is('{') ? initList() : assign(), line: l.line }; }
      return l;
    }
    function ternary() { const c = binary(0); if (is('?')) { next(); const a = assign(); eat(':'); const b = assign(); return { k: 'tern', c, a, b, line: c.line }; } return c; }
    const LEVELS = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '<=', '>', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
    function binary(lv) {
      if (lv >= LEVELS.length) return unary();
      let l = binary(lv + 1);
      while (peek().k === 'op' && LEVELS[lv].includes(peek().v)) {
        // cout << a << b; cin >> a >> b
        const op = next().v; const r = binary(lv + 1);
        l = { k: 'bin', op, l, r, line: l.line };
      }
      return l;
    }
    function unary() {
      const t = peek();
      if (t.k === 'op' && ['!', '-', '+', '~', '*'].includes(t.v)) { next(); return { k: 'un', op: t.v, e: unary(), line: t.line }; }
      if (t.k === 'op' && (t.v === '++' || t.v === '--')) { next(); return { k: 'pre', op: t.v, e: unary(), line: t.line }; }
      if (is('(') && isType(1) && (T[p + 2].v === ')' || T[p + 3].v === ')')) { next(); const ty = parseType(); eat(')'); return { k: 'cast', t: ty.t, e: unary(), line: t.line }; }
      return postfix();
    }
    function postfix() {
      let e = primary();
      for (;;) {
        if (is('[')) { next(); const i = expr(); eat(']'); e = { k: 'index', a: e, i, line: e.line }; }
        else if (is('(') && e.k === 'var') { next(); const args = []; while (!is(')')) { args.push(assign()); if (is(',')) next(); } eat(')'); e = { k: 'call', name: e.name, args, line: e.line }; }
        else if (is('.') && peek(1).k === 'id') { next(); const m = next().v; if (is('(')) { next(); const args = []; while (!is(')')) { args.push(is('{') ? initList() : assign()); if (is(',')) next(); } eat(')'); e = { k: 'method', obj: e, m, args, line: e.line }; } else e = { k: 'method', obj: e, m, args: [], line: e.line }; }
        else if (peek().k === 'op' && (peek().v === '++' || peek().v === '--')) { e = { k: 'post', op: next().v, e, line: e.line }; }
        else return e;
      }
    }
    function primary() {
      const t = next();
      if (t.k === 'num') return { k: 'lit', v: { t: t.isFloat ? 'double' : 'int', v: t.v }, line: t.line };
      if (t.k === 'str') return { k: 'lit', v: { t: 'string', v: t.v }, line: t.line };
      if (t.k === 'chr') return { k: 'lit', v: { t: 'char', v: t.v }, line: t.line };
      if (t.k === 'id') {
        if (t.v === 'true' || t.v === 'false') return { k: 'lit', v: { t: 'bool', v: t.v === 'true' }, line: t.line };
        if (t.v === 'std' && is('::')) { next(); return primary(); }
        if (t.v === 'string' && is('::')) { next(); const w = next(); if (w.v !== 'npos') throw new CppError(`Dòng ${t.line}: chưa hỗ trợ string::${w.v}`, t.line); return { k: 'lit', v: { t: 'int', v: -1 }, line: t.line }; }
        if (t.v === 'string' && is('(')) { next(); const args = []; while (!is(')')) { args.push(assign()); if (is(',')) next(); } eat(')'); return args.length === 2 ? { k: 'strrep', n: args[0], c: args[1], line: t.line } : { k: 'cast', t: 'string', e: args[0] || { k: 'lit', v: { t: 'string', v: '' } }, line: t.line }; }
        if (t.v === 'vector' && is('<')) { p--; const ty = parseType(); let args = [], list = null; if (is('{')) list = initList(); else { eat('('); while (!is(')')) { args.push(assign()); if (is(',')) next(); } eat(')'); } return { k: 'mkvec', t: ty.t, args, list, line: t.line }; }
        if (t.v === 'greater' && is('<')) { next(); parseType(); eat('>'); eat('('); eat(')'); return { k: 'lit', v: { t: 'cmp', v: 'greater' }, line: t.line }; }
        if (t.v === 'endl') return { k: 'lit', v: { t: 'string', v: '\n' }, line: t.line, endl: true };
        return { k: 'var', name: t.v, line: t.line };
      }
      if (t.v === '(') { const e = expr(); eat(')'); return e; }
      throw new CppError(`Dòng ${t.line}: không hiểu "${t.v || 'hết chương trình'}"`, t.line);
    }
    return program();
  }

  // ───────────── chạy + ghi dấu vết ─────────────
  const INTY = new Set(['int', 'long long', 'char', 'bool']);
  // mảng / vector là một "hộp" { t: kiểu phần tử, arr: [...], vec }; phần tử của mảng 2 chiều / vector lồng là giá trị { t: 'array', ref: hộp con }
  const isVecT = (t) => typeof t === 'string' && t.startsWith('vector<');
  const vecElem = (t) => t.slice(7, -1);
  const isBoxT = (t) => isVecT(t) || (typeof t === 'string' && t.includes('['));
  const cloneBox = (b) => ({ t: b.t, vec: b.vec, arr: b.arr.map((x) => (x && x.t === 'array' ? { t: 'array', ref: cloneBox(x.ref) } : x)) });
  const typeText = (b) => (b.vec ? `vector<${b.t}>` : `${b.t.replace(/\[.*$/, '')}[${b.arr.length}]${(b.t.match(/\[.*$/) || [''])[0]}`);
  function conv(t, val, line) {
    if (val && val.t === 'array') { if (t === 'auto' || isBoxT(t)) { if (isVecT(t) && !val.ref.vec) throw new CppError(`Dòng ${line}: không gán mảng thường cho vector được`, line); return { t: 'array', ref: cloneBox(val.ref) }; } throw new CppError(`Dòng ${line}: không gán cả mảng/vector cho biến kiểu ${t} được`, line); }
    if (isBoxT(t)) throw new CppError(`Dòng ${line}: cần một ${isVecT(t) ? 'vector' : 'mảng'} nhưng lại đưa ${val && val.t === 'string' ? 'chữ' : 'một số'}`, line);
    if (val && (val.t === 'iter' || val.t === 'cmp')) throw new CppError(`Dòng ${line}: giá trị này không gán cho biến được`, line);
    if (t === 'auto') return { ...val };
    if (t === 'string') { if (val.t === 'char') return { t, v: String.fromCharCode(val.v) }; if (val.t !== 'string') throw new CppError(`Dòng ${line}: không gán số cho biến string được`, line); return { t, v: val.v }; }
    if (val.t === 'string') throw new CppError(`Dòng ${line}: không gán chữ (string) cho biến kiểu ${t} được`, line);
    let v = typeof val.v === 'boolean' ? (val.v ? 1 : 0) : val.v;
    if (t === 'long long') { if (typeof v === 'bigint') return { t, v: BigInt.asIntN(64, v) }; if (!isFinite(v)) return { t, v: 0n }; return { t, v: BigInt.asIntN(64, BigInt(Math.trunc(v))) }; }
    if (typeof v === 'bigint') v = Number(BigInt.asIntN(64, v));
    if (t === 'bool') return { t, v: v !== 0 };
    if (t === 'int') return { t, v: Math.trunc(v) | 0 };
    if (t === 'char') return { t, v: ((Math.trunc(v) % 256) + 256) % 256 };
    if (t === 'double') return { t, v: +v };
    return { t, v };
  }
  const num = (x) => (typeof x.v === 'boolean' ? (x.v ? 1 : 0) : x.v);
  const numN = (x) => Number(num(x));                       // luôn là Number (chỉ số mảng, kích thước…)
  const truthy = (x) => { const v = num(x); return typeof v === 'bigint' ? v !== 0n : !!v; };
  function fmtNum(t, v) {
    if (t === 'double') { if (!isFinite(v)) return v > 0 ? 'inf' : v < 0 ? '-inf' : 'nan'; if (Number.isInteger(v)) return String(v); return String(+v.toPrecision(6)); }
    return String(v);
  }
  function show(x) {                         // in ra màn hình như cout
    if (x.t === 'string') return x.v; if (x.t === 'char') return String.fromCharCode(x.v); if (x.t === 'bool') return x.v ? '1' : '0';
    return fmtNum(x.t, x.v);
  }
  function showVal(x) {                      // hiển thị trong bảng biến
    if (x === undefined) return '?';
    if (x.t === 'array') { const a = x.ref.arr; return `{${a.slice(0, 12).map(showVal).join(', ')}${a.length > 12 ? ', …' : ''}}`; }
    if (x.t === 'iter' || x.t === 'cmp' || x.t === 'void') return '…';
    if (x.t === 'string') return JSON.stringify(x.v); if (x.t === 'char') return `'${String.fromCharCode(x.v)}'`; if (x.t === 'bool') return x.v ? 'true' : 'false';
    return fmtNum(x.t, x.v);
  }
  const OPNAME = { '<': 'nhỏ hơn', '>': 'lớn hơn', '<=': 'nhỏ hơn hoặc bằng', '>=': 'lớn hơn hoặc bằng', '==': 'bằng', '!=': 'khác' };

  function run(src, input = '', opts = {}) {
    const MAX = opts.maxSteps || 5000;
    const trace = [], out = { s: '' };
    let ast;
    try { ast = parse(src); } catch (e) { return { ok: false, error: e.message, errLine: e.line, trace, output: '' }; }
    // luồng nhập như C++: đọc từng ký tự (cin >> bỏ qua khoảng trắng; getline đọc tới hết dòng)
    const IN = String(input).replace(/\r/g, ''); let ip = 0;
    const skipWs = () => { while (ip < IN.length && /\s/.test(IN[ip])) ip++; };
    const needMore = (line) => new CppError(`Dòng ${line}: chương trình cần nhập thêm dữ liệu (cin) nhưng ô "Dữ liệu nhập" đã hết`, line);
    const frames = []; let globalScope = new Map();
    const cell = (t, v, isConst) => ({ t, val: v, isConst });
    function find(name, line) {
      const f = frames[frames.length - 1];
      for (let i = f.scopes.length - 1; i >= 0; i--) if (f.scopes[i].has(name)) return f.scopes[i].get(name);
      if (globalScope.has(name)) return globalScope.get(name);
      throw new CppError(`Dòng ${line}: biến "${name}" chưa được khai báo`, line);
    }
    function declare(name, c, line) {
      const sc = frames.length ? frames[frames.length - 1].scopes.at(-1) : globalScope;
      if (sc.has(name)) throw new CppError(`Dòng ${line}: biến "${name}" đã khai báo rồi`, line);
      sc.set(name, c);
    }
    function desc(name, c, depth) {
      const r = c.ref ? c.ref : c;
      if (!r.arr) return { name, depth, t: r.t, v: showVal(r.val), ref: !!c.ref };
      const o = { name, depth, t: typeText(r), isArr: true, vec: !!r.vec, ref: !!c.ref };
      if (isBoxT(r.t)) { o.grid = true; o.v = r.arr.map((x) => (x && x.t === 'array' ? x.ref.arr.map(showVal) : [])); } else o.v = r.arr.map(showVal);
      return o;
    }
    function snapshot() {                     // bản chụp tất cả biến theo khung hàm
      const fr = frames.map((f) => {
        const vars = [];
        f.scopes.forEach((sc, depth) => sc.forEach((c, name) => vars.push(desc(name, c, depth))));
        return { fn: f.name, vars };
      });
      const g = []; globalScope.forEach((c, name) => g.push(desc(name, c, 0)));
      if (g.length) fr.unshift({ fn: '(toàn cục)', vars: g });
      return fr;
    }
    let nsteps = 0, lastLine = 1;
    function step(line, note) {
      if (++nsteps > MAX) throw new CppError(`Chạy quá ${MAX} bước — có thể vòng lặp không bao giờ dừng?`, line);
      lastLine = line;
      if (opts.noTrace) return;                    // chấm bài: chỉ đếm bước, không chụp biến (nhanh)
      trace.push({ line, note: note || '', frames: snapshot(), out: out.s });
    }
    // ── biểu thức (trả về {t, v}; lv = có thể gán) ──
    function lref(e) {
      if (e.k === 'var') { const c = find(e.name, e.line); const r = c.ref || c;
        if (r.arr && r.vec) { const vt = `vector<${r.t}>`; return { get: () => ({ t: 'array', ref: r }), set: (v) => { if (r.isConst) throw new CppError(`Dòng ${e.line}: "${e.name}" là hằng (const), không đổi được`, e.line); r.arr = conv(vt, v, e.line).ref.arr; }, name: e.name, t: vt, box: true }; }
        if (r.arr) throw new CppError(`Dòng ${e.line}: "${e.name}" là mảng, cần chỉ số như ${e.name}[0]`, e.line); return { get: () => r.val, set: (v) => { if (r.isConst) throw new CppError(`Dòng ${e.line}: "${e.name}" là hằng (const), không đổi được`, e.line); r.val = conv(r.t, v, e.line); }, name: e.name, t: r.t }; }
      if (e.k === 'index') {
        let P = null, bv, bname;
        if (e.a.k === 'var') { const c = find(e.a.name, e.line), r = c.ref || c; bname = e.a.name; bv = r.arr ? { t: 'array', ref: r } : r.val; if (bv === undefined) throw new CppError(`Dòng ${e.line}: biến "${bname}" chưa có giá trị`, e.line); }
        else if (e.a.k === 'index') { P = lref(e.a); bname = P.name; bv = P.get(); if (bv === undefined) throw new CppError(`Dòng ${e.line}: ô ${bname} chưa có giá trị`, e.line); }
        else { bv = evalE(e.a); bname = exprText(e.a); }
        const i = numN(evalE(e.i));
        if (bv.t === 'array') {
          const b = bv.ref, n = b.arr.length;
          if (i < 0 || i >= n || !Number.isInteger(i)) throw new CppError(b.vec ? `Dòng ${e.line}: ${bname}[${i}] vượt ra ngoài vector (${n ? `${bname} có ${n} phần tử: ${bname}[0] … ${bname}[${n - 1}]` : `${bname} đang rỗng — cần push_back trước`})` : `Dòng ${e.line}: ${bname}[${i}] vượt ra ngoài mảng (chỉ có ${bname}[0] … ${bname}[${n - 1}])`, e.line);
          return { get: () => b.arr[i], set: (v) => { if (isBoxT(b.t) && !b.vec) throw new CppError(`Dòng ${e.line}: không gán cả một hàng ${bname}[${i}] được — hãy gán từng ô ${bname}[${i}][j]`, e.line); if (b.isConst) throw new CppError(`Dòng ${e.line}: "${bname}" là hằng (const), không đổi được`, e.line); b.arr[i] = conv(b.t, v, e.line); }, name: `${bname}[${i}]`, t: b.t, box: isBoxT(b.t) };
        }
        if (bv.t === 'string') {
          const s = bv.v, par = P || lref(e.a); if (i < 0 || i >= s.length || !Number.isInteger(i)) throw new CppError(`Dòng ${e.line}: ${bname}[${i}] vượt ra ngoài chuỗi (dài ${s.length})`, e.line);
          return { get: () => ({ t: 'char', v: par.get().v.charCodeAt(i) }), set: (v) => { const cur = par.get().v; par.set({ t: 'string', v: cur.slice(0, i) + String.fromCharCode(num(v)) + cur.slice(i + 1) }); }, name: `${bname}[${i}]`, t: 'char' };   // đọc/ghi theo chuỗi HIỆN TẠI
        }
        throw new CppError(`Dòng ${e.line}: "${bname}" không phải mảng`, e.line);
      }
      throw new CppError(`Dòng ${e.line}: vế trái của phép gán phải là một biến`, e.line);
    }
    function arith(op, a, b, line) {
      if (a.t === 'array' && !a.ref.vec && (op === '+' || op === '-') && INTY.has(b.t)) a = { t: 'iter', ref: a.ref, i: 0 };     // a + n (dùng với sort)
      if (a.t === 'iter' || b.t === 'iter') {
        if (a.t === 'iter' && INTY.has(b.t) && (op === '+' || op === '-')) return { ...a, i: a.i + (op === '+' ? 1 : -1) * numN(b) };
        if (a.t === 'iter' && b.t === 'iter' && op === '-') return { t: 'int', v: a.i - b.i };
        if (a.t === 'iter' && b.t === 'iter' && (op === '==' || op === '!=')) return { t: 'bool', v: (a.i === b.i && a.ref === b.ref) === (op === '==') };
        throw new CppError(`Dòng ${line}: phép "${op}" không dùng được ở đây`, line);
      }
      if (a.t === 'array' || b.t === 'array') throw new CppError(`Dòng ${line}: phép "${op}" không dùng với cả mảng/vector — hãy dùng từng phần tử`, line);
      if (a.t === 'cmp' || b.t === 'cmp' || a.t === 'void' || b.t === 'void') throw new CppError(`Dòng ${line}: phép "${op}" không dùng được ở đây`, line);
      if (op === '+' && (a.t === 'string' || b.t === 'string')) {
        const s = (x) => (x.t === 'string' ? x.v : x.t === 'char' ? String.fromCharCode(x.v) : null);
        if (s(a) === null || s(b) === null) throw new CppError(`Dòng ${line}: không cộng chữ với số được (dùng to_string)`, line);
        return { t: 'string', v: s(a) + s(b) };
      }
      if (['==', '!=', '<', '>', '<=', '>='].includes(op) && a.t === 'string' && b.t === 'string') { const x = a.v, y = b.v; return { t: 'bool', v: { '==': x === y, '!=': x !== y, '<': x < y, '>': x > y, '<=': x <= y, '>=': x >= y }[op] }; }
      if (a.t === 'string' || b.t === 'string') throw new CppError(`Dòng ${line}: phép "${op}" không dùng với chữ (string)`, line);
      const isInt = INTY.has(a.t) && INTY.has(b.t), LL = isInt && (a.t === 'long long' || b.t === 'long long');
      if (LL) {
        const X = BigInt(num(a)), Y = BigInt(num(b)), w = (v) => ({ t: 'long long', v: BigInt.asIntN(64, v) });
        switch (op) {
          case '+': return w(X + Y); case '-': return w(X - Y); case '*': return w(X * Y);
          case '/': if (Y === 0n) throw new CppError(`Dòng ${line}: chia cho 0!`, line); return w(X / Y);
          case '%': if (Y === 0n) throw new CppError(`Dòng ${line}: chia lấy dư cho 0!`, line); return w(X % Y);
          case '<': return { t: 'bool', v: X < Y }; case '>': return { t: 'bool', v: X > Y }; case '<=': return { t: 'bool', v: X <= Y }; case '>=': return { t: 'bool', v: X >= Y };
          case '==': return { t: 'bool', v: X === Y }; case '!=': return { t: 'bool', v: X !== Y };
          case '&': return w(X & Y); case '|': return w(X | Y); case '^': return w(X ^ Y);
        }
      }
      const x = numN(a), y = numN(b), rt = isInt ? 'int' : 'double';
      switch (op) {
        case '+': return conv(rt, { t: rt, v: x + y }); case '-': return conv(rt, { t: rt, v: x - y }); case '*': return conv(rt, { t: rt, v: x * y });
        case '/': if (isInt) { if (y === 0) throw new CppError(`Dòng ${line}: chia cho 0!`, line); return { t: rt, v: Math.trunc(x / y) }; } return { t: 'double', v: x / y };
        case '%': if (!isInt) throw new CppError(`Dòng ${line}: phép % chỉ dùng cho số nguyên`, line); if (y === 0) throw new CppError(`Dòng ${line}: chia lấy dư cho 0!`, line); return { t: rt, v: x % y };
        case '<': return { t: 'bool', v: x < y }; case '>': return { t: 'bool', v: x > y }; case '<=': return { t: 'bool', v: x <= y }; case '>=': return { t: 'bool', v: x >= y };
        case '==': return { t: 'bool', v: x === y }; case '!=': return { t: 'bool', v: x !== y };
        case '&': return { t: 'int', v: x & y }; case '|': return { t: 'int', v: x | y }; case '^': return { t: 'int', v: x ^ y };
      }
      throw new CppError(`Dòng ${line}: không hỗ trợ phép ${op}`, line);
    }
    let pendingNotes = [];
    function evalE(e) {
      switch (e.k) {
        case 'lit': return e.v;
        case 'var': { const c = find(e.name, e.line), r = c.ref || c; if (r.arr) return { t: 'array', ref: r }; if (r.val === undefined) throw new CppError(`Dòng ${e.line}: biến "${e.name}" chưa có giá trị (chưa gán) mà đã dùng`, e.line); return r.val; }
        case 'index': { const r = lref(e), v = r.get(); if (v === undefined) throw new CppError(`Dòng ${e.line}: ô ${r.name} chưa có giá trị (mảng chưa được gán) mà đã dùng`, e.line); return v; }
        case 'comma': evalE(e.a); return evalE(e.b);
        case 'tern': return truthy(evalE(e.c)) ? evalE(e.a) : evalE(e.b);
        case 'cast': return conv(e.t, evalE(e.e), e.line);
        case 'un': { const v = evalE(e.e);
          if (e.op === '*') { if (v.t !== 'iter') throw new CppError(`Dòng ${e.line}: dấu * ở đây chỉ dùng với kết quả của max_element / min_element`, e.line); if (v.i < 0 || v.i >= v.ref.arr.length) throw new CppError(`Dòng ${e.line}: vị trí nằm ngoài mảng/vector (mảng rỗng?)`, e.line); return v.ref.arr[v.i]; }
          if (e.op === '!') return { t: 'bool', v: !truthy(v) }; if (e.op === '-') return arith('-', { t: v.t === 'double' ? 'double' : 'int', v: 0 }, v, e.line); if (e.op === '~') return { t: 'int', v: ~numN(v) }; return v; }
        case 'pre': case 'post': {
          const r = lref(e.e), old = r.get(); if (old === undefined) throw new CppError(`Dòng ${e.line}: biến "${r.name}" chưa có giá trị`, e.line);
          { const ov = num(old); r.set({ t: old.t, v: typeof ov === 'bigint' ? ov + (e.op === '++' ? 1n : -1n) : ov + (e.op === '++' ? 1 : -1) }); } pendingNotes.push(`${r.name} ${e.op === '++' ? 'tăng' : 'giảm'} từ ${showVal(old)} thành ${showVal(r.get())}`);
          return e.k === 'pre' ? r.get() : old;
        }
        case 'assign': {
          const r = lref(e.l); let v = e.r.k === 'list' ? fromList(r.t, e.r, e.line) : evalE(e.r); const old = r.get(), oldTxt = old === undefined ? null : showVal(old);
          if (e.op !== '=') { if (old === undefined) throw new CppError(`Dòng ${e.line}: biến "${r.name}" chưa có giá trị`, e.line); v = arith(e.op[0], old, v, e.line); }
          r.set(v); pendingNotes.push(oldTxt === null ? `${r.name} = ${showVal(r.get())}` : `${r.name}: ${oldTxt} → ${showVal(r.get())}`);
          return r.get();
        }
        case 'bin': {
          if (e.op === '<<' && isStream(e, 'cout')) { for (const it of streamItems(e)) { const v = evalE(it); if (v.t === 'array' || v.t === 'iter' || v.t === 'void' || v.t === 'cmp') throw new CppError(v.t === 'array' ? `Dòng ${e.line}: cout không in cả mảng/vector ${exprText(it)} được — hãy dùng vòng lặp in từng phần tử` : `Dòng ${e.line}: cout không in được ${exprText(it)}`, e.line); out.s += show(v); } return { t: 'int', v: 0 }; }
          if (e.op === '>>' && isStream(e, 'cin')) {
            for (const it of streamItems(e)) {
              const r = lref(it); skipWs(); if (ip >= IN.length) throw needMore(e.line);
              let v;
              if (r.t === 'string') { let j = ip; while (j < IN.length && !/\s/.test(IN[j])) j++; v = { t: 'string', v: IN.slice(ip, j) }; ip = j; }
              else if (r.t === 'char') v = { t: 'char', v: IN.charCodeAt(ip++) };
              else {
                const m = (r.t === 'double' ? /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/ : /^[-+]?\d+/).exec(IN.slice(ip, ip + 40));
                if (!m) { const bad = IN.slice(ip).split(/\s/)[0]; throw new CppError(`Dòng ${e.line}: nhập "${bad}" nhưng ${r.name} cần một số`, e.line); }
                ip += m[0].length; v = r.t === 'long long' ? { t: 'long long', v: BigInt(m[0]) } : { t: r.t === 'double' ? 'double' : 'int', v: Number(m[0]) };
              }
              r.set(v); pendingNotes.push(`nhập ${r.name} = ${showVal(r.get())}`);
            }
            return { t: 'int', v: 0 };
          }
          if (e.op === '&&') return { t: 'bool', v: truthy(evalE(e.l)) && truthy(evalE(e.r)) };
          if (e.op === '||') return { t: 'bool', v: truthy(evalE(e.l)) || truthy(evalE(e.r)) };
          return arith(e.op, evalE(e.l), evalE(e.r), e.line);
        }
        case 'call': return call(e);
        case 'mkvec': return makeVec(e.t, e.args, e.list, e.line);
        case 'list': throw new CppError(`Dòng ${e.line}: danh sách { … } chỉ dùng khi khai báo hoặc gán cho mảng/vector`, e.line);
        case 'method': {
          if (e.obj.k === 'var' && e.obj.name === 'cin') {          // cin.ignore() / cin.ignore(n, '\n')
            if (e.m !== 'ignore') throw new CppError(`Dòng ${e.line}: chưa hỗ trợ cin.${e.m}()`, e.line);
            if (!e.args.length) { if (ip < IN.length) ip++; return { t: 'void' }; }
            const n = numN(evalE(e.args[0])), d = e.args[1] ? String.fromCharCode(numN(evalE(e.args[1]))) : null;
            for (let k = 0; k < n && ip < IN.length; k++) if (IN[ip++] === d) break;
            return { t: 'void' };
          }
          const o = evalE(e.obj); if (o.t === 'array') return vecMethod(o.ref, e);
          if (o.t !== 'string') throw new CppError(`Dòng ${e.line}: .${e.m}() chỉ dùng cho string`, e.line);
          return strMethod(o.v, e);
        }
        case 'strrep': { const n = numN(evalE(e.n)), c = evalE(e.c); if (n < 0 || n > 100000) throw new CppError(`Dòng ${e.line}: độ dài chuỗi ${n} không hợp lệ`, e.line); return { t: 'string', v: (c.t === 'string' ? c.v : String.fromCharCode(numN(c))).slice(0, 1).repeat(n) }; }
      }
      throw new CppError(`Dòng ${e.line}: biểu thức không hợp lệ`, e.line);
    }
    function zeroOf(t, line) { if (t === 'string') return { t, v: '' }; if (isVecT(t)) return { t: 'array', ref: { t: vecElem(t), vec: true, arr: [] } }; return conv(t, { t: 'int', v: 0 }, line); }
    function fromList(t, L, line) {                 // { … } → vector kiểu t
      if (!isVecT(t)) throw new CppError(`Dòng ${line}: danh sách { … } chỉ gán được cho vector`, line);
      const et = vecElem(t);
      return { t: 'array', ref: { t: et, vec: true, arr: L.items.map((x) => (x.k === 'list' ? fromList(et, x, line) : conv(et, evalE(x), line))) } };
    }
    function makeVec(t, args, list, line) {          // vector<T>(n, giá trị) hoặc vector<T>{…}
      if (list) return fromList(t, list, line);
      const et = vecElem(t);
      if (!args.length) return zeroOf(t, line);
      if (args.length === 1) { const a0 = evalE(args[0]); if (a0.t === 'array') return conv(t, a0, line); args = [{ k: 'lit', v: a0 }]; }
      const n = numN(evalE(args[0]));
      if (!Number.isInteger(n) || n < 0 || n > 100000) throw new CppError(`Dòng ${line}: số phần tử vector ${n} không hợp lệ`, line);
      const fill = args[1] ? conv(et, evalE(args[1]), line) : zeroOf(et, line);
      return { t: 'array', ref: { t: et, vec: true, arr: Array.from({ length: n }, () => (fill.t === 'array' ? { t: 'array', ref: cloneBox(fill.ref) } : fill)) } };
    }
    function makeArr(bt, dims, L, fill, line) {      // mảng nhiều chiều kiểu C
      const n = dims[0], rest = dims.slice(1), et = bt + rest.map((d) => `[${d}]`).join('');
      let items = L ? L.items : null;
      if (items && rest.length && items.length && items.every((x) => x.k !== 'list')) { const per = rest.reduce((a, b) => a * b, 1), ch = []; for (let k = 0; k < items.length; k += per) ch.push({ k: 'list', items: items.slice(k, k + per) }); items = ch; }
      if (items && items.length > n) throw new CppError(`Dòng ${line}: danh sách có ${items.length} giá trị nhưng mảng chỉ có ${n} ô`, line);
      const arr = [];
      for (let k = 0; k < n; k++) {
        const it = items ? items[k] : undefined;
        if (rest.length) arr.push({ t: 'array', ref: makeArr(bt, rest, it && it.k === 'list' ? it : (items ? { items: [] } : null), fill || !!items, line) });
        else arr.push(it ? conv(bt, evalE(it), line) : (fill || items ? zeroOf(bt, line) : undefined));
      }
      return { t: et, arr, vec: false };
    }
    function vecMethod(b, e) {
      const nm = exprText(e.obj), m = e.m, a = e.args, n = b.arr.length;
      const arg = (x) => (x.k === 'list' ? fromList(b.t, x, e.line) : conv(b.t, evalE(x), e.line));
      const mut = () => { if (!b.vec) throw new CppError(`Dòng ${e.line}: mảng thường không có .${m}() — chỉ vector mới có`, e.line); if (b.isConst) throw new CppError(`Dòng ${e.line}: "${nm}" là hằng (const), không đổi được`, e.line); };
      const need = (k) => { if (a.length !== k) throw new CppError(`Dòng ${e.line}: .${m}() cần ${k} giá trị trong ngoặc`, e.line); };
      const emptyErr = () => { if (!n) throw new CppError(`Dòng ${e.line}: ${nm} đang rỗng nên không có phần tử để lấy (.${m}())`, e.line); };
      const itOf = (x) => { const v = evalE(x); if (v.t !== 'iter' || v.ref !== b) throw new CppError(`Dòng ${e.line}: .${m}() cần vị trí dạng ${nm}.begin() + k`, e.line); if (v.i < 0 || v.i > n) throw new CppError(`Dòng ${e.line}: vị trí ${v.i} nằm ngoài ${nm}`, e.line); return v.i; };
      switch (m) {
        case 'size': if (!b.vec) break; return { t: 'int', v: n };
        case 'empty': if (!b.vec) break; return { t: 'bool', v: n === 0 };
        case 'push_back': case 'emplace_back': { mut(); need(1); const v = arg(a[0]); b.arr.push(v); pendingNotes.push(`thêm ${showVal(v)} vào cuối ${nm} → ${nm} có ${b.arr.length} phần tử`); return { t: 'void' }; }
        case 'pop_back': { mut(); need(0); emptyErr(); const v = b.arr.pop(); pendingNotes.push(`bỏ phần tử cuối ${showVal(v)} khỏi ${nm} → còn ${b.arr.length} phần tử`); return { t: 'void' }; }
        case 'back': mut(); emptyErr(); return b.arr[n - 1];
        case 'front': mut(); emptyErr(); return b.arr[0];
        case 'clear': { mut(); b.arr = []; pendingNotes.push(`xoá hết ${nm} → rỗng`); return { t: 'void' }; }
        case 'resize': { mut(); const k = numN(evalE(a[0])); if (!Number.isInteger(k) || k < 0 || k > 100000) throw new CppError(`Dòng ${e.line}: kích thước ${k} không hợp lệ`, e.line); const fill = a[1] ? conv(b.t, evalE(a[1]), e.line) : zeroOf(b.t, e.line); while (b.arr.length > k) b.arr.pop(); while (b.arr.length < k) b.arr.push(fill.t === 'array' ? { t: 'array', ref: cloneBox(fill.ref) } : fill); pendingNotes.push(`${nm} đổi thành ${k} phần tử`); return { t: 'void' }; }
        case 'begin': mut(); return { t: 'iter', ref: b, i: 0 };
        case 'end': mut(); return { t: 'iter', ref: b, i: n };
        case 'insert': { mut(); need(2); const k = itOf(a[0]), v = arg(a[1]); b.arr.splice(k, 0, v); pendingNotes.push(`chèn ${showVal(v)} vào ${nm}[${k}]`); return { t: 'void' }; }
        case 'erase': { mut(); const k = itOf(a[0]), k2 = a[1] ? itOf(a[1]) : k + 1; if (k >= n) throw new CppError(`Dòng ${e.line}: không có phần tử ở vị trí ${k} để xoá`, e.line); const gone = b.arr.splice(k, k2 - k); pendingNotes.push(`xoá ${gone.map(showVal).join(', ')} khỏi ${nm}`); return { t: 'void' }; }
      }
      throw new CppError(`Dòng ${e.line}: ${b.vec ? 'vector' : 'mảng'} chưa hỗ trợ .${m}()`, e.line);
    }
    function strMethod(str, e) {
      const m = e.m, a = e.args, nm = exprText(e.obj), N = str.length;
      const sv = (x) => { const v = evalE(x); return v.t === 'string' ? v.v : v.t === 'char' ? String.fromCharCode(v.v) : (() => { throw new CppError(`Dòng ${e.line}: .${m}() cần chữ hoặc ký tự`, e.line); })(); };
      const pos = (x, lim = N) => { const p = numN(evalE(x)); if (!Number.isInteger(p) || p < 0 || p > lim) throw new CppError(`Dòng ${e.line}: vị trí ${p} nằm ngoài chuỗi ${nm} (dài ${N})`, e.line); return p; };
      const write = (v, note) => { const r = lref(e.obj); r.set({ t: 'string', v }); pendingNotes.push(`${nm} = ${JSON.stringify(v)}${note ? ' (' + note + ')' : ''}`); return { t: 'void' }; };
      switch (m) {
        case 'length': case 'size': return { t: 'int', v: N };
        case 'empty': return { t: 'bool', v: N === 0 };
        case 'substr': { const p = pos(a[0]), n = a[1] ? numN(evalE(a[1])) : undefined; return { t: 'string', v: str.substr(p, n) }; }
        case 'find': case 'rfind': { const x = sv(a[0]), from = a[1] ? numN(evalE(a[1])) : undefined; const i = m === 'find' ? str.indexOf(x, from ?? 0) : str.lastIndexOf(x, from ?? Infinity); return { t: 'int', v: i }; }
        case 'at': { const p = numN(evalE(a[0])); if (p < 0 || p >= N) throw new CppError(`Dòng ${e.line}: ${nm}.at(${p}) nằm ngoài chuỗi (dài ${N})`, e.line); return { t: 'char', v: str.charCodeAt(p) }; }
        case 'back': case 'front': if (!N) throw new CppError(`Dòng ${e.line}: chuỗi ${nm} đang rỗng`, e.line); return { t: 'char', v: str.charCodeAt(m === 'back' ? N - 1 : 0) };
        case 'push_back': return write(str + sv(a[0]), 'thêm vào cuối');
        case 'append': return write(str + sv(a[0]), 'nối thêm');
        case 'pop_back': if (!N) throw new CppError(`Dòng ${e.line}: chuỗi ${nm} đang rỗng, không pop_back được`, e.line); return write(str.slice(0, -1), 'bỏ ký tự cuối');
        case 'clear': return write('', 'xoá hết');
        case 'insert': { const p = pos(a[0]), x = sv(a[1]); return write(str.slice(0, p) + x + str.slice(p), `chèn ở vị trí ${p}`); }
        case 'erase': { if (!a.length) return write('', 'xoá hết'); const p = pos(a[0]), n = a[1] ? numN(evalE(a[1])) : N; return write(str.slice(0, p) + str.slice(p + Math.max(0, n)), `xoá từ vị trí ${p}`); }
        case 'replace': { const p = pos(a[0]), n = numN(evalE(a[1])), x = sv(a[2]); return write(str.slice(0, p) + x + str.slice(p + Math.max(0, n)), `thay từ vị trí ${p}`); }
        case 'begin': case 'end': { const lr = lref(e.obj); return { t: 'iter', sref: lr, i: m === 'begin' ? 0 : N, ref: lr.name }; }
      }
      throw new CppError(`Dòng ${e.line}: string chưa hỗ trợ .${m}()`, e.line);
    }
    function isStream(e, name) { let x = e; while (x.k === 'bin' && x.op === (name === 'cout' ? '<<' : '>>')) x = x.l; return x.k === 'var' && x.name === name; }
    function streamItems(e) { const items = []; let x = e; while (x.k === 'bin') { items.unshift(x.r); x = x.l; } return items; }
    const BUILTIN = {
      sqrt: (a) => ({ t: 'double', v: Math.sqrt(numN(a[0])) }), abs: (a) => { const v = num(a[0]); return typeof v === 'bigint' ? { t: 'long long', v: v < 0n ? -v : v } : { t: a[0].t === 'double' ? 'double' : 'int', v: Math.abs(v) }; },
      pow: (a) => ({ t: 'double', v: Math.pow(numN(a[0]), numN(a[1])) }), max: (a) => (num(a[0]) >= num(a[1]) ? a[0] : a[1]), min: (a) => (num(a[0]) <= num(a[1]) ? a[0] : a[1]),
      to_string: (a) => ({ t: 'string', v: show(a[0]) }),
      toupper: (a) => ({ t: 'int', v: String.fromCharCode(numN(a[0])).toUpperCase().charCodeAt(0) }), tolower: (a) => ({ t: 'int', v: String.fromCharCode(numN(a[0])).toLowerCase().charCodeAt(0) }),
      isdigit: (a) => ({ t: 'bool', v: /[0-9]/.test(String.fromCharCode(numN(a[0]))) }), isalpha: (a) => ({ t: 'bool', v: /[A-Za-z]/.test(String.fromCharCode(numN(a[0]))) }),
      isalnum: (a) => ({ t: 'bool', v: /[A-Za-z0-9]/.test(String.fromCharCode(numN(a[0]))) }), isspace: (a) => ({ t: 'bool', v: /\s/.test(String.fromCharCode(numN(a[0]))) }),
      isupper: (a) => ({ t: 'bool', v: /[A-Z]/.test(String.fromCharCode(numN(a[0]))) }), islower: (a) => ({ t: 'bool', v: /[a-z]/.test(String.fromCharCode(numN(a[0]))) }),
      ispunct: (a) => ({ t: 'bool', v: /[!-\/:-@\[-`{-~]/.test(String.fromCharCode(numN(a[0]))) }),
      stoi: (a) => { const m = /^\s*[-+]?\d+/.exec(a[0].v || ''); if (!m) throw new CppError('stoi: chuỗi không bắt đầu bằng số', 0); return { t: 'int', v: parseInt(m[0], 10) | 0 }; },
      stoll: (a) => { const m = /^\s*[-+]?\d+/.exec(a[0].v || ''); if (!m) throw new CppError('stoll: chuỗi không bắt đầu bằng số', 0); return { t: 'long long', v: BigInt(m[0].trim()) }; },
      stod: (a) => ({ t: 'double', v: parseFloat(a[0].v) }), round: (a) => ({ t: 'double', v: Math.round(numN(a[0])) }), floor: (a) => ({ t: 'double', v: Math.floor(numN(a[0])) }), ceil: (a) => ({ t: 'double', v: Math.ceil(numN(a[0])) }),
    };
    const cmpLess = (x, y) => { const a = x.t === 'string' ? x.v : num(x), b = y.t === 'string' ? y.v : num(y); return a < b ? -1 : a > b ? 1 : 0; };
    const RANGE = {                                   // các hàm của <algorithm> làm việc trên đoạn [đầu, cuối)
      sort: (A, B, seg, cmp, e) => { if (seg.some((x) => x.t === 'array')) throw new CppError(`Dòng ${e.line}: chưa hỗ trợ sắp xếp vector lồng nhau`, e.line); const desc = cmp && cmp.t === 'cmp'; seg.sort((x, y) => (desc ? -1 : 1) * cmpLess(x, y)); A.ref.arr.splice(A.i, seg.length, ...seg); pendingNotes.push(`sắp xếp ${desc ? 'giảm' : 'tăng'} dần ${seg.length} phần tử`); return { t: 'void' }; },
      reverse: (A, B, seg) => { seg.reverse(); A.ref.arr.splice(A.i, seg.length, ...seg); pendingNotes.push(`đảo ngược ${seg.length} phần tử`); return { t: 'void' }; },
      accumulate: (A, B, seg, init, e) => { if (!init) throw new CppError(`Dòng ${e.line}: accumulate cần giá trị ban đầu, ví dụ accumulate(v.begin(), v.end(), 0)`, e.line); return seg.reduce((s, x) => arith('+', s, x, e.line), init); },
      max_element: (A, B, seg) => { let k = 0; seg.forEach((x, j) => { if (cmpLess(x, seg[k]) > 0) k = j; }); return { t: 'iter', ref: A.ref, i: A.i + k }; },
      min_element: (A, B, seg) => { let k = 0; seg.forEach((x, j) => { if (cmpLess(x, seg[k]) < 0) k = j; }); return { t: 'iter', ref: A.ref, i: A.i + k }; },
      count: (A, B, seg, val, e) => { if (!val) throw new CppError(`Dòng ${e.line}: count cần giá trị cần đếm`, e.line); return { t: 'int', v: seg.filter((x) => cmpLess(x, val) === 0).length }; },
    };
    class Ret { constructor(v) { this.v = v; } }
    class Brk {} class Cont {}
    function call(e) {
      if (e.name === 'swap') { const a = lref(e.args[0]), b = lref(e.args[1]), x = a.get(), y = b.get();
        if (x && y && x.t === 'array' && y.t === 'array') { if (!x.ref.vec || !y.ref.vec) throw new CppError(`Dòng ${e.line}: swap chỉ đổi được 2 vector, không đổi cả mảng`, e.line); [x.ref.arr, y.ref.arr] = [y.ref.arr, x.ref.arr]; } else { a.set(y); b.set(x); } pendingNotes.push(`đổi chỗ ${a.name} ↔ ${b.name}`); return { t: 'void' }; }
      if (['int', 'char', 'double', 'float', 'bool'].includes(e.name) && !ast.funcs[e.name] && e.args.length === 1) return conv(e.name === 'float' ? 'double' : e.name, evalE(e.args[0]), e.line);   // ép kiểu dạng hàm: char(x)
      if (e.name === 'getline' && !ast.funcs.getline) {
        if (!(e.args[0] && e.args[0].k === 'var' && e.args[0].name === 'cin')) throw new CppError(`Dòng ${e.line}: dùng getline(cin, biến_string)`, e.line);
        const r = lref(e.args[1]); if (r.t !== 'string') throw new CppError(`Dòng ${e.line}: getline cần biến kiểu string`, e.line);
        if (ip >= IN.length) throw needMore(e.line);
        let j = IN.indexOf('\n', ip); if (j < 0) j = IN.length; r.set({ t: 'string', v: IN.slice(ip, j) }); ip = j + 1;
        pendingNotes.push(`đọc cả dòng: ${r.name} = ${showVal(r.get())}`); return { t: 'int', v: 1 };
      }
      if (RANGE[e.name] && !ast.funcs[e.name] && e.args[0]) {
        const v0 = evalE(e.args[0]);
        if (v0.t === 'iter' && v0.sref) {                      // reverse / sort / count trên string: s.begin(), s.end()
          const v1 = evalE(e.args[1]), str = v0.sref.get().v, seg = str.slice(v0.i, v1.i).split('');
          if (e.name === 'count') { const c = evalE(e.args[2]); return { t: 'int', v: seg.filter((ch) => ch.charCodeAt(0) === numN(c)).length }; }
          if (e.name === 'reverse') seg.reverse(); else if (e.name === 'sort') { seg.sort(); if (e.args[2] && evalE(e.args[2]).t === 'cmp') seg.reverse(); }
          else throw new CppError(`Dòng ${e.line}: ${e.name} chưa dùng được với string`, e.line);
          const nv = str.slice(0, v0.i) + seg.join('') + str.slice(v1.i); v0.sref.set({ t: 'string', v: nv }); pendingNotes.push(`${v0.ref} = ${JSON.stringify(nv)} (${e.name === 'reverse' ? 'đảo ngược' : 'sắp xếp'})`); return { t: 'void' };
        }
      }
      if (RANGE[e.name] && !ast.funcs[e.name]) {
        const v = e.args.map(evalE), toIt = (x) => (x.t === 'array' && !x.ref.vec ? { t: 'iter', ref: x.ref, i: 0 } : x);
        const A = toIt(v[0] || {}), B = toIt(v[1] || {});
        if (A.t !== 'iter' || B.t !== 'iter' || A.ref !== B.ref) throw new CppError(`Dòng ${e.line}: ${e.name} cần 2 vị trí của cùng một mảng/vector, ví dụ ${e.name}(v.begin(), v.end()) hoặc ${e.name}(a, a + n)`, e.line);
        if (A.i < 0 || B.i > A.ref.arr.length || A.i > B.i) throw new CppError(`Dòng ${e.line}: đoạn [${A.i}, ${B.i}) nằm ngoài mảng/vector`, e.line);
        const seg = A.ref.arr.slice(A.i, B.i); if (seg.some((x) => x === undefined)) throw new CppError(`Dòng ${e.line}: có ô chưa có giá trị trong đoạn cần ${e.name}`, e.line);
        return RANGE[e.name](A, B, seg, v[2], e);
      }
      const f = ast.funcs[e.name];
      if (!f) { if (BUILTIN[e.name]) return BUILTIN[e.name](e.args.map(evalE)); throw new CppError(`Dòng ${e.line}: không có hàm "${e.name}"`, e.line); }
      if (e.args.length !== f.params.length) throw new CppError(`Dòng ${e.line}: hàm ${e.name} cần ${f.params.length} tham số, đang đưa ${e.args.length}`, e.line);
      const scope = new Map();
      f.params.forEach((pr, i) => {
        if (pr.ref) { const a = e.args[i]; if (a.k !== 'var' && a.k !== 'index') throw new CppError(`Dòng ${e.line}: tham số & cần truyền một biến`, e.line); const c = a.k === 'var' ? find(a.name, e.line) : null; scope.set(pr.name, { ref: c ? (c.ref || c) : (() => { const r = lref(a), g = r.get(); if (g && g.t === 'array') return g.ref; return { t: r.t, get val() { return r.get(); }, set val(v) { r.set(v); } }; })() }); }
        else { const v = conv(pr.t, evalE(e.args[i]), e.line); scope.set(pr.name, v.t === 'array' ? v.ref : cell(pr.t, v)); }
      });
      // các thay đổi do biểu thức trước khi gọi hàm
      flushStep(e.line, `gọi hàm ${e.name}(${f.params.map((pr) => pr.name).join(', ')})`);
      if (frames.length > 400) throw new CppError(`Dòng ${e.line}: gọi hàm lồng nhau quá sâu (hơn 400 tầng — đệ quy không dừng?)`, e.line);
      frames.push({ name: e.name, scopes: [scope] });
      step(f.line, `vào hàm ${e.name}`);
      let rv = { t: 'void' };
      try { execBlock(f.body, false); } catch (x) { if (x instanceof Ret) rv = x.v; else { frames.pop(); throw x; } }
      if (f.ret !== 'void') { if (rv.t === 'void') throw new CppError(`Dòng ${f.line}: hàm ${e.name} quên return`, f.line); rv = conv(f.ret, rv, f.line); }
      frames.pop();
      pendingNotes.push(f.ret !== 'void' ? `hàm ${e.name} trả về ${showVal(rv)}` : `hàm ${e.name} chạy xong`);
      return rv;
    }
    function flushStep(line, extra) { const n = pendingNotes.concat(extra ? [extra] : []); pendingNotes = []; step(line, n.join(' · ')); }
    function execDecl(d) {
      for (const it of d.items) {
        if (isVecT(d.t) && !it.sizes) {
          const v = it.list ? fromList(d.t, it.list, d.line) : it.ctor ? makeVec(d.t, it.ctor, null, d.line) : it.init ? conv(d.t, evalE(it.init), d.line) : zeroOf(d.t, d.line);
          declare(it.name, Object.assign(v.ref, { isConst: d.isConst }), d.line);
          const n = v.ref.arr.length, inner = v.ref.arr[0] && v.ref.arr[0].t === 'array';
          pendingNotes.push(n ? `tạo vector ${it.name} gồm ${n} ${inner ? 'hàng' : 'phần tử'}` : `tạo vector ${it.name} rỗng`);
        } else if (it.sizes) {
          if (isVecT(d.t)) throw new CppError(`Dòng ${d.line}: mảng các vector chưa được hỗ trợ — hãy dùng vector<vector<…>>`, d.line);
          const dims = it.sizes.map((x, k) => (x ? numN(evalE(x)) : it.list.items.length));
          const total = dims.reduce((a, b) => a * b, 1);
          if (dims.some((n) => !Number.isInteger(n) || n <= 0) || total > 200000) throw new CppError(`Dòng ${d.line}: kích thước mảng ${dims.map((n) => `[${n}]`).join('')} không hợp lệ`, d.line);
          const box = makeArr(d.t, dims, it.list, frames.length === 0 || d.t === 'string', d.line);
          declare(it.name, Object.assign(box, { isConst: d.isConst }), d.line);
          pendingNotes.push(dims.length > 1 ? `tạo mảng ${it.name} ${dims.join(' × ')} (${dims[0]} hàng, ${dims[1]} cột)` : `tạo mảng ${it.name} gồm ${dims[0]} ô`);
        } else {
          const iv = it.init ? evalE(it.init) : null;
          if (iv && iv.t === 'array' && d.t === 'auto') { declare(it.name, Object.assign(conv('auto', iv, d.line).ref, { isConst: d.isConst }), d.line); pendingNotes.push(`tạo ${it.name} = bản sao của ${exprText(it.init)}`); continue; }
          const v = iv ? conv(d.t === 'auto' ? iv.t : d.t, iv, d.line) : (d.t === 'string' ? { t: 'string', v: '' } : undefined);
          const t = d.t === 'auto' ? (v ? v.t : 'int') : d.t;
          declare(it.name, { t, val: v, isConst: d.isConst }, d.line);
          pendingNotes.push(v === undefined ? `tạo biến ${it.name} (chưa có giá trị)` : `tạo biến ${it.name} = ${showVal(v)}`);
        }
      }
    }
    // biểu thức "sạch" (không gán/gọi hàm/++) thì tính lại được để ghi giá trị cụ thể: i < 6 (2 < 6)
    const pure = (e) => ['lit', 'var'].includes(e.k) || (e.k === 'index' && pure(e.a) && pure(e.i)) || (e.k === 'bin' && !['<<', '>>'].includes(e.op) && pure(e.l) && pure(e.r)) || (e.k === 'un' && pure(e.e)) || (e.k === 'method' && ['size', 'length', 'empty', 'back', 'front', 'substr'].includes(e.m) && pure(e.obj) && e.args.every(pure));
    const valOf = (e) => { try { const v = evalE(e); return v.t === 'array' ? '…' : showVal(v); } catch { return '?'; } };
    function withVals(c) {
      if (c.k === 'bin' && (OPNAME[c.op] || c.op === '&&' || c.op === '||') && pure(c)) {
        if (c.op === '&&' || c.op === '||') return `${withVals(c.l)} ${c.op} ${withVals(c.r)}`;
        const L = c.l.k === 'lit' ? '' : valOf(c.l), R = c.r.k === 'lit' ? '' : valOf(c.r);
        return `${exprText(c)}${L || R ? ` (${L || exprText(c.l)} ${c.op} ${R || exprText(c.r)})` : ''}`;
      }
      return exprText(c) + (pure(c) && c.k !== 'lit' ? ` (= ${valOf(c)})` : '');
    }
    const condNote = (c, v) => `kiểm tra ${withVals(c)} → ${v ? 'ĐÚNG ✔' : 'SAI ✘'}`;
    function exprText(e) {
      switch (e.k) {
        case 'lit': return e.v.t === 'string' ? JSON.stringify(e.v.v) : showVal(e.v);
        case 'var': return e.name; case 'index': return `${exprText(e.a)}[${exprText(e.i)}]`;
        case 'bin': return `${exprText(e.l)} ${e.op} ${exprText(e.r)}`; case 'un': return `${e.op}${exprText(e.e)}`;
        case 'call': return `${e.name}(${e.args.map(exprText).join(', ')})`; case 'method': return `${exprText(e.obj)}.${e.m}(${e.args.map(exprText).join(', ')})`; case 'mkvec': return e.t;
        default: return '…';
      }
    }
    function execBlock(b, newScope = true) {
      const f = frames[frames.length - 1];
      if (newScope) f.scopes.push(new Map());
      try { for (const s of b.body) exec(s); } finally { if (newScope) f.scopes.pop(); }
    }
    function exec(s) {
      switch (s.k) {
        case 'block': return execBlock(s);
        case 'empty': return;
        case 'decl': execDecl(s); return flushStep(s.line);
        case 'expr': evalE(s.e); return flushStep(s.line);
        case 'if': { const v = truthy(evalE(s.c)); flushStep(s.line, condNote(s.c, v) + (v ? '' : s.el ? ' → chạy phần else' : ' → bỏ qua')); if (v) runBody(s.th); else if (s.el) runBody(s.el); return; }
        case 'while': {
          for (;;) {
            const v = truthy(evalE(s.c)); flushStep(s.line, condNote(s.c, v) + (v ? ' → vào vòng lặp' : ' → thoát vòng lặp'));
            if (!v) break;
            try { runBody(s.body); } catch (x) { if (x instanceof Brk) { flushStep(s.line, 'break → thoát vòng lặp'); break; } if (!(x instanceof Cont)) throw x; }
          }
          return;
        }
        case 'dowhile': {
          for (;;) {
            try { runBody(s.body); } catch (x) { if (x instanceof Brk) break; if (!(x instanceof Cont)) throw x; }
            const v = truthy(evalE(s.c)); flushStep(s.wl, condNote(s.c, v) + (v ? ' → lặp lại' : ' → thoát vòng lặp'));
            if (!v) break;
          }
          return;
        }
        case 'for': {
          const f = frames[frames.length - 1]; f.scopes.push(new Map());
          try {
            if (s.init) { if (s.init.k === 'decl') execDecl(s.init); else evalE(s.init.e); flushStep(s.line, 'bắt đầu vòng for'); }
            for (;;) {
              if (s.c) { const v = truthy(evalE(s.c)); flushStep(s.line, condNote(s.c, v) + (v ? ' → chạy thân vòng lặp' : ' → thoát vòng lặp')); if (!v) break; }
              try { runBody(s.body); } catch (x) { if (x instanceof Brk) { flushStep(s.line, 'break → thoát vòng lặp'); break; } if (!(x instanceof Cont)) throw x; }
              if (s.inc) { evalE(s.inc); flushStep(s.line); }
            }
          } finally { f.scopes.pop(); }
          return;
        }
        case 'rfor': {
          const cv = evalE(s.e), what = exprText(s.e); let len, get, setAt, et;
          if (cv.t === 'array') { const b = cv.ref; len = () => b.arr.length; get = (i) => b.arr[i]; setAt = (i, v) => { b.arr[i] = conv(b.t, v, s.line); }; et = b.t; }
          else if (cv.t === 'string') { len = () => evalE(s.e).v.length; get = (i) => ({ t: 'char', v: evalE(s.e).v.charCodeAt(i) }); setAt = (i, v) => { const P = lref(s.e), cur = P.get().v; P.set({ t: 'string', v: cur.slice(0, i) + String.fromCharCode(num(v)) + cur.slice(i + 1) }); }; et = 'char'; }
          else throw new CppError(`Dòng ${s.line}: for (… : ${what}) chỉ duyệt được mảng, vector hoặc string`, s.line);
          const f = frames[frames.length - 1];
          for (let i = 0; i < len(); i++) {
            const v = get(i); if (v === undefined) throw new CppError(`Dòng ${s.line}: ô ${what}[${i}] chưa có giá trị mà đã dùng`, s.line);
            const sc = new Map(); f.scopes.push(sc);
            try {
              if (s.ref) sc.set(s.name, { ref: v.t === 'array' ? v.ref : { t: et, get val() { return get(i); }, set val(nv) { setAt(i, nv); } } });
              else if (v.t === 'array') sc.set(s.name, conv(s.t, v, s.line).ref);
              else { const t = s.t === 'auto' ? v.t : s.t; sc.set(s.name, cell(t, conv(t, v, s.line))); }
              flushStep(s.line, `lượt ${i + 1}/${len()}: ${s.name}${s.ref ? ' (là chính' : ' = bản sao của'} ${what}[${i}]${s.ref ? ')' : ''} = ${showVal(v)}`);
              try { runBody(s.body); } catch (x) { if (x instanceof Brk) { flushStep(s.line, 'break → thoát vòng lặp'); break; } if (!(x instanceof Cont)) throw x; }
            } finally { f.scopes.pop(); }
          }
          flushStep(s.line, `đã duyệt hết ${what} → thoát vòng lặp`);
          return;
        }
        case 'switch': {
          const v = evalE(s.c); let at = -1;
          for (let i = 0; i < s.cases.length && at < 0; i++) { const cs = s.cases[i]; if (!cs.def && num(evalE(cs.v)) == num(v) && (cs.v.k !== 'lit' || cs.v.v.t !== 'string')) at = i; }
          let viaDefault = false; if (at < 0) { at = s.cases.findIndex((cs) => cs.def); viaDefault = at >= 0; }
          const what = `${exprText(s.c)} = ${showVal(v)}`;
          if (at < 0) { flushStep(s.line, `switch (${what}) → không khớp case nào → bỏ qua`); return; }
          flushStep(s.line, `switch (${what}) → ${viaDefault ? 'không khớp case nào → nhảy tới default' : `nhảy tới case ${exprText(s.cases[at].v)}`}`);
          const f = frames[frames.length - 1]; f.scopes.push(new Map());
          try { for (let i = at; i < s.cases.length; i++) for (const st of s.cases[i].body) exec(st); }
          catch (x) { if (x instanceof Brk) flushStep(s.line, 'break → thoát khỏi switch'); else throw x; }
          finally { f.scopes.pop(); }
          return;
        }
        case 'return': { const v = s.e ? evalE(s.e) : { t: 'void' }; flushStep(s.line, s.e ? `return ${showVal(v)}` : 'return'); throw new Ret(v); }
        case 'break': throw new Brk();
        case 'continue': flushStep(s.line, 'continue → sang lượt lặp tiếp'); throw new Cont();
      }
    }
    function runBody(b) { if (b.k === 'block') execBlock(b); else exec(b); }
    let exitCode = 0;
    try {
      frames.push({ name: 'main', scopes: [new Map()] });
      for (const g of ast.globals) { const fr = frames.pop(); execDecl(g); frames.push(fr); }
      pendingNotes = [];
      step(ast.funcs.main.line, 'bắt đầu chạy hàm main');
      try { execBlock(ast.funcs.main.body, false); } catch (x) { if (x instanceof Ret) exitCode = num(x.v.t === 'void' ? { v: 0 } : x.v); else throw x; }
      step(lastLine, 'chương trình kết thúc 🎉');
      return { ok: true, trace, output: out.s, exitCode };
    } catch (e) {
      if (!(e instanceof CppError)) { if (e instanceof Brk || e instanceof Cont) e = new CppError('break/continue chỉ dùng trong vòng lặp', 0); else e = new CppError('Lỗi: ' + e.message, 0); }
      trace.push({ line: e.line, note: '❌ ' + e.message, frames: snapshot(), out: out.s, error: true });
      return { ok: false, error: e.message, errLine: e.line, trace, output: out.s };
    }
  }
  global.CppKids = { run, parse, tokenize };
})(typeof window !== 'undefined' ? window : globalThis);
