// forge/hand/bento/caravan.mjs — a classic rounded caravan in side view: a big domed body plate with one window, a door with a handle, an accent waist stripe, one wheel and a towbar with a hitch at the front.
const NAME = 'caravan'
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

const BODY = 'M9.25 5.75H17.5C19.1 5.75 20.25 6.9 20.25 8.5V15A1.5 1.5 0 0 1 18.75 16.5H7.25A1.5 1.5 0 0 1 5.75 15V10C5.75 7.6 7 5.75 9.25 5.75Z'
const WIN = 'M8.75 8.25H11.75A.75 .75 0 0 1 12.5 9V10.75A.75 .75 0 0 1 11.75 11.5H7.75V9.25C7.75 8.7 8.2 8.25 8.75 8.25Z'
const DOOR = 'M14.75 16.5V9A.75 .75 0 0 1 15.5 8.25H17.25A.75 .75 0 0 1 18 9V16.5'
const TOW = 'M5.75 15.25H3.25'
const STRIPE = 'M6.4 13.5H14.1'

export default function render() {
  const out = base(BODY + 'M10.5 15.4A2.1 2.1 0 1 0 10.5 19.6A2.1 2.1 0 1 0 10.5 15.4Z', TOW, 5.75, 16.5)
  out.push(...mass(BODY))
  out.push(P(WIN, { fill: col('shine'), 'fill-opacity': 0.9 }))
  out.push(P(DOOR + 'Z', { fill: col('c1'), 'fill-opacity': 0.25 }))
  out.push(...acc(STRIPE, null, 1))
  out.push(ink(BODY))
  out.push(ink(WIN))
  out.push(ink(DOOR))
  out.push(['circle', { cx: 16.6, cy: 12.6, r: 0.55, fill: col('shadow') }])
  out.push(ink(TOW))
  out.push(['circle', { cx: 3.25, cy: 15.25, r: 0.8, fill: col('shadow') }])
  out.push(['circle', { cx: 10.5, cy: 17.5, r: 2.1, fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW }])
  out.push(['circle', { cx: 10.5, cy: 17.5, r: 0.75, fill: col('shine'), 'fill-opacity': 0.9 }])
  out.push(P('M9 7.2C8.6 7.45 8.3 7.8 8.15 8.2', { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.6, class: 'wm-shine' }))
  return out
}
