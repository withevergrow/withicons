// forge/hand/soft3d/milk.mjs: a classic soft 3D milk carton in three-quarter view: white walls with a gabled top and ridge fin, a blue label band wrapping the front and side, and a white milk drop on the label.
const N = 'milk'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => { const r = Math.round(n * 100) / 100; return String(Object.is(r, -0) ? 0 : r) }
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const gid = n => `wg-soft3d-${N}-${n}`
const G = `url(#${gid(0)})`
// the style's curvature light: lit at the upper left, shaded toward the lower right
const GLOSS = ['radialGradient', { id: gid(0), cx: 0.32, cy: 0.24, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ln = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const tone = (d, c, op, cls = 'wm-k') => P(d, { fill: c, 'fill-opacity': op }, cls)
const oval = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// shift absolute path data (M L H V C Q A Z)
const mv = (d, dx, dy) => d.replace(/([MLCQAHVZ])([^MLCQAHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// soft contact shadow on the floor
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a soft body: its wall dropped below, then the face with the curvature light
const body = (d, c, { dy = 0.8, cls = 'wm-k', g = G } = {}) => [
  ...(dy ? [P(mv(d, 0, dy), { fill: c }, cls), tone(mv(d, 0, dy), SH, 0.34, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: g }, cls),
]
const CARTON = v('c1', '#F2F6FB'), LABEL = v('c2', '#2F6DB5'), CAP = v('c3', '#E2483D')
const FRONT = 'M5.5 9.6L9.5 5.6L13.5 9.6V20.4A0.6 0.6 0 0 1 12.9 21H6.1A0.6 0.6 0 0 1 5.5 20.4Z'
const ROOF = 'M9.5 5.6L14 4.1L18 8.1L13.5 9.6Z'
const SIDE = 'M13.5 9.6L18 8.1V19.1A0.6 0.6 0 0 1 17.6 19.6L13.5 21Z'
const FIN = 'M9.5 5.6V4.3L14 2.8V4.1Z'
const DROP = 'M9.5 12.9C10.3 14 10.9 14.8 10.9 15.7A1.4 1.4 0 0 1 8.1 15.7C8.1 14.8 8.7 14 9.5 12.9Z'
// enlarge the carton about its base centre (12, 21)
const SX = 1.22, SY = 1.05
const sc = d => d.replace(/([MLHVACZ])([^MLHVACZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  const X = x => 12 + (x - 12) * SX, Y = y => 21 + (y - 21) * SY
  return c + n.map((x, i) => f(c === 'H' ? X(x) : c === 'V' ? Y(x) : c === 'A' ? [x * SX, x * SY, x, x, x, X(x), Y(x)][i % 7] : i % 2 ? Y(x) : X(x))).join(' ')
})
const Ps = (d, a, cls) => P(sc(d), a, cls), tones = (d, c, o, cls) => tone(sc(d), c, o, cls), lns = (d, ...r) => ln(sc(d), ...r)
export default function render() {
  const OUT = 'M5.5 9.6L9.5 5.6V4.3L14 2.8V4.1L18 8.1V19.1A0.6 0.6 0 0 1 17.6 19.6L13.5 21H6.1A0.6 0.6 0 0 1 5.5 20.4Z'
  return [
    ['defs', {}, [GLOSS]],
    ...ground(12.2, 21.6, 9, 1.1),
    // walls
    Ps(FRONT, { fill: CARTON }), Ps(FRONT, { fill: G }),
    Ps(SIDE, { fill: CARTON }), tones(SIDE, SH, 0.24),
    Ps(ROOF, { fill: CARTON }), tones(ROOF, SH, 0.1),
    Ps(FIN, { fill: CARTON }), tones(FIN, SH, 0.16),
    // red cap on the roof slope
    Ps(oval(14.4, 6.6, 0.95, 0.6), { fill: CAP }), Ps(oval(14.4, 6.6, 0.95, 0.6), { fill: G }),
    // label band, front and side
    Ps('M5.5 12H13.5V18.4H5.5Z', { fill: LABEL }), Ps('M5.5 12H13.5V18.4H5.5Z', { fill: G }),
    Ps('M13.5 12L18 10.5V16.9L13.5 18.4Z', { fill: LABEL }), tones('M13.5 12L18 10.5V16.9L13.5 18.4Z', SH, 0.3),
    // milk drop
    Ps(DROP, { fill: CARTON }, 'wm-deco'),
    lns('M8.8 14.9C8.9 14.5 9.1 14.1 9.3 13.8', SH, 0.35, 0.25, 'wm-deco'),
    // edges: soft outline, crisp folds, lit left edge
    Ps(OUT, { fill: 'none', stroke: SH, 'stroke-width': 0.6, 'stroke-opacity': 0.3, 'stroke-linejoin': 'round' }),
    lns('M13.5 9.6V21M13.5 9.6L9.5 5.6', SH, 0.5, 0.28),
    lns('M6.1 10V19.8M6.1 9.2L9.2 6.1', SN, 0.6, 0.85, 'wm-shine'),
  ]
}
