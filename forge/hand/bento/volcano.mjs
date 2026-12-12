// forge/hand/bento/volcano.mjs — a broad volcano cone with a notched crater rim, red lava pooling in the crater and running down in drips (accent), and a rounded smoke puff rising above (the A plate).
const NAME = 'volcano'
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

const CONE = 'M3.75 19.25L9.55 10.3C9.8 9.95 10.1 9.75 10.5 9.75H11.25L12 10.75L12.75 9.75H13.5C13.9 9.75 14.2 9.95 14.45 10.3L20.25 19.25Z'
const LAVA = 'M8.75 11.55L9.55 10.3C9.8 9.95 10.1 9.75 10.5 9.75H11.25L12 10.75L12.75 9.75H13.5C13.9 9.75 14.2 9.95 14.45 10.3L15.25 11.55C15.1 12.3 14.25 12.4 14 11.75C13.8 12.9 13.55 14.25 12.75 14.25C11.95 14.25 11.9 13 11.6 12.25C11.35 12.9 11 13.35 10.4 13.35C9.75 13.35 9.65 12.6 9.5 12.1C9.25 12.25 8.9 12 8.75 11.55Z'
const SMOKE = 'M9.75 7.75A1.6 1.6 0 0 1 10.4 4.8A2.1 2.1 0 0 1 14.1 4.6A1.6 1.6 0 0 1 14.6 7.75Z'
const LINES = 'M6.25 17H8.25M15.5 16.5H17'

export default function render() {
  const out = base(CONE + SMOKE, '', 9.75, 19.25)
  out.push(...mass(CONE))
  out.push(P(LAVA, { fill: col('shine') }))
  out.push(P(LAVA, { fill: col('accent'), 'fill-opacity': 0.85 }))
  out.push(ink(LINES, { 'stroke-width': 0.9, 'stroke-opacity': 0.5 }))
  out.push(ink(CONE))
  out.push(...mass(SMOKE, 'c4', 0.6, 'wm-a'))
  out.push(ink(SMOKE, { class: 'wm-a' }))
  return out
}
