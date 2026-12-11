// forge/hand/sticker/peacock-feather.mjs — a die-cut peacock feather on the diagonal: a thin curved quill, a broad teal vane with a mint heart and a bold eye at the tip (gold, sky and deep-blue rings); replaces the generated drawing, a yellow teardrop on a pink stem that read as a balloon or a drumstick.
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

const VANE = 'var(--with-sticker-c1, #17B8A6)'
const GOLD = 'var(--with-sticker-c2, #FFD43B)'
const RING = 'var(--with-sticker-c3, #5BC6FF)'
const CORE = 'var(--with-sticker-c4, #2B3FB8)'

// local frame: x along the feather from the base B, y across it
const B = [6.4, 18.5], U = (() => { const x = 12, y = -13.1, l = Math.hypot(x, y); return [x / l, y / l] })(), Nn = [-U[1], U[0]]
const G = (x, y) => `${f(B[0] + U[0] * x + Nn[0] * y)} ${f(B[1] + U[1] * x + Nn[1] * y)}`
const L = 17.4
const VANE_D = `M${G(0, 0)}C${G(3.4, 2.4)} ${G(7, 5.4)} ${G(11.6, 5.4)}C${G(15.6, 5.4)} ${G(L, 2.9)} ${G(L, 0)}C${G(L, -2.9)} ${G(15.6, -5.4)} ${G(11.6, -5.4)}C${G(7, -5.4)} ${G(3.4, -2.4)} ${G(0, 0)}Z`
const QUILL = `M${G(-3.6, -0.7)}Q${G(-1.5, 0.2)} ${G(0, 0)}`
const SHAFT = `M${G(0.8, 0)}Q${G(4.5, 0.1)} ${G(7.4, 0)}`
const E = [12.3, 0]
const at = (x, y) => G(x, y).split(' ').map(Number)
const eye = r => { const [x, y] = at(...E); return circ(x, y, r) }
// the bright inner vane around the eye
const INNER = (() => { const [x, y] = at(...E); return tf(VANE_D, 0, 0, 0.66, x, y) })()

export default function render() {
  return [
    ...paper(VANE_D, [[QUILL, 0]]),
    ['path', { d: QUILL, stroke: INK, 'stroke-width': W }],
    ['path', { d: VANE_D, fill: VANE, stroke: INK, 'stroke-width': 1.3 }],
    ['path', { d: INNER, fill: VAR('mint') }],
    ['path', { d: SHAFT, stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.7 }],
    // the eye (twinkles)
    ['path', { d: eye(3), fill: GOLD, stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: eye(1.95), fill: RING, class: 'wm-a' }],
    ['path', { d: eye(1.1), fill: CORE, stroke: INK, 'stroke-width': 0.8, class: 'wm-a' }],
    ['path', { d: `M${G(11.8, 0.45)}L${G(11.81, 0.45)}`, stroke: SHINE, 'stroke-width': 0.7, class: 'wm-a' }],
    ['path', { d: `M${G(4.4, -2.6)}Q${G(6.6, -4)} ${G(8.8, -4.2)}`, stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: sparkleD(5.2, 4.6, 1.5), fill: VAR('bubblegum'), class: 'wm-deco' }],
    ['path', { d: sparkleD(20.6, 20.2, 1), fill: VAR('grape'), class: 'wm-deco' }],
  ]
}
