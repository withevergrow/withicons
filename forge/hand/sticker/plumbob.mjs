// forge/hand/sticker/plumbob.mjs — a die-cut floating gem: a tall slim double pyramid (taller upper point) turned a little, a lime lit left facet, mid greens and a deep green right facet split by a centre ridge and a girdle, a gloss edge and sparkles; new icon drawn by hand for the sticker style.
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

const TOP = [12, 2.6], BOT = [12, 21.3], L = [6.5, 13.7], M = [11.1, 14.7], Rr = [17.5, 13.7]
const P = p => `${p[0]} ${p[1]}`
const GEM = `M${P(TOP)}L${P(Rr)}L${P(BOT)}L${P(L)}Z`
const LIME = R('c2', '#C4F45C'), MID = R('c1', '#35C14C'), LEAF = R('c4', '#7EE05A'), DEEP = R('c3', '#13853A')

export default function render() {
  return [
    ...paper(GEM),
    ['path', { d: `M${P(TOP)}L${P(L)}L${P(M)}Z`, fill: LIME }],
    ['path', { d: `M${P(TOP)}L${P(M)}L${P(Rr)}Z`, fill: MID }],
    ['path', { d: `M${P(L)}L${P(M)}L${P(BOT)}Z`, fill: LEAF }],
    ['path', { d: `M${P(M)}L${P(Rr)}L${P(BOT)}Z`, fill: DEEP }],
    // ridge and girdle
    ['path', { d: `M${P(TOP)}L${P(M)}L${P(BOT)}M${P(L)}L${P(M)}L${P(Rr)}`, stroke: INK, 'stroke-width': 0.9, 'stroke-opacity': 0.55 }],
    ['path', { d: GEM, stroke: INK, 'stroke-width': W }],
    // highlight edge down the lit facet
    gloss('M11.2 5.4L8.6 11.8'),
    ['path', { d: 'M9.4 16.2h.01', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.8, class: 'wm-shine' }],
    ['path', { d: sparkleD(19.6, 4.6, 1.7), fill: VAR('lemon'), class: 'wm-deco' }],
    ['path', { d: sparkleD(4.2, 19.6, 1.1), fill: VAR('sky'), class: 'wm-deco' }],
  ]
}
