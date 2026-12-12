// forge/hand/sticker/hockey.mjs — a die-cut ice-hockey stick and puck: a thick peach stick with a lilac grip leaning in from the top right, an angled blade along the ice, and a separate ink puck; replaces the generated drawing, a thin stick and a tiny puck that read as a golf club.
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
const STICK = 'M15.8 2.4L18.6 3.6L12.2 16.6Q11.2 19.6 8.2 19.9L4.2 20.3Q2.6 20.4 2.6 18.9Q2.6 17.5 4 17.4L8 17Q8.8 16.9 9.1 16.2Z'
const GRIPT = 'M15.8 2.4L18.6 3.6L17.2 6.4L14.4 5.2Z'
const TAPE = 'M4.6 17.35L4.9 20.24M6.6 17.15L6.9 20.05'
const PUCK = 'M14.6 16.8A3 1.1 0 0 1 20.6 16.8V18.6A3 1.1 0 0 1 14.6 18.6Z'
export default function render() {
  return [
    ...paper(STICK + PUCK),
    ['path', { d: STICK, fill: VAR('peach'), stroke: INK, 'stroke-width': W }],
    ['path', { d: GRIPT, fill: VAR('grape'), stroke: INK, 'stroke-width': W }],
    ['path', { d: TAPE, stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: 'M15.4 8.6L12.4 14.8', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: PUCK, fill: INK, stroke: INK, 'stroke-width': W, class: 'wm-a' }],
    ['path', { d: 'M15.6 16.6Q17.6 15.9 19.6 16.6', stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.55, class: 'wm-a' }],
    sparkle(5.2, 5.6, 1.6, 'sky'),
    heart(21, 10.6, 1.1, 'bubblegum'),
  ]
}
