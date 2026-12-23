// forge/hand/soft3d/fireplace.mjs: a brick fireplace with a wooden mantel shelf, a stone hearth and an arched dark opening where a bright flame burns over two crossed logs, replacing the lopsided red slab with a tiny flame.
const N = 'fireplace'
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
const BRICK = v('c1', '#C9513D'), WOOD = v('c2', '#9A5E34'), FIRE = v('c3', '#F78F2E'), STONE = v('c4', '#A3A8B3'), CORE = v('accent', '#FFD54A'), HOLE = v('ink', '#2A1F26')
const ARCH = 'M7.8 19.6V14A4.2 4.2 0 0 1 16.2 14V19.6Z'
const FLAME = 'M12 11.2C13.1 12.9 15.1 14.2 15.1 16.5C15.1 18.2 13.7 19.2 12 19.2C10.3 19.2 8.9 18.2 8.9 16.5C8.9 15 9.8 14.1 10.4 13.2C10.6 14.3 11.1 14.8 11.6 15C11.4 13.6 11.5 12.3 12 11.2Z'
const CORE_D = 'M12 14.6C12.9 15.6 13.6 16.4 13.6 17.4C13.6 18.3 12.9 19 12 19C11.1 19 10.4 18.3 10.4 17.4C10.4 16.6 11 16.2 11.3 15.6C11.6 16.2 11.9 16.3 12 16.4C11.8 15.8 11.8 15.2 12 14.6Z'
export default function render() {
  const glow = ['radialGradient', { id: gid(1), cx: 0.5, cy: 0.85, r: 0.75 }, [stop(0, FIRE, 0.85), stop(0.55, FIRE, 0.25), stop(1, FIRE, 0)]]
  const n = [['defs', {}, [LIGHT, glow]], ...ground(12, 21.6, 10.6, 1.1)]
  n.push(...body(rr(4, 7.2, 16, 12.6, 0.8), BRICK, { dy: 0.6, edge: 0.14 }))
  // mortar joints around the opening
  const joints = []
  for (const [i, y] of [10, 12.6, 15.2, 17.8].entries()) {
    joints.push(`M4.6 ${y}H7.2`, `M16.8 ${y}H19.4`)
    const yy = y - 2.6, xs = i % 2 ? [5.9, 18.1] : [6.6, 17.4]
    if (i) for (const x of xs) joints.push(`M${x} ${f(yy + 0.3)}V${f(y - 0.3)}`)
  }
  n.push(ln(joints.join(''), SN, 0.4, 0.38), ln(mv(joints.join(''), 0, 0.35), SH, 0.3, 0.18))
  // arched opening with a stone rim and the warm glow inside
  n.push(ln(ARCH.replace('Z', ''), STONE, 1.5), ln('M8.1 14.2A3.9 3.9 0 0 1 10.6 10.3', SN, 0.5, 0.55, 'wm-shine'))
  n.push(tone(ARCH, HOLE, 1), P(ARCH, { fill: url(1) }, 'wm-a'))
  // flame and crossed logs
  n.push(...body(FLAME, FIRE, { dy: 0, cls: 'wm-a' }), P(CORE_D, { fill: CORE }, 'wm-a'))
  for (const d of ['M9.3 19.1L14.7 17.9', 'M9.3 17.9L14.7 19.1']) n.push(ln(mv(d, 0.15, 0.3), SH, 1.5, 0.35, 'wm-a'), ln(d, WOOD, 1.35, 1, 'wm-a'))
  n.push(ln('M9.6 17.6L11.4 18', SN, 0.4, 0.4, 'wm-a'))
  // stone hearth and wooden mantel shelf
  n.push(...body(rr(2.6, 19.3, 18.8, 2, 1), STONE, { dy: 0.4, edge: 0.14 }))
  n.push(...body(rr(2, 4.8, 20, 2.7, 1.1), WOOD, { dy: 0.7, edge: 0.16 }), ln('M3.3 5.6H20.2', SN, 0.6, 0.5, 'wm-shine'))
  return n
}
