// forge/hand/soft3d/calendar-off.mjs — an intact soft 3D calendar (red header, rings, date dots) with a glossy red rounded
// rod lying diagonally across it in front, casting a soft contact shadow. No cutouts. Motion: rod wm-s (pulses).
const N = 'calendar-off'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// an intact soft calendar: white page, red header band, graphite rings, date dots (one red)
const PAGE = v('c1', '#F4F6FA'), RED = v('c2', '#E5483F'), RING = v('c3', '#4A5062')
const calendar = (x, y, w, h) => {
  const r = 2.6, hb = 4.6, out = []
  out.push(...solid(rr(x, y, w, h, r), PAGE, 'wm-k'))
  const head = `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + hb)}H${f(x)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
  out.push(P(head, { fill: RED }, 'wm-k'), P(head, { fill: u(1) }, 'wm-k'))
  out.push(P(`M${f(x)} ${f(y + hb)}H${f(x + w)}V${f(y + hb + 0.6)}H${f(x)}Z`, { fill: SH, 'fill-opacity': 0.12 }, 'wm-k'))
  out.push(S(`M${f(x + r)} ${f(y + 0.7)}H${f(x + w - r - 1)}`, SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  const cols = [0.25, 0.5, 0.75].map(k => x + w * k), rows = [0.55, 0.73, 0.9].map(k => y + h * k - 0.4)
  rows.forEach((yy, j) => cols.forEach((xx, i) => {
    const hot = i === 1 && j === 1
    out.push(P(ell(xx, yy, hot ? 1.05 : 0.85), { fill: hot ? RED : SH, 'fill-opacity': hot ? 1 : 0.2 }, 'wm-k'))
  }))
  for (const k of [0.3, 0.7]) {
    const rx = x + w * k
    out.push(P(ell(rx + 0.15, y + 1.6, 1.05, 0.75), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'))
    out.push(...solid(rr(rx - 0.85, y - 2, 1.7, 4.2, 0.85), RING, 'wm-a', 0, 0.25, 0.3))
    out.push(S(`M${f(rx - 0.25)} ${f(y - 1.2)}V${f(y + 1)}`, SN, 0.4, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  }
  return out
}
const ROD = v('accent', '#E8343B')
export default function render() {
  const a = [3.6, 4.2], b = [20.4, 20.8], L = `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`
  return [
    ['defs', {}, GR()],
    ...ground(12, 21.6, 9),
    ...calendar(3.5, 5, 17, 15.5),
    // contact shadow on the page, then the rod: body, underside, light
    S(mv(L, 0.55, 0.85), SH, 3, { 'stroke-opacity': 0.18 }, 'wm-s'),
    S(mv(L, 0.3, 0.45), SH, 2.7, { 'stroke-opacity': 0.22 }, 'wm-s'),
    S(L, ROD, 2.7, {}, 'wm-s'),
    S(mv(L, 0.35, 0.4), SH, 1.1, { 'stroke-opacity': 0.22 }, 'wm-s'),
    S(mv('M4.6 4.7L19.2 19.2', -0.35, 0.25), SN, 0.7, { 'stroke-opacity': 0.75 }, 'wm-shine'),
    P(ell(4.2, 4.3, 0.45), { fill: SN, 'fill-opacity': 0.8 }, 'wm-shine'),
  ]
}
