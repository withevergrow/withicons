// forge/hand/bento/snowboard.mjs — a snowboard from above, on the diagonal: a long board with round flared nose and tail and a narrow waist, two strapped bindings set apart near the middle, and an accent stripe on the nose.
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

const NAME = 'snowboard', SC = 0.6, DY = 0

const A = -40 * Math.PI / 180, cs = Math.cos(A), sn = Math.sin(A)
const rot = d => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${r2(12 + x * cs - y * sn)} ${r2(12 + x * sn + y * cs)}`)
const BOARD = rot('M-11 0C-11 -3.1 -10 -4 -8 -4C-3 -3.25 3 -3.25 8 -4C10 -4 11 -3.1 11 0C11 3.1 10 4 8 4C3 3.25 -3 3.25 -8 4C-10 4 -11 3.1 -11 0Z')
const bind = x => `M${x - 1.25} -1.6L${x + 1.25} -1.6L${x + 1.25} 1.6L${x - 1.25} 1.6Z`
const BIND = rot(bind(-4.25) + bind(4.25))
const STRAPS = rot('M-5.5 -0.6L-3 -0.6M-5.5 0.75L-3 0.75M3 -0.6L5.5 -0.6M3 0.75L5.5 0.75')
const STRIPE = rot('M7.5 -2.4L9.25 0L7.5 2.4')

export default function render() {
  const out = base(BOARD, '', 3, 21)
  out.push(...mass(BOARD, 'grad'))
  out.push(P(M(rot('M-8.25 -3C-3 -2.35 3 -2.35 8.25 -3')), { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.45, class: 'wm-shine' }))
  out.push(...tone(STRIPE, null, 'accent', 0.9))
  out.push(ink(BOARD))
  // bindings (A): dark plates with pale straps
  out.push(P(M(BIND), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': 0.5, class: 'wm-a' }))
  out.push(P(M(STRAPS), { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.4, class: 'wm-a' }))
  return out
}
