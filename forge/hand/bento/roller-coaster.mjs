// forge/hand/bento/roller-coaster.mjs — a roller-coaster: one continuous rail that climbs a tall hill, drops into a dip and rises again, standing on a lattice of posts and cross braces over the ground, with an accent car riding on the rail at the crest.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const r2 = v => +v.toFixed(2)
const M = (d, dy = 0) => mapPath(d, SC, [12, 12], 0, T.CY - 12 + DY + dy)
const Y = y => r2(T.CY + DY + (y - 12) * SC)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const O = (x, y, r) => `M${r2(x - r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x + r)} ${r2(y)}A${r} ${r} 0 1 0 ${r2(x - r)} ${r2(y)}Z`
const P = (d, a) => ['path', { d, ...a }]
const C = cls => (cls ? { class: cls } : {})

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2: y0 -> y1)
function base(fillSil, lineSil, y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 == null ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    if (fillSil) out.push(P(M(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    if (lineSil) out.push(P(M(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}
// a mass: the shine ground, then a role at an opacity over it ('grad': the house c1 gradient)
const mass = (d, fill, cls) => [P(M(d), { fill: col('shine'), ...C(cls) }),
  P(M(d), fill === 'grad' ? { fill: url(2), ...C(cls) } : { fill: col(fill[0]), 'fill-opacity': fill[1], ...C(cls) })]
// the deep outline (house weight unless given)
const ink = (d, cls, w = T.SW) => P(M(d), { stroke: col('shadow'), 'stroke-width': w, ...C(cls) })
// an A/S line: its colour over a dark underline, as the generated strokes
const tone = (d, cls, role = 'c1', w = T.SW) => [P(M(d), { stroke: col(role === 'accent' ? 'ink' : 'shadow'), 'stroke-width': w, ...C(cls) }),
  P(M(d), { stroke: col(role), 'stroke-opacity': role === 'accent' ? 0.8 : 0.72, 'stroke-width': w, ...C(cls) })]

const NAME = 'roller-coaster', SC = 0.6, DY = 0

// the track as one cubic chain, sampled so the posts land exactly on it
const TR = [2, 17.5, 4.5, 17.5, 6, 6.5, 10, 6.5, 14, 6.5, 13.5, 14, 17, 14, 19.5, 14, 20, 10.5, 22, 10.5]
const TRACK = `M${TR[0]} ${TR[1]}C${TR.slice(2, 8).join(' ')}C${TR.slice(8, 14).join(' ')}C${TR.slice(14, 20).join(' ')}`
function at(x) {
  // y of the track at x (bisection on each monotone-x segment)
  for (let i = 0; i + 7 < TR.length; i += 6) {
    const [x0, y0, a, b, e, f, x1, y1] = TR.slice(i, i + 8)
    if (x < x0 || x > x1) continue
    let lo = 0, hi = 1
    const bx = t => (1 - t) ** 3 * x0 + 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * e + t ** 3 * x1
    for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (bx(m) < x) lo = m; else hi = m }
    const t = lo
    return (1 - t) ** 3 * y0 + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * f + t ** 3 * y1
  }
  return 20
}
const G = 20.75
const POSTS = [5.5, 10, 14.5, 19].map(x => `M${x} ${r2(at(x) + 1)}V${G}`).join('')
// cross braces between neighbouring posts, under the track
const BRACE = `M5.5 ${G}L10 ${r2(at(10) + 4)}M10 ${G}L14.5 ${r2(at(14.5) + 1.75)}M14.5 ${G}L19 ${r2(at(19) + 1.75)}`
const GROUND = `M2.5 ${G}H21.5`
// the car on the crest: a rounded tub whose wheels sit on the rail at the hill's top
let CX = 2, CY = 20
for (let x = 4; x <= 12; x += 0.05) { const y = at(x); if (y < CY) { CX = x; CY = y } }
CX = Math.round(CX * 4) / 4; CY = Math.round(CY * 4) / 4
const CAR = `M${CX - 2.5} ${CY - 4.25}H${CX + 2.5}C${CX + 3.05} ${CY - 4.25} ${CX + 3.35} ${CY - 3.85} ${CX + 3.25} ${CY - 3.35}L${CX + 2.85} ${CY - 1.6}H${CX - 2.85}L${CX - 3.25} ${CY - 3.35}C${CX - 3.35} ${CY - 3.85} ${CX - 3.05} ${CY - 4.25} ${CX - 2.5} ${CY - 4.25}Z`
const CW = O(CX - 1.4, CY - 1.1, 0.75) + O(CX + 1.4, CY - 1.1, 0.75)

export default function render() {
  const out = base(CAR, TRACK + POSTS + BRACE + GROUND)
  out.push(P(M(BRACE), { stroke: col('c1'), 'stroke-opacity': 0.45, 'stroke-width': 0.5 }))
  out.push(P(M(POSTS), { stroke: col('c1'), 'stroke-opacity': 0.75, 'stroke-width': 0.75 }))
  out.push(P(M(GROUND), { stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 0.8 }))
  out.push(ink(TRACK, null, 1.35))
  out.push(P(M(CAR), { fill: col('ink'), class: 'wm-s' }))
  out.push(P(M(CAR), { fill: col('accent'), 'fill-opacity': 0.85, class: 'wm-s' }))
  out.push(P(M(CAR), { stroke: col('ink'), 'stroke-width': 0.8, class: 'wm-s' }))
  out.push(P(M(CW), { fill: col('ink'), class: 'wm-s' }))
  return out
}
