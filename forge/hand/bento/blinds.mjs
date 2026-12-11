// forge/hand/bento/blinds.mjs — window blinds: a solid headrail across the top, five tilted slats hung on two ladder strings with a heavier bottom rail, and a pull cord down the right side ending in a round knob.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const r2 = v => +v.toFixed(2)
const M = (d, dy = 0) => mapPath(d, SC, [12, 12], 0, T.CY - 12 + DY + dy)
const Y = y => r2(T.CY + DY + (y - 12) * SC)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const O = (x, y, r) => `M${r2(x - r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x + r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x - r)} ${r2(y)}Z`
const P = (d, a) => ['path', { d, ...a }]
const C = cls => (cls ? { class: cls } : {})

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2: y0 -> y1)
function base(fillSil, lineSil, y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 == null ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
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
// a mass: the shine ground, then a role at an opacity over it ('grad': the house c1 gradient)
const mass = (d, fill, cls) => [P(M(d), { fill: col('shine'), ...C(cls) }),
  P(M(d), fill === 'grad' ? { fill: url(2), ...C(cls) } : { fill: col(fill[0]), 'fill-opacity': fill[1], ...C(cls) })]
// the deep outline (house weight unless given)
const ink = (d, cls, w = T.SW) => P(M(d), { stroke: col('shadow'), 'stroke-width': w, ...C(cls) })
// an A/S line: its colour over a dark underline, as the generated strokes
const tone = (d, cls, role = 'c1', w = T.SW) => [P(M(d), { stroke: col(role === 'accent' ? 'ink' : 'shadow'), 'stroke-width': w, ...C(cls) }),
  P(M(d), { stroke: col(role), 'stroke-opacity': role === 'accent' ? 0.8 : 0.72, 'stroke-width': w, ...C(cls) })]

const NAME = 'blinds', SC = 0.6, DY = 0

const RAIL = 'M3.5 3H20.5C21.05 3 21.5 3.45 21.5 4V5.5H2.5V4C2.5 3.45 2.95 3 3.5 3Z'
const SL = [8, 10.75, 13.5, 16.25]
// a slat: a thin plate, its near (lower) edge dropped a hair so it reads tilted
const slat = y => `M4 ${y - 0.6}H17.5L18 ${y + 0.65}H3.5Z`
const SLATS = SL.map(slat).join('')
const BOTTOM = 'M3.5 18.75H18V20.5H3.5Z'
const LADDER = 'M6.5 5.5V18.75M15 5.5V18.75'
const CORD = 'M20.5 5.5V16.75'
const KNOB = 'M20.5 16.25C21.3 16.25 21.75 17.25 21.75 18.5C21.75 19.6 21.2 20.25 20.5 20.25C19.8 20.25 19.25 19.6 19.25 18.5C19.25 17.25 19.7 16.25 20.5 16.25Z'

export default function render() {
  const out = base(RAIL + SLATS + BOTTOM + KNOB, CORD, 3, 20.5)
  out.push(P(M(LADDER), { stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.4 }))
  // slats and bottom rail (A): pale plates under the deep edge
  out.push(...mass(SLATS + BOTTOM, 'grad', 'wm-a'))
  out.push(ink(SLATS + BOTTOM, 'wm-a', 0.75))
  // headrail: the deepest tone
  out.push(P(M(RAIL), { fill: col('shadow') }))
  out.push(P(M('M4 3.9H20'), { stroke: col('shine'), 'stroke-opacity': 0.55, 'stroke-width': 0.4, class: 'wm-shine' }))
  // cord and knob
  out.push(P(M(CORD), { stroke: col('shadow'), 'stroke-width': 0.6 }))
  out.push(P(M(KNOB), { fill: col('ink') }))
  out.push(P(M(KNOB), { fill: col('accent'), 'fill-opacity': 0.85 }))
  return out
}
