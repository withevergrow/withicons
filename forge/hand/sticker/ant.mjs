// forge/hand/sticker/ant.mjs — a die-cut lilac ant seen from above, walking up-right: three clear round segments (head, thorax, big abdomen), three chunky legs a side and two short antennae; replaces the generated drawing, a spiky tangle of legs.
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
// drawn upright about (12, 12), then turned 45 degrees so the head points up-right (antennae near the motion pivot 18.5, 8)
const C = Math.SQRT1_2
const S = 0.9 // a touch smaller so the antennae clear the die-cut
const R = (x, y) => `${f(12 + ((x - 12) * C - (y - 12) * C) * S)} ${f(12.3 + ((x - 12) * C + (y - 12) * C) * S)}`
const N = '([\\d.]+)'
const rot = d => d.replace(new RegExp(`Q${N} ${N} ${N} ${N}`, 'g'), (_, a, b, x, y) => `Q${R(+a, +b)} ${R(+x, +y)}`).replace(new RegExp(`([ML])${N} ${N}`, 'g'), (_, c, x, y) => c + R(+x, +y))
// an upright oval as four quadratic-free arcs: ellipse axes stay along the turned frame
const roval = (cx, cy, rx, ry) => {
  const P = (x, y) => R(x, y)
  return `M${P(cx, cy - ry)}A${f(rx * S)} ${f(ry * S)} 45 0 1 ${P(cx + rx, cy)}A${f(rx * S)} ${f(ry * S)} 45 0 1 ${P(cx, cy + ry)}A${f(rx * S)} ${f(ry * S)} 45 0 1 ${P(cx - rx, cy)}A${f(rx * S)} ${f(ry * S)} 45 0 1 ${P(cx, cy - ry)}Z`
}
const HEADD = roval(12, 5.4, 2.6, 2.4)
const THORAX = roval(12, 10.2, 2, 2.2)
const ABDO = roval(12, 16.2, 3.5, 4.2)
const LEGS = rot('M10.6 9.2L8 7.6L7 5.2M13.4 9.2L16 7.6L17 5.2M10.4 10.4L6.6 10.4L5.2 12M13.6 10.4L17.4 10.4L18.8 12M10.6 11.6L8.4 13.4L7.6 15.4M13.4 11.6L15.6 13.4L16.4 15.4')
const ANT = rot('M11 3.4Q10.4 1.4 8.8 1.6M13 3.4Q13.6 1.4 15.2 1.6')
export default function render() {
  const G = VAR('grape')
  return [
    ...paper(HEADD + THORAX + ABDO, [[LEGS, 1.25], [ANT, 1.1]]),
    ['path', { d: LEGS, stroke: INK, 'stroke-width': 1.25 }],
    ['path', { d: ANT, stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: ABDO, fill: G, stroke: INK, 'stroke-width': W }],
    ['path', { d: THORAX, fill: G, stroke: INK, 'stroke-width': W }],
    ['path', { d: HEADD, fill: G, stroke: INK, 'stroke-width': W }],
    shine(`M${R(10, 14.4)}Q${R(10.2, 13.4)} ${R(11, 13)}`),
    shine(`M${R(10.8, 4.6)}Q${R(11, 4)} ${R(11.6, 3.8)}`),
    sparkle(4, 4, 1.5, 'peach'),
    heart(20.4, 19.6, 1.1, 'bubblegum'),
  ]
}
