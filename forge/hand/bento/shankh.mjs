// forge/hand/bento/shankh.mjs — a conch shell on a slant: a stepped spiral spire at the top right with whorl ridges, a full
// body tapering to the siphon point at the lower left and a flared lip on the right around an accent mouth.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'shankh'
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
const OUT = 'M16.89 3.53L17.16 6.36Q17.17 6.96 17.72 7.45L17.79 9.69Q17.9 10.53 18.61 11.36C20.24 13.19 19.62 15.8 17.88 17.78C16.15 19.75 12.92 19.67 10.08 18.92L6.98 20.7C6.8 17.92 5.45 13.57 6.61 9.48C7.2 7.44 8.42 6.36 9.25 5.95Q10.32 6.15 11.1 5.83L13.08 4.77Q13.78 5 14.31 4.71Z'
const MOUTH = 'M14.94 11.02C16.92 12.76 17.35 15.09 15.97 16.97C14.85 18.4 12.77 18.39 10.73 17.81C12.91 16.09 14.2 13.86 14.94 11.02Z'
const RIDGES = 'M13.08 4.77Q15.04 6.74 17.72 7.45M11.1 5.83Q13.85 8.79 17.79 9.69M8.15 9.18Q9.79 11.2 12.41 12.12'

export default function render() {
  const out = base(OUT, '', 3.5, 20.75)
  out.push(...mass(M(OUT)))
  out.push(P(M(RIDGES), { stroke: col('shadow'), 'stroke-opacity': 0.55, 'stroke-width': 0.7, class: 'wm-a' }))
  out.push(P(M(MOUTH), { fill: col('ink'), class: 'wm-a' }))
  out.push(P(M(MOUTH), { fill: col('accent'), 'fill-opacity': 0.85, stroke: col('shadow'), 'stroke-width': 0.8, class: 'wm-a' }))
  out.push(P(M(OUT), { stroke: col('shadow'), 'stroke-width': T.SW }))
  return out
}
