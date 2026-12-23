// forge/hand/soft3d/file-pen.mjs: the blue family page with text lines and a yellow pencil writing across its lower corner.
const N = 'file-pen'
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: upper left lit, lower right shaded
const LIGHT = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
// scale by s, then move an absolute M L H V C Q A Z path
const sc = (d, s, dx = 0, dy = 0) => d.replace(/([MLCQAHV])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim().split(/[\s,]+/).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x * s + dx : c === 'V' ? x * s + dy : c === 'A' ? [x * s, x * s, x, x, x, x * s + dx, x * s + dy][i % 7] : x * s + (i % 2 ? dy : dx))).join(' ')
})
const mv = (d, dx, dy) => sc(d, 1, dx, dy)
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
// a polygon with rounded corners (one radius, or one per corner)
const rpoly = (pts, r) => pts.map((c, i) => {
  const p = pts[(i + pts.length - 1) % pts.length], q = pts[(i + 1) % pts.length], rc = Array.isArray(r) ? r[i] : r
  const a = Math.hypot(c[0] - p[0], c[1] - p[1]), b = Math.hypot(q[0] - c[0], q[1] - c[1]), t = Math.min(rc, a / 2, b / 2)
  return `${i ? 'L' : 'M'}${f(c[0] + (p[0] - c[0]) * t / a)} ${f(c[1] + (p[1] - c[1]) * t / a)}Q${f(c[0])} ${f(c[1])} ${f(c[0] + (q[0] - c[0]) * t / b)} ${f(c[1] + (q[1] - c[1]) * t / b)}`
}).join('') + 'Z'
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dx = 0, dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, dx, dy), { fill: c }, cls), tone(mv(d, dx, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [ln(d, SH, 0.4, edge, cls)] : []),
]
// the page shared by the file family: folded pale corner, thickness below, one shine
const PAGE = 'M6.3 2.5H13.6L19 7.9V18.7C19 19.9 18.1 20.8 16.9 20.8H6.3C5.1 20.8 4.2 19.9 4.2 18.7V4.6C4.2 3.4 5.1 2.5 6.3 2.5Z'
const FOLD = 'M13.6 2.5V6.4C13.6 7.2 14.3 7.9 15.1 7.9H19Z'
const page = c => [...body(PAGE, c, { dy: 0.9 }), tone(FOLD, SH, 0.25), tone(FOLD, SN, 0.6), ln('M5 5.2C5.1 4 5.6 3.4 6.6 3.3', SN, 0.6, 0.55, 'wm-shine')]
// white by default; under a palette the glyph takes its ink, the one role that contrasts with the page in every palette
const GLYPH = v('ink', '#FFFFFF')
const PG = v('accent', '#3E86E0')
const YEL = v('ink', '#F7BE34'), PINK = v('c3', '#F08A8E'), WOOD = v('tint', '#FCE3BF'), INK = v('ink', '#2B3142'), METAL = v('edge', '#D3DAE4')
// pencil coordinates: t along the axis from the tip, u across it
const at = ([t, u]) => [13.4 + t * 0.6 - u * 0.8, 20.6 - t * 0.8 - u * 0.6]
const q = pts => 'M' + pts.map(at).map(p => p.map(f).join(' ')).join('L'), shape = (pts, r) => rpoly(pts.map(at), r)
const ALL = shape([[0, 0], [3.6, -1.8], [13.2, -1.8], [13.2, 1.8], [3.6, 1.8]], [0.3, 0.2, 1, 1, 0.2])
const LEAD = shape([[0, 0], [1.4, -0.7], [1.4, 0.7]], [0.3, 0.05, 0.05])
const BARREL = shape([[3.6, -1.8], [10.2, -1.8], [10.2, 1.8], [3.6, 1.8]], 0.1), LOW = shape([[3.6, 0.7], [10.2, 0.7], [10.2, 1.8], [3.6, 1.8]], 0.05), HIGH = shape([[3.6, -1.8], [10.2, -1.8], [10.2, -0.6], [3.6, -0.6]], 0.05)
const FERR = shape([[10.2, -1.8], [11.4, -1.8], [11.4, 1.8], [10.2, 1.8]], 0.05), FLOW = shape([[10.2, 0.7], [11.4, 0.7], [11.4, 1.8], [10.2, 1.8]], 0.05)
const RUB = shape([[11.4, -1.8], [13.2, -1.8], [13.2, 1.8], [11.4, 1.8]], [0.05, 1, 1, 0.05]), RLOW = shape([[11.4, 0.7], [13.1, 0.7], [13, 1.7], [11.4, 1.8]], [0.05, 0.1, 0.6, 0.05])
export default function render() {
  return [['defs', {}, [LIGHT]],
    ...ground(12.4, 21.9, 9.2, 1.1),
    ...page(PG),
    ln('M6.6 6.6H10.6', GLYPH, 1.1, 0.7), ln('M6.9 10.2H14.4M6.9 13.1H11.8', GLYPH, 1.1, 0.7),
    ln('M7 17.6C8.2 16.6 8.8 18.6 10 17.7C11 17 11.6 18 12.6 18.4', GLYPH, 1, 0.85),
    tone(mv(ALL, 0.5, 0.9), SH, 0.24, 'wm-s'),
    P(ALL, { fill: WOOD }, 'wm-s'),
    P(LEAD, { fill: INK }, 'wm-s'),
    P(BARREL, { fill: YEL }, 'wm-s'), tone(LOW, SH, 0.3, 'wm-s'), tone(HIGH, SN, 0.45, 'wm-s'),
    P(FERR, { fill: METAL }, 'wm-s'), tone(FLOW, SH, 0.28, 'wm-s'),
    P(RUB, { fill: PINK }, 'wm-s'), tone(RLOW, SH, 0.22, 'wm-s'),
    ln(q([[4.6, -0.95], [8.4, -0.95]]), SN, 0.4, 0.7, 'wm-shine'),
  ]
}
