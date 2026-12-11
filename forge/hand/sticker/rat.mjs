// forge/hand/sticker/rat.mjs — a die-cut rat in side view: one arched lilac body (the new egg-shaped skeleton) with a pointed snout to the right, a round ear with a pink inside, a beady eye, a pink nose and a long curled pink tail; replaces the generated drawing, a purple dome with a green tail that read as a shoe or a hat.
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

const BODY = 'M8.75 17.25C5.75 17.25 4.5 15.25 4.5 13C4.5 9.5 7.25 7.25 10.75 7.25C13.5 7.25 15.25 8.5 16.75 10.25L19.75 13.5C20.5 14.25 20.25 15.25 19.25 15.5L17.5 15.9C16.75 16.9 15.75 17.25 14.5 17.25H8.75Z'
const EAR = circ(13.6, 7.4, 2.1)
const TAIL = 'M5 15.5C2.75 15.75 2.25 18.25 3.5 19.25C4.75 20.25 6.75 20.1 8.5 19.75'
const FEET = 'M10 17.25V18.4M14.75 17.25V18.4'
export default function render() {
  const fur = R('c1', '#B9A6E8'), pink = R('c2', '#FF9FC6')
  return [
    ...paper(BODY + EAR, [[TAIL, 1.4], [FEET, 1.6]]),
    ...tube(TAIL, pink, 1.1),
    ...tube(FEET, pink, 1.2),
    ['path', { d: BODY, fill: fur, stroke: INK, 'stroke-width': W }],
    ['path', { d: EAR, fill: fur, stroke: INK, 'stroke-width': W }],
    ['path', { d: circ(13.6, 7.4, 1), fill: pink }],
    ['path', { d: circ(15.4, 11.7, 0.8), fill: INK }],
    ['path', { d: circ(19.85, 14.4, 0.7), fill: pink, stroke: INK, 'stroke-width': 0.8 }],
    ['path', { d: 'M18.2 14.5L16.6 14.1M18.2 15.4L16.7 15.9', stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.5 }],
    gloss('M6.6 12.4Q7.3 10.1 9.6 9.3'),
    ['path', { d: sparkleD(20.4, 5.2, 1.6), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: sparkleD(4.4, 5.6, 1.1), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
