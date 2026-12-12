// forge/hand/sticker/dragon-head.mjs — a die-cut festival dragon, front on: a red head with two gold antler horns, two big eyes under bold brows, a gold snout with nostrils and a fanged grin, one smooth paper outline; replaces the generated drawing, whose whiskers, frills and jagged cut-line collapsed into a red mess at 24px.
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

const HEAD = 'var(--with-sticker-c1, #FF4F5E)'
const GOLD = 'var(--with-sticker-c2, #FFC83D)'

const SKULL = 'M6.4 11.2C6.2 7.4 8.7 5.1 12 5.1C15.3 5.1 17.8 7.4 17.6 11.2C19.1 12.2 19.6 14.1 19.2 15.9C18.7 18.5 16.2 19.8 12 19.8C7.8 19.8 5.3 18.5 4.8 15.9C4.4 14.1 4.9 12.2 6.4 11.2Z'
// forked antler horns swept up and out (tubes)
const HORNS = 'M9.2 6Q8 4.2 6.4 2.8M7.7 4.2Q6.2 4.3 4.9 5.1M14.8 6Q16 4.2 17.6 2.8M16.3 4.2Q17.8 4.3 19.1 5.1'
const SNOUT = 'M7.2 13.4C7.6 12.2 9.6 11.7 12 11.7C14.4 11.7 16.4 12.2 16.8 13.4C17 14 16.6 14.5 15.8 14.6L8.2 14.6C7.4 14.5 7 14 7.2 13.4Z'
const MOUTH = 'M7.8 15.4Q12 16.4 16.2 15.4Q15.4 18.1 12 18.1Q8.6 18.1 7.8 15.4Z'
const FANGS = 'M8.9 15.75L9.55 17.25L10.2 15.95ZM15.1 15.75L14.45 17.25L13.8 15.95Z'

// the art set a little smaller and lower so the antlers keep their paper
const Z = d => tf(d, 0, 0.55, 0.9, 12, 12)

export default function render() {
  return [
    ...paper(Z(SKULL), [[Z(HORNS), 1.45]]),
    ...tube(Z(HORNS), GOLD, 1.45, { class: 'wm-a' }),
    ['path', { d: Z(SKULL), fill: HEAD, stroke: INK, 'stroke-width': W }],
    ['path', { d: Z(SNOUT), fill: GOLD, stroke: INK, 'stroke-width': 1.1 }],
    // eyes under bold brows
    ['path', { d: Z(circ(9.4, 9.4, 1.55) + circ(14.6, 9.4, 1.55)), fill: EDGE, stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: Z(circ(9.6, 9.6, 0.8) + circ(14.4, 9.6, 0.8)), fill: INK }],
    ['path', { d: Z('M7.5 7.3L10.5 7.9M16.5 7.3L13.5 7.9'), stroke: INK, 'stroke-width': 1.2 }],
    // nostrils, grin and fangs
    ['path', { d: Z(circ(10.3, 13.1, 0.7) + circ(13.7, 13.1, 0.7)), fill: INK }],
    ['path', { d: Z(MOUTH), fill: INK, stroke: INK, 'stroke-width': 0.8 }],
    ['path', { d: Z(FANGS), fill: EDGE, stroke: EDGE, 'stroke-width': 0.4 }],
    // gloss
    ['path', { d: Z('M6.3 15.2Q6.1 13.7 6.9 12.6'), stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    ['path', { d: sparkleD(21.6, 2.6, 1.4), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: sparkleD(2.1, 21.9, 1), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
