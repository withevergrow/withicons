// forge/hand/sticker/blinds.mjs — a die-cut window with blinds: a grape frame and headrail, lemon slats stacked down two thirds of the sky window pane, a bottom rail and a pull cord with a bead; replaces the generated drawing, which read as a scroll or a book with a green spine.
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

const FRAME = 'M4.4 3.4H19.6A1 1 0 0 1 20.6 4.4V19.6A1 1 0 0 1 19.6 20.6H4.4A1 1 0 0 1 3.4 19.6V4.4A1 1 0 0 1 4.4 3.4Z'
const GLASS = 'M5.4 5.4H18.6V18.6H5.4Z'
const SLATS = 'M5.4 6.6H18.6V14.6H5.4Z'
const RAIL = 'M3 4.2A1 1 0 0 1 4 3.2H20A1 1 0 0 1 21 4.2V5.6A1 1 0 0 1 20 6.6H4A1 1 0 0 1 3 5.6Z'
export default function render() {
  return [
    ...paper(FRAME),
    ['path', { d: FRAME, fill: R('c2', '#A98BFF') }],
    ['path', { d: GLASS, fill: R('c4', '#5BC6FF'), stroke: INK, 'stroke-width': 1.1 }],
    gloss('M15.6 16.2L17 17.6', { 'stroke-width': 0.9 }),
    // the blind
    ['path', { d: SLATS, fill: R('c1', '#FFD43B'), class: 'wm-a' }],
    ['path', { d: 'M5.4 8.6H18.6M5.4 10.6H18.6M5.4 12.6H18.6', stroke: INK, 'stroke-width': 0.8, 'stroke-opacity': 0.6, class: 'wm-a' }],
    ['path', { d: 'M5 14.8H19', stroke: INK, 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: SLATS, stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: FRAME, stroke: INK, 'stroke-width': W }],
    ['path', { d: RAIL, fill: R('c2', '#A98BFF'), stroke: INK, 'stroke-width': W }],
    gloss('M5.2 4.6H8.4', { 'stroke-width': 0.8 }),
    // pull cord
    ['path', { d: 'M16.6 15V17.2', stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: circ(16.6, 17.8, 0.8), fill: R('accent', '#FF6FB5'), stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: sparkleD(21.6, 21.4, 1.3), fill: VAR('bubblegum'), class: 'wm-deco' }],
  ]
}
