// forge/hand/soft3d/hot-dog.mjs — a hot dog from slightly above: a golden split bun, the red sausage lying in it and
// poking out of both ends, and a yellow mustard zigzag along the top. Replaces the brown pill with a red ring.
// Roles (hot-dog palettes): bun c1, sausage c2, mustard c3, bun crust c4. Motion: the bun wm-k (rocks), the sausage
// and mustard wm-a (nudge).
const N = 'hot-dog'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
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
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a smooth closed curve through points (Catmull-Rom as cubics)
const smooth = pts => { const n = pts.length, g = i => pts[(i + n) % n]
  return `M${q(...pts[0])}` + pts.map((p, i) => { const a = g(i - 1), b = g(i + 1), c = g(i + 2)
    return `C${q(p[0] + (b[0] - a[0]) / 6, p[1] + (b[1] - a[1]) / 6)} ${q(b[0] - (c[0] - p[0]) / 6, b[1] - (c[1] - p[1]) / 6)} ${q(...b)}` }).join('') + 'Z' }
const C1 = v('c1', '#E9B872'), C2 = v('c2', '#C0392B'), C3 = v('c3', '#F7D21E'), C4 = v('c4', '#8B4A1E')
// a capsule between two x positions
const cap = (x0, x1, y, r) => `M${q(x0, y - r)}H${f(x1)}A${f(r)} ${f(r)} 0 0 1 ${q(x1, y + r)}H${f(x0)}A${f(r)} ${f(r)} 0 0 1 ${q(x0, y - r)}Z`
export default function render() {
  const out = [['defs', {}, [
    ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.45), stop(0.4, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ]], ...ground(12, 20.4, 10)]
  // the back half of the bun
  const BACK = 'M4.4 12.6C3.4 12.6 2.9 11.4 3.4 10.2C4.4 8 6.6 7.2 9 7.2H15C17.4 7.2 19.6 8 20.6 10.2C21.1 11.4 20.6 12.6 19.6 12.6Z'
  out.push(P(BACK, { fill: C1 }, 'wm-k'), P(BACK, { fill: u(2) }, 'wm-k'), P(BACK, { fill: C4, 'fill-opacity': 0.18 }, 'wm-k'))
  // the sausage, poking out of both ends
  const SAU = cap(3, 21, 12.2, 2.1)
  out.push(...solid(SAU, C2, 'wm-a', 2, 0.2, 0.5, 0.3))
  out.push(S('M3.6 11.1H20.2', SN, 0.6, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  // mustard zigzag
  out.push(S('M5.4 11.8' + Array.from({ length: 7 }, (_, i) => `Q${q(6.4 + i * 2, i % 2 ? 12.9 : 10.3)} ${q(7.4 + i * 2, 11.6)}`).join(''), C3, 1.1, {}, 'wm-a'))
  // the front half of the bun
  const FRONT = 'M3.2 13.4C3.2 12.6 3.8 12.2 4.6 12.6C6.4 13.6 9 14 12 14C15 14 17.6 13.6 19.4 12.6C20.2 12.2 20.8 12.6 20.8 13.4C20.8 16.6 18 18.8 14.8 18.8H9.2C6 18.8 3.2 16.6 3.2 13.4Z'
  out.push(...solid(FRONT, C1, 'wm-k', 2, 0.3, 0.55, 0.3))
  out.push(P(FRONT, { fill: C4, 'fill-opacity': 0.12 }, 'wm-k'))
  out.push(S('M5.2 15.6C6.4 16.8 8 17.3 9.6 17.4', SN, 0.7, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  out.push(S('M6.4 8.6C7.2 8.1 8.2 7.9 9.4 7.9', SN, 0.6, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  return out
}
