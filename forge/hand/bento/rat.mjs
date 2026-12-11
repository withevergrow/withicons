// forge/hand/bento/rat.mjs — a side-view rat facing right on the house tile: an arched c1 body tapering to a pointed snout
// with an accent nose, a round ear standing up behind the head (pale, with a deeper inner), a dark eye, two stubby feet
// and a long thin tail curling out behind. The generated glyph broke the outline at a half-ring ear and had a pale eye.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'rat'
const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const SC = +(T.S * 1.06).toFixed(3)
const M = (d, dy = 0) => mapPath(d, SC, [12, 12.3], 0, T.CY - 12.3 + dy)
const Y = y => +(T.CY + (y - 12.3) * SC).toFixed(2)
const r2 = v => +v.toFixed(2)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const O = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 0 ${r2(x + r)} ${y}A${r} ${r} 0 1 0 ${r2(x - r)} ${y}Z`
const P = (d, a) => ['path', { d, ...a }]

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2)
function base(fillSil, lineSil, y0, y1) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)]),
    ]],
    P(TILE, { fill: col('tint'), class: 'wm-deco' }),
    P(TILE, { fill: url(0), stroke: col('c1'), 'stroke-opacity': 0.14, 'stroke-width': 0.35, class: 'wm-deco' }),
    P(TOP, { stroke: url(1), 'stroke-width': 0.5, class: 'wm-deco' }),
  ]
  for (const [dy, w, op] of [[0.55, 1.5, 0.07], [0.3, 0.45, 0.08]]) {
    out.push(P(M(fillSil, dy), { fill: col('shadow'), stroke: col('shadow'), 'stroke-width': T.SW + w, opacity: op, class: 'wm-shadow' }))
    out.push(P(M(lineSil, dy), { stroke: col('shadow'), 'stroke-width': T.SW + w, 'stroke-opacity': op, class: 'wm-shadow' }))
  }
  return out
}

const BODY = 'M9.5 18C6 18 4.5 15.75 4.5 13C4.5 9 7.5 6.25 11.75 6.25C14.75 6.25 16.75 8 18.25 10L21.6 14C22.05 14.85 21.4 15.9 20.25 16C18.75 16.1 17.75 18 15.75 18Z'
const EAR = O(15.25, 6.1, 2.4)
const EAR_IN = O(15.25, 5.9, 1.15)
const FEET = 'M10.75 17.5V19.4M15.5 17.5V19.4'
const TAIL = 'M5.6 16.4C3.1 16.9 2.1 18.7 2.9 19.9C3.6 20.9 5.6 21 7.6 20.5'

export default function render() {
  const out = base(BODY + EAR, TAIL + FEET, 6.25, 18)
  // tail and feet behind the body: a deep line and two deep stubs
  out.push(P(M(TAIL), { stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-k' }))
  out.push(P(M(FEET), { stroke: col('shadow'), 'stroke-width': 1.5, class: 'wm-k' }))
  // the ear: pale disc, deeper inner, outline
  out.push(P(M(EAR), { fill: col('shine'), class: 'wm-k' }))
  out.push(P(M(EAR), { fill: col('c1'), 'fill-opacity': 0.3, class: 'wm-k' }))
  out.push(P(M(EAR_IN), { fill: col('c1'), 'fill-opacity': 0.55, class: 'wm-k' }))
  out.push(P(M(EAR), { stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-k' }))
  // the body: house mass, a lit back, outline
  out.push(P(M(BODY), { fill: col('shine'), class: 'wm-k' }))
  out.push(P(M(BODY), { fill: url(2), class: 'wm-k' }))
  out.push(P(M('M7.1 10.9C8 9.1 9.6 8 11.6 7.75'), { stroke: col('shine'), 'stroke-opacity': 0.85, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(P(M(BODY), { stroke: col('shadow'), 'stroke-width': T.SW, class: 'wm-k' }))
  // eye and nose
  out.push(P(M(O(17.6, 11.75, 1.05)), { fill: col('shadow'), class: 'wm-k' }))
  out.push(P(M(O(17.25, 11.4, 0.35)), { fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-shine' }))
  out.push(P(M(O(21.2, 14.7, 0.9)), { fill: col('accent'), class: 'wm-k' }))
  return out
}
