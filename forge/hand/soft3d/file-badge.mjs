// forge/hand/soft3d/file-badge.mjs: the blue family page with a gold rosette seal and two red ribbon tails.
const N = 'file-badge'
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
const PANEL = v('edge', '#FFFFFF')
const PG_MIX = [v('c2', '#3E86E0'), v('c1', '#3E86E0'), 0.35], PG = `url(#${gid(3)})`
const GOLD = v('ink', '#F6B92F'), RED = v('accent', '#E5484D')
const TAILS = 'M8.7 14.6L7.7 19.4L9.8 18.6L11.1 19.9L11.6 16.4L12.1 19.9L13.4 18.6L15.5 19.4L14.5 14.6Z'
const at = (r, a) => [11.6 + r * Math.sin(a * Math.PI / 180), 12.4 - r * Math.cos(a * Math.PI / 180)]
const SEAL = rpoly(Array.from({ length: 24 }, (_, i) => at(i % 2 ? 3.6 : 4.3, i * 15)), 0.5)
const STAR = rpoly(Array.from({ length: 10 }, (_, i) => at(i % 2 ? 0.95 : 2, i * 36)), 0.2)
export default function render() {
  return [['defs', {}, [LIGHT, blend(3, PG_MIX)]],
    ...ground(11.8, 21.9, 8.6, 1.1),
    ...page(PG),
    ln('M6.6 6.6H10.6', GLYPH, 1.1, 0.7),
    tone(mv(TAILS, 0.2, 0.7), SH, 0.22), ...body(TAILS, RED, { dy: 0.4 }),
    tone(mv(SEAL, 0.25, 0.9), SH, 0.24, 'wm-a'),
    ...body(SEAL, GOLD, { dy: 0.5, cls: 'wm-a' }),
    tone(oval(11.6, 12.4, 2.5), SH, 0.16, 'wm-a'),
    P(STAR, { fill: PANEL }, 'wm-a'),
    ln(arc(11.6, 12.4, 3.2, 190, 255), SN, 0.5, 0.7, 'wm-shine'),
  ]
}
