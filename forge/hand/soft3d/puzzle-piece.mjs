// forge/hand/soft3d/puzzle-piece.mjs — a classic jigsaw piece as a thick soft slab: knobs out on the top and right,
// sockets in on the left and bottom, a lit bevel along its top edges and a shaded wall to the lower right. Replaces the
// generated blob whose rounded knobs had little 3D definition. Role: piece c1. Motion: one body (wm-k).
const N = 'puzzle-piece'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path (M L H V C Q A Z) by dx, dy; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.6, dy = 0.7, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const out = []
// an extruded solid: its wall (colour + shade), the face, the face light (gradient g, -1 for none)
function blk(d, col, o = {}) {
  const { dx = 0.6, dy = 0.7, n = 3, g = 0, cls = 'wm-k', ws = 0.32, rule } = o
  const ex = rule ? { 'fill-rule': rule } : {}
  if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col, ...ex }, cls), P(W, { fill: SH, 'fill-opacity': ws, ...ex }, cls)) }
  out.push(P(d, { fill: col, ...ex }, cls))
  if (g >= 0) out.push(P(d, { fill: url(g), ...ex }, cls))
}
const ln = (d, col, w, op = 1, cls = 'wm-k', cap = 'round') => out.push(P(d, { fill: 'none', stroke: col, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls))
const light = (d, w = 0.55, op = 0.7, cls = 'wm-shine') => ln(d, SN, w, op, cls)
const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => ln(d, SH, w, op, cls)
const fillp = (d, col, op = 1, cls = 'wm-k', rule) => out.push(P(d, { fill: col, ...(op < 1 ? { 'fill-opacity': op } : {}), ...(rule ? { 'fill-rule': rule } : {}) }, cls))
const ground = (x, y, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].forEach(([k, o]) => fillp(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
// a ball: cast shade, body, round light, a specular
function ball(x, y, r, col, cls = 'wm-k', spec = true) {
  fillp(ell(x + r * 0.12, y + r * 0.18, r), SH, 0.22, cls)
  fillp(ell(x, y, r), col, 1, cls); fillp(ell(x, y, r), url(1), 1, cls)
  if (spec) fillp(ell(x - r * 0.38, y - r * 0.42, r * 0.24, r * 0.17), SN, 0.75, 'wm-shine')
}
// shared light: 0 diagonal face light, 1 round (ball) light, 2 cylinder (left to right), 3 top to bottom
const defs = () => { const used = JSON.stringify(out); return ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.42), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.6), stop(0.42, SN, 0.04), stop(0.75, SH, 0.06), stop(1, SH, 0.34)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SH, 0.06), stop(0.2, SN, 0.45), stop(0.45, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.45), stop(0.5, SN, 0), stop(1, SH, 0.22)]],
].filter(g => used.includes(`#${g[1].id})`))] }
const C1 = v('c1', '#3B82F6')
const T = [[1, 0], [0, 1], [-1, 0], [0, -1]], NO = [[0, -1], [1, 0], [0, 1], [-1, 0]]
// the outline, clockwise: square x0..x1 y0..y1 with rounded corners, a knob (+1) or socket (-1) at the middle of each edge
function piece(x0, y0, x1, y1, tabs, rc = 1) {
  const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  let d = `M${q(x0 + rc, y0)}`
  for (let e = 0; e < 4; e++) {
    const a = C[e], b = C[(e + 1) % 4], t = T[e], n = NO[e], s = tabs[e], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const pt = (u, w) => q(m[0] + t[0] * u + n[0] * w * s, m[1] + t[1] * u + n[1] * w * s)
    if (s) {
      d += `L${pt(-1.05, 0)}C${pt(-1.05, 0.6)} ${pt(-1.95, 1.05)} ${pt(-1.75, 1.95)}`
      d += `A1.87 1.87 0 1 ${s > 0 ? 1 : 0} ${pt(1.75, 1.95)}C${pt(1.95, 1.05)} ${pt(1.05, 0.6)} ${pt(1.05, 0)}`
    }
    const tn = T[(e + 1) % 4]
    d += `L${q(b[0] - t[0] * rc, b[1] - t[1] * rc)}Q${q(b[0], b[1])} ${q(b[0] + tn[0] * rc, b[1] + tn[1] * rc)}`
  }
  return d + 'Z'
}
const PIECE = piece(3.6, 7.4, 16, 19.6, [1, 1, -1, -1])
export default function render() {
  out.length = 0
  ground(12.2, 21, 9)
  blk(PIECE, C1, { dx: 0.7, dy: 0.9, n: 3, ws: 0.3 })
  // a soft inner bevel: lit along the top and left, shaded toward the lower right
  light('M4.7 7.45H7.9M9.05 7.1C9.4 6.3 8.2 5.8 8.4 4.6C8.7 3.3 10.4 2.6 11.6 3.3', 0.7, 0.75)
  light('M12.6 7.45H14.9', 0.6, 0.5)
  light('M3.65 8.6V11.2M3.65 15.8V18.4', 0.6, 0.55)
  dark('M16.05 9V11.3M16.05 15.7V18.5Q16 19.6 14.9 19.6H12.6', 0.5, 0.28)
  dark('M20.6 12.4C20.9 14.2 19.8 15.6 18.3 15.4', 0.5, 0.25)
  fillp(ell(7.6, 10.7, 1.1, 0.7), SN, 0.35, 'wm-shine')
  return [defs(), ...out]
}
