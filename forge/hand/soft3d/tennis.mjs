// forge/hand/soft3d/tennis.mjs — an oval blue racket with a string grid and a wrapped grip on the diagonal, and a separate optic-yellow ball top right; replaces the lumpy merged ball and racket.
const N = 'tennis'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a top-down tone (1)
const DEFS = (...k) => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 0.3, y2: 1 }, [stop(0, SN, 0.4), stop(0.35, SN, 0.04), stop(0.65, SH, 0), stop(1, SH, 0.3)]],
].filter((_, i) => !k.length || k.includes(i))]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const BALL = v('c1', '#D9EA2E'), FRAME = v('c2', '#2F6FD6'), BED = v('c3', '#EEF1F5'), GRIP = v('c4', '#3A3D48')
// racket head: an ellipse on the up-left diagonal
const CX = 9.25, CY = 9.25, A = 45 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A)
const at = (p, q) => [CX + p * ca - q * sa, CY + p * sa + q * ca]
const oval = (rx, ry) => { const a = at(-rx, 0), b = at(rx, 0); return `M${f(a[0])} ${f(a[1])}A${rx} ${ry} 45 1 1 ${f(b[0])} ${f(b[1])}A${rx} ${ry} 45 1 1 ${f(a[0])} ${f(a[1])}Z` }
const RX = 6.6, RY = 5.4, IX = 5.35, IY = 4.15
// string grid, clipped by hand to the inner oval
function strings() {
  let d = ''
  for (const p of [-3.6, -1.8, 0, 1.8, 3.6]) { const q = IY * Math.sqrt(1 - (p / IX) ** 2) - 0.1; const a = at(p, -q), b = at(p, q); d += `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}` }
  for (const q of [-2.7, -0.9, 0.9, 2.7]) { const p = IX * Math.sqrt(1 - (q / IY) ** 2) - 0.1; const a = at(-p, q), b = at(p, q); d += `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}` }
  return d
}
export default function render() {
  const out = [DEFS(), ...ground(12.5, 21.8, 7.6)]
  // handle: throat in the frame colour, then the wrapped grip
  out.push(S('M13.9 13.9L16.3 16.3', FRAME, 1.7, {}, 'wm-k'))
  out.push(S('M16.2 16.2L19.6 19.6', GRIP, 2.4, {}, 'wm-k'))
  out.push(S('M16.9 16.5L19.1 18.7', SN, 0.4, { 'stroke-opacity': 0.35 }, 'wm-shine'))
  // the frame: a lit ring with depth
  const ring = oval(RX, RY) + oval(IX, IY)
  out.push(P(wall(oval(RX, RY)), { fill: FRAME }, 'wm-k'), P(wall(oval(RX, RY)), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(oval(IX, IY), { fill: BED }, 'wm-k'), P(oval(IX, IY), { fill: u(0) }, 'wm-k'))
  out.push(S(strings(), SH, 0.38, { 'stroke-opacity': 0.42, 'stroke-linecap': 'butt' }, 'wm-k'))
  out.push(P(ring, { fill: FRAME, 'fill-rule': 'evenodd' }, 'wm-k'), P(ring, { fill: u(1), 'fill-rule': 'evenodd' }, 'wm-k'))
  out.push(S('M3.9 7.6A6.6 5.4 45 0 1 7.6 3.9', SN, 0.55, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  // the ball: separate, top right
  const B = ell(18.4, 5.6, 3.1)
  out.push(...solid(B, BALL, 'wm-k'))
  out.push(S('M15.7 4.2C17.4 4.9 18.2 6.9 17.3 8.6', SN, 0.6, { 'stroke-opacity': 0.95 }, 'wm-k'))
  out.push(S('M21.3 4.4C19.7 4.9 19 6.6 19.6 8.3', SN, 0.6, { 'stroke-opacity': 0.95 }, 'wm-k'))
  return out
}
