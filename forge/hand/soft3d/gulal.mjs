// forge/hand/soft3d/gulal.mjs: a copper bowl with a rolled rim heaped with a rounded cone of pink gulal powder, lit from the upper left, with three glossy puffs of green, yellow and pink colour above, replacing the flat pink wedge and messy confetti.
const N = 'gulal'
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
const BOWL = v('c1', '#C98543'), PINK = v('c2', '#EC4F8C'), GREEN = v('c3', '#5DBB63'), YEL = v('c4', '#F6CF3A')
const PILE = 'M4 13.8C5 12.7 6.6 11.6 7.8 9.8C9 8 10.2 5.9 12 5.9C13.8 5.9 15 8 16.2 9.8C17.4 11.6 19 12.7 20 13.8Z'
const BODY = 'M2.8 13.6H21.2C21.2 17.9 17.3 20.9 12 20.9C6.7 20.9 2.8 17.9 2.8 13.6Z'
export default function render() {
  const n = [['defs', {}, [LIGHT]], ...ground(12, 21.7, 8.4, 0.9)]
  n.push(...body(PILE, PINK, { dy: 0, cls: 'wm-a', edge: 0.12 }), tone('M12 5.9C13.8 5.9 15 8 16.2 9.8C17.4 11.6 19 12.7 20 13.8H13.4C13.9 11 13.6 7.6 12 5.9Z', SH, 0.12, 'wm-a'))
  n.push(ln('M10.9 7.3C9.9 8.6 8.9 10.4 7.6 11.8', SN, 0.75, 0.6, 'wm-shine'))
  for (const [x, y] of [[13.6, 9.6], [10.4, 11.4], [15.6, 12.2]]) n.push(tone(circ(x, y, 0.3), SN, 0.55, 'wm-a'))
  n.push(...body(BODY, BOWL, { dy: 0.6, edge: 0.16 }))
  n.push(...body(rr(2.2, 12.7, 19.6, 1.9, 0.95), BOWL, { dy: 0.3, edge: 0.16 }), ln('M3.4 13.3H20.6', SN, 0.55, 0.6, 'wm-shine'))
  n.push(ln('M4.9 16C5.7 17.8 7.4 19.1 9.4 19.6', SN, 0.6, 0.5, 'wm-shine'))
  for (const [x, y, r, c] of [[5.9, 7, 1.05, GREEN], [18.3, 6.2, 1.25, YEL], [15.4, 2.8, 0.8, PINK]]) {
    n.push(...body(circ(x, y, r), c, { dy: 0.35, cls: 'wm-s', edge: 0.12 }), tone(circ(x - r * 0.35, y - r * 0.4, r * 0.28), SN, 0.85, 'wm-s'))
  }
  return n
}
