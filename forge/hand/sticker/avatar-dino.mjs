// forge/hand/sticker/avatar-dino.mjs — a die-cut friendly dino: a mint head on a long neck turned to the right, a big eye, a nostril, a happy smile and blush, with peach back plates down the neck; replaces the generated drawing, a crude pink lump with jagged spikes and no face.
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

const BODY = 'var(--with-sticker-mint, #3FDDA4)'
const PLATE = 'var(--with-sticker-peach, #FF9563)'

const HEAD = 'M5.4 20.6C5.1 16.4 5.5 12.4 6.9 9.4C8.2 6.4 10.6 4.7 13.6 4.7C16.8 4.7 19.6 6.3 19.8 9.1C20 11.3 18.8 12.7 16.6 12.9C14.6 13.1 13.1 13.6 12.6 15.2C12.2 16.8 12.4 18.6 12.8 20.6Z'
// rounded plates along the back, bases tucked under the neck
const plate = (x, y, ax, ay) => `M${f(x - ay * 1.6)} ${f(y + ax * 1.6)}Q${f(x + ax * 3.2 - ay * 0.9)} ${f(y + ay * 3.2 + ax * 0.9)} ${f(x + ax * 3)} ${f(y + ay * 3)}Q${f(x + ax * 3.2 + ay * 0.9)} ${f(y + ay * 3.2 - ax * 0.9)} ${f(x + ay * 1.6)} ${f(y - ax * 1.6)}Z`
const n = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l] }
const PLATES = plate(5.6, 17.4, ...n(-1, -0.1)) + plate(6.2, 13.1, ...n(-1, -0.35)) + plate(8, 8.8, ...n(-0.75, -0.75)) + plate(11.6, 5.6, ...n(-0.2, -1))

export default function render() {
  return [
    ...paper(HEAD + PLATES),
    ['path', { d: PLATES, fill: PLATE, stroke: INK, 'stroke-width': 1.15 }],
    ['path', { d: HEAD, fill: BODY, stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M9.2 10Q9.6 8 11 6.9', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    // belly stripe on the neck
    ['path', { d: 'M11 15.8Q10.6 18 11 20.1', stroke: EDGE, 'stroke-width': 1.2, 'stroke-opacity': 0.55 }],
    // eye, nostril, smile, blush
    ['path', { d: circ(14.5, 8.1, 1.05), fill: INK }],
    ['path', { d: 'M14.2 7.75h.01', stroke: SHINE, 'stroke-width': 0.6 }],
    ['path', { d: 'M18.3 8h.01', stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: 'M15.4 10.6Q17.1 11.6 18.7 10.4', stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: circ(13.9, 10.6, 0.8), fill: VAR('bubblegum'), 'fill-opacity': 0.55 }],
    ['path', { d: sparkleD(21.6, 2.4, 1.4), fill: VAR('grape'), class: 'wm-deco' }],
    ['path', { d: starD(18.6, 18.6, 1.4), fill: VAR('lemon'), class: 'wm-deco' }],
  ]
}
