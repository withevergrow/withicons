// forge/hand/soft3d/book-marked.mjs: the family closed book in blue with a red ribbon bookmark hanging over its cover.
const N = 'book-marked'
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
// a soft body: its wall dropped below, then the face with the curvature light and an optional soft edge
const body = (d, c, { dx = 0, dy = 0.8, cls = 'wm-k', edge = 0 } = {}) => [
  ...(dy ? [P(mv(d, dx, dy), { fill: c }, cls), tone(mv(d, dx, dy), SH, 0.32, cls)] : []),
  P(d, { fill: c }, cls), P(d, { fill: G }, cls),
  ...(edge ? [ln(d, SH, 0.4, edge, cls)] : []),
]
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
const COV = v('c1', '#3E7EDC'), PAPER = v('c3', '#F6EBD6'), RIB = v('ink', '#E5484D')
const RIBBON = 'M11.7 2.3Q11.7 1.5 12.5 1.5H15.5Q16.3 1.5 16.3 2.3V11.4L14 9.6L11.7 11.4Z'
export default function render() {
  return [['defs', {}, [LIGHT]],
    ...closedBook(COV, PAPER),
    tone(mv(RIBBON, 0.35, 0.7), SH, 0.28, 'wm-a'), ...body(RIBBON, RIB, { dy: 0.4, cls: 'wm-a' }),
    ln('M12.5 2.6V8.8', SN, 0.5, 0.55, 'wm-shine'),
  ]
}
