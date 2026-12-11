// forge/hand/sticker/mehndi-hand.mjs — a die-cut open hand with fresh mehndi: a light skin palm with four clearly separated fingers and a thumb, a bold henna flower in the palm and two dots on every finger; replaces the generated drawing, a green palm whose dense henna lines clotted into a dark blob at 24px.
import { sparkleD, heartD, starD } from '../../styles/_sticker-path.mjs'
import { VAR, EDGE, INK, SHINE, SHADOW } from '../../styles/_sticker-tune.mjs'

const f = v => +(+v).toFixed(2)
// move and scale an absolute path (M L C Q A Z) about (cx, cy)
function tf(d, dx = 0, dy = 0, s = 1, cx = 12, cy = 12) {
  const X = v => f(cx + (v - cx) * s + dx), Y = v => f(cy + (v - cy) * s + dy)
  return d.replace(/([MLCQAZ])([^MLCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(f(n[i] * s), f(n[i + 1] * s), n[i + 2], n[i + 3], n[i + 4], X(n[i + 5]), Y(n[i + 6]))
    else for (let i = 0; i < n.length; i += 2) o.push(X(n[i]), Y(n[i + 1]))
    return c + o.join(' ')
  })
}
const circ = (cx, cy, r) => {
  const R = f(r), P = (x, y) => `${f(x)} ${f(y)}`
  return `M${P(cx - r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy - r)}A${R} ${R} 0 0 1 ${P(cx + r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy + r)}A${R} ${R} 0 0 1 ${P(cx - r, cy)}Z`
}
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
  ['path', { d, stroke: INK, 'stroke-width': f(core + 1.1), ...attrs }],
  ['path', { d, stroke: fill, 'stroke-width': core, ...attrs }],
]
const W = 1.5

const SKIN = 'var(--with-sticker-c1, #FFDDBE)'
const HENNA = 'var(--with-sticker-c2, #B5502C)'

// fingers as capsules: [x centre, top y]; all run down into the palm
const FW = 2.95
const FINGERS = [[6.8, 6.1], [9.8, 4.1], [12.8, 4.7], [15.8, 6.9]]
const cap = (x, top, bottom = 12.4) => { const r = FW / 2; return `M${f(x - r)} ${bottom}L${f(x - r)} ${f(top + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(top + r)}L${f(x + r)} ${bottom}Z` }
const FING = FINGERS.map(([x, t]) => cap(x, t)).join('')
const THUMB = 'M5.9 17.4L3.1 12.9A1.5 1.5 0 0 1 5.7 11.4L8.4 15.6Z'
const PALM = 'M5.33 11.4L17.27 11.4L17.27 16.2C17.27 19 15.4 20.6 12.6 20.6L10.4 20.6C7.5 20.6 5.33 18.9 5.33 16Z'
const PALM_EDGE = 'M5.33 11.4L5.33 16C5.33 18.9 7.5 20.6 10.4 20.6L12.6 20.6C15.4 20.6 17.27 19 17.27 16.2L17.27 11.4'
// henna: a flower in the palm, two dots per finger, one on the thumb
const FC = [11.4, 15.6]
let PETALS = ''
for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; PETALS += circ(FC[0] + 1.75 * Math.cos(a), FC[1] + 1.75 * Math.sin(a), 0.62) }
const DOTS = FINGERS.map(([x, t]) => circ(x, t + 2.3, 0.5) + circ(x, t + 4.2, 0.5)).join('') + circ(5.2, 13.4, 0.48)

export default function render() {
  return [
    ...paper(FING + THUMB + PALM),
    ['path', { d: THUMB, fill: SKIN, stroke: INK, 'stroke-width': 1.15 }],
    ['path', { d: FING, fill: SKIN, stroke: INK, 'stroke-width': 1.15 }],
    ['path', { d: PALM, fill: SKIN }],
    ['path', { d: PALM_EDGE, stroke: INK, 'stroke-width': 1.15 }],
    ['path', { d: 'M7.4 18.4Q6.8 17.4 6.9 15.8', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // henna (twinkles)
    ['path', { d: PETALS + circ(FC[0], FC[1], 0.85) + DOTS, fill: HENNA, class: 'wm-a' }],
    ['path', { d: 'M9.6 19.1Q11.4 19.6 13.2 19.1', stroke: HENNA, 'stroke-width': 0.7, class: 'wm-a' }],
    ['path', { d: sparkleD(20.4, 3.4, 1.4), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: sparkleD(20.4, 19.4, 0.95), fill: VAR('bubblegum'), class: 'wm-deco' }],
  ]
}
