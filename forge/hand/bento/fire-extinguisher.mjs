// forge/hand/bento/fire-extinguisher.mjs — a fire extinguisher: a fat round-shouldered cylinder with a pale label band, a neck and valve head with a squeeze lever on top, and a thick hose that curves out and down to a flared nozzle beside the body.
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

const NAME = 'fire-extinguisher', SC = 0.6, DY = 0.1

const BODY = 'M7 12.5C7 9.75 8.75 8.25 11 8.25C13.25 8.25 15 9.75 15 12.5V20C15 20.85 14.35 21.5 13.5 21.5H8.5C7.65 21.5 7 20.85 7 20Z'
const BAND = 'M7 14H15V18H7Z'
const NECK = 'M9.5 5.5H12.5V8.5H9.5Z'
// the lever: a squeeze bar sloping up and back over the head, the carry handle under it
const LEVER = 'M9.25 4.5L4.75 3.25M9.5 6.25L5.5 6.5'
// the hose (A): from the valve, out over the shoulder and down beside the body, ending in a flared nozzle
const HOSE = 'M12.5 5.75C16.5 5.25 19 6.5 19 10V14.25'
const NOZZLE = 'M17.75 14.25H20.25L21 18.25H17Z'

export default function render() {
  const out = base(BODY + NECK + NOZZLE, HOSE + LEVER)
  // the cylinder: a strong c1 body (red in the true-to-life palettes), a pale label band, a lit edge
  out.push(...mass(BODY, ['c1', 0.78]))
  out.push(P(M(BAND), { fill: col('shine'), 'fill-opacity': 0.88 }))
  out.push(P(M('M15 14H7M7 18H15'), { stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.5 }))
  out.push(P(M('M8.85 11C9.15 10.2 9.75 9.7 10.5 9.55'), { stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(ink(BODY))
  // neck and valve head, lever and carry handle
  out.push(...mass(NECK, ['c4', 0.9]))
  out.push(ink(NECK))
  out.push(ink(LEVER))
  // hose and nozzle (A): a thick deep hose, a dark flared nozzle
  out.push(P(M(HOSE), { stroke: col('shadow'), 'stroke-width': 1.45, class: 'wm-a' }))
  out.push(P(M(NOZZLE), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': 0.8, class: 'wm-a' }))
  return out
}
