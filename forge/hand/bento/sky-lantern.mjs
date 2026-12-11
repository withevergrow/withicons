// forge/hand/bento/sky-lantern.mjs — a sky lantern: a tall rounded paper lantern tapering to a small open base, two soft
// paper ribs, and a flame disc glowing in the open base (a warm radial glow on the paper), with no tassels or frame.
import { squircle, col, T } from '../../styles/_bento-core.mjs'
import { mapPath } from '../../styles/_bento-path.mjs'

const NAME = 'sky-lantern'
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
const BODY = 'M12 2.5C16.25 2.5 18.5 3.5 18.5 6.5C18.5 10.25 17.25 13.75 16 17C15.8 17.6 15.3 18 14.6 18H9.4C8.7 18 8.2 17.6 8 17C6.75 13.75 5.5 10.25 5.5 6.5C5.5 3.5 7.75 2.5 12 2.5Z'
const RIBS = 'M9.5 2.9C8.9 7.75 9.25 13 10.25 18M14.5 2.9C15.1 7.75 14.75 13 13.75 18'
const RIM = 'M9 18.25H15'
const WIRES = 'M9.25 18.25L12 20.25L14.75 18.25'
const DISC = O(12, 20.25, 1.5)
const HALO = O(12, 20.25, 2.75)
const rad = ['radialGradient', { id: id(3), cx: 12, cy: Y(18), r: 6, gradientUnits: 'userSpaceOnUse' }, [stop(0, 'accent', 0.5), stop(1, 'accent', 0)]]

export default function render() {
  const out = base(BODY + DISC, RIM + WIRES, 2.5, 18, [rad])
  out.push(...mass(M(BODY)))
  out.push(P(M(BODY), { fill: url(3) }))
  out.push(P(M(RIBS), { stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.6 }))
  out.push(P(M('M7.1 5.5C6.9 6.5 6.9 7.75 7 9'), { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.55, class: 'wm-shine' }))
  out.push(P(M(BODY + RIM), { stroke: col('shadow'), 'stroke-width': T.SW }))
  // the burner: a glowing flame disc hung in the opening on two wires
  out.push(P(M(HALO), { fill: col('accent'), 'fill-opacity': 0.25, class: 'wm-a' }))
  out.push(P(M(WIRES), { stroke: col('shadow'), 'stroke-width': 0.55 }))
  out.push(P(M(DISC), { fill: col('ink'), class: 'wm-a' }))
  out.push(P(M(DISC), { fill: col('accent'), 'fill-opacity': 0.9, class: 'wm-a' }))
  out.push(P(M(O(11.6, 19.85, 0.5)), { fill: col('shine'), 'fill-opacity': 0.9, class: 'wm-a' }))
  return out
}
