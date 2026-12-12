// forge/hand/sticker/ham.mjs — a die-cut ham leg: a pink meat face inside a cream fat rim, a roasted marbling streak and a white bone end with its double knob at the upper right; replaces the generated drawing, a green blob with a dark knob that read as a bomb or an eggplant.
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

const HAM = 'M15.6 9.8C17 12 16.6 15.8 14.2 18.2C11.6 20.6 7 20.8 4.8 18.6C2.6 16.4 3.1 12 5.6 9.6C8 7.2 12.2 6.4 14.2 8.2Z'
const MEAT = tf(HAM, 0.1, 0.3, 0.76, 10, 13.6)
const BONE = 'M14.6 9.2L18.4 5.4'
const KNOBS = circ(18.2, 4.3, 1.4) + circ(19.5, 5.6, 1.4)
export default function render() {
  const bone = R('c4', '#FFF7EA')
  return [
    ...paper(HAM + KNOBS, [[BONE, 3.2]]),
    // the bone
    ['path', { d: BONE, stroke: INK, 'stroke-width': 3.3, class: 'wm-a' }],
    ['path', { d: KNOBS, fill: bone, stroke: INK, 'stroke-width': W, class: 'wm-a' }],
    ['path', { d: BONE, stroke: bone, 'stroke-width': 2, class: 'wm-a' }],
    ['path', { d: 'M18.9 4.9L18.4 5.4', stroke: bone, 'stroke-width': 2, class: 'wm-a' }],
    // fat rim and meat
    ['path', { d: HAM, fill: R('c2', '#FFE2CC') }],
    ['path', { d: MEAT, fill: R('c1', '#FF7A93') }],
    ['path', { d: 'M7.4 14.4Q9.6 12.6 12.2 13.6M8.8 17.4Q10.6 16.4 12.6 16.8', stroke: R('c2', '#FFE2CC'), 'stroke-width': 0.9, 'stroke-opacity': 0.9 }],
    ['path', { d: HAM, stroke: INK, 'stroke-width': W }],
    gloss('M5.8 12.6Q6.4 10.6 8.4 9.6'),
    ['path', { d: sparkleD(21.2, 12.6, 1.5), fill: VAR('sky'), class: 'wm-deco' }],
    ['path', { d: sparkleD(3.6, 4.6, 1.1), fill: VAR('lemon'), class: 'wm-deco' }],
  ]
}
