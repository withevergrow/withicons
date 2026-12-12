// forge/hand/bento/mic-2.mjs — a vintage studio microphone: a tall oval grille head with grid bands, held in a U yoke, on a short stem and a solid base, so it reads as a mic and not a keyhole.
const NAME = 'mic-2'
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

const HEAD = 'M12 3.75C14.2 3.75 15.75 5.6 15.75 8.5C15.75 11.4 14.2 13.25 12 13.25C9.8 13.25 8.25 11.4 8.25 8.5C8.25 5.6 9.8 3.75 12 3.75Z'
const BANDS = 'M8.6 6.75H15.4M8.35 9.5H15.65M12 3.9V13.1'
const YOKE = 'M6.5 9V10.5A5.5 5.5 0 0 0 17.5 10.5V9M12 16V18.75'
const BASE = 'M9 18.75H15A1.25 1.25 0 0 1 16.25 20A0 0 0 0 1 16.25 20H7.75A0 0 0 0 1 7.75 20A1.25 1.25 0 0 1 9 18.75Z'

export default function render() {
  const out = base(HEAD + BASE, YOKE, 3.75, 13.25)
  out.push(...mass(HEAD))
  out.push(P('M10.1 5.4C9.6 6.1 9.4 6.9 9.4 7.8', { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.6, class: 'wm-shine' }))
  out.push(ink(BANDS, { 'stroke-width': 0.7, 'stroke-opacity': 0.55 }))
  out.push(ink(HEAD))
  out.push(ink(YOKE))
  out.push(P(BASE, { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW }))
  out.push(['circle', { cx: 6.5, cy: 9, r: 0.75, fill: col('shadow') }])
  out.push(['circle', { cx: 17.5, cy: 9, r: 0.75, fill: col('shadow') }])
  return out
}
