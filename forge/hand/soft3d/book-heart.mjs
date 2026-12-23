// forge/hand/soft3d/book-heart.mjs: the family closed book in rose with a raised white heart on its cover.
const N = 'book-heart'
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
// white by default; under a palette the glyph takes its ink, the one role that contrasts with the page in every palette
const GLYPH = v('ink', '#FFFFFF')
const raisedFill = (d, cls = 'wm-a') => [tone(mv(d, 0.2, 0.8), SH, 0.2, cls), P(mv(d, 0, 0.5), { fill: GLYPH }, cls), tone(mv(d, 0, 0.5), SH, 0.3, cls), P(d, { fill: GLYPH }, cls)]
// the closed book of book.mjs: cream page block under a coloured cover with a rounded spine and a hinge groove
const CV = 'M7.1 1.9H18.2A1.3 1.3 0 0 1 19.5 3.2V15.3A1.3 1.3 0 0 1 18.2 16.6H7.1A2.6 2.6 0 0 1 4.5 14V4.5A2.6 2.6 0 0 1 7.1 1.9Z'
const closedBook = (cover, paper) => [
  ...ground(12, 21.4, 8.6, 1.1),
  ...body('M6.2 12.5H19V18.9A1.7 1.7 0 0 1 17.3 20.6H7.9A1.7 1.7 0 0 1 6.2 18.9Z', paper, { dy: 0.5 }),
  ln('M7.6 18.1H17.8M7.6 19.3H17.6', SH, 0.4, 0.2),
  ...body(CV, cover, { dy: 0.9 }),
  tone('M7.6 1.9H7.1A2.6 2.6 0 0 0 4.5 4.5V14A2.6 2.6 0 0 0 7.1 16.6H7.6Z', SH, 0.16),
  ln('M7.7 3V15.5', SH, 0.5, 0.35), ln('M8.25 3V15.5', SN, 0.4, 0.45, 'wm-shine'),
  ln('M4.95 13.6V4.6Q5 2.5 7 2.3H17.9', SN, 0.5, 0.5, 'wm-shine'),
  ln('M19.15 3.4V15Q19.1 16.2 18 16.25H7.4', SH, 0.5, 0.3),
]
const COV_MIX = [v('c1', '#DE4A68'), v('tint', '#DE4A68'), 0.15], COV = `url(#${gid(3)})`, PAPER = v('c3', '#F6EBD6'), HEART = 'M13.8 13.2C10.9 11.4 9.6 9.7 9.6 7.9C9.6 6.4 10.6 5.4 11.8 5.4C12.7 5.4 13.4 5.9 13.8 6.7C14.2 5.9 14.9 5.4 15.8 5.4C17 5.4 18 6.4 18 7.9C18 9.7 16.7 11.4 13.8 13.2Z'
export default function render() {
  return [['defs', {}, [LIGHT, blend(3, COV_MIX)]],
    ...closedBook(COV, PAPER),
    ...raisedFill(HEART),
  ]
}
