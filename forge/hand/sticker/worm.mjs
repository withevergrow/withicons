// forge/hand/sticker/worm.mjs — a die-cut earthworm: a pink tube body curling up at the tail and arching to a round head with a beady eye and a smile, ring segments across the body; replaces the generated drawing, a blue wavy ribbon with no head that read as a wave.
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

const BODY = 'M6.6 14.6C6.6 13 4.2 12.8 3.8 14.8C3.4 17 5.6 18.6 8 18.2C10.6 17.8 11.4 14.4 13.6 13.4C15.4 12.6 16.6 12.4 17.6 10.6'
// a point and normal on a cubic, for the ring segments
const cub = (p, t) => {
  const u = 1 - t
  const x = u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6]
  const y = u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7]
  const dx = 3 * u * u * (p[2] - p[0]) + 6 * u * t * (p[4] - p[2]) + 3 * t * t * (p[6] - p[4])
  const dy = 3 * u * u * (p[3] - p[1]) + 6 * u * t * (p[5] - p[3]) + 3 * t * t * (p[7] - p[5])
  const l = Math.hypot(dx, dy)
  return [x, y, -dy / l, dx / l]
}
const SEGS = [[3.8, 14.8, 3.4, 17, 5.6, 18.6, 8, 18.2], [8, 18.2, 10.6, 17.8, 11.4, 14.4, 13.6, 13.4]]
const RINGS = [[0, 0.75], [1, 0.25], [1, 0.55], [1, 0.85]].map(([i, t]) => {
  const [x, y, nx, ny] = cub(SEGS[i], t), h = 1.15
  return `M${f(x - nx * h)} ${f(y - ny * h)}L${f(x + nx * h)} ${f(y + ny * h)}`
}).join('')
const HEAD = circ(18.4, 9.2, 2.7)
export default function render() {
  const pink = R('c1', '#FF8FB8')
  return [
    ...paper(HEAD, [[BODY, 3.6]]),
    ['path', { d: BODY, stroke: INK, 'stroke-width': 4.9 }],
    ['path', { d: BODY, stroke: pink, 'stroke-width': 3.4 }],
    ['path', { d: RINGS, stroke: INK, 'stroke-width': 0.7, 'stroke-opacity': 0.55 }],
    ['path', { d: HEAD, fill: pink, stroke: INK, 'stroke-width': W }],
    ['path', { d: circ(19.3, 8.6, 0.7), fill: INK }],
    ['path', { d: 'M17.6 10.6Q18.8 11.4 20 10.4', stroke: INK, 'stroke-width': 0.8 }],
    ['path', { d: circ(17, 10, 0.5), fill: R('accent', '#FF5C8A'), opacity: 0.8 }],
    gloss('M16.9 8.1Q17.3 7.2 18.1 7'),
    gloss('M10.4 16.6Q11.2 15.6 12 15', { 'stroke-width': 0.8 }),
    ['path', { d: sparkleD(5, 6.4, 1.6), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: sparkleD(21.2, 18.4, 1.1), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
