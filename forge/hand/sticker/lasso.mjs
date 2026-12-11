// forge/hand/sticker/lasso.mjs — a die-cut cowboy lasso: a tan rope tube with ink twist marks, a wide noose loop closed by a knot and a tail that dangles down to a frayed end; replaces the generated drawing, a loose pink loop with a tiny arrowhead that read as a ribbon or a speech bubble.
import { sparkleD, heartD, starD } from '../../styles/_sticker-path.mjs'
import { VAR, EDGE, INK, SHINE, SHADOW } from '../../styles/_sticker-tune.mjs'

const f = v => +(+v).toFixed(2)
// move and scale an absolute path (M L C Q A Z) about (cx, cy)
function tf(d, dx = 0, dy = 0, s = 1, cx = 12, cy = 12) {
  const X = v => f(cx + (v - cx) * s + dx), Y = v => f(cy + (v - cy) * s + dy)
  return d.replace(/([MLCQAZ])([^MLCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(f(n[i] * s), f(n[i + 1] * s), n[i + 2], n[i + 3], n[i + 4], X(n[i + 5]), Y(n[i + 6]))
    else for (let i = 0; i < n.length; i += 2) o.push(X(n[i]), Y(n[i + 1]))
    return c + o.join(' ')
  })
}
const circ = (cx, cy, r) => {
  const R = f(r), P = (x, y) => `${f(x)} ${f(y)}`
  return `M${P(cx - r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy - r)}A${R} ${R} 0 0 1 ${P(cx + r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy + r)}A${R} ${R} 0 0 1 ${P(cx - r, cy)}Z`
}
// the die-cut: soft offset shadow, the currentColor hairline, the paper. `shut` is filled, `open` are [d, extra width] strokes
function paper(shut, open = []) {
  const out = []
  const layer = (dx, dy, paint, w, attrs) => {
    if (shut) out.push(['path', { d: tf(shut, dx, dy), fill: paint, stroke: paint, 'stroke-width': w, ...attrs }])
    for (const [d, x] of open) out.push(['path', { d: tf(d, dx, dy), stroke: paint, 'stroke-width': f(w + x), ...attrs }])
  }
  layer(0.55, 0.8, SHADOW, 4.4, { opacity: 0.22, class: 'wm-shadow' })
  layer(0, 0, 'currentColor', 5.04, { opacity: 0.3 })
  layer(0, 0, EDGE, 4.4, {})
  return out
}
// a candy tube: ink outline under a colour core
const tube = (d, fill, core = 2, attrs = {}) => [
  ['path', { d, stroke: INK, 'stroke-width': f(core + 1.1), ...attrs }],
  ['path', { d, stroke: fill, 'stroke-width': core, ...attrs }],
]
const W = 1.5

const ROPE = 'var(--with-sticker-c1, #E9B562)'
const KNOT = 'var(--with-sticker-c2, #C98A3E)'

const C = [11.7, 8.3], RX = 7.4, RY = 4.5
const LOOP = `M${f(C[0] - RX)} ${C[1]}A${RX} ${RY} 0 0 1 ${f(C[0] + RX)} ${C[1]}A${RX} ${RY} 0 0 1 ${f(C[0] - RX)} ${C[1]}Z`
// the knot sits on the loop at 60 degrees, the tail leaves it and swings down
const K = [f(C[0] + RX * Math.cos(1.05)), f(C[1] + RY * Math.sin(1.05))]
const TAIL = [[K[0], K[1]], [K[0] + 0.3, 15.6], [11.4, 15.4], [9.4, 16.4], [7.4, 17.4], [6.8, 18.8], [7.4, 20.1]]
const TAIL_D = `M${TAIL[0].join(' ')}C${TAIL.slice(1, 4).map(p => p.join(' ')).join(' ')}C${TAIL.slice(4).map(p => p.join(' ')).join(' ')}`
// twist marks: short ink ticks across the rope, leaning with the lay
function tick(p, t) {
  const l = Math.hypot(t[0], t[1]), u = [t[0] / l, t[1] / l], n = [-u[1], u[0]]
  const d = [n[0] * 0.8 + u[0] * 0.55, n[1] * 0.8 + u[1] * 0.55]
  return `M${f(p[0] - d[0])} ${f(p[1] - d[1])}L${f(p[0] + d[0])} ${f(p[1] + d[1])}`
}
let TICKS = ''
for (let i = 0; i < 11; i++) {
  const a = 1.5 + i * 2 * Math.PI / 11
  if (Math.abs(((a - 1.05 + Math.PI) % (2 * Math.PI)) - Math.PI) < 0.35) continue
  TICKS += tick([C[0] + RX * Math.cos(a), C[1] + RY * Math.sin(a)], [-RX * Math.sin(a), RY * Math.cos(a)])
}
const bez = (P, t) => { const m = 1 - t; return [0, 1].map(i => m * m * m * P[0][i] + 3 * m * m * t * P[1][i] + 3 * m * t * t * P[2][i] + t * t * t * P[3][i]) }
const dbez = (P, t) => { const m = 1 - t; return [0, 1].map(i => 3 * m * m * (P[1][i] - P[0][i]) + 6 * m * t * (P[2][i] - P[1][i]) + 3 * t * t * (P[3][i] - P[2][i])) }
for (const [seg, ts] of [[TAIL.slice(0, 4), [0.35, 0.62, 0.88]], [TAIL.slice(3), [0.3, 0.62]]]) for (const t of ts) TICKS += tick(bez(seg, t), dbez(seg, t))
const KNOT_D = `M${f(K[0] - 1.25)} ${f(K[1] - 1)}L${f(K[0] + 1.25)} ${f(K[1] - 1)}Q${f(K[0] + 1.6)} ${f(K[1] - 1)} ${f(K[0] + 1.6)} ${f(K[1] - 0.6)}L${f(K[0] + 1.6)} ${f(K[1] + 0.9)}Q${f(K[0] + 1.6)} ${f(K[1] + 1.3)} ${f(K[0] + 1.25)} ${f(K[1] + 1.3)}L${f(K[0] - 1.25)} ${f(K[1] + 1.3)}Q${f(K[0] - 1.6)} ${f(K[1] + 1.3)} ${f(K[0] - 1.6)} ${f(K[1] + 0.9)}L${f(K[0] - 1.6)} ${f(K[1] - 0.6)}Q${f(K[0] - 1.6)} ${f(K[1] - 1)} ${f(K[0] - 1.25)} ${f(K[1] - 1)}Z`
const FRAY = 'M7.4 20.1L6.6 21.3M7.4 20.1L7.6 21.5M7.4 20.1L8.5 21'

// the art set a little smaller and lower so the paper stays inside the box
const Z = d => tf(d, 0.1, 0.75, 0.86, 12, 12)

export default function render() {
  return [
    ...paper(Z(KNOT_D), [[Z(LOOP), 2.2], [Z(TAIL_D), 2.2], [Z(FRAY), 0.4]]),
    ['path', { d: Z(FRAY), stroke: INK, 'stroke-width': 1 }],
    ...tube(Z(TAIL_D), ROPE, 2.1),
    ...tube(Z(LOOP), ROPE, 2.1),
    ['path', { d: Z(TICKS), stroke: INK, 'stroke-width': 0.65, 'stroke-opacity': 0.6 }],
    ['path', { d: Z(`M${f(C[0] - 5.6)} ${f(C[1] - 2.2)}Q${f(C[0] - 3.6)} ${f(C[1] - 3.9)} ${f(C[0] - 1)} ${f(C[1] - 4.3)}`), stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: Z(KNOT_D), fill: KNOT, stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: Z(`M${f(K[0] - 0.7)} ${f(K[1] - 0.3)}L${f(K[0] + 0.7)} ${f(K[1] - 0.3)}M${f(K[0] - 0.7)} ${f(K[1] + 0.6)}L${f(K[0] + 0.7)} ${f(K[1] + 0.6)}`), stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.7 }],
    ['path', { d: sparkleD(21.6, 2.4, 1.4), fill: VAR('bubblegum'), class: 'wm-deco' }],
    ['path', { d: sparkleD(20.4, 20.2, 1), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
