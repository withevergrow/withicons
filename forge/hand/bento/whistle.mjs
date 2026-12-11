// forge/hand/bento/whistle.mjs — a referee whistle in side view: a round barrel with its pea window, a flat squared mouthpiece running right, a dark sound slot on top and a lanyard ring at the back, so it reads as a whistle rather than a key or camera.
const NAME = 'whistle'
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
// barrel centre (9.5, 13.25) r 4.75; mouthpiece from the barrel top (y 8.5) to x 20, rejoining the barrel at y 11.75
const BODY = 'M9.5 8.5H19.25A.75 .75 0 0 1 20 9.25V11A.75 .75 0 0 1 19.25 11.75H14.01A4.75 4.75 0 1 1 9.5 8.5Z'
const MOUTH = 'M16.75 8.5V11.75'
const SLOT = 'M12.25 8.5H14.75V9.35A.5 .5 0 0 1 14.25 9.85H12.75A.5 .5 0 0 1 12.25 9.35Z'
const PEA = O(9.5, 13.25, 1.7)
const RING = O(6, 8.5, 1.45)

export default function render() {
  const out = base(BODY, RING, 8.5, 18)
  // the lanyard ring (A) behind the barrel
  out.push(...tone(RING, 'wm-a', 1))
  // the body: the house mass, the mouthpiece a touch deeper
  out.push(...mass(BODY))
  out.push(P('M16.75 8.5H19.25A.75 .75 0 0 1 20 9.25V11A.75 .75 0 0 1 19.25 11.75H16.75Z', { fill: col('c1'), 'fill-opacity': 0.35 }))
  out.push(P(SLOT, { fill: col('shadow') }))
  out.push(ink(MOUTH, null, 0.7))
  out.push(ink(BODY))
  // the pea window: a lit pane with an accent pea inside
  out.push(P(PEA, { fill: col('shine'), 'fill-opacity': 0.9 }))
  out.push(ink(PEA, null, 0.9))
  out.push(...accMass(O(9.85, 13.6, 0.65)))
  out.push(shine('M6.3 11.1C6.75 10.3 7.4 9.75 8.15 9.45'))
  return out
}
