// forge/hand/sticker/trumpet.mjs — a die-cut lemon trumpet in side view: a mouthpiece, a long lead pipe into a three-valve block (three ink pistons with round caps), a slide loop below, and a big flared bell with a peach mouth; replaces the generated drawing, whose valves and tubing merged into the bell.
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
const MOUTH = 'M2.7 8.9L2.7 11.9L4 11.1L4 9.7Z'
const PIPE = 'M4 10.4H6M13.4 10.4H15.2'
const BLOCK = 'M6.6 8.2H12.8Q13.4 8.2 13.4 8.8V12Q13.4 12.6 12.8 12.6H6.6Q6 12.6 6 12V8.8Q6 8.2 6.6 8.2Z'
const LOOP = 'M7.4 12.6V14.6Q7.4 16.2 9 16.2H10.4Q12 16.2 12 14.6V12.6'
const BELL = 'M15 9.4Q18.4 9 20.6 5.4Q21.6 10.4 20.6 15.4Q18.4 11.8 15 11.4Z'
const VX = [7.6, 9.7, 11.8]
const STEMS = VX.map(x => `M${x} 8.2V6.6`).join('')
const CAPS = VX.map(x => oval(x, 5.9, 0.75)).join('')
export default function render() {
  const L = VAR('lemon')
  return [
    ...paper(MOUTH + BLOCK + BELL + CAPS, [[PIPE, 1.9], [LOOP, 1.8], [STEMS, 1]]),
    ...tube(PIPE, L, 1.9),
    ...tube(LOOP, L, 1.8),
    ['path', { d: MOUTH, fill: L, stroke: INK, 'stroke-width': W }],
    ['path', { d: BELL, fill: L, stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M20.6 5.4Q21.5 10.4 20.6 15.4Q19.7 10.4 20.6 5.4Z', fill: VAR('peach'), stroke: INK, 'stroke-width': 1 }],
    ['path', { d: BLOCK, fill: L, stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M8.65 8.2V12.6M10.75 8.2V12.6', stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: STEMS, stroke: INK, 'stroke-width': 1, class: 'wm-a' }],
    ['path', { d: CAPS, fill: INK, class: 'wm-a' }],
    shine('M16.4 9.6Q18.4 9 19.6 7.4'),
    sparkle(4, 4.4, 1.6, 'bubblegum'),
    sparkle(18.4, 20, 1.1, 'sky'),
  ]
}
