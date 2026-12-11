// forge/hand/sticker/cable-car.mjs — a die-cut pink gondola hanging from a thin diagonal ink cable: a lemon grip on the cable, a slim hanger arm and a rounded cabin with two sky windows; replaces the generated drawing, a fat bar over a dark box that read as a signboard.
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
const CABLE = 'M3 7.6L21 2.8'
const ARM = 'M12 5.8V10.2'
const GRIPD = 'M10.6 4.6Q10.6 3.6 11.6 3.6H12.4Q13.4 3.6 13.4 4.6V5.4Q13.4 6.2 12.6 6.2H11.4Q10.6 6.2 10.6 5.4Z'
const CAB = 'M7.6 10.2H16.4Q18.6 10.2 18.8 12.4L19.2 17.8Q19.4 20.4 16.8 20.4H7.2Q4.6 20.4 4.8 17.8L5.2 12.4Q5.4 10.2 7.6 10.2Z'
const WIN = 'M7.4 12.4H11V15.8H6.9Z' + 'M13 12.4H16.6L17.1 15.8H13Z'
export default function render() {
  return [
    ...paper(CAB + GRIPD, [[CABLE, 1.2], [ARM, 1.4]]),
    ['path', { d: CABLE, stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: ARM, stroke: INK, 'stroke-width': 1.4 }],
    ['path', { d: GRIPD, fill: VAR('lemon'), stroke: INK, 'stroke-width': W }],
    ['path', { d: CAB, fill: VAR('bubblegum'), stroke: INK, 'stroke-width': W }],
    ['path', { d: WIN, fill: VAR('sky'), stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: 'M6 18H18', stroke: INK, 'stroke-width': 0.9 }],
    shine('M8.2 13.4L8.8 12.9'),
    shine('M14 13.4L14.6 12.9'),
    sparkle(4, 3, 1.4, 'sky'),
    heart(21, 19.6, 1.1, 'lemon'),
  ]
}
