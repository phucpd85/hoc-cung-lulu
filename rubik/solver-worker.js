// Giải khối Rubik bằng thuật toán Kociemba (cubejs, MIT) trong worker
importScripts('vendor/cubejs/cube.js', 'vendor/cubejs/solve.js');
let ready = false;
onmessage = (e) => {
  const a = e.data;
  if (a.cmd === 'init') { if (!ready) { Cube.initSolver(); ready = true; } postMessage({ cmd: 'init' }); return; }
  if (a.cmd === 'solve') {
    try { if (!ready) { Cube.initSolver(); ready = true; } const c = Cube.fromString(a.facelets); postMessage({ cmd: 'solve', id: a.id, alg: c.isSolved() ? '' : c.solve() }); }
    catch (err) { postMessage({ cmd: 'solve', id: a.id, error: String(err) }); }
  }
};
