// forge/hand/sticker/circle-dashed.mjs — a die-cut dashed circle: a sky-tinted disc ringed by eight bold ink dashes, the sibling of circle and circle-dot; replaces the generated drawing, a ring of loose orange pills around an empty white void with no ink.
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

const C = [11.75, 11.65], R = 8
const arc = (a0, a1) => {
  const p = a => [f(C[0] + R * Math.cos(a)), f(C[1] + R * Math.sin(a))]
  const [x0, y0] = p(a0), [x1, y1] = p(a1)
  return `M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}`
}
const N = 8, STEP = 2 * Math.PI / N, DASH = STEP * 0.62
let DASHES = ''
for (let i = 0; i < N; i++) {
  const m = -Math.PI / 2 + STEP / 2 + i * STEP
  DASHES += arc(m - DASH / 2, m + DASH / 2)
}

export default function render() {
  return [
    ...paper(circ(C[0], C[1], R)),
    ['path', { d: circ(C[0], C[1], R), fill: VAR('sky'), 'fill-opacity': 0.4 }],
    ['path', { d: circ(C[0], C[1], R - 2.6), fill: VAR('sky'), 'fill-opacity': 0.35 }],
    ['path', { d: DASHES, stroke: INK, 'stroke-width': 1.9 }],
    ['path', { d: 'M7.3 9.6Q8 7.8 9.7 7.1', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.95, class: 'wm-shine' }],
    ['path', { d: sparkleD(21.6, 2.2, 1.5), fill: VAR('grape'), class: 'wm-deco' }],
  ]
}
