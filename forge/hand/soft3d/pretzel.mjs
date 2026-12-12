// forge/hand/soft3d/pretzel.mjs — a glossy baked pretzel: one thick golden-brown dough rope forming a heart-shaped loop,
// its two ends twisting across the middle and pressed onto the lower sides, three clear holes, white salt grains on top.
// Replaces the white ribbon tangle. Roles (pretzel palettes): dough c1, golden top c3, crust edge c4, salt c2.
// Motion: whole pretzel wm-k, salt wm-deco.
const N = 'pretzel'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a thick rounded tube along a (curved) path: wall, body, light
const tube = (d, c, w, cls, g = 1, dx = 0.35, dy = 0.45, sh = 0.3) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
const C1 = v('c1', '#B8692C'), C2 = v('c2', '#F5F0E6'), C3 = v('c3', '#E2A457'), C4 = v('c4', '#5C2E12')
const W = 2.7
const LOOP = 'M12 8.4C10.2 4.4 3.6 4 3.4 10.2C3.2 16.4 8 19.9 12 19.9C16 19.9 20.8 16.4 20.6 10.2C20.4 4 13.8 4.4 12 8.4'
const RA = 'M12.2 8.6C13.4 11.4 13 13.4 11 14.8C9.6 15.7 7.6 16.1 5.4 15.9'
const RB = 'M11.8 8.6C10.6 11.4 11 13.4 13 14.8C14.4 15.7 16.4 16.1 18.6 15.9'
const rope = d => [
  S(d, C4, W + 0.7, { 'stroke-opacity': 0.55 }, 'wm-k'),
  ...tube(d, C1, W, 'wm-k', 1, 0.3, 0.4, 0.28),
  S(mv(d, -0.35, -0.45), C3, 1, { 'stroke-opacity': 0.85 }, 'wm-k'),
  S(mv(d, -0.5, -0.6), SN, 0.35, { 'stroke-opacity': 0.4 }, 'wm-shine'),
]
const grain = (x, y) => `M${q(x - 0.35, y - 0.3)}L${q(x + 0.4, y - 0.35)}L${q(x + 0.35, y + 0.35)}L${q(x - 0.4, y + 0.3)}Z`
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12, 21.8, 8.6)]
  out.push(...rope(LOOP), ...rope(RB), ...rope(RA))
  const salt = [[5.6, 7], [4.6, 11.4], [9, 6], [15.4, 5.8], [19.2, 8.6], [19.2, 13.6], [7.2, 18.2], [12.2, 19.4], [16.4, 18.6], [12.6, 11.4], [8.2, 15.4], [15.8, 15.4]]
  out.push(P(salt.map(([x, y]) => grain(x, y)).join(''), { fill: C2, stroke: C2, 'stroke-width': 0.25, 'stroke-linejoin': 'round' }, 'wm-deco'))
  return out
}
