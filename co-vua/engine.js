// Stockfish 19 lite (WASM, 1 luồng, GPL-3) chạy trong Web Worker. Hàng đợi lệnh tuần tự.
let W = null, ready = null, queue = Promise.resolve(), listeners = [];
function boot() {
  if (ready) return ready;
  W = new Worker('vendor/stockfish/stockfish-19-lite-single.js');
  W.onmessage = (e) => { const line = typeof e.data === 'string' ? e.data : ''; for (const f of [...listeners]) f(line); };
  ready = new Promise((res) => { const f = (l) => { if (l === 'uciok') { listeners = listeners.filter((x) => x !== f); W.postMessage('setoption name Hash value 16'); W.postMessage('isready'); res(); } }; listeners.push(f); W.postMessage('uci'); });
  return ready;
}
function run(cmds, until) {
  const job = queue.then(() => boot()).then(() => new Promise((res) => {
    const lines = []; const f = (l) => { lines.push(l); if (until(l)) { listeners = listeners.filter((x) => x !== f); res(lines); } };
    listeners.push(f); for (const c of cmds) W.postMessage(c);
  }));
  queue = job.catch(() => {}); return job;
}
function parseInfo(lines) {
  const pv = {};   // multipv → {move, cp, mate, depth}
  for (const l of lines) {
    if (!l.startsWith('info ') || !l.includes(' pv ')) continue;
    const d = +(/ depth (\d+)/.exec(l) || [])[1], k = +(/ multipv (\d+)/.exec(l) || [0, 1])[1];
    const cp = /score cp (-?\d+)/.exec(l), mt = /score mate (-?\d+)/.exec(l), line = / pv (.*)$/.exec(l)[1].trim().split(/\s+/);
    pv[k] = { move: line[0], pv: line, cp: cp ? +cp[1] : null, mate: mt ? +mt[1] : null, depth: d };
  }
  return Object.keys(pv).sort((a, b) => a - b).map((k) => pv[k]);
}
// điểm theo góc nhìn bên đang đi (centipawn; chiếu hết quy ra ±10000)
export const scoreOf = (x) => (x.mate != null ? (x.mate > 0 ? 10000 - x.mate * 10 : -10000 - x.mate * 10) : x.cp);
export async function analyse(fen, { depth = 10, movetime, multipv = 1, skill = 20 } = {}) {
  const go = movetime ? `go movetime ${movetime}` : `go depth ${depth}`;
  const lines = await run(['ucinewgame', `setoption name Skill Level value ${skill}`, `setoption name MultiPV value ${multipv}`, `position fen ${fen}`, go], (l) => l.startsWith('bestmove'));
  const best = lines.find((l) => l.startsWith('bestmove')).split(' ')[1];
  return { best, lines: parseInfo(lines) };
}
const uci = (m) => ({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
// 8 cấp độ máy. Cấp thấp cố tình đi kém để trẻ thắng được.
export const LEVELS = [
  { n: 1, name: 'Gà con', icon: '🐣', desc: 'đi lung tung' },
  { n: 2, name: 'Mèo con', icon: '🐱', desc: 'hay quên bảo vệ quân' },
  { n: 3, name: 'Cún con', icon: '🐶', desc: 'biết ăn quân' },
  { n: 4, name: 'Cáo nhỏ', icon: '🦊', desc: 'khá cẩn thận' },
  { n: 5, name: 'Cú mèo', icon: '🦉', desc: 'biết đòn chiến thuật' },
  { n: 6, name: 'Gấu', icon: '🐻', desc: 'mạnh' },
  { n: 7, name: 'Sư tử', icon: '🦁', desc: 'rất mạnh' },
  { n: 8, name: 'Rồng', icon: '🐉', desc: 'cao thủ' },
];
export async function botMove(g, level) {
  const ms = g.moves({ verbose: true }); const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  if (level === 1) { const caps = ms.filter((m) => m.captured); return Math.random() < 0.5 && caps.length ? rnd(caps) : rnd(ms); }
  if (level === 2) { if (Math.random() < 0.35) return rnd(ms); const r = await analyse(g.fen(), { depth: 1, multipv: 6, skill: 0 }); const pick = rnd(r.lines); return uci(pick.move); }
  if (level === 3) { if (Math.random() < 0.2) return rnd(ms); const r = await analyse(g.fen(), { depth: 2, multipv: 3, skill: 0 }); return uci(rnd(r.lines).move); }
  const cfg = { 4: { depth: 3, skill: 0, blunder: 0.1 }, 5: { depth: 5, skill: 3, blunder: 0.04 }, 6: { depth: 8, skill: 7 }, 7: { depth: 12, skill: 12 }, 8: { movetime: 1200, skill: 20 } }[level];
  if (cfg.blunder && Math.random() < cfg.blunder) return rnd(ms);
  const r = await analyse(g.fen(), cfg); return uci(r.best);
}
export async function bestMove(fen, depth = 12) { const r = await analyse(fen, { depth }); return { ...uci(r.best), score: r.lines[0] ? scoreOf(r.lines[0]) : 0, uci: r.best }; }
// điểm thế cờ theo góc nhìn TRẮNG
export async function evalWhite(fen, depth = 10) { const r = await analyse(fen, { depth }); const s = r.lines[0] ? scoreOf(r.lines[0]) : 0; return { score: fen.split(' ')[1] === 'w' ? s : -s, best: r.best }; }
