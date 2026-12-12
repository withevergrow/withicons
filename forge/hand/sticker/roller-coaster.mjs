// forge/hand/sticker/roller-coaster.mjs — a die-cut roller coaster: a red candy track that climbs a hill and turns one loop, thin ink supports down to a ground line and a small lemon cart on the hilltop; replaces the generated drawing, a merged yellow squiggle that was unreadable at 24px.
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

const TRACK = 'M3.9 17.6C5.6 17.6 6.2 7.6 8.6 7.6C11 7.6 11.4 16 14.4 16H16.2A3.4 3.4 0 1 0 16.2 9.2A3.4 3.4 0 1 0 16.2 16H20.8'
const LEGS = 'M6.2 12.4V19.2M8.6 9.2V19.2M11.2 12.4V19.2M16.2 17.2V19.2'
const GROUND = 'M3.4 19.6H20.6'
const CART = 'M5.9 5.6A1.4 1.4 0 0 1 7.3 4.2H9.9A1.4 1.4 0 0 1 11.3 5.6V6.6H5.9Z'
export default function render() {
  return [
    ...paper(CART, [[TRACK, 3.1], [LEGS, 1.1], [GROUND, 1.5]]),
    ['path', { d: LEGS, stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: GROUND, stroke: INK, 'stroke-width': 1.5 }],
    ...tube(TRACK, R('c1', '#FF5C7A'), 2),
    gloss('M5.6 12.6Q6.2 9.4 7.4 8.4', { 'stroke-width': 0.8 }),
    // the cart rides the hilltop
    ['path', { d: CART, fill: R('c2', '#FFD43B'), stroke: INK, 'stroke-width': 1.3, class: 'wm-s' }],
    ['path', { d: 'M7.1 5.4h1.6', stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.9, class: 'wm-s' }],
    ['path', { d: sparkleD(21, 3.6, 1.6), fill: VAR('sky'), class: 'wm-deco' }],
    ['path', { d: sparkleD(2.6, 4.4, 1), fill: VAR('lemon'), class: 'wm-deco' }],
  ]
}
