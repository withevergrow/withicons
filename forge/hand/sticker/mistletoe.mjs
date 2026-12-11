// forge/hand/sticker/mistletoe.mjs — a die-cut mistletoe sprig hanging from a red ribbon bow: two clear pairs of green leaves fanning out and a cluster of three white berries at the join; replaces the generated drawing, whose dark purple leaves and black bow read as a moth.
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

const LEAF = 'var(--with-sticker-mint, #3FDDA4)'
const BOW = 'var(--with-sticker-c3, #FF4D6D)'
const BERRY = 'var(--with-sticker-c4, #FFFFFF)'

const J = [12, 10.6]
// a pointed leaf from the join towards angle a (0 = straight down), length l, half width w
function leaf(a, l, w) {
  const u = [Math.sin(a), Math.cos(a)], n = [u[1], -u[0]]
  const P = (s, t) => `${f(J[0] + u[0] * s + n[0] * t)} ${f(J[1] + u[1] * s + n[1] * t)}`
  return `M${P(0.6, 0)}C${P(l * 0.3, w * 1.25)} ${P(l * 0.78, w * 1.15)} ${P(l, 0)}C${P(l * 0.78, -w * 1.15)} ${P(l * 0.3, -w * 1.25)} ${P(0.6, 0)}Z`
}
const OUTER = leaf(1.22, 8.2, 2.35) + leaf(-1.22, 8.2, 2.35)
const INNER = leaf(0.42, 8.7, 2.35) + leaf(-0.42, 8.7, 2.35)
const LOOPS = 'M12 5.2C10.6 3.6 8.4 2.6 7.6 3.6C6.9 4.6 8.6 6.2 12 5.2ZM12 5.2C13.4 3.6 15.6 2.6 16.4 3.6C17.1 4.6 15.4 6.2 12 5.2Z'
const TAILS = 'M11.4 5.6L10 7.6M12.6 5.6L14 7.6'
const BERRIES = circ(10.8, 11.6, 1.35) + circ(13.2, 11.6, 1.35) + circ(12, 13.6, 1.35)

export default function render() {
  return [
    ...paper(OUTER + INNER + LOOPS + BERRIES, [[TAILS, 1.4], ['M12 5.2L12 10.6', 0]]),
    ['path', { d: 'M12 5.6L12 10.6', stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: OUTER, fill: LEAF, stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: INNER, fill: LEAF, stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: 'M7.7 12.9Q6.8 12.9 5.6 13.6M16.3 12.9Q17.2 12.9 18.4 13.6', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    // the ribbon bow
    ...tube(TAILS, BOW, 1.4),
    ['path', { d: LOOPS, fill: BOW, stroke: INK, 'stroke-width': W }],
    ['path', { d: circ(12, 5.2, 0.95), fill: BOW, stroke: INK, 'stroke-width': 1.1 }],
    // berries (the motion pulse)
    ['path', { d: BERRIES, fill: BERRY, stroke: INK, 'stroke-width': 1.2, class: 'wm-s' }],
    ['path', { d: 'M10.4 11.2h.01M12.8 11.2h.01M11.6 13.2h.01', stroke: VAR('grape'), 'stroke-width': 0.6, 'stroke-opacity': 0.6, class: 'wm-s' }],
    ['path', { d: sparkleD(21.6, 2.4, 1.4), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: heartD(2.8, 4, 1), fill: VAR('bubblegum'), class: 'wm-deco' }],
  ]
}
