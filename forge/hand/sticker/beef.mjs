// forge/hand/sticker/beef.mjs — a die-cut T-bone steak: a red cut with a cream fat rim, a pale bone ring and a marbling streak, chunky ink outline; replaces the generated drawing, a shapeless pink blob with a swirl that read as a brain or a bean.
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

const MEAT = 'var(--with-sticker-c1, #F2475E)'
const FAT = 'var(--with-sticker-c2, #FFE2CC)'
const BONE = 'var(--with-sticker-c3, #FFF7EA)'

const CUT = 'M4.3 10.2C4.1 6.3 7.4 4 11.8 4.1C16.6 4.2 20.1 6.9 20 11.1C19.9 14.7 17.8 17.3 14.6 19C12.3 20.2 10.3 20.4 8.9 19.4C7.6 18.5 7.4 17 6.4 15.8C5.2 14.4 4.4 12.6 4.3 10.2Z'
const LEAN = tf(CUT, 0.2, 0.3, 0.74, 12, 11.6)

export default function render() {
  return [
    ...paper(CUT),
    ['path', { d: CUT, fill: FAT }],
    ['path', { d: LEAN, fill: MEAT }],
    ['path', { d: LEAN, stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.45 }],
    ['path', { d: CUT, stroke: INK, 'stroke-width': W }],
    // marbling
    ['path', { d: 'M13.4 9.2Q15.6 9.3 16.6 11.4', stroke: FAT, 'stroke-width': 1, 'stroke-opacity': 0.95 }],
    ['path', { d: 'M11.6 13.6Q13.6 13.4 14.8 14.8', stroke: FAT, 'stroke-width': 0.9, 'stroke-opacity': 0.85 }],
    // bone ring with its marrow
    ['path', { d: circ(10.2, 10.6, 2.2), fill: BONE, stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: circ(10.2, 10.6, 0.85), fill: MEAT, stroke: INK, 'stroke-width': 0.6, 'stroke-opacity': 0.5 }],
    // gloss
    ['path', { d: 'M6.5 9.8Q6.6 8 8.2 7', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: sparkleD(21.6, 2.2, 1.5), fill: VAR('sky'), class: 'wm-deco' }],
    ['path', { d: sparkleD(2.1, 21.9, 1), fill: VAR('lemon'), class: 'wm-deco' }],
  ]
}
