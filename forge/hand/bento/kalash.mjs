// forge/hand/bento/kalash.mjs — a kalash: a round pot with a lip and an accent band, five mango leaves fanned out
// behind a coconut on the rim, each leaf its own c3 shape with space between them so nothing merges at 24px.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'kalash'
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

const SC = 0.64
// a leaf from its base, at an angle from vertical (degrees), length and width
const leaf = (bx, by, ang, len, w) => {
  const a = ang * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux
  const p = (t, s) => `${r2(bx + ux * len * t + nx * w * s)} ${r2(by + uy * len * t + ny * w * s)}`
  return `M${bx} ${by}C${p(0.3, 0.8)} ${p(0.7, 0.7)} ${p(1, 0)}C${p(0.7, -0.7)} ${p(0.3, -0.8)} ${bx} ${by}Z`
}
const rib = (bx, by, ang, len) => {
  const a = ang * Math.PI / 180
  return `M${r2(bx + Math.sin(a) * len * 0.4)} ${r2(by - Math.cos(a) * len * 0.4)}L${r2(bx + Math.sin(a) * len * 0.85)} ${r2(by - Math.cos(a) * len * 0.85)}`
}
const FAN = [[-74, 8.75], [-38, 8.75], [0, 8.75], [38, 8.75], [74, 8.75]]
const LEAVES = FAN.map(([a, l]) => leaf(12, 11, a, l, 3.4)).join('')
const RIBS = FAN.map(([a, l]) => rib(12, 11, a, l)).join('')
const NUT = 'M9.5 8A2.5 2.6 0 1 0 14.5 8A2.5 2.6 0 1 0 9.5 8Z'
const LIP = 'M8.75 10.5H15.25A1 1 0 0 1 15.25 12.5H8.75A1 1 0 0 1 8.75 10.5Z'
const POT = 'M9.75 12.5C6.75 13.25 5.25 15.25 5.25 17.25C5.25 20 8 21.75 12 21.75C16 21.75 18.75 20 18.75 17.25C18.75 15.25 17.25 13.25 14.25 12.5Z'
const BAND = 'M6 15.75C9.75 16.75 14.25 16.75 18 15.75'

export default function render() {
  const out = base(LEAVES + NUT + LIP + POT, '', 12.5, 21.75)
  out.push(...mass(M(LEAVES), 'c3', 0.7, 'wm-a'))
  out.push(P(M(RIBS), { stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.45, class: 'wm-a' }))
  out.push(P(M(LEAVES), { stroke: col('shadow'), 'stroke-width': 0.65, class: 'wm-a' }))
  out.push(...mass(M(NUT), 'c2', 0.7, 'wm-a'))
  out.push(P(M(NUT), { stroke: col('shadow'), 'stroke-width': 0.9, class: 'wm-a' }))
  out.push(...mass(M(POT)))
  out.push(P(M('M6.5 15C5.75 15.75 5.5 16.5 5.5 17.5'), { stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(P(M(BAND), { stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(P(M(BAND), { stroke: col('accent'), 'stroke-opacity': 0.8, 'stroke-width': T.SW }))
  out.push(P(M(POT), { stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(...mass(M(LIP), 'c1', 0.4))
  out.push(P(M(LIP), { stroke: col('shadow'), 'stroke-width': 0.9 }))
  return out
}
