// forge/hand/sticker/avatar-monster.mjs — a die-cut fuzzy monster: a round lilac body with a scalloped fur edge, two antennae with lemon tips, one big blinking eye and a wide toothy grin; replaces the generated drawing, a pink arch with one eye and side blobs that read as a camera or an ear.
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

const BODY = 'var(--with-sticker-grape, #A98BFF)'
const TIP = 'var(--with-sticker-lemon, #FFD43B)'

const C = [11.75, 12.9], R = 7.1, N = 14
let FUR = ''
for (let i = 0; i < N; i++) {
  const a0 = -Math.PI / 2 + i * 2 * Math.PI / N, a1 = a0 + 2 * Math.PI / N
  const p = a => [f(C[0] + R * Math.cos(a)), f(C[1] + R * Math.sin(a))]
  const [x0, y0] = p(a0), [x1, y1] = p(a1)
  FUR += (i ? '' : `M${x0} ${y0}`) + `A1.75 1.75 0 0 1 ${x1} ${y1}`
}
FUR += 'Z'
const ANT = 'M9.3 6.6Q8.4 4.6 6.9 3.9M14.2 6.6Q15.1 4.6 16.6 3.9'
const KNOBS = circ(6.6, 3.8, 1.3) + circ(16.9, 3.8, 1.3)
const MOUTH = 'M7.9 14.5Q11.75 15.3 15.6 14.5Q15 19 11.75 19Q8.5 19 7.9 14.5Z'
const TEETH = 'M9.2 14.85L9.85 16.2L10.5 15.02ZM11.1 15.1L11.75 16.45L12.4 15.1ZM13 15.02L13.65 16.2L14.3 14.85Z'

export default function render() {
  return [
    ...paper(FUR + KNOBS, [[ANT, 0]]),
    ['path', { d: ANT, stroke: INK, 'stroke-width': W }],
    ['path', { d: KNOBS, fill: TIP, stroke: INK, 'stroke-width': 1.2 }],
    ['path', { d: FUR, fill: BODY, stroke: INK, 'stroke-width': W }],
    ['path', { d: 'M6.4 12.6Q6.4 10.4 7.9 8.9', stroke: SHINE, 'stroke-width': 1, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    // one big eye (blinks)
    ['path', { d: circ(11.75, 10.25, 2.7), fill: EDGE, stroke: INK, 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: circ(11.95, 10.45, 1.35), fill: INK, class: 'wm-a' }],
    ['path', { d: 'M11.45 9.85h.01', stroke: SHINE, 'stroke-width': 0.8, class: 'wm-a' }],
    // toothy grin and cheeks
    ['path', { d: MOUTH, fill: INK, stroke: INK, 'stroke-width': 0.9 }],
    ['path', { d: TEETH, fill: EDGE, stroke: EDGE, 'stroke-width': 0.35 }],
    ['path', { d: circ(7, 13.4, 0.9) + circ(16.5, 13.4, 0.9), fill: VAR('bubblegum'), 'fill-opacity': 0.55 }],
    ['path', { d: sparkleD(21.6, 2.6, 1.4), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
