// forge/hand/soft3d/abacus.mjs — a chunky wooden toy abacus: a thick rounded frame on two little feet, three clear rods
// and four big glossy beads per row (red, yellow, blue), some slid left and some right as if counting. Replaces the
// dense frame cluttered with small beads. Roles (abacus palettes): frame c1, bead rows c2 c3 c4, rods ink.
// Motion: everything wm-k (type).
const N = 'abacus'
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
const C1 = v('c1', '#B9773E'), C2 = v('c2', '#E8463C'), C3 = v('c3', '#F2C230'), C4 = v('c4', '#3A8FD8'), INK = v('ink', '#2B1A0E')
const rr = (x0, y0, x1, y1, r) => `M${q(x0 + r, y0)}H${f(x1 - r)}A${r} ${r} 0 0 1 ${q(x1, y0 + r)}V${f(y1 - r)}A${r} ${r} 0 0 1 ${q(x1 - r, y1)}H${f(x0 + r)}A${r} ${r} 0 0 1 ${q(x0, y1 - r)}V${f(y0 + r)}A${r} ${r} 0 0 1 ${q(x0 + r, y0)}Z`
const ccw = (x0, y0, x1, y1) => `M${q(x0, y0)}V${f(y1)}H${f(x1)}V${f(y0)}Z`
export default function render() {
  const out = [['defs', {}, [...GR(1),
    ['radialGradient', { id: id(2), cx: 0.35, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.75), stop(0.3, SN, 0.1), stop(0.7, SH, 0), stop(1, SH, 0.35)]],
  ]], ...ground(12.2, 21.4, 9.6)]
  // feet
  out.push(...solid(rr(4, 18, 6.6, 21, 0.8) + rr(17.4, 18, 20, 21, 0.8), C1, 'wm-k', 1, 0.3, 0.4, 0.4))
  // back board inside the frame
  out.push(P(rr(4.2, 4.8, 19.8, 17.4, 0.6), { fill: C1, 'fill-opacity': 0.22 }, 'wm-k'))
  // rods
  const Y = [7.6, 11.1, 14.6]
  out.push(S(Y.map(y => `M4.6 ${y}H19.4`).join(''), INK, 0.6, { 'stroke-opacity': 0.75 }, 'wm-k'))
  // beads: four per row
  const ROWS = [[C2, [6, 8.8, 11.6, 18]], [C3, [6, 8.8, 15.2, 18]], [C4, [6, 12.4, 15.2, 18]]]
  ROWS.forEach(([c, xs], r) => {
    const d = xs.map(x => ell(x, Y[r], 1.4, 1.5)).join('')
    out.push(P(mv(d, 0.2, 0.3), { fill: SH, 'fill-opacity': 0.25 }, 'wm-k'), P(d, { fill: c }, 'wm-k'), P(d, { fill: u(2) }, 'wm-k'))
    out.push(P(xs.map(x => ell(x - 0.5, Y[r] - 0.6, 0.38, 0.3)).join(''), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'))
  })
  // the frame: a thick rounded ring
  const FR = rr(2.4, 3, 21.6, 19.2, 2) + ccw(4.4, 5, 19.6, 17.2)
  out.push(P(wall(FR, 0.4, 0.5), { fill: C1 }, 'wm-k'), P(wall(FR, 0.4, 0.5), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(FR, { fill: C1 }, 'wm-k'), P(FR, { fill: u(1) }, 'wm-k'))
  out.push(S('M3.4 16.6V5.2C3.4 4.6 3.9 4 4.6 4H17', SN, 0.5, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  return out
}
