// forge/hand/line/kite.mjs — a big diamond kite flying tilted up-right on its two crossed spars, with a wavy ribbon
// tail tied with two bow knots trailing down-left (was a small upright diamond with a stub tail).
const f = n => Math.round(n * 100) / 100
function bow(px, py, tx, ty) {
  const L = Math.hypot(tx, ty), ux = tx / L, uy = ty / L, nx = -uy, ny = ux, s = 1.75, h = 1.1
  const P = (a, b) => `${f(px + nx * a + ux * b)} ${f(py + ny * a + uy * b)}`
  return `M${P(s, h)}L${P(s, -h)}L${P(-s, h)}L${P(-s, -h)}Z`
}
export default function render() {
  // a fat diamond symmetric about the x + y = 24 diagonal: nose N, wing tips L and R, tail corner B
  const N = '21 3', L = '12.5 3.25', R = '20.75 11.5', B = '10 14'
  return [
    ['path', { d: `M${N}L${R}L${B}L${L}Z`, class: 'wm-k' }],
    ['path', { d: `M${N}L${B}M${L}L${R}`, class: 'wm-a' }],
    ['path', { d: 'M10 14C10 16.5 7 15.5 7 18C7 20.5 4 19.5 3 21.5', class: 'wm-s' }],
    ['path', { d: bow(7, 18, 0, 1) + bow(3.9, 20.8, -1, 1.2), class: 'wm-s' }],
  ]
}
