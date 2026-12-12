// forge/hand/bento/sandwich.mjs — a sandwich stack drawn near the burger's size: a flat square-cornered bread slice on
// top, a frilly lettuce line, a tomato layer and the bottom slice, each layer its own colour with gaps between them.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'sandwich'
const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const M = (d, dy = 0) => mapPath(d, SC, [12, 12], 0, T.CY - 12 + dy)
const Y = y => +(T.CY + (y - 12) * SC).toFixed(2)
const r2 = v => +v.toFixed(2)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const O = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 0 ${r2(x + r)} ${y}A${r} ${r} 0 1 0 ${r2(x - r)} ${y}Z`
const P = (d, a) => ['path', { d, ...a }]

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2)
function base(fillSil, lineSil, y0, y1, extra = []) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 == null ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
      ...extra,
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fillSil) out.push(P(M(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    if (lineSil) out.push(P(M(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}
// a mass: the shine ground, then a role at an opacity over it (no role: the house c1 gradient)
const mass = (d, role, op, cls) => [P(d, { fill: col('shine'), class: cls }), P(d, role ? { fill: col(role), 'fill-opacity': op, class: cls } : { fill: url(2), class: cls })]

const SC = 0.9
const TOPB = 'M4 8.5V7A2.5 2.5 0 0 1 6.5 4.5H17.5A2.5 2.5 0 0 1 20 7V8.5Z'
const LETTUCE = 'M3.75 10.85Q4.81 9.75 5.88 10.85T8 10.85T10.13 10.85T12.25 10.85T14.38 10.85T16.5 10.85T18.63 10.85T20.75 10.85'
const TOMATO = 'M5 13.25H19A1.13 1.13 0 0 1 19 15.5H5A1.13 1.13 0 0 1 5 13.25Z'
const BOT = 'M4 17.25H20V17.75A2.25 2.25 0 0 1 17.75 20H6.25A2.25 2.25 0 0 1 4 17.75Z'

export default function render() {
  const out = base(TOPB + TOMATO + BOT, LETTUCE, 4.5, 20)
  for (const d of [TOPB, BOT]) out.push(...mass(M(d)))
  out.push(P(M('M6.5 6.4H9'), { stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, class: 'wm-shine' }))
  out.push(P(M(TOPB + BOT), { stroke: col('shadow'), 'stroke-width': T.SW }))
  // lettuce: the c2 frill over a deep underline (the layer that wiggles)
  out.push(P(M(LETTUCE), { stroke: col('shadow'), 'stroke-width': T.SW + 0.5, class: 'wm-a' }))
  out.push(P(M(LETTUCE), { stroke: col('c2'), 'stroke-width': T.SW - 0.3, class: 'wm-a' }))
  // tomato: a solid accent layer
  out.push(...mass(M(TOMATO), 'accent', 0.85))
  out.push(P(M(TOMATO), { stroke: col('shadow'), 'stroke-width': T.SW }))
  return out
}
