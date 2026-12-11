// forge/hand/bento/tickets-plane.mjs — a boarding pass: a clean ticket with round notches in both sides and one accent airliner (top view) in its centre, nothing else, so it reads as a flight ticket at 16px.
const NAME = 'tickets-plane'
import { squircle, col, T } from '../../styles/_bento-core.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const P = (d, a) => ['path', { d, ...a }]
const C = cls => (cls ? { class: cls } : {})
const r2 = v => Math.round(v * 100) / 100
// shift a path's absolute coordinates down by dy (only M L H V C Q A Z with absolute numbers are used here)
const down = (d, dy) => d.replace(/([MLHVCQA])([^MLHVCQAZ]*)/g, (m, c, args) => {
  const n = args.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  if (!n.length) return c
  const out = n.map((v, i) => {
    if (c === 'V') return r2(v + dy)
    if (c === 'H') return v
    if (c === 'A') return (i % 7 === 6) ? r2(v + dy) : v
    return (i % 2 === 1) ? r2(v + dy) : v
  })
  return c + out.join(' ')
})
const O = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 0 ${r2(x + r)} ${y}A${r} ${r} 0 1 0 ${r2(x - r)} ${y}Z`

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2: y0 -> y1)
function base(fillSil, lineSil, y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      lin(2, 0, y0, 0, y1, [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)]),
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fillSil) out.push(P(down(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    if (lineSil) out.push(P(down(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}
// a mass: the shine ground, then a role at an opacity over it (no role: the house c1 gradient)
const mass = (d, role, op, cls) => [P(d, { fill: col('shine'), ...C(cls) }),
  P(d, role ? { fill: col(role), 'fill-opacity': op, ...C(cls) } : { fill: url(2), ...C(cls) })]
// the deep house line
const ink = (d, cls, w = T.SW) => P(d, { stroke: col('shadow'), 'stroke-width': w, ...C(cls) })
// an accent line (ink under accent, as the generated S plates) and a c1 line (shadow under c1, as the A plates)
const acc = (d, cls, w = T.SW) => [P(d, { stroke: col('ink'), 'stroke-width': w, ...C(cls) }), P(d, { stroke: col('accent'), 'stroke-opacity': 0.8, 'stroke-width': w, ...C(cls) })]
const tone = (d, cls, w = T.SW) => [P(d, { stroke: col('shadow'), 'stroke-width': w, ...C(cls) }), P(d, { stroke: col('c1'), 'stroke-opacity': 0.72, 'stroke-width': w, ...C(cls) })]
// an accent mass (ink under accent, so a pale accent still reads)
const accMass = (d, cls, op = 0.85) => [P(d, { fill: col('ink'), ...C(cls) }), P(d, { fill: col('accent'), 'fill-opacity': op, ...C(cls) })]
const shine = (d, w = 0.6) => P(d, { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': w, class: 'wm-shine' })
const TICKET = 'M5 6.75H19A1.5 1.5 0 0 1 20.5 8.25V10.25A1.75 1.75 0 0 0 20.5 13.75V15.75A1.5 1.5 0 0 1 19 17.25H5A1.5 1.5 0 0 1 3.5 15.75V13.75A1.75 1.75 0 0 0 3.5 10.25V8.25A1.5 1.5 0 0 1 5 6.75Z'
// an airliner seen from above, nose to the right, centred on (12, 12)
const PLANE = 'M15.6 12C15.6 12.4 15.2 12.5 14.7 12.5H13.3L11.2 15.4H10.2L11.3 12.5H9.8L9.05 13.5H8.35L8.75 12L8.35 10.5H9.05L9.8 11.5H11.3L10.2 8.6H11.2L13.3 11.5H14.7C15.2 11.5 15.6 11.6 15.6 12Z'

export default function render() {
  const out = base(TICKET, null, 6.75, 17.25)
  out.push(...mass(TICKET))
  // a soft inner panel behind the plane
  out.push(P('M7.25 8.75H16.75A.75 .75 0 0 1 17.5 9.5V14.5A.75 .75 0 0 1 16.75 15.25H7.25A.75 .75 0 0 1 6.5 14.5V9.5A.75 .75 0 0 1 7.25 8.75Z', { fill: col('shine'), 'fill-opacity': 0.75 }))
  out.push(ink(TICKET))
  // the plane (S): an accent mass with a thin dark edge
  out.push(...accMass(PLANE, 'wm-s', 0.9))
  out.push(P(PLANE, { stroke: col('ink'), 'stroke-width': 0.35, 'stroke-opacity': 0.6, class: 'wm-s' }))
  out.push(shine('M5.4 7.75H8.4', 0.55))
  return out
}
