// forge/hand/bento/hand-helping.mjs — a giving hand: an open palm held out flat from a dark cuff on the left, fingers curling up at the right, offering a heart in the accent that floats just above the palm.
const NAME = 'hand-helping'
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

const HAND = 'M6 14.5C8 13.9 9.9 13.8 11.5 14.2L13.1 14.6C13.9 14.8 14.1 15.75 13.4 16.15H16.25L19 14.4C19.75 13.9 20.75 14.6 20.25 15.5C19.1 17.6 17.1 19.25 14.25 19.25H6Z'
const CUFF = 'M3.75 13.75H6V20H3.75Z'
const HEART = 'M13.5 12.25C11 10.8 9.75 9.4 9.75 8C9.75 6.75 10.65 5.9 11.7 5.9C12.5 5.9 13.1 6.35 13.5 7C13.9 6.35 14.5 5.9 15.3 5.9C16.35 5.9 17.25 6.75 17.25 8C17.25 9.4 16 10.8 13.5 12.25Z'

export default function render() {
  const out = base(HAND + CUFF + HEART, '', 13.75, 19.25)
  out.push(...mass(HAND))
  out.push(ink(HAND))
  out.push(ink('M13.4 16.15H11', { 'stroke-width': 0.9 }))
  out.push(P(CUFF, { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(P(HEART, { fill: col('shine') }))
  out.push(P(HEART, { fill: col('accent'), 'fill-opacity': 0.85 }))
  out.push(P(HEART, { stroke: col('ink'), 'stroke-width': T.SW }))
  out.push(P('M11.25 7.4C11.4 7.1 11.65 6.95 11.95 6.95', { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.6, class: 'wm-shine' }))
  return out
}
