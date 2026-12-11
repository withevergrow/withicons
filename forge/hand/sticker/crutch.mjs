// forge/hand/sticker/crutch.mjs — a die-cut forearm crutch on a long diagonal: a sky shaft, an open lilac arm cuff at the top, a short pink hand grip pointing forward and a dark rubber tip; replaces the generated drawing, a pale stubby shape with a cluttered top.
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
// drawn upright on x = 12, then leant 30 degrees (top to the right) about (12, 12)
const A = 30 * Math.PI / 180, CS = Math.cos(A), SN = Math.sin(A)
const R = (x, y) => `${f(12 + (x - 12) * CS - (y - 12) * SN)} ${f(12 + (x - 12) * SN + (y - 12) * CS)}`
const SHAFT = `M${R(12, 5.2)}L${R(12, 18.8)}`
// the cuff: a U that hugs the forearm, open to the back
const CUFF = `M${R(9.8, 2.6)}L${R(9.8, 4)}Q${R(9.8, 5.6)} ${R(12, 5.6)}Q${R(14.2, 5.6)} ${R(14.2, 4)}L${R(14.2, 3.4)}`
const TIP = `M${R(10.8, 18.4)}L${R(13.2, 18.4)}L${R(13.2, 20.3)}A1.2 1.2 0 0 1 ${R(12, 21.5)}A1.2 1.2 0 0 1 ${R(10.8, 20.3)}Z`
// the hand grip stays level on screen, pointing forward (left) from the shaft
const gy = 10.4, g0 = R(12, gy).split(' ').map(Number)
const GRIP = `M${g0[0]} ${g0[1]}H${f(g0[0] - 4.4)}`
export default function render() {
  return [
    ...paper(TIP, [[SHAFT, 2.3], [CUFF, 2.1], [GRIP, 2.3]]),
    ...tube(SHAFT, VAR('sky'), 2.3),
    ...tube(GRIP, VAR('bubblegum'), 2.3),
    ...tube(CUFF, VAR('grape'), 2.1),
    ['path', { d: TIP, fill: INK, stroke: INK, 'stroke-width': W }],
    ['path', { d: `M${R(11.5, 12.6)}L${R(11.5, 16.4)}`, stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    sparkle(5, 5.4, 1.6, 'lemon'),
    heart(19.6, 19.4, 1.1, 'bubblegum'),
  ]
}
