// forge/hand/suite/dices.mjs — a pair of 3D dice tumbling: a big blue die in front showing its top (one pip), left
// (two) and right (three) faces, and a smaller violet die tilted behind it with pips on its top and side; the generated
// drawing was two flat squares with tiny pips, the back one blank.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'dices'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]

const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`

// an isometric cube as a regular hexagon of radius r around (cx, cy), turned by rot degrees.
// corners: 0 top, 1 upper right, 2 lower right, 3 bottom, 4 lower left, 5 upper left; c = the near corner (centre)
const cube = (cx, cy, r, rot) => {
  const V = [0, 1, 2, 3, 4, 5].map(k => {
    const a = ((-90 + 60 * k + rot) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  })
  return { V, c: [cx, cy], k: 0.16 * r }
}
// the rounded hexagon outline; each corner rounded by a quadratic whose control is the corner
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const hexD = ({ V, k }, dy = 0) => {
  const t = k / Math.hypot(V[1][0] - V[0][0], V[1][1] - V[0][1])
  return V.map((v, i) => {
    const a = lerp(v, V[(i + 5) % 6], t), b = lerp(v, V[(i + 1) % 6], t)
    return `${i ? 'L' : 'M'}${P(a[0], a[1] + dy)}Q${P(v[0], v[1] + dy)} ${P(b[0], b[1] + dy)}`
  }).join('') + 'Z'
}
// one face (corners i, i+1, i+2 of the hexagon plus the centre); the shared outer corners take half the rounding arc
const faceD = ({ V, c, k }, i) => {
  const t = k / Math.hypot(V[1][0] - V[0][0], V[1][1] - V[0][1])
  const A = V[i % 6], B = V[(i + 1) % 6], C = V[(i + 2) % 6]
  const half = (v, prev, next, first) => {
    // split the corner arc at its midpoint (which lies on the face divider)
    const a = lerp(v, prev, t), b = lerp(v, next, t), m = [(a[0] + 2 * v[0] + b[0]) / 4, (a[1] + 2 * v[1] + b[1]) / 4]
    return first ? { from: m, ctl: lerp(v, b, 0.5), to: b } : { from: a, ctl: lerp(a, v, 0.5), to: m }
  }
  const s = half(A, V[(i + 5) % 6], B, true), e = half(C, B, V[(i + 3) % 6], false)
  const b0 = lerp(B, A, t), b1 = lerp(B, C, t)
  return `M${P(...c)}L${P(...s.from)}Q${P(...s.ctl)} ${P(...s.to)}L${P(...b0)}Q${P(...B)} ${P(...b1)}L${P(...e.from)}Q${P(...e.ctl)} ${P(...e.to)}Z`
}
// pips on a face: the face is the parallelogram centre -> corner i -> i+1 -> i+2; (u, v) in 0..1 across it.
// A circle mapped through the face's affine frame is an ellipse; cubic arcs stay exact under affine maps.
const pips = ({ V, c }, i, list, rad) => {
  const O = c, U = [V[i % 6][0] - O[0], V[i % 6][1] - O[1]], W = [V[(i + 2) % 6][0] - O[0], V[(i + 2) % 6][1] - O[1]]
  const map = (u, v) => [O[0] + U[0] * u + W[0] * v, O[1] + U[1] * u + W[1] * v]
  const K = 0.5523 * rad
  return list.map(([u, v]) => {
    const q = (du, dv) => map(u + du, v + dv)
    const p0 = q(rad, 0), p1 = q(0, rad), p2 = q(-rad, 0), p3 = q(0, -rad)
    return `M${P(...p0)}C${P(...q(rad, K))} ${P(...q(K, rad))} ${P(...p1)}C${P(...q(-K, rad))} ${P(...q(-rad, K))} ${P(...p2)}` +
      `C${P(...q(-rad, -K))} ${P(...q(-K, -rad))} ${P(...p3)}C${P(...q(K, -rad))} ${P(...q(rad, -K))} ${P(...p0)}Z`
  }).join('')
}

const FRONT = cube(9, 14.75, 7.25, 0)
const BACK = cube(16.25, 8.25, 5.5, 14)
// face index: 5 = top (UL, T, UR), 1 = right (UR, LR, B), 3 = left (B, LL, UL)
const ONE = [[0.5, 0.5]], TWO = [[0.27, 0.73], [0.73, 0.27]], THREE = [[0.22, 0.78], [0.5, 0.5], [0.78, 0.22]]
const FOUR = [[0.27, 0.27], [0.27, 0.73], [0.73, 0.27], [0.73, 0.73]]

export default function render() {
  return [
    ['defs', {}, [
      lin(0, 0, -40, 0, 80, [stop(0, 'c1'), stop(1, 'shadow')]),
      lin(1, 0, -40, 0, 80, [stop(0, 'c2'), stop(1, 'shadow')]),
      lin(2, 2, 7.5, 16, 22, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)]),
    ]],
    // back die (violet), tilted
    ['path', { d: hexD(BACK, 0.6), fill: url(1), class: 'wm-a' }],
    ['path', { d: hexD(BACK), fill: col('c2'), class: 'wm-a' }],
    ['path', { d: faceD(BACK, 5), fill: col('shine'), 'fill-opacity': 0.28, class: 'wm-a' }],
    ['path', { d: faceD(BACK, 1), fill: col('shadow'), 'fill-opacity': 0.25, class: 'wm-a' }],
    ['path', { d: pips(BACK, 5, TWO, 0.16) + pips(BACK, 1, FOUR, 0.13), fill: col('edge'), class: 'wm-a' }],
    // front die (blue): lit top, mid left, shaded right
    ['path', { d: hexD(FRONT, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: hexD(FRONT), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: hexD(FRONT), fill: url(2), class: 'wm-k' }],
    ['path', { d: faceD(FRONT, 5), fill: col('c4'), class: 'wm-k' }],
    ['path', { d: faceD(FRONT, 5), fill: col('shine'), 'fill-opacity': 0.15, class: 'wm-k' }],
    ['path', { d: faceD(FRONT, 1), fill: col('shadow'), 'fill-opacity': 0.22, class: 'wm-k' }],
    ['path', { d: pips(FRONT, 5, ONE, 0.17) + pips(FRONT, 1, THREE, 0.13) + pips(FRONT, 3, TWO, 0.14), fill: col('edge'), class: 'wm-k' }],
  ]
}
