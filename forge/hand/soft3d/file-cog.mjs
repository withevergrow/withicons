// forge/hand/soft3d/file-cog.mjs: the blue family page with text lines and a steel gear standing on its lower corner.
const N = 'file-cog'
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
const arc = (cx, cy, r, a, b) => { const p = t => `${f(cx + r * Math.cos(t * Math.PI / 180))} ${f(cy + r * Math.sin(t * Math.PI / 180))}`; return `M${p(a)}A${f(r)} ${f(r)} 0 0 1 ${p(b)}` }
// a polygon with rounded corners (one radius, or one per corner)
const rpoly = (pts, r) => pts.map((c, i) => {
  const p = pts[(i + pts.length - 1) % pts.length], q = pts[(i + 1) % pts.length], rc = Array.isArray(r) ? r[i] : r
  const a = Math.hypot(c[0] - p[0], c[1] - p[1]), b = Math.hypot(q[0] - c[0], q[1] - c[1]), t = Math.min(rc, a / 2, b / 2)
  return `${i ? 'L' : 'M'}${f(c[0] + (p[0] - c[0]) * t / a)} ${f(c[1] + (p[1] - c[1]) * t / a)}Q${f(c[0])} ${f(c[1])} ${f(c[0] + (q[0] - c[0]) * t / b)} ${f(c[1] + (q[1] - c[1]) * t / b)}`
}).join('') + 'Z'
const ground = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([s, o]) => tone(oval(cx, cy, rx * s, ry * s), SH, o, 'wm-shadow'))
// a flat blend of two roles in one paint: a gradient so long that only its value t shows. Both stops share the default hex,
// so the default is a plain colour; under a palette it keeps the colour and still contrasts with what lies on it
const blend = (n, [a, b, t]) => ['linearGradient', { id: gid(n), gradientUnits: 'userSpaceOnUse', x1: f(12 - 960 * t), y1: 0, x2: f(12 + 960 * (1 - t)), y2: 0 }, [['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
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
const PG_MIX = [v('c2', '#3E86E0'), v('c1', '#3E86E0'), 0.5], PG = `url(#${gid(3)})`
const STEEL = v('ink', '#BCC6D6'), HUB = v('c1', '#BCC6D6')
const at = (r, a) => [17.5 + r * Math.sin(a * Math.PI / 180), 17.2 - r * Math.cos(a * Math.PI / 180)]
const GEAR = rpoly(Array.from({ length: 8 }, (_, i) => [at(3.7, i * 45 - 15), at(4.95, i * 45 - 10), at(4.95, i * 45 + 10), at(3.7, i * 45 + 15)]).flat(), [0.3, 0.55, 0.55, 0.3].concat(...Array(7).fill([0.3, 0.55, 0.55, 0.3])))
export default function render() {
  return [['defs', {}, [LIGHT, blend(3, PG_MIX)]],
    ...ground(12.6, 21.9, 9.6, 1.1),
    ...page(PG),
    ln('M6.6 6.6H10.6', GLYPH, 1.1, 0.7), ln('M6.9 10.2H14.6M6.9 13.1H11.4M6.9 16H10.6', GLYPH, 1.1, 0.7),
    tone(mv(GEAR, 0.35, 1.3), SH, 0.22),
    ...body(GEAR, STEEL, { dy: 0.8, cls: 'wm-s', edge: 0.3 }),
    P(oval(17.5, 17.2, 1.75), { fill: HUB }, 'wm-s'), tone(oval(17.5, 17.2, 1.75), SH, 0.62, 'wm-s'),
    tone('M15.9 17.9A1.75 1.75 0 0 0 19.1 17.9A1.9 1.9 0 0 1 15.9 17.9Z', SN, 0.5, 'wm-s'),
    ln(arc(17.5, 17.2, 2.9, 190, 260), SN, 0.55, 0.75, 'wm-shine'),
  ]
}
