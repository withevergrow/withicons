// forge/hand/bento/fishing-rod.mjs — a fishing rod bent under its own tip: a thick tapering rod with a toned cork grip and a big reel at the butt, the line dropping from the tip through an accent bobber to a J hook.
const NAME = 'fishing-rod'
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
const ROD = 'M6.25 18.25Q11.25 8.75 18.75 5.5'
const GRIP = 'M5.4 19.75L7.4 16.15'
const REEL = O(9.9, 17.6, 1.9)
const REEL_ARM = 'M8.1 16.2L8.9 16.75'
const LINE = 'M18.75 5.5V10.4M18.75 13.6V15.5'
const HOOK = 'M18.75 15.5V17A1.5 1.5 0 0 1 15.75 17V16.25L16.75 17'
const BOB = O(18.75, 12, 1.6)
const BOB_TOP = 'M17.15 12A1.6 1.6 0 0 1 20.35 12Z'

export default function render() {
  const out = base(REEL + BOB, ROD + GRIP + LINE + HOOK, 10, 19)
  // the line, bobber and hook (A): the part that bobs
  out.push(P(LINE, { stroke: col('shadow'), 'stroke-width': 0.6, class: 'wm-a' }))
  out.push(ink(HOOK, 'wm-a', 0.9))
  out.push(P(BOB, { fill: col('shine'), class: 'wm-a' }))
  out.push(...accMass(BOB_TOP, 'wm-a'))
  out.push(P(BOB, { stroke: col('shadow'), 'stroke-width': 0.8, class: 'wm-a' }))
  // the rod: a deep thick line, the grip a toned bar
  out.push(ink(ROD, null, 1.4))
  out.push(P(GRIP, { stroke: col('shadow'), 'stroke-width': 2.4 }))
  out.push(P(GRIP, { stroke: col('c1'), 'stroke-opacity': 0.55, 'stroke-width': 1.3 }))
  // the reel
  out.push(ink(REEL_ARM))
  out.push(...mass(REEL, 'c1', 0.45))
  out.push(ink(REEL))
  out.push(P(O(9.9, 17.6, 0.6), { fill: col('shadow') }))
  return out
}
