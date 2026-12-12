// forge/hand/bento/rangoli-pattern.mjs — a rangoli mandala: eight rounded petals in alternating c1 and c2 around an
// accent centre, and a ring of eight dots set between the petal tips with clear space, so it reads as a flower
// mandala and not as a reel or a gear.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'rangoli-pattern'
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
const rot = (pts, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => `${r2(12 + x * c - y * s)} ${r2(12 + x * s + y * c)}`) }
// one petal pointing up, from r 3 to r 8.25 (local coordinates about the centre)
const PETAL = [[0, -3.6], [1, -4.25], [1.85, -5.6], [1.65, -7], [1.45, -8.4], [-1.45, -8.4], [-1.65, -7], [-1.85, -5.6], [-1, -4.25], [0, -3.6]]
const petal = deg => { const p = rot(PETAL, deg); return `M${p[0]}C${p[1]} ${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[6]}C${p[7]} ${p[8]} ${p[9]}Z` }
const ODD = [0, 90, 180, 270].map(petal).join('')
const EVEN = [45, 135, 225, 315].map(petal).join('')
const DOTS = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(deg => {
  const a = (deg - 90) * Math.PI / 180
  return O(r2(12 + 8.6 * Math.cos(a)), r2(12 + 8.6 * Math.sin(a)), 1.1)
}).join('')
const CORE = O(12, 12, 2)

export default function render() {
  const out = base(ODD + EVEN + DOTS, '', null)
  out.push(...mass(M(EVEN), 'c2', 0.75))
  out.push(...mass(M(ODD), 'c1', 0.75))
  out.push(P(M(ODD + EVEN), { stroke: col('shadow'), 'stroke-width': 0.6 }))
  out.push(P(M(CORE), { fill: col('ink') }))
  out.push(P(M(CORE), { fill: col('accent'), 'fill-opacity': 0.9, stroke: col('shadow'), 'stroke-width': 0.9 }))
  out.push(P(M(O(11.5, 11.5, 0.5)), { fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-shine' }))
  out.push(P(M(DOTS), { fill: col('ink'), class: 'wm-a' }))
  out.push(P(M(DOTS), { fill: col('accent'), 'fill-opacity': 0.85, class: 'wm-a' }))
  return out
}
