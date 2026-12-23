// forge/hand/soft3d/flip-horizontal.mjs: two pillowy rounded triangles mirrored across a dashed vertical axis, the original in full blue and its reflection in a lighter tint of the same blue, replacing the mismatched flat blue and red triangles.
const N = 'flip-horizontal'
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${gid(n)})`, G = url(0)
// the style's curvature light: upper left lit, lower right shaded
const LIGHT = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const circ = (cx, cy, r) => oval(cx, cy, r, r)
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// a polygon with rounded corners (quadratic corners of radius r)
function rpoly(pts, r) {
  const n = pts.length, out = []
  for (let i = 0; i < n; i++) {
    const p = pts[(i + n - 1) % n], c = pts[i], q = pts[(i + 1) % n], rc = Array.isArray(r) ? r[i] : r
    const a = Math.hypot(c[0] - p[0], c[1] - p[1]), b = Math.hypot(q[0] - c[0], q[1] - c[1])
    const ra = Math.min(rc, a / 2), rb = Math.min(rc, b / 2)
    out.push(`${i ? 'L' : 'M'}${f(c[0] + (p[0] - c[0]) * ra / a)} ${f(c[1] + (p[1] - c[1]) * ra / a)}Q${f(c[0])} ${f(c[1])} ${f(c[0] + (q[0] - c[0]) * rb / b)} ${f(c[1] + (q[1] - c[1]) * rb / b)}`)
  }
  return out.join('') + 'Z'
}
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dy = 0.8, dx = 0, cls = 'wm-k', edge = 0, g = G } = {}) => [
  ...(dy ? [P(mv(d, dx, dy), { fill: c }, cls), tone(mv(d, dx, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
  ...(edge ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.45, 'stroke-opacity': edge, 'stroke-linejoin': 'round' }, cls)] : []),
]
const C1 = v('c1', '#3D7EE0'), C2 = v('c2', '#8CC0F5'), AX = v('c4', '#A3ACBA')
const LEFT = rpoly([[9, 4.6], [9, 19.4], [2.2, 12]], [1.3, 1.3, 1.1])
const RIGHT = rpoly([[15, 4.6], [21.8, 12], [15, 19.4]], [1.3, 1.1, 1.3])
export default function render() {
  const n = [['defs', {}, [LIGHT]], ...ground(12, 21.6, 9.4, 1)]
  n.push(...body(LEFT, C1, { dy: 0.8, edge: 0.14 }), ln('M7.9 6.6L3.9 11.2', SN, 0.6, 0.55, 'wm-shine'))
  n.push(...body(RIGHT, C2, { dy: 0.8, cls: 'wm-a', edge: 0.14 }), ln('M16.1 6.6L20.1 11.2', SN, 0.6, 0.55, 'wm-shine'))
  for (const y of [2.6, 7, 11.4, 15.8]) n.push(...body(rr(11.3, y, 1.4, 2.6, 0.7), AX, { dy: 0.35, cls: 'wm-s' }))
  return n
}
