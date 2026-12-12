// forge/hand/soft3d/squirrel.mjs — an upright squirrel sitting facing left: a big separate bushy tail curling up behind it
// with a lighter curl, a pear body with a cream belly, a round head with a pointed tufted ear, an eye and a nose, and a
// small paw holding an acorn. Replaces the purple lump. Roles (squirrel palettes): fur c1, tail c2, belly c3, acorn c4.
// Motion: whole squirrel wm-k.
const N = 'squirrel'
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
const C1 = v('c1', '#C8642B'), C2 = v('c2', '#E8A06A'), C3 = v('c3', '#F4E0C8'), C4 = v('c4', '#7A3A14'), INK = v('ink', '#2A1205')
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12.4, 21.3, 9)]
  // tail behind: a big S-curl plume
  const TAIL = 'M11.8 19.8C17.4 20.2 21.6 16.6 21.6 11C21.6 5.4 18.4 2.4 15 2.4C12.4 2.4 11 4.2 11.6 6.2C12.1 7.8 14 8.3 15.2 7.3C16.6 8.4 17.2 10 16.8 12C16.4 14.6 14.2 16 12.2 16.6Z'
  out.push(...solid(TAIL, C1, 'wm-k', 0, 0.45, 0.55))
  out.push(P('M17.3 4.4C19.6 5.6 20.6 8.2 20.4 11C20.2 14.6 18 17.6 14.6 18.8C17.2 16.8 18.4 14.2 18.4 11.2C18.4 8.4 17.6 6 15.8 4.6Z', { fill: C2 }, 'wm-k'))
  out.push(P('M17.3 4.4C19.6 5.6 20.6 8.2 20.4 11C20.2 14.6 18 17.6 14.6 18.8C17.2 16.8 18.4 14.2 18.4 11.2C18.4 8.4 17.6 6 15.8 4.6Z', { fill: u(1) }, 'wm-k'))
  // body
  const BODY = 'M8.4 9.8C11.6 9.8 13.8 12.6 13.8 16.2C13.8 18.8 12.4 20.2 10 20.2H6.8C4.8 20.2 3.8 19 3.8 17C3.8 13 5.4 9.8 8.4 9.8Z'
  out.push(...solid(BODY, C1, 'wm-k', 0, 0.45, 0.55))
  out.push(P('M7.2 12.6C9.2 12.4 10.4 14.6 10.4 17C10.4 18.6 9.6 19.6 8.2 19.6H6.8C5.6 19.6 5.2 18.8 5.2 17.4C5.2 14.6 5.8 12.8 7.2 12.6Z', { fill: C3 }, 'wm-k'))
  // feet
  out.push(...solid(ell(5.6, 20.2, 1.7, 0.8) + ell(10.4, 20.2, 1.7, 0.8), C1, 'wm-k', 1, 0.2, 0.25))
  // ear with a tuft
  const EAR = 'M8.4 4.6L9.4 1.6C9.6 1.1 10.2 1.2 10.3 1.7L11 5.4Z'
  out.push(...solid(EAR, C1, 'wm-k', 1, 0.25, 0.3))
  out.push(P('M9.2 4.4L9.8 2.8L10.2 4.8Z', { fill: C2 }, 'wm-k'))
  // head with a little muzzle to the left
  const HEAD = 'M8.4 4.2C10.6 4.2 12 5.8 12 7.8C12 9.8 10.6 11.2 8.6 11.2C7.2 11.2 6 10.8 4.6 10.4C3.8 10.2 3.6 9.4 4 8.8C4.6 7.8 5 6.8 5.6 5.8C6.2 4.8 7.2 4.2 8.4 4.2Z'
  out.push(...solid(HEAD, C1, 'wm-k', 0, 0.35, 0.45))
  out.push(P('M4.6 10.4C6 10.8 7.2 11.2 8.6 11.2C9.4 11.2 10 11 10.6 10.6C9 10.2 7.4 9.8 5.6 9.6C5 9.6 4.6 9.9 4.6 10.4Z', { fill: C3, 'fill-opacity': 0.9 }, 'wm-k'))
  out.push(P(ell(7.4, 7.2, 0.8, 0.9), { fill: INK }, 'wm-k'), P(ell(7.2, 6.9, 0.27), { fill: SN }, 'wm-shine'))
  out.push(P(ell(4, 9, 0.6, 0.5), { fill: INK }, 'wm-k'))
  // paw holding an acorn
  out.push(...solid(ell(5.4, 14, 1.4, 1.5), C4, 'wm-k', 0, 0.2, 0.25))
  out.push(P('M3.8 13.2C3.8 12 4.6 11.4 5.4 11.4C6.2 11.4 7 12 7 13.2Z', { fill: C2 }, 'wm-k'))
  out.push(...solid(rell(6.6, 14.6, 1.3, 0.85, -20), C1, 'wm-k', 1, 0.2, 0.25))
  // highlights
  out.push(S('M12.8 4.4C13.6 3.4 14.8 3 16 3.2', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  out.push(S('M5.8 5.6C6.4 4.9 7.2 4.6 8 4.6', SN, 0.5, { 'stroke-opacity': 0.65 }, 'wm-shine'))
  return out
}
