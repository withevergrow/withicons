// forge/hand/soft3d/clipboard-pen.mjs: a clean pillowy wooden clipboard (white sheet, silver clip, two written lines) with a separate yellow pencil laid at an angle over its lower-right corner, pink eraser up, sharpened tip down, replacing the generated blob pen that merged into the board.
const N = 'clipboard-pen'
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
const ROW = v('c4', '#A3ACBA'), YEL = v('accent', '#F6C343'), PINK = v('tint', '#EE7A98'), LEAD = INK
// the pencil runs from its eraser end B to the tip T
const B = [20.9, 10.6], T = [13.4, 20.6], L = Math.hypot(T[0] - B[0], T[1] - B[1])
const ux = (T[0] - B[0]) / L, uy = (T[1] - B[1]) / L, nx = -uy, ny = ux, W = 1.65
const at = (t, s = 0) => [B[0] + ux * t + nx * s, B[1] + uy * t + ny * s]
const quad = (t0, t1, w0 = W, w1 = W) => [at(t0, -w0), at(t1, -w1), at(t1, w1), at(t0, w0)]
const seg = (t0, t1, r, w0, w1) => rpoly(quad(t0, t1, w0, w1), r)
const line = (t0, t1, s) => { const a = at(t0, s), b = at(t1, s); return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}` }
export default function render() {
  const n = [['defs', {}, [LIGHT]], ...board(3.5, 13.5)]
  n.push(ln('M7.6 10.6H13.2', ROW, 1.3), ln('M7.6 13.6H12.6', ROW, 1.3), ln('M7.6 16.6H10.4', ROW, 1.3))
  const whole = rpoly([at(0, -W), at(L - 2.9, -W), at(L, 0), at(L - 2.9, W), at(0, W)], [0.9, 0.3, 0.3, 0.3, 0.9])
  n.push(tone(mv(whole, 0.6, 0.9), SH, 0.24, 'wm-s'))
  n.push(...body(seg(0, 1.9, [1, 0.2, 0.2, 1], W, W), PINK, { dy: 0.4, cls: 'wm-s' }))
  n.push(...body(seg(1.8, 3.1, 0.2, W, W), METAL, { dy: 0.4, cls: 'wm-s' }))
  n.push(...body(seg(3, L - 2.85, 0.2, W, W), YEL, { dy: 0.4, cls: 'wm-s' }))
  n.push(...body(rpoly([at(L - 2.9, -W), at(L - 0.8, -0.42), at(L - 0.8, 0.42), at(L - 2.9, W)], 0.2), WOOD, { dy: 0.3, cls: 'wm-s' }))
  n.push(tone(rpoly([at(L - 2.9, -W), at(L - 0.8, -0.42), at(L - 0.8, 0.42), at(L - 2.9, W)], 0.2), SN, 0.5, 'wm-s'))
  n.push(P(rpoly([at(L - 0.95, -0.48), at(L + 0.05, 0), at(L - 0.95, 0.48)], 0.15), { fill: LEAD }, 'wm-s'))
  n.push(ln(line(3.3, L - 3.2, 0), SH, 0.35, 0.22, 'wm-s'), ln(line(3.3, L - 3.3, -0.75), SN, 0.55, 0.6, 'wm-shine'))
  n.push(ln(line(2.15, 2.15, -1.1) + line(2.15, 2.15, 1.1).replace('M', 'L').replace(/^L/, 'L'), SH, 0.3, 0.3, 'wm-s'))
  return n
}
