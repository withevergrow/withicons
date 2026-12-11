// forge/hand/bento/rakhi.mjs — a rakhi seen flat: a round scalloped medallion with a jewel at its heart, the thread running
// out of it on a gentle slant and a fringed tassel hanging from each end, so it reads as a rakhi and not as a twig.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'rakhi'
const id = n => `wg-bento-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const M = (d, dy = 0) => mapPath(d, SC, [12, 12], 0, T.CY - 12 + dy)
const Y = y => +(T.CY + (y - 12) * SC).toFixed(2)
const r2 = v => +v.toFixed(2)
const stop = (offset, role, op = 1) => ['stop', op === 1 ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (i, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(i), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const TOP = 'M2.55 9.62C2.55 4.39 4.39 2.55 9.62 2.55H14.38C19.61 2.55 21.45 4.39 21.45 9.62'
const O = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 0 ${r2(x + r)} ${y}A${r} ${r} 0 1 0 ${r2(x - r)} ${y}Z`
const P = (d, a) => ['path', { d, ...a }]

// the house tile, the glyph's two-pass drop shadow (filled silhouette + open lines) and the mass gradient (2)
function base(fillSil, lineSil, y0, y1, extra = []) {
  const TILE = squircle(T.X0, T.Y0, T.X1, T.Y1)
  const out = [
    ['defs', {}, [
      lin(0, 0, T.Y0, 0, T.Y1, [stop(0, 'c1', 0), stop(1, 'c1', 0.17)]),
      lin(1, T.X0, 0, T.X1, 0, [stop(0, 'shine', 0), stop(0.3, 'shine', 0.95), stop(0.7, 'shine', 0.95), stop(1, 'shine', 0)]),
      ...(y0 == null ? [] : [lin(2, 0, Y(y0), 0, Y(y1), [stop(0, 'c1', 0.3), stop(1, 'c1', 0.58)])]),
      ...extra,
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
// a mass: the shine ground, then a role at an opacity over it (no role: the house c1 gradient)
const mass = (d, role, op, cls) => [P(d, { fill: col('shine'), class: cls }), P(d, role ? { fill: col(role), 'fill-opacity': op, class: cls } : { fill: url(2), class: cls })]

const SC = T.S
const scallop = (cx, cy, n, rn, ra, a0) => {
  const pt = k => { const a = (a0 + k * 360 / n) * Math.PI / 180; return `${r2(cx + rn * Math.cos(a))} ${r2(cy + rn * Math.sin(a))}` }
  let d = `M${pt(0)}`
  for (let k = 1; k <= n; k++) d += `A${ra} ${ra} 0 1 1 ${pt(k)}`
  return d + 'Z'
}
const MEDAL = scallop(12, 11.5, 6, 3.25, 1.9, -120)
const DISC = O(12, 11.5, 2)
const JEWEL = O(12, 11.5, 1.15)
const THREAD = 'M7 14C5.75 14.75 4.5 15.1 3 15.25M17 9C18.25 8.25 19.5 7.9 21 7.75'
const CORDS = ''
const TASSELS = 'M3 15.5L4.25 19.25H1.75Z' + 'M21 8L22.25 11.75H19.75Z'
const FRINGE = 'M2.25 19.25V20.4M3 19.25V20.9M3.75 19.25V20.4M20.25 11.75V12.9M21 11.75V13.4M21.75 11.75V12.9'

export default function render() {
  const out = base(MEDAL + TASSELS, THREAD + CORDS + FRINGE, null)
  // the thread: a c2 cord inside a deep outline
  out.push(P(M(THREAD + CORDS), { stroke: col('shadow'), 'stroke-width': 1.6 }))
  out.push(P(M(THREAD + CORDS), { stroke: col('c2'), 'stroke-width': 0.6 }))
  out.push(...mass(M(TASSELS), 'c2', 0.8))
  out.push(P(M(TASSELS), { stroke: col('shadow'), 'stroke-width': 0.9 }))
  out.push(P(M(FRINGE), { stroke: col('shadow'), 'stroke-width': 0.55 }))
  // the medallion: c1 petals, a pale disc and the accent jewel
  out.push(...mass(M(MEDAL), 'c1', 0.45))
  out.push(P(M(MEDAL), { stroke: col('shadow'), 'stroke-width': 0.95 }))
  out.push(...mass(M(DISC), 'c2', 0.25))
  out.push(P(M(DISC), { stroke: col('shadow'), 'stroke-width': 0.7 }))
  out.push(P(M(JEWEL), { fill: col('ink'), class: 'wm-s' }))
  out.push(P(M(JEWEL), { fill: col('accent'), 'fill-opacity': 0.9, class: 'wm-s' }))
  out.push(P(M(O(11.6, 11.1, 0.4)), { fill: col('shine'), class: 'wm-s' }))
  return out
}
