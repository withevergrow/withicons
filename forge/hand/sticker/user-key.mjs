// forge/hand/sticker/user-key.mjs — a die-cut person-key sticker: a plain round head over rounded shoulders in grape on the left and a distinct lemon key (ring, shaft, two teeth) standing at the lower right; replaces the generated drawing, where the bust and a green key blob merged into one lump.
import { sparkleD, heartD } from '../../styles/_sticker-path.mjs'
import { VAR, EDGE, INK, SHINE, SHADOW } from '../../styles/_sticker-tune.mjs'

const f = v => +(+v).toFixed(2)
// move and scale an absolute path (M L H V C Q A Z) about (cx, cy)
function tf(d, dx = 0, dy = 0, s = 1, cx = 12, cy = 12) {
  const X = v => f(cx + (v - cx) * s + dx), Y = v => f(cy + (v - cy) * s + dy)
  return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'H') n.forEach(v => o.push(X(v)))
    else if (c === 'V') n.forEach(v => o.push(Y(v)))
    else if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(f(n[i] * s), f(n[i + 1] * s), n[i + 2], n[i + 3], n[i + 4], X(n[i + 5]), Y(n[i + 6]))
    else for (let i = 0; i < n.length; i += 2) o.push(X(n[i]), Y(n[i + 1]))
    return c + o.join(' ')
  })
}
const circ = (cx, cy, r) => {
  const R = f(r), P = (x, y) => `${f(x)} ${f(y)}`
  return `M${P(cx - r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy - r)}A${R} ${R} 0 0 1 ${P(cx + r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy + r)}A${R} ${R} 0 0 1 ${P(cx - r, cy)}Z`
}
// the die-cut: soft offset shadow, the currentColor hairline, the paper. `shut` is filled, `open` are [d, width] strokes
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
const R = (role, hex) => `var(--with-sticker-${role}, ${hex})`
const W = 1.5
const gloss = (d, attrs = {}) => ['path', { d, stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.92, class: 'wm-shine', ...attrs }]

const HEAD = circ(8.2, 7.4, 3.4)
const SH = 'M2.8 19.6V18A4.2 4.2 0 0 1 7 13.8H9.4A4.2 4.2 0 0 1 13.6 18V19.6Z'
const KEY = 'M18 14.4V21M18 18.4H19.9M18 20.6H19.6'
const RING = circ(18, 12.2, 2.2)
export default function render() {
  const body = R('c1', '#A98BFF')
  return [
    ...paper(HEAD + SH, [[KEY, 3.1], [RING, 3.1]]),
    ['path', { d: HEAD, fill: body }],
    ['path', { d: SH, fill: body }],
    ['path', { d: HEAD + SH, stroke: INK, 'stroke-width': W }],
    gloss('M6.6 6.2Q7 5.1 8.1 4.7'),
    gloss('M5 17.4Q5.2 16.4 6.2 16'),
    // the key: paper rim, ink tube, lemon core
    ['path', { d: RING + KEY, stroke: EDGE, 'stroke-width': 5.4, class: 'wm-s' }],
    ['path', { d: RING + KEY, stroke: INK, 'stroke-width': 3.3, class: 'wm-s' }],
    ['path', { d: RING + KEY, stroke: R('c2', '#FFD43B'), 'stroke-width': 2, class: 'wm-s' }],
    ['path', { d: sparkleD(21.2, 4.6, 1.6), fill: VAR('sky'), class: 'wm-deco' }],
    ['path', { d: sparkleD(2.2, 3.4, 1), fill: VAR('bubblegum'), class: 'wm-deco' }],
  ]
}
