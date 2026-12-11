// forge/hand/soft3d/bed-double.mjs — a double bed seen from its foot, a little above: a wide oak headboard, two plump
// white pillows side by side, a thick mattress with a blue duvet turned down at the top and draping over the front,
// and dark stubby legs. Replaces the teal block that read as a sofa. Roles (bed palettes): frame c1, linen c2, linen
// shade c3, legs c4, duvet accent. Motion: the bed wm-k (it breathes from the floor), the pillows wm-a (they float).
const N = 'bed-double'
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
const C1 = v('c1', '#B7834E'), C2 = v('c2', '#F6F2EA'), C3 = v('c3', '#E6DCCB'), C4 = v('c4', '#6E4A2A'), AC = v('accent', '#7BA7C9')
const rr = (x0, y0, x1, y1, r) => `M${q(x0 + r, y0)}H${f(x1 - r)}A${r} ${r} 0 0 1 ${q(x1, y0 + r)}V${f(y1 - r)}A${r} ${r} 0 0 1 ${q(x1 - r, y1)}H${f(x0 + r)}A${r} ${r} 0 0 1 ${q(x0, y1 - r)}V${f(y0 + r)}A${r} ${r} 0 0 1 ${q(x0 + r, y0)}Z`
const rim = (d, cls) => P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.45, 'stroke-opacity': 0.35 }, cls)
export default function render() {
  const out = [['defs', {}, [...GR(0, 1),
    ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.4), stop(0.5, SN, 0), stop(1, SH, 0.25)]],
  ]], ...ground(12.2, 21.6, 10.4)]
  // legs
  out.push(...solid(rr(3.4, 18.4, 5.4, 21.4, 0.6) + rr(18.6, 18.4, 20.6, 21.4, 0.6), C4, 'wm-k', 1, 0.25, 0.35))
  // headboard: a wide panel with a rounded top
  const HB = 'M3.4 13V6.4C3.4 4.4 5 3.2 7 3.2H17C19 3.2 20.6 4.4 20.6 6.4V13Z'
  out.push(...solid(HB, C1, 'wm-k', 1, 0.35, 0.45), rim(HB, 'wm-k'))
  out.push(S('M4.6 11.6V6.6C4.6 5.2 5.6 4.4 7 4.4H12', SN, 0.6, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // the mattress top, receding to the headboard
  const TOP = 'M4.4 10.8H19.6L21.4 15.4H2.6Z'
  out.push(P(TOP, { fill: C2 }, 'wm-k'), P(TOP, { fill: C3, 'fill-opacity': 0.6 }, 'wm-k'), rim(TOP, 'wm-k'))
  // two pillows side by side
  const PL = rr(4.6, 8, 11.4, 12.2, 2), PR = rr(12.6, 8, 19.4, 12.2, 2)
  out.push(P(mv(PL + PR, 0.3, 0.45), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'))
  out.push(P(PL + PR, { fill: C2 }, 'wm-a'), P(PL + PR, { fill: u(0) }, 'wm-a'), rim(PL + PR, 'wm-a'))
  out.push(S('M6 9.2Q7.6 8.7 9.4 8.9M14 9.2Q15.6 8.7 17.4 8.9', SN, 0.6, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  // the duvet: over the lower mattress top and down the front
  const DUV = 'M3.6 13.2H20.4L21.6 15.6V18.4C21.6 19.2 21 19.6 20.2 19.6H3.8C3 19.6 2.4 19.2 2.4 18.4V15.6Z'
  out.push(...solid(DUV, AC, 'wm-k', 2, 0.25, 0.45, 0.3), rim(DUV, 'wm-k'))
  // the turned-down sheet along its top edge
  const FOLD = 'M3.9 12.4H20.1L20.7 13.8H3.3Z'
  out.push(P(FOLD, { fill: C2 }, 'wm-k'), rim(FOLD, 'wm-k'))
  // the front edge of the bed where the duvet drapes over
  out.push(S('M2.6 15.6H21.4', SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  out.push(S('M3.4 17.4H20.6', SH, 0.4, { 'stroke-opacity': 0.15 }, 'wm-k'))
  return out
}
