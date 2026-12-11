// forge/hand/sticker/chart-waterfall.mjs — a die-cut waterfall chart: four chunky bars on a baseline, a sky start total, a mint step floating up, a peach step floating down and a sky end total, with dotted links between the steps; replaces the generated drawing, dark slits on a white block that read as a glove or a fence.
import { sparkleD, heartD } from '../../styles/_sticker-path.mjs'
import { VAR, EDGE, INK, SHINE, SHADOW } from '../../styles/_sticker-tune.mjs'

const f = v => +(+v).toFixed(2)
// move and scale an absolute path (M L H V C Q A Z) about (cx, cy)
function tf(d, dx = 0, dy = 0, s = 1, cx = 12, cy = 12) {
  const X = v => f(cx + (v - cx) * s + dx), Y = v => f(cy + (v - cy) * s + dy)
  return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'H') n.forEach(v => o.push(X(v)))
    else if (c === 'V') n.forEach(v => o.push(Y(v)))
    else if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(f(n[i] * s), f(n[i + 1] * s), n[i + 2], n[i + 3], n[i + 4], X(n[i + 5]), Y(n[i + 6]))
    else for (let i = 0; i < n.length; i += 2) o.push(X(n[i]), Y(n[i + 1]))
    return c + o.join(' ')
  })
}
const circ = (cx, cy, r) => {
  const R = f(r), P = (x, y) => `${f(x)} ${f(y)}`
  return `M${P(cx - r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy - r)}A${R} ${R} 0 0 1 ${P(cx + r, cy)}A${R} ${R} 0 0 1 ${P(cx, cy + r)}A${R} ${R} 0 0 1 ${P(cx - r, cy)}Z`
}
// the die-cut: soft offset shadow, the currentColor hairline, the paper. `shut` is filled, `open` are [d, width] strokes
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
const R = (role, hex) => `var(--with-sticker-${role}, ${hex})`
const W = 1.5
const gloss = (d, attrs = {}) => ['path', { d, stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.92, class: 'wm-shine', ...attrs }]

const bar = (x, y0, y1) => `M${f(x + 0.8)} ${y0}H${f(x + 3.4)}A0.8 0.8 0 0 1 ${f(x + 4.2)} ${f(y0 + 0.8)}V${f(y1 - 0.8)}A0.8 0.8 0 0 1 ${f(x + 3.4)} ${y1}H${f(x + 0.8)}A0.8 0.8 0 0 1 ${x} ${f(y1 - 0.8)}V${f(y0 + 0.8)}A0.8 0.8 0 0 1 ${f(x + 0.8)} ${y0}Z`
const BARS = [
  [bar(2.8, 9.8, 18.6), R('c4', '#5BC6FF')],
  [bar(7.5, 4.6, 9.8), R('c1', '#3FDDA4')],
  [bar(12.2, 4.6, 12.8), R('c3', '#FF9563')],
  [bar(16.9, 12.8, 18.6), R('c4', '#5BC6FF')],
]
const BASE = 'M3 20.3H21'
const BLOCK = 'M2.8 9.8H7.5V4.6H16.4V12.8H21.1V20.3H2.8Z'
export default function render() {
  return [
    ...paper(BLOCK, [[BASE, 1.5]]),
    ['path', { d: 'M7 9.8H8M11.7 4.6H12.7M16.4 12.8H17.4', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.6 }],
    ...BARS.map(([d, fill]) => ['path', { d, fill, stroke: INK, 'stroke-width': W }]),
    ['path', { d: BASE, stroke: INK, 'stroke-width': W }],
    gloss('M4.4 11.4V15.6', { 'stroke-width': 0.9 }),
    gloss('M9.1 6.2V8.2', { 'stroke-width': 0.9 }),
    ['path', { d: sparkleD(20.4, 5.4, 1.6), fill: VAR('bubblegum'), class: 'wm-deco' }],
    ['path', { d: sparkleD(3.6, 4.4, 1), fill: VAR('lemon'), class: 'wm-deco' }],
  ]
}
