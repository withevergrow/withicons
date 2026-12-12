// forge/hand/sticker/git-cherry-pick.mjs — a die-cut git cherry-pick: a pink cherry on a stem with a mint leaf (top left), a simple ink arrow curving down to a pink commit on a lilac branch line; replaces the generated drawing, a muddy moon, arrow and cherry on a bar.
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
const LINE = 'M3 18H21'
const STEM = 'M7.6 6.6Q8.2 3.8 10.8 2.8'
const LEAF = 'M10.4 3.2Q12.6 1.8 14.2 3.6Q12.2 5 10.4 3.2Z'
const ARROW = 'M11.6 9Q16.8 8.6 17.4 13.4'
const HEADA = 'M15.4 12.2L17.45 14.6L19.4 12.2'
export default function render() {
  return [
    ...paper(oval(7.4, 9.6, 3.3) + LEAF + oval(5.6, 18, 1.9) + oval(17.4, 18, 2.3), [[LINE, 1.5], [STEM, 1.2], [ARROW + HEADA, 1.5]]),
    ...tube(LINE, VAR('grape'), 1.5),
    ['path', { d: oval(5.6, 18, 1.9), fill: VAR('grape'), stroke: INK, 'stroke-width': W }],
    ['path', { d: oval(17.4, 18, 2.3), fill: VAR('bubblegum'), stroke: INK, 'stroke-width': W, class: 'wm-a' }],
    ['path', { d: ARROW + HEADA, stroke: INK, 'stroke-width': 1.5 }],
    ['path', { d: STEM, stroke: INK, 'stroke-width': 1.2, class: 'wm-s' }],
    ['path', { d: LEAF, fill: VAR('mint'), stroke: INK, 'stroke-width': 1.1, class: 'wm-s' }],
    ['path', { d: oval(7.4, 9.6, 3.3), fill: VAR('bubblegum'), stroke: INK, 'stroke-width': W, class: 'wm-s' }],
    ['path', { d: 'M5.4 9.6Q5.5 8.2 6.7 7.7', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.92, class: 'wm-s' }],
    sparkle(20.4, 4.6, 1.6, 'lemon'),
  ]
}
