// forge/hand/sticker/caravan.mjs — a die-cut sky caravan in side view: a boxy body with a rounded front roof, a paper window, a lemon door, a pink stripe, a big ink wheel and a tow hitch with a jockey wheel; replaces the generated drawing, a pink blob whose wheel and hitch were lost.
import { sparkleD, heartD } from '../../styles/_sticker-path.mjs'
import { VAR, EDGE, INK, SHINE, SHADOW } from '../../styles/_sticker-tune.mjs'

const f = v => +(+v).toFixed(2)
// move an absolute path (M L H V C Q A Z)
function tf(d, dx = 0, dy = 0) {
  return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'H') n.forEach(v => o.push(f(v + dx)))
    else if (c === 'V') n.forEach(v => o.push(f(v + dy)))
    else if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(n[i], n[i + 1], n[i + 2], n[i + 3], n[i + 4], f(n[i + 5] + dx), f(n[i + 6] + dy))
    else for (let i = 0; i < n.length; i += 2) o.push(f(n[i] + dx), f(n[i + 1] + dy))
    return c + o.join(' ')
  })
}
const oval = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx - rx)} ${f(cy)}Z`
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
  ['path', { d, stroke: INK, 'stroke-width': f(core + 1.3), ...attrs }],
  ['path', { d, stroke: fill, 'stroke-width': core, ...attrs }],
]

const shine = (d, o = 0.9) => ['path', { d, stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': o, class: 'wm-shine' }]
const sparkle = (x, y, r, c) => ['path', { d: sparkleD(x, y, r), fill: VAR(c), class: 'wm-deco' }]
const heart = (x, y, r, c) => ['path', { d: heartD(x, y, r), fill: VAR(c), class: 'wm-deco' }]
const W = 1.3
const BODY = 'M4.6 5.6H14.4Q18.4 5.6 18.4 9.6V15Q18.4 16.4 17 16.4H4.4Q3 16.4 3 15V7.2Q3 5.6 4.6 5.6Z'
const DOOR = 'M13.2 8.4Q13.2 7.8 13.8 7.8H15.4Q16 7.8 16 8.4V16.4H13.2Z'
const WIND = 'M5.6 7.8H10.2Q10.8 7.8 10.8 8.4V10.8Q10.8 11.4 10.2 11.4H5.6Q5 11.4 5 10.8V8.4Q5 7.8 5.6 7.8Z'
const HITCH = 'M18.4 14.6H21.4M20.4 14.6V17.6'
export default function render() {
  return [
    ...paper(BODY + oval(8.6, 17, 2.4) + oval(20.4, 18.3, 0.9), [[HITCH, 1.5]]),
    ['path', { d: HITCH, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: oval(20.4, 18.3, 0.9), fill: INK }],
    ['path', { d: BODY, fill: VAR('sky'), stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M3.6 12.6H13.2V13.8H3.6Z', fill: VAR('bubblegum') }],
    ['path', { d: DOOR, fill: VAR('lemon'), stroke: INK, 'stroke-width': W }],
    ['path', { d: oval(15.1, 12.6, 0.45), fill: INK }],
    ['path', { d: WIND, fill: EDGE, stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M6.4 10L7.6 9', stroke: VAR('sky'), 'stroke-width': 0.9, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    ['path', { d: oval(8.6, 17, 2.4), fill: INK, stroke: INK, 'stroke-width': W }],
    ['path', { d: oval(8.6, 17, 0.9), fill: EDGE }],
    shine('M4.4 9.6V7.6Q4.4 7 5 7'),
    sparkle(20.6, 4, 1.6, 'bubblegum'),
    sparkle(2.4, 20.4, 1, 'lemon'),
  ]
}
