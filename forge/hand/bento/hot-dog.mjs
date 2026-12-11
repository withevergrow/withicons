// forge/hand/bento/hot-dog.mjs — a hot dog in side view: the back half of the bun rising behind, a deep sausage poking out at both ends (the A plate) with a zig-zag mustard line in the accent, and the front bun in the house duotone.
const NAME = 'hot-dog'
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

const BACK = 'M5 12.25C5 9 7 7.5 10 7.5H14C17 7.5 19 9 19 12.25Z'
const DOG = 'M5.25 9.75H18.75A2.25 2.25 0 0 1 18.75 14.25H5.25A2.25 2.25 0 0 1 5.25 9.75Z'
const FRONT = 'M4.5 13.25H19.5C19.5 16.6 17.4 18.5 14.25 18.5H9.75C6.6 18.5 4.5 16.6 4.5 13.25Z'
const MUSTARD = 'M6.5 11.75L7.75 11L9 12L10.25 11L11.5 12L12.75 11L14 12L15.25 11L16.5 12L17.5 11.4'

export default function render() {
  const out = base(BACK + DOG + FRONT, '', 7.5, 18.5)
  out.push(...mass(BACK, 'c1', 0.22))
  out.push(ink(BACK))
  out.push(P(DOG, { fill: col('shine'), class: 'wm-a' }))
  out.push(P(DOG, { fill: col('c2'), 'fill-opacity': 0.85, class: 'wm-a' }))
  out.push(P(DOG, { stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }))
  out.push(P(MUSTARD, { stroke: col('shine'), 'stroke-width': 1.5, 'stroke-opacity': 0.6, class: 'wm-a' }))
  out.push(P(MUSTARD, { stroke: col('accent'), 'stroke-width': 0.95, class: 'wm-a' }))
  out.push(...mass(FRONT))
  out.push(ink(FRONT))
  out.push(P('M7 15.25C7.5 16.1 8.25 16.6 9.25 16.8', { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.6, class: 'wm-shine' }))
  return out
}
