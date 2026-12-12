// forge/hand/bento/vacuum.mjs — an upright vacuum cleaner: a low floor head on a base line, a big rear wheel, a rounded body with a dust window, and a long angled tube up to a hooked grip.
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

const NAME = 'vacuum', SC = 0.6, DY = 0

const HEAD = 'M3.5 20.5V18.75C3.5 17.5 4.5 16.75 5.75 16.75H13V20.5Z'
const BODY = 'M10.25 16.75L11.5 9.5C11.75 8.25 12.75 7.75 13.9 8L15.5 8.4C16.6 8.7 17.2 9.75 16.9 10.85L15.25 16.75Z'
const WIN = 'M12.75 11.25L13.25 10.1L15 10.55L14.45 12.75Z'
const WHEEL = O(15.75, 18.5, 2.75)
const HUB = O(15.75, 18.5, 0.8)
// the tube (A): from the body top up and back to a grip that hooks forward
const TUBE = 'M14.75 8.1L17.5 2.75H20'
const BASE = 'M2.5 21.5H21.5'

export default function render() {
  const out = base(HEAD + BODY + WHEEL, TUBE, 8, 21)
  out.push(P(M(BASE), { stroke: col('shadow'), 'stroke-opacity': 0.4, 'stroke-width': 0.7 }))
  out.push(...tone(TUBE, 'wm-a', 'c1', 1.25))
  out.push(...mass(BODY, 'grad'))
  out.push(P(M(WIN), { fill: col('shine'), 'fill-opacity': 0.9 }))
  out.push(ink(BODY))
  out.push(...mass(HEAD, ['c1', 0.7]))
  out.push(P(M('M5 18.5H11.5'), { stroke: col('shine'), 'stroke-opacity': 0.75, 'stroke-width': 0.5, class: 'wm-shine' }))
  out.push(ink(HEAD))
  out.push(P(M(WHEEL), { fill: col('shadow') }))
  out.push(P(M(HUB), { fill: col('shine'), 'fill-opacity': 0.9 }))
  return out
}
