// forge/hand/sticker/person-walking.mjs — a die-cut walker: one chunky mint figure with a round head, an upright solid torso, arms swinging front and back and a clear stride, weighted like person-cycling; replaces the generated drawing, whose thin sprawling limbs looked off-balance.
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

const LIMBS = 'M12.8 9L14.8 11.4L16.8 12.4M12.8 9L10.6 11L9.8 13.6M12.2 13.6L14.2 16.6L15 20.4H16.4M12.2 13.6L10.6 17L8.2 20'
const TORSO = 'M12.9 8.6L12.2 13.6'
const HEAD = circ(13.6, 4.4, 2.2)
export default function render() {
  const body = R('c1', '#3FDDA4')
  return [
    ...paper(HEAD, [[LIMBS, 3.7], [TORSO, 4.8]]),
    ['path', { d: LIMBS, stroke: INK, 'stroke-width': 3.7 }],
    ['path', { d: TORSO, stroke: INK, 'stroke-width': 4.8 }],
    ['path', { d: LIMBS, stroke: body, 'stroke-width': 2.4 }],
    ['path', { d: TORSO, stroke: body, 'stroke-width': 3.5 }],
    ['path', { d: HEAD, fill: body, stroke: INK, 'stroke-width': W }],
    gloss('M12.5 4Q12.7 3.2 13.4 3', { 'stroke-width': 0.9 }),
    gloss('M12.3 10.2L12.1 11.8', { 'stroke-width': 0.8 }),
    ['path', { d: sparkleD(19.6, 4.8, 1.6), fill: VAR('bubblegum'), class: 'wm-deco' }],
    ['path', { d: sparkleD(4.4, 6.4, 1.1), fill: VAR('lemon'), class: 'wm-deco' }],
  ]
}
