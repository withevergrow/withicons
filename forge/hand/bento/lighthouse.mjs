// forge/hand/bento/lighthouse.mjs — a striped lighthouse: a tall tapered tower with two accent bands and a small door, a gallery deck, a glazed lantern room under a domed cap, and two short light rays each side.
const NAME = 'lighthouse'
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
// tower: (9.5, 10.25) -> (8, 19.25) on the left, mirrored on the right
const xl = y => r2(9.5 - 1.5 * (y - 10.25) / 9)
const xr = y => r2(24 - xl(y))
const TOWER = 'M9.5 10.25H14.5L16 19.25H8Z'
const band = (a, b) => `M${xl(a)} ${a}H${xr(a)}L${xr(b)} ${b}H${xl(b)}Z`
const BANDS = band(12, 13.75) + band(15.5, 17.25)
const DOOR = 'M11.1 19.25V18.1A.9 .9 0 0 1 12.9 18.1V19.25Z'
const DECK = 'M8.75 9.25H15.25A.5 .5 0 0 1 15.75 9.75V10.25H8.25V9.75A.5 .5 0 0 1 8.75 9.25Z'
const LANTERN = 'M10.25 6.5H13.75V9.25H10.25Z'
const CAP = 'M9.75 6.5A2.25 2.25 0 0 1 14.25 6.5Z'
const GROUND = 'M5.5 19.25H18.5'
const RAYS = 'M8.4 6.6L5.9 5.6M8.4 8.9L5.9 9.9M15.6 6.6L18.1 5.6M15.6 8.9L18.1 9.9'

export default function render() {
  const out = base(TOWER + DECK + LANTERN + CAP, GROUND + RAYS, 10.25, 19.25)
  out.push(ink(GROUND))
  // rays (S): short accent strokes out of the lantern
  out.push(...acc(RAYS, 'wm-s', 1))
  out.push(...mass(TOWER))
  out.push(...accMass(BANDS, null, 0.8))
  out.push(P(DOOR, { fill: col('shadow') }))
  out.push(ink(TOWER))
  // lantern room: lit glass in the accent glow, a dark cap and deck
  out.push(P(LANTERN, { fill: col('shine') }))
  out.push(P(LANTERN, { fill: col('accent'), 'fill-opacity': 0.3 }))
  out.push(ink(LANTERN, null, 0.9))
  out.push(P('M12 6.5V9.25', { stroke: col('shadow'), 'stroke-width': 0.6 }))
  out.push(P(CAP, { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': 0.6 }))
  out.push(P('M12 4.25V3.6', { stroke: col('shadow'), 'stroke-width': 0.8 }))
  out.push(P(DECK, { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': 0.4 }))
  out.push(shine('M10.25 11.5L9.95 13.4', 0.5))
  return out
}
