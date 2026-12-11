// forge/hand/sticker/shrimp.mjs — a die-cut peach shrimp: one tapering C-curled body with three segment lines, a rounded head with one eye and two swept antennae, and a fan tail; replaces the generated drawing, whose legs, tail and head cluttered together.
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
// body: outer arc of a circle (12, 12.4) r 7.6 from the top round the left to the lower right; inner arc r 3.4 back
const BODY = 'M12.6 4.8A7.6 7.6 0 1 0 16.4 18.6L14.2 15.4A3.6 3.6 0 1 1 12.8 8.8Z'
const HEAD = 'M11.4 4.9Q16.6 4.1 19 7.2Q16.8 9.4 12.4 9Z'
const TAIL = 'M14.6 15.9L19.4 14.6Q20.9 17.4 19.4 20.4L15.9 18.6Z'
const ANT = 'M16.4 5Q17 3.2 19.8 3.4M18.4 6.4Q19.6 5.2 20.8 6'
const SEG = 'M5 10.6L8.6 11.4M6.6 16.2L9.3 14.2M11 19.6L11.6 16.2'
export default function render() {
  const P = VAR('peach')
  return [
    ...paper(BODY + HEAD + TAIL, [[ANT, 1.1]]),
    ['path', { d: ANT, stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: TAIL, fill: P, stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M15.3 17.3L19.9 17.4', stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: BODY, fill: P, stroke: INK, 'stroke-width': W }],
    ['path', { d: SEG, stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: HEAD, fill: P, stroke: INK, 'stroke-width': W }],
    ['path', { d: oval(15.2, 6.7, 0.85), fill: INK }],
    shine('M6.6 8.4Q7.6 6.6 9.4 5.9'),
    heart(3.4, 4.2, 1.2, 'bubblegum'),
    sparkle(21.2, 21.4, 1.4, 'sky'),
  ]
}
