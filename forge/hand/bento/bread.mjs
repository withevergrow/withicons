// forge/hand/bento/bread.mjs — a slice of bread seen face on: the toast silhouette with its rounded crown, a deep
// c1 crust band and a pale crumb with a few pores, so it reads as bread at 16px (the domed loaf read as a helmet).
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'bread'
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
const SLICE = 'M4.75 19.5V12.25C3.5 11.5 3 10.25 3 8.75C3 5.5 6.5 3.5 12 3.5C17.5 3.5 21 5.5 21 8.75C21 10.25 20.5 11.5 19.25 12.25V19.5A2 2 0 0 1 17.25 21.5H6.75A2 2 0 0 1 4.75 19.5Z'
const CRUMB = 'M7.25 18.5V11.25C6.25 10.75 5.75 10 5.75 9C5.75 7.25 8.25 6 12 6C15.75 6 18.25 7.25 18.25 9C18.25 10 17.75 10.75 16.75 11.25V18.5A0.5 0.5 0 0 1 16.25 19H7.75A0.5 0.5 0 0 1 7.25 18.5Z'
const PORES = O(10.25, 11.75, 0.65) + O(14, 13.5, 0.65) + O(10.75, 16, 0.65)

export default function render() {
  const out = base(SLICE, '')
  out.push(...mass(M(SLICE), 'c1', 0.6))
  out.push(P(M(CRUMB), { fill: col('shine'), class: 'wm-a' }))
  out.push(P(M(CRUMB), { fill: col('c1'), 'fill-opacity': 0.12, stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.6, class: 'wm-a' }))
  out.push(P(M(PORES), { fill: col('c1'), 'fill-opacity': 0.5 }))
  out.push(P(M(SLICE), { stroke: col('shadow'), 'stroke-width': T.SW }))
  return out
}
