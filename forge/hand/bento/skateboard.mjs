// forge/hand/bento/skateboard.mjs — a skateboard in side view: a long deck plate with a kicked-up nose and tail and a lit grip edge, two trucks bolted under it, each carrying a chunky wheel.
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

const NAME = 'skateboard', SC = 0.62, DY = -0.4

const DECK = 'M2.5 8.25C3.25 8 4 8.5 4.5 9.25L5 10C5.5 10.75 6 11 7 11H17C18 11 18.5 10.75 19 10L19.5 9.25C20 8.5 20.75 8 21.5 8.25' +
  'C22.25 8.5 22.5 9.25 22 10L21 11.75C20.25 13.25 19 14 17.25 14H6.75C5 14 3.75 13.25 3 11.75L2 10C1.5 9.25 1.75 8.5 2.5 8.25Z'
const truck = x => `M${x - 2} 14H${x + 2}L${x + 1} 15.5H${x - 1}Z`
const TRUCKS = truck(7.25) + truck(16.75)
const WL = O(7.25, 17.5, 2.25), WR = O(16.75, 17.5, 2.25)

export default function render() {
  const out = base(DECK + TRUCKS + WL + WR, '')
  out.push(P(M(TRUCKS), { fill: col('shadow') }))
  out.push(...mass(DECK, ['c1', 0.7]))
  out.push(P(M('M5.25 11.35C5.75 11.8 6.25 11.9 7 11.9H17C17.75 11.9 18.25 11.8 18.75 11.35'), { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.45, class: 'wm-shine' }))
  out.push(ink(DECK))
  // wheels (A, each its own node so each spins about its own centre)
  for (const [w, x] of [[WL, 7.25], [WR, 16.75]]) {
    out.push(P(M(w), { fill: col('shadow'), class: 'wm-a' }))
    out.push(P(M(O(x, 17.5, 0.85)), { fill: col('c1'), 'fill-opacity': 0.75, class: 'wm-a' }))
  }
  return out
}
