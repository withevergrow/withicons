// forge/hand/bento/whale.mjs — a big round whale facing left in the house duotone: domed head, a belly line, a small eye, a tail stock that sweeps up into a two-lobed fluke at the right, and a forked spout in the accent above the head.
const NAME = 'whale'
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

const BODY = 'M3.75 14.75C3.75 11.75 6.25 9.75 9.75 9.75C12.75 9.75 14.25 11.5 15.5 13C16.25 13.9 17 13.6 17.4 12.4L17.6 11.75C17.1 10.6 16.25 9.85 15 9.4C16.5 8.6 17.9 9 18.6 10C19.1 8.9 19.9 8.2 20.75 8.1C20.75 9.85 19.9 11.3 18.95 11.9C18.9 15.5 17.25 18.75 12.5 18.75H9C5.75 18.75 3.75 17.25 3.75 14.75Z'
const BELLY = 'M4.25 16C7 16.6 10.25 16.5 13 15.6'
const SPOUT = 'M9.75 8V6.5M9.75 6.5C9.2 5.4 8.1 5 7.1 5.5M9.75 6.5C10.3 5.4 11.4 5 12.4 5.5'

export default function render() {
  const out = base(BODY, SPOUT, 9, 18.75)
  out.push(...mass(BODY))
  // a paler belly band under the belly line
  out.push(P('M4.25 16C7 16.6 10.25 16.5 13 15.6C11.9 17.75 10.5 18.75 9 18.75C6.25 18.75 4.6 17.6 4.25 16Z', { fill: col('shine'), 'fill-opacity': 0.55 }))
  out.push(ink(BODY))
  out.push(ink(BELLY, { 'stroke-width': 0.9 }))
  out.push(['circle', { cx: 7.25, cy: 13.25, r: 0.8, fill: col('shadow') }])
  out.push(P('M10.5 11.4C11.5 11.15 12.5 11.35 13.25 11.9', { stroke: col('shine'), 'stroke-opacity': 0.8, 'stroke-width': 0.6, class: 'wm-shine' }))
  out.push(...acc(SPOUT, 'wm-s'))
  out.push(['circle', { cx: 6.4, cy: 7.1, r: 0.55, fill: col('accent'), 'fill-opacity': 0.8, class: 'wm-s' }])
  out.push(['circle', { cx: 13.1, cy: 7.1, r: 0.55, fill: col('accent'), 'fill-opacity': 0.8, class: 'wm-s' }])
  return out
}
