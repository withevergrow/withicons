// forge/hand/bento/rose-bouquet.mjs — one big round rose with a spiral heart and two leaves, held in a paper wrap
// whose two pointed flaps rise behind it, tied with a ribbon, so the bouquet reads as flowers in a wrap and not as a tree or a bunch of grapes.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'rose-bouquet'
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

const SC = 0.66
const CONE = 'M3 7L7.75 11.75H16.25L21 7L12.9 21.25C12.5 21.9 11.5 21.9 11.1 21.25Z'
const LEAVES = 'M8.25 11.25C5.25 11.25 4.25 8.5 4.75 5.5C7.5 6.25 8.75 8.5 8.25 11.25Z' + 'M15.75 11.25C18.75 11.25 19.75 8.5 19.25 5.5C16.5 6.25 15.25 8.5 15.75 11.25Z'
const ROSE = O(12, 7.25, 4.5)
const SWIRL = 'M12.9 7.25A1.15 1.15 0 1 1 11.75 6.1A2.6 2.6 0 1 1 9.4 9'
const RIBBON = 'M9.4 16H14.6'

export default function render() {
  const out = base(CONE + LEAVES + ROSE, RIBBON, null)
  // the wrap
  out.push(...mass(M(CONE), 'c2', 0.3))
  out.push(P(M(CONE), { stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(P(M(RIBBON), { stroke: col('shadow'), 'stroke-width': 2.1 }))
  out.push(P(M(RIBBON), { stroke: col('accent'), 'stroke-opacity': 0.9, 'stroke-width': 1.1 }))
  // the leaves and the rose
  out.push(...mass(M(LEAVES), 'c3', 0.7, 'wm-a'))
  out.push(P(M(LEAVES), { stroke: col('shadow'), 'stroke-width': 0.85, class: 'wm-a' }))
  out.push(...mass(M(ROSE), 'c1', 0.6, 'wm-a'))
  out.push(P(M(SWIRL), { stroke: col('shadow'), 'stroke-width': 0.7, class: 'wm-a' }))
  out.push(P(M(ROSE), { stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }))
  return out
}
