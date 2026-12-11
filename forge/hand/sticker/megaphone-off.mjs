// forge/hand/sticker/megaphone-off.mjs — a whole lilac megaphone (back, cone, pink rim, little grip) with a slim peach slash set off toward the top right on its own paper rim, so the megaphone stays readable; replaces the generated drawing, whose slash buried the shape.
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
const BACK = 'M4 10H6.8V14.6H4Q3 14.6 3 13.6V11Q3 10 4 10Z'
const CONE = 'M6.8 10L15.2 6V18.6L6.8 14.6Z'
const RIM = 'M15.2 5.6Q15.2 4.8 16 4.8H16.4Q17.2 4.8 17.2 5.6V19Q17.2 19.8 16.4 19.8H16Q15.2 19.8 15.2 19Z'
const GRIP = 'M8 15.2L8.8 18.4H10.6L10 16.1Z'
const SLASH = 'M5.6 3.4L20.6 18.4'
export default function render() {
  return [
    ...paper(BACK + CONE + RIM + GRIP, [[SLASH, 1.6]]),
    ['path', { d: GRIP, fill: VAR('grape'), stroke: INK, 'stroke-width': W }],
    ['path', { d: BACK, fill: VAR('grape'), stroke: INK, 'stroke-width': W }],
    ['path', { d: CONE, fill: VAR('grape'), stroke: INK, 'stroke-width': W }],
    ['path', { d: RIM, fill: VAR('bubblegum'), stroke: INK, 'stroke-width': W }],
    shine('M8.4 11.6L12.6 9.6'),
    // the slash: its own little sticker (paper rim, ink, peach core)
    ['path', { d: SLASH, stroke: EDGE, 'stroke-width': 4.6, class: 'wm-s' }],
    ['path', { d: SLASH, stroke: INK, 'stroke-width': 2.9, class: 'wm-s' }],
    ['path', { d: SLASH, stroke: VAR('peach'), 'stroke-width': 1.6, class: 'wm-s' }],
    sparkle(20.4, 4.2, 1.6, 'lemon'),
    heart(3.6, 20, 1.1, 'bubblegum'),
  ]
}
