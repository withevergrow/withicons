// forge/hand/soft3d/footprints.mjs: a left and a right bare footprint stepping up to the right, each a pillowy forefoot pad, a separate heel pad and five toe beads in one indigo tone, replacing the purple lozenge soles that read as bottles.
const N = 'footprints'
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
const C1 = v('c1', '#6F7DF2')
// the left print; the right one mirrors it (x -> 24 - x) and steps 5.5 up
const FORE = 'M7.4 9.6C9.4 9.7 10 11.3 9.8 13C9.6 14.6 8.7 15.4 8.1 16.2C7.5 16.9 6.2 16.9 5.6 16.1C5 15.2 4.4 14.1 4.4 12.6C4.4 10.8 5.6 9.5 7.4 9.6Z'
const HEEL = 'M6.9 17.5C8 17.5 8.7 18.3 8.7 19.3C8.7 20.4 7.9 21 6.9 21C5.9 21 5.1 20.4 5.1 19.3C5.1 18.3 5.8 17.5 6.9 17.5Z'
const TOES = [[8.6, 8.1, 1.05], [6.7, 7.7, 0.78], [5.25, 8.15, 0.66], [4.2, 9.1, 0.56], [3.6, 10.35, 0.46]]
const mirror = d => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (m, x, y) => `${f(24 - +x)} ${f(+y - 5.5)}`)
export default function render() {
  const n = [['defs', {}, [LIGHT]], ...ground(7, 21.7, 3.4, 0.6), ...ground(17, 16.2, 3.4, 0.6)]
  for (const side of [0, 1]) {
    const m = d => side ? mirror(d) : d, cls = 'wm-k'
    n.push(...body(m(FORE), C1, { dy: 0.6, cls, edge: 0.12 }), ...body(m(HEEL), C1, { dy: 0.6, cls, edge: 0.12 }))
    for (const [x, y, r] of TOES) n.push(...body(circ(side ? 24 - x : x, side ? y - 5.5 : y, r), C1, { dy: 0.4, cls }))
    n.push(ln(m('M5.6 11.6C5.8 10.9 6.3 10.5 6.9 10.4'), SN, 0.55, 0.6, 'wm-shine'))
  }
  return n
}
