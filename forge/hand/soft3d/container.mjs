// forge/hand/soft3d/container.mjs: a blue shipping container seen from the corner: a long corrugated side with vertical ridges, a lit top and a shaded door end with a split and two silver lock rods, replacing the hanging orange crate that read as a radiator.
const N = 'container'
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
const BODY = v('c1', '#2F74D0'), RIB = v('c2', '#7DB0F0'), ROD = v('c3', '#DDE2EA')
// corners: long side 2..15 rising 2.5 to the left, door end 15..21.5 rising 2 to the right
const SIDE = rpoly([[2, 7], [15, 9.5], [15, 20], [2, 17.5]], 0.7)
const END = rpoly([[15, 9.5], [21.5, 7.5], [21.5, 18], [15, 20]], 0.7)
const TOP = rpoly([[2, 7], [8.5, 5], [21.5, 7.5], [15, 9.5]], 0.7)
const sy = x => 7 + (x - 2) * 2.5 / 13, ey = x => 9.5 - (x - 15) * 2 / 6.5
const seg = (x0, y0, x1, y1) => `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`
export default function render() {
  const n = [['defs', {}, [LIGHT]], ...ground(12, 21.2, 10, 1.15)]
  // a soft wall under the whole box
  n.push(tone(mv(SIDE, 0.2, 0.6), BODY, 1), tone(mv(SIDE, 0.2, 0.6), SH, 0.35), tone(mv(END, 0.2, 0.6), BODY, 1), tone(mv(END, 0.2, 0.6), SH, 0.45))
  n.push(...body(SIDE, BODY, { dy: 0 }), ...body(END, BODY, { dy: 0 }), tone(END, SH, 0.22), ...body(TOP, BODY, { dy: 0 }), tone(TOP, SN, 0.38))
  // corrugated ridges along the long side
  for (let x = 3.5; x < 14.2; x += 1.5) n.push(ln(seg(x, sy(x) + 1.3, x, sy(x) + 9.2), RIB, 0.75, 0.9, 'wm-a'), ln(seg(x + 0.55, sy(x + 0.55) + 1.3, x + 0.55, sy(x + 0.55) + 9.2), SH, 0.4, 0.25, 'wm-a'))
  // top and bottom rails
  n.push(ln(seg(2.6, 8.1, 14.6, 10.4), SH, 0.55, 0.28), ln(seg(2.6, 16.6, 14.6, 18.9), SH, 0.55, 0.28))
  n.push(ln(seg(15.6, 10.2, 21, 8.5), SH, 0.55, 0.28), ln(seg(15.6, 18.7, 21, 17), SH, 0.55, 0.28))
  // door end: centre split and two lock rods with handles
  n.push(ln(seg(18.25, ey(18.25) + 1, 18.25, ey(18.25) + 9.6), SH, 0.45, 0.45))
  for (const x of [16.6, 19.9]) {
    n.push(ln(seg(x, ey(x) + 1.3, x, ey(x) + 9.2), SH, 0.85, 0.3), ln(seg(x - 0.12, ey(x) + 1.2, x - 0.12, ey(x) + 9.1), ROD, 0.7))
    n.push(ln(seg(x - 0.12, ey(x) + 5.4, x + 0.85, ey(x + 0.85) + 5.4), ROD, 0.6))
  }
  // edge light on the front corner and the top ridge line
  n.push(ln('M15 10V19.5', SN, 0.45, 0.55, 'wm-shine'), ln(seg(2.7, 7.1, 8.4, 5.4), SN, 0.5, 0.6, 'wm-shine'))
  return n
}
