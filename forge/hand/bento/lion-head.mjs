// forge/hand/bento/lion-head.mjs — a lion's face in a scalloped mane: ten round mane lobes in c2 around a pale face
// with big eyes, a solid nose and a small mouth; no crest, so the features have room and read at 24px.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'lion-head'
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
// a scalloped ring: n round lobes between notches on radius rn, each an arc of radius ra
const scallop = (cx, cy, n, rn, ra, a0) => {
  const pt = k => { const a = (a0 + k * 360 / n) * Math.PI / 180; return `${r2(cx + rn * Math.cos(a))} ${r2(cy + rn * Math.sin(a))}` }
  let d = `M${pt(0)}`
  for (let k = 1; k <= n; k++) d += `A${ra} ${ra} 0 1 1 ${pt(k)}`
  return d + 'Z'
}
const MANE = scallop(12, 12, 10, 7.25, 2.4, -72)
const FACE = O(12, 12.25, 5.5)
const EYES = O(9.6, 11.25, 1.15) + O(14.4, 11.25, 1.15)
const LIGHTS = O(9.95, 10.85, 0.4) + O(14.75, 10.85, 0.4)
const NOSE = 'M10.9 13.5H13.1L12 14.75Z'
const MOUTH = 'M10.6 15.9Q12 17.1 13.4 15.9'
const EARS = O(8.1, 7.9, 1.6) + O(15.9, 7.9, 1.6)

export default function render() {
  const out = base(MANE, '', 6.75, 17.75)
  out.push(...mass(M(MANE), 'c2', 0.7))
  out.push(P(M(MANE), { stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(...mass(M(EARS)))
  out.push(P(M(EARS), { stroke: col('shadow'), 'stroke-width': 0.9 }))
  out.push(...mass(M(FACE)))
  out.push(P(M('M8.25 9.25C8.75 8.25 9.75 7.5 11 7.25'), { stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(P(M(FACE), { stroke: col('shadow'), 'stroke-width': 0.9 }))
  out.push(P(M(EYES), { fill: col('shadow'), class: 'wm-a' }))
  out.push(P(M(LIGHTS), { fill: col('shine'), class: 'wm-a' }))
  out.push(P(M(NOSE), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': 0.6 }))
  out.push(P(M(MOUTH), { stroke: col('shadow'), 'stroke-width': 0.75 }))
  return out
}
