// forge/hand/bento/forklift.mjs — a side-view forklift facing right: a chassis with an open cab cage, two solid wheels, a tall dark mast and one long fork carrying a pallet box (the A plate that lifts).
const NAME = 'forklift'
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const P = (d, a) => ['path', { d, ...a }]
const down = (d, dy) => mapPath(d, 1, [12, 12], 0, dy)

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2)
function base(fillSil, lineSil, y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      lin(2, 0, y0, 0, y1, [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)]),
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fillSil) out.push(P(down(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    if (lineSil) out.push(P(down(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}
// a mass: the shine ground, then a role at an opacity over it (no role: the house c1 gradient)
const mass = (d, role, op, cls) => {
  const c = cls ? { class: cls } : {}
  return [P(d, { fill: col('shine'), ...c }), P(d, role ? { fill: col(role), 'fill-opacity': op, ...c } : { fill: url(2), ...c })]
}
// the deep house line, and the accent line (ink under accent, as the generated S plates)
const ink = (d, a = {}) => P(d, { stroke: col('shadow'), 'stroke-width': T.SW, ...a })
const acc = (d, cls, w = T.SW) => {
  const c = cls ? { class: cls } : {}
  return [P(d, { stroke: col('ink'), 'stroke-width': w, ...c }), P(d, { stroke: col('accent'), 'stroke-opacity': 0.8, 'stroke-width': w, ...c })]
}

const CHASSIS = 'M4.75 11.5H14.75V16.25H4.75A1 1 0 0 1 3.75 15.25V12.5A1 1 0 0 1 4.75 11.5Z'
const CAB = 'M5 11.5V6.5A1 1 0 0 1 6 5.5H10L12.5 11.5'
const MAST = 'M14.75 4.25H16V19.25H14.75Z'
const BOX = 'M17.5 12.5H19.75A.75 .75 0 0 1 20.5 13.25V17.5H16.75V13.25A.75 .75 0 0 1 17.5 12.5Z'
const FORK = 'M16 19.25H20.5'
const WHEELS = [[6.75, 17.6, 1.95], [12.4, 17.6, 1.95]]
const O = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

export default function render() {
  const wheels = WHEELS.map(([x, y, r]) => O(x, y, r)).join('')
  const out = base(CHASSIS + MAST + BOX + wheels, CAB + FORK, 11.5, 16.25)
  out.push(P('M5.6 11.5V6.9A.6 .6 0 0 1 6.2 6.3H9.6L11.7 11.5Z', { fill: col('shine'), 'fill-opacity': 0.7 }))
  out.push(...mass(CHASSIS))
  out.push(ink(CAB))
  out.push(ink(CHASSIS))
  out.push(P(MAST, { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(...mass(BOX, 'c1', 0.75, 'wm-a'))
  out.push(P('M18.6 12.5V14.5', { stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.8, class: 'wm-a' }))
  out.push(ink(BOX, { class: 'wm-a' }))
  out.push(ink(FORK, { 'stroke-width': 1.3, class: 'wm-a' }))
  for (const [x, y, r] of WHEELS) {
    out.push(['circle', { cx: x, cy: y, r, fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW }])
    out.push(['circle', { cx: x, cy: y, r: 0.75, fill: col('shine'), 'fill-opacity': 0.9 }])
  }
  return out
}
