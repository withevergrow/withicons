// forge/hand/soft3d/drumstick.mjs — a golden-brown fried chicken leg on the diagonal: a plump rounded meat head at the
// upper right with crispy crust bumps, tapering into a cream bone that ends in two round knobs at the lower left.
// Replaces the purple blob. Roles (fried-chicken palette): meat c1, bone c2, deep crust c3, crisp highlights c4.
// Motion: the whole leg wm-k (rocks about the bone end at 6,18).
const N = 'drumstick'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a polygon (points), wound like ell() so overlapping pieces in one d union under nonzero
const poly = (pts, w = -1) => { const a = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const q = a * w < 0 ? [...pts].reverse() : pts; return 'M' + q.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#D98A2B'), C2 = v('c2', '#FBF3E4'), C3 = v('c3', '#8B4A12'), C4 = v('c4', '#F2C46B')
// local frame: x along the leg from the bone end toward the meat, y across it
const O = [7.6, 16.3], K = 1.12, T = -45 * Math.PI / 180, ax = [Math.cos(T), Math.sin(T)], nx = [-ax[1], ax[0]]
const at = (x, y) => [O[0] + (ax[0] * x + nx[0] * y) * K, O[1] + (ax[1] * x + nx[1] * y) * K]
const q = (x, y) => { const p = at(x, y); return `${f(p[0])} ${f(p[1])}` }
const MEAT = `M${q(2.8, -1.1)}C${q(5.4, -2.1)} ${q(6.2, -5.6)} ${q(9.8, -5.6)}C${q(13.1, -5.6)} ${q(15.2, -3.2)} ${q(15.2, 0)}` +
  `C${q(15.2, 3.2)} ${q(13, 5.6)} ${q(9.8, 5.6)}C${q(6.2, 5.6)} ${q(5.4, 2.1)} ${q(2.8, 1.1)}Z`
const BONE = poly([at(-2.6, -0.85), at(4.2, -0.85), at(4.2, 0.85), at(-2.6, 0.85)], 1) + [[-2.75, -1.1], [-2.75, 1.1]].map(([x, y]) => { const p = at(x, y); return ell(p[0], p[1], 1.38 * K) }).join('')
export default function render() {
  const out = [['defs', {}, GR(0, 1)], ...ground(12, 21.5, 8.8)]
  // the bone under the meat
  out.push(...solid(BONE.replace(/A(\S+) (\S+) 0 1 0/g, 'A$1 $2 0 1 1'), C2, 'wm-k', 1, 0.35, 0.45))
  const h0 = at(-2.2, -0.35), h1 = at(3, -0.35)
  out.push(S(`M${f(h0[0])} ${f(h0[1])}L${f(h1[0])} ${f(h1[1])}`, SN, 0.45, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  // the meat
  out.push(...solid(MEAT, C1, 'wm-k', 0, 0.5, 0.6))
  // crispy crust: little darker bumps and pale flecks
  const bumps = [[8.4, -3.3, 0.6], [12, -3.2, 0.5], [13.4, 0.8, 0.6], [10.4, 3, 0.65], [7, 2.2, 0.45], [10.6, -0.6, 0.45]]
  out.push(P(bumps.map(([x, y, r]) => { const p = at(x, y); return ell(p[0] + 0.15, p[1] + 0.2, r) }).join(''), { fill: C3, 'fill-opacity': 0.25 }, 'wm-k'))
  out.push(P(bumps.map(([x, y, r]) => { const p = at(x, y); return ell(p[0] - 0.1, p[1] - 0.12, r * 0.45) }).join(''), { fill: C4, 'fill-opacity': 0.6 }, 'wm-k'))
  // studio highlight along the upper left of the meat
  out.push(S(`M${q(6.2, -4.1)}C${q(7.6, -5)} ${q(9.6, -5.1)} ${q(11.4, -4.7)}`, SN, 0.9, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  return out
}
