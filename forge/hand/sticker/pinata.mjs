// forge/hand/sticker/pinata.mjs — a die-cut donkey pinata: one pink body with tall ears, a snout and stubby legs, lemon and mint fringe stripes, a little tail tassel and the hanging string; replaces the generated drawing, a tangle of pink, yellow and purple shapes with no readable body.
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

const BODY = 'M5.2 11.2H13.8V5.8L14.5 2.9L15.7 5.6H16.5L17.3 2.9L18.3 5.6H20.1Q21.1 5.6 21.1 6.6V7.9Q21.1 8.9 20.1 8.9H18.1V20.2H15.9V16.2H13.6V20.2H11.4V16.2H9.6V20.2H7.4V16.2H7.2V20.2H5.2Z'
const BODY2 = 'M5.2 11.2H13.8V5.8L14.5 2.9L15.7 5.6H16.5L17.3 2.9L18.3 5.6H20.1Q21.1 5.6 21.1 6.6V7.9Q21.1 8.9 20.1 8.9H18.1V20.2H15.8V16.2H7.5V20.2H5.2Z'
const STRING = 'M9.2 3.4V11.2'
const TAIL = 'M5.2 11.8Q3.4 12.4 3.2 15'
export default function render() {
  const pink = R('c1', '#FF6FB5')
  return [
    ...paper(BODY2, [[STRING, 1.1], [TAIL, 1.8]]),
    ['path', { d: STRING, stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ...tube(TAIL, R('c3', '#3FDDA4'), 1.4),
    ['path', { d: BODY2, fill: pink }],
    // fringe stripes
    ['rect', { x: 5.2, y: 12.3, width: 12.9, height: 1.3, fill: R('c2', '#FFD43B') }],
    ['rect', { x: 5.2, y: 14.4, width: 12.9, height: 1.2, fill: R('c3', '#3FDDA4') }],
    ['rect', { x: 13.8, y: 9.6, width: 4.3, height: 1.1, fill: R('c2', '#FFD43B') }],
    ['path', { d: 'M5.2 13.6H18.1M5.2 15.6H18.1', stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.4, 'stroke-dasharray': '0.8 0.6' }],
    ['path', { d: BODY2, stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M19.2 7.1h.01', stroke: INK, 'stroke-width': 1.5 }],
    gloss('M15 7.8V5.9', { 'stroke-width': 0.8 }),
    ['path', { d: sparkleD(21.4, 13.6, 1.5), fill: VAR('sky'), class: 'wm-deco' }],
    ['path', { d: sparkleD(3, 4.8, 1), fill: VAR('lemon'), class: 'wm-deco' }],
  ]
}
