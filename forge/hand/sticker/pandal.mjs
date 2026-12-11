// forge/hand/sticker/pandal.mjs — a die-cut festival pandal: a peach peaked canopy with a lemon finial and a scalloped valance, two posts framing a soft pink inner cloth, a hanging lamp and a platform; replaces the generated drawing, a dark ink mass with a tiny yellow top that clotted at 24px.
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

const ROOF = VAR('peach')
const TRIM = VAR('lemon')
const CLOTH = VAR('bubblegum')
const BASE = VAR('grape')

const ROOF_D = 'M3.6 9.4L11.1 3.9Q11.75 3.4 12.4 3.9L19.9 9.4Q20.4 10 19.7 10.2L3.8 10.2Q3.1 10 3.6 9.4Z'
// scallops hanging under the roof edge
let VAL = 'M4 10.2L19.5 10.2'
{
  const n = 5, x0 = 4, w = (19.5 - 4) / n
  for (let i = n - 1; i >= 0; i--) VAL += (i === n - 1 ? '' : '') + `A${f(w / 2)} ${f(w / 2.4)} 0 0 1 ${f(x0 + i * w)} 10.2`
  VAL += 'Z'
}
const POSTS = 'M5.4 11.6L5.4 18.6M18.1 11.6L18.1 18.6'
const INNER = 'M5.4 11.6L18.1 11.6L18.1 18.6L5.4 18.6Z'
const STAGE = 'M3.9 18.4L19.6 18.4Q20.4 18.4 20.4 19.2L20.4 19.8Q20.4 20.6 19.6 20.6L3.9 20.6Q3.1 20.6 3.1 19.8L3.1 19.2Q3.1 18.4 3.9 18.4Z'
const LAMP = 'M10.8 13.3L12.7 13.3Q13.3 13.3 13.3 13.9L13.3 15.6Q13.3 16.6 12.3 16.6L11.2 16.6Q10.2 16.6 10.2 15.6L10.2 13.9Q10.2 13.3 10.8 13.3Z'

// the art set a little smaller and lower so the paper stays inside the box
const Z = d => tf(d, 0, 0.75, 0.9, 12, 12)

export default function render() {
  return [
    ...paper(Z(ROOF_D + VAL + INNER + STAGE + circ(11.75, 3, 1.1))),
    ['path', { d: Z(INNER), fill: CLOTH, 'fill-opacity': 0.35 }],
    ['path', { d: Z('M6.4 12.6Q9 15 11.75 12.6Q14.5 15 17.1 12.6'), stroke: CLOTH, 'stroke-width': 1.2 }],
    ...tube(Z(POSTS), BASE, 1.8),
    ['path', { d: Z(STAGE), fill: BASE, stroke: INK, 'stroke-width': 1.3 }],
    // the lamp sways from the canopy
    ['path', { d: Z('M11.75 11.2L11.75 13.3'), stroke: INK, 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: Z(LAMP), fill: TRIM, stroke: INK, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: Z(VAL), fill: TRIM, stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: Z(ROOF_D), fill: ROOF, stroke: INK, 'stroke-width': W }],
    ['path', { d: Z(circ(11.75, 3, 1.1)), fill: TRIM, stroke: INK, 'stroke-width': 1.1 }],
    ['path', { d: Z('M6.6 8.4L9.6 6.2'), stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: sparkleD(21.6, 2.8, 1.4), fill: VAR('sky'), class: 'wm-deco' }],
    ['path', { d: sparkleD(2.4, 3.6, 1), fill: VAR('bubblegum'), class: 'wm-deco' }],
  ]
}
