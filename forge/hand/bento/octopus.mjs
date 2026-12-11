// forge/hand/bento/octopus.mjs — an octopus: a big round mantle with two bright eyes, over four thick tentacles of one even weight that spread out and curl up at the tips.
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

const NAME = 'octopus', SC = 0.62, DY = 0

const MANTLE = 'M12 2.5C16.25 2.5 18.75 5.25 18.75 9C18.75 11.75 17.5 13.5 15.75 14.25H8.25C6.5 13.5 5.25 11.75 5.25 9C5.25 5.25 7.75 2.5 12 2.5Z'
const mir = d => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${r2(24 - x)} ${y}`)
const TL = 'M7.5 12.5C5.25 13.75 3.25 14.5 3.25 17C3.25 18.75 5.25 19.25 6 17.75'
const TI = 'M10.25 13.75C9.5 16 8 17.5 8.25 19.75C8.4 21 10 21.25 10.25 19.75'
const TENT = TL + TI + mir(TL) + mir(TI)
const EYES = 'M9.75 7.75C10.5 7.75 11 8.5 11 9.5C11 10.5 10.5 11.25 9.75 11.25C9 11.25 8.5 10.5 8.5 9.5C8.5 8.5 9 7.75 9.75 7.75Z'
const PUP = O(10, 9.9, 0.62) + O(14.5, 9.9, 0.62)

export default function render() {
  const out = base(MANTLE, TENT, 3, 14)
  // tentacles (A): one even, thick deep tube with a toned core
  out.push(P(M(TENT), { stroke: col('shadow'), 'stroke-width': 1.95, class: 'wm-a' }))
  out.push(P(M(TENT), { stroke: col('c1'), 'stroke-opacity': 0.7, 'stroke-width': 0.7, class: 'wm-a' }))
  // the mantle over their roots
  out.push(...mass(MANTLE, 'grad'))
  out.push(P(M('M8 5.75C8.75 4.5 10 3.85 11.5 3.75'), { stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(ink(MANTLE))
  out.push(P(M(EYES + mir(EYES)), { fill: col('shine') }))
  out.push(P(M(EYES + mir(EYES)), { stroke: col('shadow'), 'stroke-width': 0.6 }))
  out.push(P(M(PUP), { fill: col('shadow') }))
  return out
}
