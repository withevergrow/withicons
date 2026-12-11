// forge/hand/soft3d/ant.mjs — a toy ant walking right, seen from the side: three clear glossy segments (a big tilted
// abdomen with ring bands, a small thorax, a round head with a white eye and a mandible), six short chunky bent legs
// (far ones darker) and two curled antennae. Replaces the spindly red "wire dog". Roles (ant palettes): body c1,
// bands c2, eye shine. Motion: antennae wm-a (wiggle from the head, 18.5 8), body wm-k.
const N = 'ant'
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
const C1 = v('c1', '#D8503A'), C2 = v('c2', '#F08A6A'), INK = v('ink', '#2A0E08')
const lg = (d, c, sh, cls) => [S(d, c, 1.35, {}, cls), ...(sh ? [S(d, SH, 1.35, { 'stroke-opacity': sh }, cls)] : []), S(d, u(1), 1.35, {}, cls)]
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12, 21, 9.4)]
  // far legs (behind, darker)
  out.push(...lg('M14.3 13.6L17 15.6L18.4 19.4M12.6 14L13.8 16.6L14.8 19.8M11 13.8L9.4 16L9.6 19.6', C1, 0.42, 'wm-k'))
  // antennae
  out.push(S('M17.6 8.6L17.2 5.4L15.4 3.6', C1, 0.9, {}, 'wm-a'), S('M17.6 8.6L17.2 5.4L15.4 3.6', SH, 0.9, { 'stroke-opacity': 0.25 }, 'wm-a'))
  out.push(S('M19.2 8.8L20.4 5.6L22.4 4.6', C1, 0.9, {}, 'wm-a'))
  out.push(P(ell(15.4, 3.6, 0.75) + ell(22.4, 4.6, 0.75), { fill: C1 }, 'wm-a'), P(ell(15.4, 3.6, 0.75) + ell(22.4, 4.6, 0.75), { fill: u(0) }, 'wm-a'))
  // abdomen, waist, thorax
  const ABD = rell(6.2, 13.6, 4.2, 3.3, -18)
  out.push(...solid(ABD, C1, 'wm-k', 0, 0.4, 0.5))
  out.push(S('M4.6 10.6C5.6 12.4 5.6 14.6 4.4 16.6M7.4 10C8.4 12 8.4 14.4 7.2 16.6', C2, 0.55, { 'stroke-opacity': 0.75 }, 'wm-k'))
  out.push(...solid(ell(10.6, 12.6, 1, 0.85), C1, 'wm-k', 0, 0.2, 0.3))
  out.push(...solid(rell(13, 12.5, 2.4, 1.75, -10), C1, 'wm-k', 0, 0.3, 0.4))
  // near legs
  out.push(...lg('M13.8 13.4L16.2 15.8L17.2 19.8M12.8 13.8L12.4 16.8L13.2 20.4M11.8 13.6L9.6 15.6L8.2 19.6', C1, 0, 'wm-k'))
  // head
  const HEAD = ell(17.9, 10.9, 2.65, 2.45)
  out.push(...solid(HEAD, C1, 'wm-k', 0, 0.35, 0.45))
  out.push(S('M20.2 12.2L21.4 13.2L20.6 13.8', C1, 0.8, {}, 'wm-k'))
  out.push(P(ell(18.8, 10.3, 0.85, 0.95), { fill: SN }, 'wm-k'), P(ell(19.05, 10.45, 0.45, 0.55), { fill: INK }, 'wm-k'))
  // studio highlights
  out.push(S('M3.4 12.6C3.6 11.4 4.4 10.5 5.6 10.1', SN, 0.6, { 'stroke-opacity': 0.65 }, 'wm-shine'))
  out.push(S('M16 9.6C16.4 9 17 8.7 17.6 8.6', SN, 0.5, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  return out
}
