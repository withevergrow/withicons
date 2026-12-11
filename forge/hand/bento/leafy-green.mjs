// forge/hand/bento/leafy-green.mjs — a lettuce leaf: a broad leaf on the diagonal with a ruffled, scalloped edge, a pale midrib with paired veins, and a short curved stem at the lower left.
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

const NAME = 'leafy-green', SC = 0.6, DY = 0

// local frame: u along the leaf from its base (u 0 at 6.25,17.75) toward the tip (upper right), v across it
const B = [6.25, 17.75], D = [Math.SQRT1_2, -Math.SQRT1_2], Nn = [-D[1], D[0]]
const W = (u, v) => [B[0] + D[0] * u + Nn[0] * v, B[1] + D[1] * u + Nn[1] * v]
const LEN = 15.5
// half width: full by the middle, rounded at the tip, pinched at the base
const hw = u => 6.1 * Math.pow(Math.sin(Math.PI * Math.min(1, u / LEN) * 0.92 + 0.06), 0.75)
const pt = (u, s) => W(u, s * hw(u))
const f = p => `${r2(p[0])} ${r2(p[1])}`
// the scalloped outline: cusps along the edge, each scallop a quadratic bump pushed outward
function ruffle() {
  const n = 7, us = Array.from({ length: n + 1 }, (_, i) => LEN * (i / n) ** 0.9)
  const side = s => us.slice(0, -1).map((u, i) => {
    const u1 = us[i + 1], m = (u + u1) / 2
    return `Q${f(W(m, s * (hw(m) + 1.05)))} ${f(pt(u1, s))}`
  })
  const L = side(1), R = side(-1)
  // the tip: one scallop across the end
  const tipA = pt(LEN, 1), tipB = pt(LEN, -1)
  const tip = `Q${f(W(LEN + 2.1, 0))} ${f(tipB)}`
  // right side runs back from the tip to the base
  const back = us.slice(1).map((u, i) => i).reverse().map(i => {
    const u0 = us[i], u1 = us[i + 1], m = (u0 + u1) / 2
    return `Q${f(W(m, -(hw(m) + 1.05)))} ${f(pt(u0, -1))}`
  })
  void R; void tipA
  return `M${f(pt(0, 1))}${L.join('')}${tip}${back.join('')}Z`
}
const LEAF = ruffle()
const RIB = `M${f(W(-0.5, 0))}L${f(W(LEN - 1.5, 0))}`
const VEINS = [3.5, 7, 10.5].map(u => `M${f(W(u, 0))}L${f(W(u + 2.8, 3.3))}M${f(W(u, 0))}L${f(W(u + 2.8, -3.3))}`).join('')
const STEM = `M${f(W(0.5, 0))}C${f(W(-1.5, 0.2))} ${f(W(-2.6, 1.6))} 3 21`

export default function render() {
  const out = base(LEAF, STEM)
  out.push(ink(STEM, null, 1.4))
  out.push(...mass(LEAF, ['c1', 0.55]))
  out.push(P(M(VEINS), { stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.5 }))
  out.push(P(M(RIB), { stroke: col('shine'), 'stroke-opacity': 0.9, 'stroke-width': 0.85 }))
  out.push(ink(LEAF))
  return out
}
