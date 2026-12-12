// forge/hand/soft3d/rat.mjs — a toy rat in side view facing right: a plump grey body that runs into a long pointed snout,
// a big round pink-lined ear, a black eye, a pink nose and whiskers, small pink feet and a thin curling pink tail.
// Replaces the purple slug/shoe. Roles (rat palettes): fur c1, ear, feet, nose and tail c2, belly c3. Motion: wm-k.
const N = 'rat'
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
const C1 = v('c1', '#8E8E9A'), C2 = v('c2', '#F2A7B5'), C3 = v('c3', '#D8D6D2'), INK = v('ink', '#18181A')
export default function render() {
  const out = [['defs', {}, GR()], ...ground(11.6, 20.6, 9.2)]
  // tail
  out.push(...tube('M4.6 16.4C2.2 16.6 1.4 18.4 2.4 19.6C3.4 20.8 6 20.4 8.2 20.2', C2, 0.95, 'wm-k', 1, 0.2, 0.25))
  // far foot
  out.push(P(ell(9.4, 18.7, 1.4, 0.75) + ell(16.8, 18.6, 1.2, 0.7), { fill: C2 }, 'wm-k'), P(ell(9.4, 18.7, 1.4, 0.75) + ell(16.8, 18.6, 1.2, 0.7), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'))
  // body + head + snout
  const BODY = 'M3.6 15.4C3.6 11 7 8.6 11 8.6C14 8.6 15.8 9.6 17.4 11.2C18.6 12.4 20.2 13.6 21.6 14.6C22.3 15.1 22.2 16 21.4 16.3C19.6 17 17.6 18.2 15 18.2H6.4C4.6 18.2 3.6 17.2 3.6 15.4Z'
  out.push(...solid(BODY, C1, 'wm-k', 0, 0.45, 0.55))
  // belly
  out.push(P('M5.6 17.6C8 16.4 12.4 16 16.6 17.2C15.6 17.9 14.6 18.2 13.4 18.2H6.4C6 18.2 5.8 18 5.6 17.6Z', { fill: C3, 'fill-opacity': 0.85 }, 'wm-k'))
  // near feet
  out.push(...solid(ell(7.6, 18.9, 1.5, 0.8) + ell(14.6, 18.9, 1.4, 0.8), C2, 'wm-k', 1, 0.2, 0.25))
  // ear
  out.push(...solid(ell(14.4, 8.4, 2.6, 2.7), C1, 'wm-k', 0, 0.35, 0.45))
  out.push(P(ell(14.5, 8.6, 1.6, 1.75), { fill: C2 }, 'wm-k'), P(ell(14.5, 8.6, 1.6, 1.75), { fill: u(1) }, 'wm-k'))
  // eye, nose, whiskers
  out.push(P(ell(17.9, 12.6, 0.75, 0.85), { fill: INK }, 'wm-k'), P(ell(18.1, 12.35, 0.25), { fill: SN }, 'wm-shine'))
  out.push(P(ell(21.9, 15, 0.85, 0.75), { fill: C2 }, 'wm-k'))
  out.push(S('M20.2 15.8L22.6 17.6M19.8 16.2L21.4 18.6', INK, 0.3, { 'stroke-opacity': 0.45 }, 'wm-k'))
  // highlight on the back
  out.push(S('M5 13.4C5.6 11.2 7.6 9.8 10.2 9.6', SN, 0.7, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  out.push(S('M12.6 7.4C13 6.7 13.6 6.3 14.4 6.2', SN, 0.5, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  return out
}
