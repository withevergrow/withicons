// forge/hand/soft3d/folder-tree.mjs: a parent folder top left feeding a thick rounded amber connector that branches to two aligned child folders on the right, each a pillowy soft3d folder (back with tab, peeking paper, front flap), replacing the stray beige bracket with crammed folders.
const N = 'folder-tree'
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
const C1 = v('c1', '#F2A93B'), LINK = v('c3', '#E08A2E'), PAPER = v('tint', '#FFF6E6')
const folder = (x, y, w, h, cls = 'wm-k') => {
  const back = rpoly([[x, y], [x + w * 0.4, y], [x + w * 0.4 + 1.1, y + 1.2], [x + w, y + 1.2], [x + w, y + h], [x, y + h]], [0.9, 0.5, 0.5, 0.9, 1, 1])
  return [...body(back, C1, { dy: 0, cls }), tone(back, SH, 0.3, cls),
    ...body(rr(x + 1, y + 1.7, w - 2, 2.4, 0.5), PAPER, { dy: 0, cls }),
    ...body(rr(x, y + 2.6, w, h - 2.6, 1.2), C1, { dy: 0.7, cls }),
    ln(`M${f(x + 1)} ${f(y + 3.4)}H${f(x + w - 1)}`, SN, 0.55, 0.55, 'wm-shine')]
}
export default function render() {
  const n = [['defs', {}, [LIGHT]], ...ground(12.5, 21.6, 9.6, 1)]
  for (const d of ['M5.6 8.9V19.2H12.6', 'M5.6 12.4H12.6']) n.push(ln(mv(d, 0.2, 0.45), SH, 1.9, 0.25, 'wm-a'), ln(d, LINK, 1.8, 1, 'wm-a'))
  n.push(ln('M5.25 9.6V18.4', SN, 0.5, 0.5, 'wm-shine'), ln('M6.4 12.05H11.8M6.4 18.85H11.8', SN, 0.45, 0.45, 'wm-shine'))
  n.push(...folder(2.4, 2.4, 9.2, 6), ...folder(12.2, 8.2, 9.4, 5.8), ...folder(12.2, 15, 9.4, 5.8))
  return n
}
