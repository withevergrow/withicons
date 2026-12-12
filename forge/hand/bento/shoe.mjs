// forge/hand/bento/shoe.mjs — a low sneaker in side view, toe to the right: a thick white cupsole with a tread line, a domed upper with a padded collar, a toe cap seam and three accent lace marks along the tongue, so it reads as a sneaker, not a skate or boot.
const NAME = 'shoe'
import { squircle, col, T } from '../../styles/_bento-core.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const P = (d, a) => ['path', { d, ...a }]
const C = cls => (cls ? { class: cls } : {})
const r2 = v => Math.round(v * 100) / 100
// shift a path's absolute coordinates down by dy (only M L H V C Q A Z with absolute numbers are used here)
const down = (d, dy) => d.replace(/([MLHVCQA])([^MLHVCQAZ]*)/g, (m, c, args) => {
  const n = args.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  if (!n.length) return c
  const out = n.map((v, i) => {
    if (c === 'V') return r2(v + dy)
    if (c === 'H') return v
    if (c === 'A') return (i % 7 === 6) ? r2(v + dy) : v
    return (i % 2 === 1) ? r2(v + dy) : v
  })
  return c + out.join(' ')
})
const O = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 0 ${r2(x + r)} ${y}A${r} ${r} 0 1 0 ${r2(x - r)} ${y}Z`

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2: y0 -> y1)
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
const mass = (d, role, op, cls) => [P(d, { fill: col('shine'), ...C(cls) }),
  P(d, role ? { fill: col(role), 'fill-opacity': op, ...C(cls) } : { fill: url(2), ...C(cls) })]
// the deep house line
const ink = (d, cls, w = T.SW) => P(d, { stroke: col('shadow'), 'stroke-width': w, ...C(cls) })
// an accent line (ink under accent, as the generated S plates) and a c1 line (shadow under c1, as the A plates)
const acc = (d, cls, w = T.SW) => [P(d, { stroke: col('ink'), 'stroke-width': w, ...C(cls) }), P(d, { stroke: col('accent'), 'stroke-opacity': 0.8, 'stroke-width': w, ...C(cls) })]
const tone = (d, cls, w = T.SW) => [P(d, { stroke: col('shadow'), 'stroke-width': w, ...C(cls) }), P(d, { stroke: col('c1'), 'stroke-opacity': 0.72, 'stroke-width': w, ...C(cls) })]
// an accent mass (ink under accent, so a pale accent still reads)
const accMass = (d, cls, op = 0.85) => [P(d, { fill: col('ink'), ...C(cls) }), P(d, { fill: col('accent'), 'fill-opacity': op, ...C(cls) })]
const shine = (d, w = 0.6) => P(d, { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': w, class: 'wm-shine' })
const UPPER = 'M4.5 16V9.5A1.25 1.25 0 0 1 5.75 8.25H8.4C9 8.25 9.4 8.6 9.75 9.15C10.75 10.65 12.5 11.6 14.5 12.15L17.25 12.9C19.25 13.45 20.25 14.5 20.25 16Z'
const SOLE = 'M3.75 16H20.75V17.25A1.75 1.75 0 0 1 19 19H5.5A1.75 1.75 0 0 1 3.75 17.25Z'
const TREAD = 'M5.25 17.6H19.25'
const COLLAR = 'M4.5 10.25H6.75C7.6 10.25 8.1 10.75 8.35 11.5'
const CAP = 'M16.25 16C16.25 14.4 16.8 13.25 17.6 12.95'
const HEEL = 'M4.5 13.5H6.25C7.1 13.5 7.75 14.15 7.75 15V16'
// lace marks across the tongue line, each a short stroke at right angles to it
const LACES = [[10.75, 10.75], [12.6, 11.75], [14.5, 12.5]].map(([x, y]) => `M${x} ${y}L${r2(x - 0.95)} ${r2(y + 1.45)}`).join('')

export default function render() {
  const out = base(UPPER + SOLE, null, 8.25, 16)
  out.push(...mass(UPPER))
  out.push(P(HEEL + 'H4.5Z', { fill: col('c1'), 'fill-opacity': 0.35 }))
  out.push(ink(HEEL, null, 0.7))
  out.push(ink(COLLAR, null, 0.7))
  out.push(ink(CAP, null, 0.7))
  out.push(ink(UPPER))
  out.push(...acc(LACES, 'wm-a', 1))
  // the cupsole: a bright white sole with a tread line
  out.push(P(SOLE, { fill: col('shine') }))
  out.push(P(SOLE, { fill: col('c1'), 'fill-opacity': 0.12 }))
  out.push(P(TREAD, { stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.6 }))
  out.push(ink(SOLE))
  out.push(shine('M5.75 9.5H7.75', 0.55))
  return out
}
