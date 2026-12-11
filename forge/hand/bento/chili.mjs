// forge/hand/bento/chili.mjs — a chili pepper hanging on the diagonal: a plump shoulder tapering to a hooked point, in the accent with a long highlight, under a leafy calyx cap and curled stem in c2 (the A plate that wiggles).
const NAME = 'chili'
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

const BODY = 'M9.9 6.9C12.6 8.6 13.4 12.2 15.4 14.8C16.6 16.4 18 17.6 19.9 18.2C20.4 18.35 20.4 18.9 19.9 19.05C16.1 20.1 12.2 18.6 9.4 15.9C7 13.6 5.5 11.4 5 9.5C4.7 8.2 5.6 7.1 7 6.6C8 6.25 9.1 6.4 9.9 6.9Z'
const CAP = 'M4.75 9.4C4.4 7.4 5.7 5.8 7.6 5.6C8.9 5.5 10 6 10.7 7L9.4 7.4L9.1 8.7L7.8 8.2L6.6 9.4L5.6 8.7Z'
const STEM = 'M7.6 5.7C7.4 4.5 8 3.6 9.25 3.4'
const HI = 'M10.6 8.6C11.9 10 12.4 11.6 13.5 13.3'

export default function render() {
  const out = base(BODY + CAP, STEM, 6, 19.5)
  out.push(P(BODY, { fill: col('shine') }))
  out.push(P(BODY, { fill: col('accent'), 'fill-opacity': 0.85 }))
  out.push(P(BODY, { fill: url(2), 'fill-opacity': 0.35 }))
  out.push(P(HI, { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.8, class: 'wm-shine' }))
  out.push(P(BODY, { stroke: col('ink'), 'stroke-width': T.SW }))
  out.push(P(CAP, { fill: col('shine'), class: 'wm-a' }))
  out.push(P(CAP, { fill: col('c2'), 'fill-opacity': 0.85, stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-a' }))
  out.push(ink(STEM, { 'stroke-width': 1.3, class: 'wm-a' }))
  return out
}
