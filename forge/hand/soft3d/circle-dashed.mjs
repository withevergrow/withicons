// forge/hand/soft3d/circle-dashed.mjs — a dashed ring as eight thick rounded arc segments, evenly spaced on one circle
// and following its curve, each a soft extruded piece lit by one shared upper-left light, on a floor shadow. Replaces the
// eight loose pills with uneven gaps. Roles (circle-dashed palettes): segments c1. Motion: the ring wm-k (spins).
const N = 'circle-dashed'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a = 1) => ['stop', a === 1 ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// rounded rect, clockwise
const rr = (x, y, w, h, r) => `M${q(x + r, y)}L${q(x + w - r, y)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}L${q(x + w, y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}L${q(x + r, y + h)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}L${q(x, y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// a polygon with its corners eased by quadratics (r = cut along each edge)
const rpoly = (pts, r) => {
  const n = pts.length, cut = (p, o, t) => { const l = Math.hypot(o[0] - p[0], o[1] - p[1]); const s = Math.min(t, l * 0.45) / l; return [p[0] + (o[0] - p[0]) * s, p[1] + (o[1] - p[1]) * s] }
  return pts.map((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r
    return (i ? 'L' : 'M') + q(...cut(p, a, ri)) + 'Q' + q(...p) + ' ' + q(...cut(p, b, ri)) }).join('') + 'Z'
}
// move an absolute M L C Q A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// studio light: 0 face (diagonal), 1 puffy round forms, 2 across a horizontal band
const LIGHTS = () => [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.78 }, [stop(0, SN, 0.55), stop(0.45, SN, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.32), stop(0.35, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.32)]],
]
function kit(out) {
  // an extruded block: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, o = {}) => {
    const { dx = 0.8, dy = 0.8, n = 3, g = 0, cls = 'wm-k', rim = 0.3, ws = 0.34 } = o
    if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col }, cls), P(W, { fill: SH, 'fill-opacity': ws }, cls)) }
    out.push(P(d, { fill: col, ...(o.rule ? { 'fill-rule': o.rule } : {}) }, cls))
    if (g >= 0) out.push(P(d, { fill: url(g), ...(o.rule ? { 'fill-rule': o.rule } : {}) }, cls))
    if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-opacity': rim, 'stroke-width': 0.4, 'stroke-linejoin': 'round' }, cls))
  }
  const line = (c, d, w, op, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.55, op = 0.6, cls = 'wm-shine') => line(SN, d, w, op, cls)
  const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => line(SH, d, w, op, cls)
  const tone = (d, c, op, cls = 'wm-k') => out.push(P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const soft = (d, op = 0.22, cls = 'wm-k', dx = 0.3, dy = 0.4) => out.push(P(mv(d, dx, dy), { fill: SH, 'fill-opacity': op }, cls))
  const ground = (x, y, rx, ry = 1.1) => [1, 0.8, 0.58].forEach((a, i) => out.push(P(ell(x, y, rx * a, ry * a), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.11][i] }, 'wm-shadow')))
  return { blk, line, light, dark, tone, soft, ground }
}
// the defs node with only the gradients the drawing uses
const finish = (out, extra = []) => { const s = JSON.stringify(out); return [['defs', {}, [...LIGHTS(), ...extra].filter(g => s.includes(`#${g[1].id})`))], ...out] }
const C1 = v('c1', '#3D7EE0')
export default function render() {
  const out = []
  const { blk, light, dark, ground } = kit(out)
  ground(12.4, 22.4, 6.8, 0.9)
  const R = 7.9, T = 1.2, GAP = 2.5 // centre radius, half thickness, gap along the centre line
  const half = (Math.PI / 8) - GAP / 2 / R
  const p = (a, r) => q(12 + r * Math.cos(a), 12 + r * Math.sin(a))
  const ro = R + T, ri = R - T
  for (let k = 0; k < 8; k++) {
    const c = (k * 45 + 22.5) * Math.PI / 180, a0 = c - half, a1 = c + half
    const seg = `M${p(a0, ro)}A${f(ro)} ${f(ro)} 0 0 1 ${p(a1, ro)}L${p(a1, ri)}A${f(ri)} ${f(ri)} 0 0 0 ${p(a0, ri)}Z`
    // eased corners: paint each piece with a round-joined stroke of its own colour
    const dx = 0.6, dy = 0.75
    const W = wall(seg, dx, dy)
    out.push(P(W, { fill: C1, stroke: C1, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }), P(W, { fill: SH, 'fill-opacity': 0.34, stroke: SH, 'stroke-opacity': 0.34, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }))
    out.push(P(seg, { fill: C1, stroke: C1, 'stroke-width': 0.9, 'stroke-linejoin': 'round' }))
    out.push(P(seg, { fill: url(3), stroke: url(3), 'stroke-width': 0.9, 'stroke-linejoin': 'round' }))
    // a lit rim on the segment's outer edge where it faces the light, a shaded one where it faces away
    const lit = -Math.cos(c) * 0.6 - Math.sin(c) * 0.8
    const e = `M${p(a0 + 0.06, ro - 0.35)}A${f(ro - 0.35)} ${f(ro - 0.35)} 0 0 1 ${p(a1 - 0.06, ro - 0.35)}`
    const e2 = `M${p(a0 + 0.06, ri + 0.35)}A${f(ri + 0.35)} ${f(ri + 0.35)} 0 0 1 ${p(a1 - 0.06, ri + 0.35)}`
    if (lit > 0.1) light(e, 0.55, 0.45 + lit * 0.35)
    else if (lit < -0.1) light(e2, 0.5, 0.35 - lit * 0.25)
  }
  // one light for the whole ring, in user space so every piece is lit from the same upper-left lamp
  const G = ['radialGradient', { id: id(3), cx: 8.5, cy: 7.5, r: 15, gradientUnits: 'userSpaceOnUse' },
    [stop(0, SN, 0.4), stop(0.45, SN, 0.04), stop(0.7, SH, 0.05), stop(1, SH, 0.3)]]
  return finish(out, [G])
}
