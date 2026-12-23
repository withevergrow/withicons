// forge/hand/soft3d/clipboard-check.mjs: a clean pillowy wooden clipboard (raised white sheet, silver clip) carrying a large glossy green check badge on the paper, replacing the lumpy tilted board whose tiny check made it read as a bag.
const N = 'clipboard-check'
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
const WOOD = v('c1', '#C2834A'), PAPER = v('c2', '#FFFFFF'), METAL = v('c3', '#C3CAD5')
// the clipboard: a pillowy wooden board, a raised white sheet and a silver clip standing proud of the top edge
const board = (x = 4.5, w = 15) => [
  ...ground(x + w / 2, 21.6, w / 2 + 1.6, 1.1),
  ...body(rr(x, 4.2, w, 16.8, 2.4), WOOD, { dy: 0.9, edge: 0.14 }),
  ln(`M${f(x + 1.6)} 5.3H${f(x + w - 2.4)}`, SN, 0.6, 0.45, 'wm-shine'),
  tone(rr(x + 1.95, 6.95, w - 3.4, 12.8, 1.1), SH, 0.22),
  ...body(rr(x + 1.8, 6.6, w - 3.6, 12.8, 1.1), PAPER, { dy: 0, edge: 0.12 }),
  ...body(rr(x + w / 2 - 2.2, 2.2, 4.4, 2.8, 1.3), METAL, { dy: 0.4, edge: 0.18 }),
  tone(circ(x + w / 2, 3.45, 0.6), SH, 0.45),
  ...body(rr(x + w / 2 - 4, 3.9, 8, 2.9, 1.4), METAL, { dy: 0.6, edge: 0.18 }),
  ln(`M${f(x + w / 2 - 2.9)} 4.7H${f(x + w / 2 + 2.6)}`, SN, 0.55, 0.7, 'wm-shine'),
]
const GREEN = v('c4', '#3FAE5C')
export default function render() {
  return [['defs', {}, [LIGHT]], ...board(),
    tone(circ(12.4, 13.9, 3.9), SH, 0.18, 'wm-a'),
    ...body(circ(12, 13.3, 3.9), GREEN, { dy: 0.55, cls: 'wm-a', edge: 0.12 }),
    ln('M9.9 13.4L11.4 14.9L14.2 11.8', SN, 1.5, 1, 'wm-a'),
    ln('M9.6 11.6A2.9 2.9 0 0 1 11.2 10.2', SN, 0.6, 0.55, 'wm-shine'),
  ]
}
