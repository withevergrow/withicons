// forge/hand/sticker/hand-helping.mjs — a die-cut helping hand: an open peach palm seen from the side with a raised thumb and four stacked fingertips, a sky cuff at the wrist and a pink heart resting on the palm; replaces the generated drawing, a flat green blob with no readable fingers.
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

const HAND = 'M4.6 13.4H8C9.2 13.4 9.9 12.8 10.5 11.8L11.2 10.6C11.7 9.8 12.9 10.1 12.7 11L12.3 12.6H20A0.8 0.8 0 0 1 20 14.2H19.9A0.8 0.8 0 0 1 19.9 15.8H19.3A0.8 0.8 0 0 1 19.3 17.4H18.3A0.8 0.8 0 0 1 18.3 19H10.6C9.4 19 8.6 19.6 7.2 19.6H4.6Z'
const CUFF = 'M2.6 13.6A0.8 0.8 0 0 1 3.4 12.8H4.6V20.2H3.4A0.8 0.8 0 0 1 2.6 19.4Z'
const HEART = heartD(17.1, 9.3, 3)
export default function render() {
  return [
    ...paper(HAND + CUFF + HEART),
    ['path', { d: HAND, fill: R('c1', '#FFBE94') }],
    // fingers, separated
    ['path', { d: 'M13.6 14.2H19.6M13.2 15.8H19M12.6 17.4H18', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.55 }],
    ['path', { d: 'M8.4 16.6Q10 17.2 11.6 16.4', stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.35 }],
    ['path', { d: HAND, stroke: INK, 'stroke-width': W }],
    ['path', { d: CUFF, fill: R('c3', '#5BC6FF'), stroke: INK, 'stroke-width': W }],
    ['path', { d: HEART, fill: R('accent', '#FF6FB5'), stroke: INK, 'stroke-width': W }],
    gloss('M15.1 8.4Q15.3 7.5 16 7.3'),
    gloss('M6.2 15.2H8', { 'stroke-width': 0.9 }),
    ['path', { d: sparkleD(21, 4.4, 1.5), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: sparkleD(4.6, 6.8, 1.1), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
