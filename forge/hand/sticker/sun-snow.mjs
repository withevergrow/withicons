// forge/hand/sticker/sun-snow.mjs — a die-cut lemon sun with short rays (top left) beside a crisp six-armed sky snowflake (bottom right); replaces the generated drawing, a pink flower and a blob of a snowflake.
import { sparkleD, heartD } from '../../styles/_sticker-path.mjs'
import { VAR, EDGE, INK, SHINE, SHADOW } from '../../styles/_sticker-tune.mjs'

const f = v => +(+v).toFixed(2)
// move an absolute path (M L H V C Q A Z)
function tf(d, dx = 0, dy = 0) {
  return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
    const o = []
    if (c === 'H') n.forEach(v => o.push(f(v + dx)))
    else if (c === 'V') n.forEach(v => o.push(f(v + dy)))
    else if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(n[i], n[i + 1], n[i + 2], n[i + 3], n[i + 4], f(n[i + 5] + dx), f(n[i + 6] + dy))
    else for (let i = 0; i < n.length; i += 2) o.push(f(n[i] + dx), f(n[i + 1] + dy))
    return c + o.join(' ')
  })
}
const oval = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(cy)}A${f(rx)} ${f(ry)} 0 0 1 ${f(cx - rx)} ${f(cy)}Z`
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
  ['path', { d, stroke: INK, 'stroke-width': f(core + 1.3), ...attrs }],
  ['path', { d, stroke: fill, 'stroke-width': core, ...attrs }],
]

const shine = (d, o = 0.9) => ['path', { d, stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': o, class: 'wm-shine' }]
const sparkle = (x, y, r, c) => ['path', { d: sparkleD(x, y, r), fill: VAR(c), class: 'wm-deco' }]
const heart = (x, y, r, c) => ['path', { d: heartD(x, y, r), fill: VAR(c), class: 'wm-deco' }]
const W = 1.3
const SX = 8.4, SY = 8.4, SR = 3.1
const RAYS = [0, 90, 135, 180, 225, 270, 315].map(a => {
  const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
  return `M${f(SX + c * 4.6)} ${f(SY + s * 4.6)}L${f(SX + c * 5.7)} ${f(SY + s * 5.7)}`
}).join('')
const FX = 16.5, FY = 16.25, FR = 4.6
const FLAKE = [0, 1, 2, 3, 4, 5].map(i => {
  const t = (i * 60 - 90) * Math.PI / 180
  const P = (r, a = t) => `${f(FX + r * Math.cos(a))} ${f(FY + r * Math.sin(a))}`
  // the arm, then a forward V of two little branches near its tip
  const bx = FX + 2.7 * Math.cos(t), by = FY + 2.7 * Math.sin(t)
  const Bp = da => `${f(bx + 1.5 * Math.cos(t + da))} ${f(by + 1.5 * Math.sin(t + da))}`
  return `M${P(1.2)}L${P(FR)}M${Bp(-0.8)}L${P(2.7)}L${Bp(0.8)}`
}).join('')
export default function render() {
  const flake = FLAKE
  return [
    ...paper(oval(SX, SY, SR), [[RAYS, 1.1], [flake, 1.2]]),
    ['path', { d: RAYS, stroke: INK, 'stroke-width': 2.9 }],
    ['path', { d: RAYS, stroke: VAR('lemon'), 'stroke-width': 1.6 }],
    ['path', { d: oval(SX, SY, SR), fill: VAR('lemon'), stroke: INK, 'stroke-width': W }],
    shine('M6.5 7.8Q6.8 6.8 7.7 6.4'),
    ['path', { d: flake, stroke: INK, 'stroke-width': 2.4, class: 'wm-a' }],
    ['path', { d: flake, stroke: VAR('sky'), 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: oval(FX, FY, 1.2), fill: VAR('sky'), stroke: INK, 'stroke-width': 1, class: 'wm-a' }],
    sparkle(20.6, 4.4, 1.6, 'bubblegum'),
    sparkle(3.8, 20, 1.1, 'grape'),
  ]
}
