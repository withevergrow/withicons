// forge/hand/bento/server-crash.mjs — two complete stacked server units (status lights and a drive slot each) with a big accent lightning bolt striking down across their right side, cut out from the racks by a tile-coloured halo.
const NAME = 'server-crash'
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

const U1 = 'M5.5 4.5H16.5A1.75 1.75 0 0 1 18.25 6.25V9A1.75 1.75 0 0 1 16.5 10.75H5.5A1.75 1.75 0 0 1 3.75 9V6.25A1.75 1.75 0 0 1 5.5 4.5Z'
const U2 = 'M5.5 13.25H16.5A1.75 1.75 0 0 1 18.25 15V17.75A1.75 1.75 0 0 1 16.5 19.5H5.5A1.75 1.75 0 0 1 3.75 17.75V15A1.75 1.75 0 0 1 5.5 13.25Z'
const SLOTS = 'M10 7.6H13.5M10 16.35H12.5'
const BOLT = 'M17.5 7L14.25 13.25H17L15.25 19.5L20.25 11.75H17.5L19.25 7Z'

export default function render() {
  const out = base(U1 + U2 + BOLT, '', 4.5, 19.5)
  for (const u of [U1, U2]) { out.push(...mass(u)); out.push(ink(u)) }
  out.push(ink(SLOTS, { 'stroke-opacity': 0.6 }))
  for (const y of [7.6, 16.35]) {
    out.push(['circle', { cx: 6.4, cy: y, r: 0.75, fill: col('shadow') }])
    out.push(['circle', { cx: 8.4, cy: y, r: 0.75, fill: col('shadow'), 'fill-opacity': 0.55 }])
  }
  // the bolt: a halo in the tile tint knocks it out of the racks, then the accent mass
  out.push(P(BOLT, { fill: col('tint'), stroke: col('tint'), 'stroke-width': 3, class: 'wm-s' }))
  out.push(P(BOLT, { fill: col('shine'), class: 'wm-s' }))
  out.push(P(BOLT, { fill: col('accent'), 'fill-opacity': 0.85, stroke: col('ink'), 'stroke-width': T.SW, class: 'wm-s' }))
  return out
}
