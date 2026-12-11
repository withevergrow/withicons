// forge/hand/bento/kayak.mjs — a kayak seen from above, riding on a ripple: a long slender hull pointed at both ends with a deck seam and a long cockpit, crossed by a steep double-bladed paddle whose blades sit clear of the hull, so it reads as a boat, not an X or an eye.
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

const NAME = 'kayak', SC = 0.62, DY = -0.4

const HULL = 'M1.75 11.5C6 8.5 18 8.5 22.25 11.5C18 14.5 6 14.5 1.75 11.5Z'
const SEAM = 'M4.5 11.5H8.25M15.75 11.5H19.5'
const PIT = 'M8.75 11.5C8.75 10.65 10.1 10.25 12 10.25C13.9 10.25 15.25 10.65 15.25 11.5C15.25 12.35 13.9 12.75 12 12.75C10.1 12.75 8.75 12.35 8.75 11.5Z'
// the paddle: a steep shaft through the cockpit, a long blade at each end (along the shaft)
const A = [12, 11.5], ang = 62 * Math.PI / 180, L = [Math.cos(ang), Math.sin(ang)], N = [-L[1], L[0]]
const pt = (s, n) => `${r2(A[0] + L[0] * s + N[0] * n)} ${r2(A[1] + L[1] * s + N[1] * n)}`
const SHAFT = `M${pt(-6, 0)}L${pt(6, 0)}`
const blade = d => `M${pt(d * 5.25, 0)}C${pt(d * 5.6, 1.7)} ${pt(d * 8.4, 1.9)} ${pt(d * 9.6, 0)}C${pt(d * 8.4, -1.9)} ${pt(d * 5.6, -1.7)} ${pt(d * 5.25, 0)}Z`
const BLADES = blade(-1) + blade(1)
const WAVE = 'M2.5 19.25C3.75 18 5 18 6.25 19.25C7.5 20.5 8.75 20.5 10 19.25M17.5 4.25C18.5 3.25 19.5 3.25 20.5 4.25'

export default function render() {
  const out = base(HULL + BLADES, SHAFT + WAVE, 8.5, 14.5)
  out.push(P(M(WAVE), { stroke: col('c1'), 'stroke-opacity': 0.6, 'stroke-width': 0.8, class: 'wm-deco' }))
  // the hull: the house mass under a deep outline, a seam along the deck, a lit edge
  out.push(...mass(HULL, 'grad'))
  out.push(P(M(SEAM), { stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.6 }))
  out.push(ink(HULL))
  out.push(P(M(PIT), { fill: col('shadow') }))
  // the paddle (A): a deep shaft, two toned blades
  out.push(P(M(SHAFT), { stroke: col('shadow'), 'stroke-width': 0.9, class: 'wm-a' }))
  out.push(...mass(BLADES, ['c1', 0.7], 'wm-a'))
  out.push(ink(BLADES, 'wm-a', 0.8))
  return out
}
