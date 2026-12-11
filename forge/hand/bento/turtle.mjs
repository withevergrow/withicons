// forge/hand/bento/turtle.mjs — a turtle seen from above: a filled domed c1 shell with a hexagon plate and its seams,
// a round head with two eyes and four stubby legs in the pale c4, heavy enough to sit with the other animals.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'turtle'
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
const SHELL = 'M5.25 13A6.75 6.25 0 1 0 18.75 13A6.75 6.25 0 1 0 5.25 13Z'
const HEX = 'M12 10.4L14.25 11.7V14.3L12 15.6L9.75 14.3V11.7Z'
const SEAMS = 'M12 10.4V6.9M14.25 11.7L17.75 9.75M14.25 14.3L17.75 16.25M12 15.6V19.1M9.75 14.3L6.25 16.25M9.75 11.7L6.25 9.75'
const HEAD = O(12, 4.5, 2.6)
const LEGS = 'M7.5 9.75L5.5 8M16.5 9.75L18.5 8M7.5 16.25L5.5 18M16.5 16.25L18.5 18'
const TAIL = 'M12 19L12 20.5'
const EYES = O(10.85, 4.1, 0.6) + O(13.15, 4.1, 0.6)

export default function render() {
  const out = base(SHELL + HEAD, LEGS + TAIL, null)
  // legs and tail: capsules (a deep outline under a pale c4 core)
  out.push(P(M(LEGS), { stroke: col('shadow'), 'stroke-width': 3.3 }))
  out.push(P(M(TAIL), { stroke: col('shadow'), 'stroke-width': 2.2 }))
  out.push(P(M(LEGS), { stroke: col('shine'), 'stroke-width': 2.1 }))
  out.push(P(M(LEGS), { stroke: col('c4'), 'stroke-opacity': 0.9, 'stroke-width': 2.1 }))
  out.push(P(M(LEGS), { stroke: col('c1'), 'stroke-opacity': 0.3, 'stroke-width': 2.1 }))
  out.push(P(M(TAIL), { stroke: col('c4'), 'stroke-width': 1 }))
  out.push(...mass(M(HEAD), 'c4', 0.9))
  out.push(P(M(HEAD), { fill: col('c1'), 'fill-opacity': 0.3 }))
  out.push(P(M(HEAD), { stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(P(M(EYES), { fill: col('shadow') }))
  // the shell: c1 dome, a lighter centre plate, seams
  out.push(...mass(M(SHELL), 'c1', 0.62))
  out.push(P(M(HEX), { fill: col('shine'), 'fill-opacity': 0.45 }))
  out.push(P(M(SEAMS + HEX), { stroke: col('shadow'), 'stroke-opacity': 0.75, 'stroke-width': 0.7 }))
  out.push(P(M('M7.5 10.5C8.25 9 9.5 8 11 7.5'), { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(P(M(SHELL), { stroke: col('shadow'), 'stroke-width': T.SW }))
  return out
}
