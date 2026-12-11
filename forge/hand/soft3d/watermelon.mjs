// forge/hand/soft3d/watermelon.mjs — a half-moon slice of watermelon: a dark green rind with stripes, a pale band, juicy
// red flesh with a flat lit top face and black seeds. Replaces the purple bowl with orange gems. Roles (watermelon
// palettes): flesh c1, rind c2, seeds c3, pale band c4. Motion: the slice wm-k (rocks), the seeds wm-s (twinkle).
const N = 'watermelon'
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
const C1 = v('c1', '#F2545B'), C2 = v('c2', '#2F9E44'), C3 = v('c3', '#1A1A1A'), C4 = v('c4', '#B2F2BB')
const CX = 12, CY = 8.2
// a half disc hanging under the line y = CY
const halfd = r => `M${q(CX - r, CY)}A${f(r)} ${f(r)} 0 0 0 ${q(CX + r, CY)}Z`
// a seed: a small teardrop pointing at the centre
const seed = (x, y) => { const a = Math.atan2(y - CY, x - CX), c = Math.cos(a), s = Math.sin(a)
  return `M${q(x - 0.95 * c, y - 0.95 * s)}Q${q(x - 0.1 * c + 0.62 * s, y - 0.1 * s - 0.62 * c)} ${q(x + 0.6 * c, y + 0.6 * s)}Q${q(x - 0.1 * c - 0.62 * s, y - 0.1 * s + 0.62 * c)} ${q(x - 0.95 * c, y - 0.95 * s)}Z` }
export default function render() {
  const out = [['defs', {}, [...GR(0, 1),
    ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.4), stop(1, SN, 0.05)]],
  ]], ...ground(12.4, 20.4, 9.6)]
  // rind: thickness, the green, darker stripes
  const R = halfd(10)
  out.push(P(wall(R, 0.35, 0.6), { fill: C2 }, 'wm-k'), P(wall(R, 0.35, 0.6), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'))
  out.push(P(R, { fill: C2 }, 'wm-k'), P(R, { fill: u(0) }, 'wm-k'))
  // pale band, then the flesh
  out.push(P(halfd(8.7), { fill: C4 }, 'wm-k'))
  out.push(P(halfd(8), { fill: C1 }, 'wm-k'), P(halfd(8), { fill: u(1) }, 'wm-k'))
  // the flat top face of the cut, lit
  const TOP = `M${q(CX - 10, CY)}L${q(CX - 9.4, CY - 1.4)}H${f(CX + 10.6)}L${q(CX + 10, CY)}Z`
  out.push(P(TOP, { fill: C1 }, 'wm-k'), P(TOP, { fill: u(2) }, 'wm-k'))
  out.push(P(`M${q(CX - 10, CY)}L${q(CX - 9.4, CY - 1.4)}H${f(CX - 8.1)}L${q(CX - 8.7, CY)}Z M${q(CX + 8.7, CY)}L${q(CX + 9.3, CY - 1.4)}H${f(CX + 10.6)}L${q(CX + 10, CY)}Z`, { fill: C2 }, 'wm-k'))
  // seeds
  const SEEDS = [[7.4, 11.2], [10.6, 12.2], [13.8, 12.2], [16.8, 11], [9.2, 14.9], [12.2, 15.3], [15.2, 14.5]]
  out.push(P(SEEDS.map(([x, y]) => seed(x, y)).join(''), { fill: C3 }, 'wm-s'))
  out.push(P(SEEDS.map(([x, y]) => ell(x - 0.15, y - 0.2, 0.14)).join(''), { fill: SN, 'fill-opacity': 0.7 }, 'wm-shine'))
  // a lit rim along the rind
  out.push(S('M3.6 11.2C4.6 14.2 7 16.6 10 17.6', SN, 0.6, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  return out
}
