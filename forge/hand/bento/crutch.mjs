// forge/hand/bento/crutch.mjs — an underarm crutch leaning to the right: a fat curved underarm pad, two rails that taper into a long shaft, a hand grip across the rails and a dark rubber tip, so the silhouette reads as a crutch and not a spoon.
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

const NAME = 'crutch', SC = 0.6, DY = 0

// drawn upright in a local frame (x across, y down the crutch, centred on 0), rotated and scaled onto the 24 grid
const A = 20 * Math.PI / 180, F = 0.9, cs = Math.cos(A), sn = Math.sin(A)
const rot = d => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${r2(12 + F * (x * cs - y * sn))} ${r2(12.25 + F * (x * sn + y * cs))}`)
const PAD = rot('M-4.75 -9.75C-4.75 -11.25 -2.75 -11.75 0 -11.75C2.75 -11.75 4.75 -11.25 4.75 -9.75C4.75 -8.75 4 -8.25 3 -8.5C1 -9 -1 -9 -3 -8.5C-4 -8.25 -4.75 -8.75 -4.75 -9.75Z')
const RAILS = rot('M-3 -8.75L-1 3.5M3 -8.75L1 3.5')
const GRIP = rot('M-3.25 -2.5L3.25 -2.5L3.25 -0.75L-3.25 -0.75Z')
const COLLAR = rot('M-1.75 3L1.75 3L1.75 5L-1.75 5Z')
const SHAFT = rot('M0 5L0 9')
const TIP = rot('M-1.75 9L1.75 9L1.75 10.75C1.75 11.5 1.25 12 0.5 12L-0.5 12C-1.25 12 -1.75 11.5 -1.75 10.75Z')

export default function render() {
  const out = base(PAD + GRIP + COLLAR + TIP, RAILS + SHAFT)
  out.push(...tone(RAILS + SHAFT, null, 'c1', 1.2))
  out.push(P(M(SHAFT), { stroke: col('shadow'), 'stroke-width': 1.35 }))
  out.push(...mass(GRIP, ['c1', 0.62]))
  out.push(ink(GRIP, null, 0.85))
  out.push(P(M(COLLAR), { fill: col('shadow') }))
  // the pad: the house mass, deep outline, a lit top
  out.push(...mass(PAD, ['c1', 0.45]))
  out.push(ink(PAD))
  out.push(P(M(TIP), { fill: col('shadow') }))
  return out
}
