// forge/hand/sticker/square-dashed.mjs — a die-cut dashed selection box: a pink-tinted rounded square with bold ink corner brackets and side dashes, the sibling of square; replaces the generated drawing, loose pink beads around an empty white square with no ink.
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

const L = 3.9, T = 3.8, Rr = 19.6, B = 19.5, r = 3
// corner brackets (arc plus a short straight each way) and one dash centred on every side
const k = 1.4
const CORNERS = [
  `M${L} ${T + r + k}L${L} ${T + r}A${r} ${r} 0 0 1 ${L + r} ${T}L${L + r + k} ${T}`,
  `M${Rr - r - k} ${T}L${Rr - r} ${T}A${r} ${r} 0 0 1 ${Rr} ${T + r}L${Rr} ${T + r + k}`,
  `M${Rr} ${B - r - k}L${Rr} ${B - r}A${r} ${r} 0 0 1 ${Rr - r} ${B}L${Rr - r - k} ${B}`,
  `M${L + r + k} ${B}L${L + r} ${B}A${r} ${r} 0 0 1 ${L} ${B - r}L${L} ${B - r - k}`,
].join('')
const mx = (L + Rr) / 2, my = (T + B) / 2, h = 1.75
const SIDES = `M${f(mx - h)} ${T}L${f(mx + h)} ${T}M${Rr} ${f(my - h)}L${Rr} ${f(my + h)}M${f(mx + h)} ${B}L${f(mx - h)} ${B}M${L} ${f(my + h)}L${L} ${f(my - h)}`
const BOX = `M${L + r} ${T}L${Rr - r} ${T}A${r} ${r} 0 0 1 ${Rr} ${T + r}L${Rr} ${B - r}A${r} ${r} 0 0 1 ${Rr - r} ${B}L${L + r} ${B}A${r} ${r} 0 0 1 ${L} ${B - r}L${L} ${T + r}A${r} ${r} 0 0 1 ${L + r} ${T}Z`

export default function render() {
  return [
    ...paper(BOX),
    ['path', { d: BOX, fill: VAR('bubblegum'), 'fill-opacity': 0.4 }],
    ['path', { d: tf(BOX, 0, 0, 0.66, mx, my), fill: VAR('bubblegum'), 'fill-opacity': 0.3 }],
    ['path', { d: CORNERS + SIDES, stroke: INK, 'stroke-width': 1.9 }],
    ['path', { d: 'M6.6 9.4L6.6 8.2Q6.6 6.5 8.3 6.5L9.4 6.5', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.95, class: 'wm-shine' }],
    ['path', { d: sparkleD(21.85, 1.85, 1.45), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
