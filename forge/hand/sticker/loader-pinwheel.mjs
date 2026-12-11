// forge/hand/sticker/loader-pinwheel.mjs — a die-cut paper pinwheel: four separate candy blades (pink, lemon, sky, mint) curling round a paper centre pin; replaces the generated drawing, a yellow ball with dark swirl lines.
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
// blade 0 sits top-right; the others are quarter turns about (12, 12)
const B0 = [[12.7, 10.9], [12.7, 3.2], [17.6, 3.2, 19.6, 6.6], [15.2, 7, 12.7, 10.9]]
const turn = (p, k) => { let [x, y] = p; for (let i = 0; i < k; i++) [x, y] = [24 - y, x]; return [x, y] }
const blade = k => {
  const q = B0.map(seg => { const o = []; for (let i = 0; i < seg.length; i += 2) o.push(...turn([seg[i], seg[i + 1]], k)); return o.map(f) })
  return `M${q[0].join(' ')}L${q[1].join(' ')}Q${q[2].join(' ')}Q${q[3].join(' ')}Z`
}
const COLS = ['bubblegum', 'lemon', 'sky', 'mint']
export default function render() {
  const blades = [0, 1, 2, 3].map(blade)
  return [
    ...paper(blades.join('') + oval(12, 12, 2.6)),
    ...blades.map((d, k) => ['path', { d, fill: VAR(COLS[k]), stroke: INK, 'stroke-width': W }]),
    ['path', { d: oval(12, 12, 1.7), fill: EDGE, stroke: INK, 'stroke-width': W }],
    shine('M14 4.8Q15.6 4.8 16.6 5.6'),
    sparkle(20.8, 20.6, 1.5, 'grape'),
  ]
}
