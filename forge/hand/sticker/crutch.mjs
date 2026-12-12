// forge/hand/sticker/crutch.mjs — a die-cut underarm crutch on a long diagonal: a lilac arm pad on top, two sky rails meeting in one leg, a pink hand grip between the rails and a dark rubber tip; replaces the generated drawing, a pale stubby shape with a cluttered top.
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
// drawn upright on x = 12, then leant 28 degrees (top to the right) about (12, 12)
const A = 28 * Math.PI / 180, CS = Math.cos(A), SN = Math.sin(A)
const R = (x, y) => `${f(11.7 + (x - 12) * CS - (y - 12) * SN)} ${f(12.6 + (x - 12) * SN + (y - 12) * CS)}`
const PAD = `M${R(8.9, 3.2)}L${R(15.1, 3.2)}`
const RAILS = `M${R(9.2, 3.8)}L${R(12, 14.6)}L${R(14.8, 3.8)}`
const LEG = `M${R(12, 14.4)}L${R(12, 18.6)}`
const GRIP = `M${R(10.5, 9)}L${R(13.5, 9)}`
const TIP = `M${R(10.9, 18.2)}L${R(13.1, 18.2)}L${R(13.1, 20.4)}A1.1 1.1 0 0 1 ${R(12, 21.5)}A1.1 1.1 0 0 1 ${R(10.9, 20.4)}Z`
const FRAME = `M${R(9.2, 3.8)}L${R(12, 14.6)}L${R(14.8, 3.8)}Z`
export default function render() {
  return [
    ...paper(TIP + FRAME, [[PAD, 2.4], [RAILS, 1.4], [LEG, 2]]),
    ...tube(RAILS, VAR('sky'), 1.3),
    ...tube(LEG, VAR('sky'), 2),
    ...tube(GRIP, VAR('bubblegum'), 1.6),
    ...tube(PAD, VAR('grape'), 2.4),
    ['path', { d: TIP, fill: INK, stroke: INK, 'stroke-width': W }],
    ['path', { d: `M${R(11.6, 15.6)}L${R(11.6, 17.4)}`, stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    sparkle(5, 5.4, 1.6, 'lemon'),
    heart(19.6, 19.4, 1.1, 'bubblegum'),
  ]
}
