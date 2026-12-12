// forge/hand/bento/salad.mjs — a salad bowl with three distinct pieces standing out of it: a c2 leaf leaning left, a
// round accent tomato in the middle and a c2 leaf leaning right, spaced apart so they do not merge at 24px.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'salad'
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

const SC = T.S
const BOWL = 'M2.5 12.5H21.5C21.5 17.5 17.5 20.75 12 20.75C6.5 20.75 2.5 17.5 2.5 12.5Z'
const LEAFL = 'M8.25 13C4.25 12.75 2.5 9.5 3.25 5.25C7 6 9 9.25 8.25 13Z'
const LEAFR = 'M15.25 13C14.25 9.25 15.5 5.75 19 3.5C21.25 7 20.25 11.25 15.25 13Z'
const RIBS = 'M7.5 12C6 10.75 5 9 4.5 7M16.25 11.75C17 9.75 17.75 8 18.75 6'
const TOM = O(11.5, 9.25, 2.75)

export default function render() {
  const out = base(BOWL + LEAFL + LEAFR + TOM, '', 5.5, 20.75)
  out.push(...mass(M(LEAFL + LEAFR), 'c2', 0.75, 'wm-a'))
  out.push(P(M(RIBS), { stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5, class: 'wm-a' }))
  out.push(P(M(LEAFL + LEAFR), { stroke: col('shadow'), 'stroke-width': 0.9, class: 'wm-a' }))
  out.push(...mass(M(TOM), 'accent', 0.85, 'wm-a'))
  out.push(P(M(TOM), { stroke: col('shadow'), 'stroke-width': 0.9, class: 'wm-a' }))
  out.push(P(M(O(10.5, 8.25, 0.6)), { fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-shine' }))
  out.push(...mass(M(BOWL)))
  out.push(P(M('M5.5 15.25C6.25 16.75 7.5 17.75 9 18.25'), { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(P(M(BOWL), { stroke: col('shadow'), 'stroke-width': T.SW }))
  return out
}
