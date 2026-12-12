// forge/hand/soft3d/hourglass.mjs — a front-on hourglass: two rounded wooden caps joined by slim posts, a clear glass
// double bulb with a thin neck, golden sand settling in the top bulb, a falling thread and a heap below. Replaces the
// solid red bow-tie body with dark windows. Roles (desert-sand palette): wood c1 / dark wood c4, sand c2, glass c3.
// Motion: the whole timer wm-k (rocks and turns over about its centre).
const N = 'hourglass'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a polygon (points), wound like ell() so overlapping pieces in one d union under nonzero
const poly = pts => { const a = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const q = a > 0 ? [...pts].reverse() : pts; return 'M' + q.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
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
const C1 = v('c1', '#8B5A2B'), C2 = v('c2', '#F2C76E'), C3 = v('c3', '#CDE7F0'), C4 = v('c4', '#5A3A1A')
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const GLASS = 'M7 5.2H17C17 9 13.1 10.2 12.7 11.9C13.1 13.6 17 14.8 17 18.6H7C7 14.8 10.9 13.6 11.3 11.9C10.9 10.2 7 9 7 5.2Z'
const SAND_T = 'M8.3 8.1H15.7C15 9.5 13.3 10.3 12.55 11.6H11.45C10.7 10.3 9 9.5 8.3 8.1Z'
const SAND_B = 'M7.35 18.6C7.9 16.6 10.2 15.3 12 15.2C13.8 15.3 16.1 16.6 16.65 18.6Z'
export default function render() {
  const out = [['defs', {}, [
    ...GR(0, 1),
    ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.55), stop(0.3, SN, 0.1), stop(0.7, SN, 0), stop(1, SH, 0.18)]],
  ]], ...ground(12.3, 21.5, 8.6)]
  // posts behind the glass
  for (const x of [4.6, 18.4]) out.push(...solid(rr(x, 4, 1, 16, 0.5), C4, 'wm-k', 1, 0.25, 0.3))
  // the glass bulbs: a pale fill, then the sand inside, then the glass face light and outline
  out.push(P(GLASS, { fill: C3, 'fill-opacity': 0.5 }, 'wm-k'))
  out.push(P(SAND_T, { fill: C2 }, 'wm-k'), P(SAND_T, { fill: u(1) }, 'wm-k'))
  out.push(S('M12 11.6V15.4', C2, 0.7, {}, 'wm-k'))
  out.push(P(SAND_B, { fill: C2 }, 'wm-k'), P(SAND_B, { fill: u(1) }, 'wm-k'))
  out.push(P(GLASS, { fill: u(2) }, 'wm-k'))
  out.push(P(GLASS, { fill: 'none', stroke: C3, 'stroke-width': 0.55, 'stroke-linejoin': 'round' }, 'wm-k'))
  out.push(P(GLASS, { fill: 'none', stroke: SH, 'stroke-width': 0.55, 'stroke-opacity': 0.22, 'stroke-linejoin': 'round' }, 'wm-k'))
  // glints on the glass
  out.push(S('M8.3 6.4C8.4 7.6 9.1 8.6 10 9.3', SN, 0.6, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  out.push(S('M8.4 17.6C8.6 16.6 9.2 15.8 10 15.2', SN, 0.5, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  // the wooden caps
  for (const y of [2.6, 18.6]) {
    const d = rr(3.4, y, 17.2, 2.6, 1.1)
    out.push(...solid(d, C1, 'wm-k', 0, 0.3, 0.45))
    out.push(S(`M4.6 ${f(y + 0.65)}H19.4`, SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  }
  return out
}
