// forge/hand/soft3d/axe.mjs — a wood-cutting axe: a long ash handle rising from the lower left, a steel head on its top
// with a flared crescent blade facing right and a bright honed edge, the handle's end showing above the head. Replaces
// the blue hammer-like blob. Roles (steel-and-ash palette): steel c1, handle c2, dark steel c3, end grain c4,
// honed edge tint. Motion: the whole axe wm-k (rocks and chops about the handle end at 8.2,21.8).
const N = 'axe'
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
const C1 = v('c1', '#A9B1BA'), C2 = v('c2', '#C99A62'), C3 = v('c3', '#5C6670'), C4 = v('c4', '#E3D3B5'), TI = v('tint', '#F0F1F3')
// local frame: u up the handle from its end, n across it (positive toward the blade)
const O = [5.3, 21.4], K = 1.06, A = [0.43, -0.9], Nn = [0.9, 0.43]
const at = (uu, nn) => [O[0] + (A[0] * uu + Nn[0] * nn) * K, O[1] + (A[1] * uu + Nn[1] * nn) * K]
const q = (uu, nn) => { const p = at(uu, nn); return `${f(p[0])} ${f(p[1])}` }
const HANDLE = `M${q(0, -1.15)}L${q(1.4, -0.95)}C${q(8, -0.75)} ${q(14, -0.95)} ${q(19, -0.85)}C${q(19.5, -0.85)} ${q(19.5, 0.85)} ${q(19, 0.85)}` +
  `C${q(14, 0.95)} ${q(8, 0.75)} ${q(1.4, 0.95)}L${q(0, 1.15)}C${q(-0.6, 1.15)} ${q(-0.6, -1.15)} ${q(0, -1.15)}Z`
const HEAD = `M${q(13.6, -1.9)}L${q(17.6, -1.9)}C${q(18, -1.9)} ${q(18.1, -1.4)} ${q(18.1, -1)}L${q(18.1, 1.7)}` +
  `C${q(18.6, 3.8)} ${q(19.9, 5.6)} ${q(21.1, 6.9)}C${q(19.4, 8.7)} ${q(12.1, 8.7)} ${q(10.3, 6.9)}` +
  `C${q(12, 5.3)} ${q(13.3, 3.6)} ${q(13.6, 1.7)}L${q(13.6, -1.9)}Z`
const EDGE = `M${q(21.1, 6.9)}C${q(19.4, 8.7)} ${q(12.1, 8.7)} ${q(10.3, 6.9)}C${q(12, 7.9)} ${q(19.4, 7.9)} ${q(21.1, 6.9)}Z`
export default function render() {
  const out = [['defs', {}, GR(0, 1)], ...ground(11.6, 21.7, 8.6)]
  // the handle, with a lit edge and the end grain showing above the head
  out.push(...solid(HANDLE, C2, 'wm-k', 1, 0.3, 0.35))
  out.push(S(`M${q(1.6, -0.45)}C${q(7, -0.35)} ${q(11, -0.45)} ${q(13, -0.5)}`, SN, 0.5, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  // the steel head: thickness, face, light
  out.push(...solid(HEAD, C1, 'wm-k', 0, 0.45, 0.5))
  // the cheek bevel where the blade thins toward the edge, then the honed edge
  out.push(S(`M${q(18.1, 1.9)}C${q(17, 3.9)} ${q(14.6, 3.9)} ${q(13.6, 1.9)}`, C3, 0.6, { 'stroke-opacity': 0.6 }, 'wm-k'))
  out.push(P(EDGE, { fill: TI }, 'wm-k'), S(`M${q(20.4, 7.25)}C${q(18.6, 8.25)} ${q(13, 8.25)} ${q(11.1, 7.25)}`, SN, 0.4, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  // the eye: the handle's top passing through, end grain above the head
  out.push(P(`M${q(18.1, -0.85)}L${q(19.1, -0.85)}C${q(19.6, -0.85)} ${q(19.6, 0.85)} ${q(19.1, 0.85)}L${q(18.1, 0.85)}Z`, { fill: C4 }, 'wm-k'))
  out.push(S(`M${q(18.1, -0.95)}L${q(18.1, 0.95)}`, C3, 0.45, { 'stroke-opacity': 0.6 }, 'wm-k'))
  out.push(S(`M${q(17.4, -1.4)}L${q(14.1, -1.4)}`, SN, 0.55, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  return out
}
