// forge/hand/bento/cable-car.mjs — an aerial cable car: a full-width diagonal cable with a two-wheel pulley trolley, a hanger bar dropping to a rounded cabin with a wide window band and an accent waist stripe.
const NAME = 'cable-car'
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
const CABLE = 'M3.5 8.5L20.5 5.5'
// the trolley rides the cable at x 12 (cable y 6.97 there): two pulley wheels under a small carriage plate
const yC = x => r2(8.5 - (x - 3.5) * 3 / 17)
const W1 = O(10.4, yC(10.4), 0.95), W2 = O(13.6, yC(13.6), 0.95)
const TROLLEY = `M9.6 ${r2(yC(9.6) + 0.55)}L14.4 ${r2(yC(14.4) + 0.55)}L14.4 ${r2(yC(14.4) + 1.6)}A.6 .6 0 0 1 13.8 ${r2(yC(13.8) + 2.2)}L10.2 ${r2(yC(10.2) + 2.2)}A.6 .6 0 0 1 9.6 ${r2(yC(9.6) + 1.6)}Z`
const HANGER = `M12 ${r2(yC(12) + 2.1)}V9.5`
const CABIN = 'M8.4 9.5H15.6C16.6 9.5 17.15 10.05 17.25 11L17.85 17.25C17.95 18.3 17.35 19 16.3 19H7.7C6.65 19 6.05 18.3 6.15 17.25L6.75 11C6.85 10.05 7.4 9.5 8.4 9.5Z'
const WIN = 'M7.95 11.5H11.4V14.5H7.7ZM12.6 11.5H16.05L16.3 14.5H12.6Z'
const STRIPE = 'M6.5 16.5H17.5'

export default function render() {
  const out = base(CABIN + TROLLEY, CABLE + HANGER, 9.5, 19)
  out.push(ink(CABLE, null, 0.9))
  out.push(ink(HANGER))
  out.push(...mass(TROLLEY, 'c1', 0.55))
  out.push(ink(TROLLEY, null, 0.8))
  for (const w of [W1, W2]) { out.push(P(w, { fill: col('shine') })); out.push(ink(w, null, 0.8)) }
  out.push(...mass(CABIN))
  out.push(P(WIN, { fill: col('shine'), 'fill-opacity': 0.9 }))
  out.push(ink(WIN, null, 0.8))
  out.push(...acc(STRIPE, null, 1))
  out.push(ink(CABIN))
  out.push(shine('M8.6 10.45H10.6', 0.55))
  return out
}
