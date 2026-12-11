// forge/hand/kawaii/pretzel.mjs: a classic pretzel knot in warm tan dough with a clean over-under crossing, white salt
// flecks and a little face on the bottom loop (replaces an empty outline whose only colour was a sparkle).
const FACE = 'var(--with-kawaii-face, #34231E)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const r2 = n => Math.round(n * 100) / 100
const ell = (x, y, rx, ry) => `M${r2(x - rx)} ${r2(y)}a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(2 * rx)} 0a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(-2 * rx)} 0Z`
const disc = (x, y, r) => ell(x, y, r, r)
// dot eyes with glints, a small smile and blush; (x, y) = middle of the eye line, s = scale
function face(x, y, s = 1, blush = true) {
  const ex = 1.2 * s, er = 0.58 * s, out = []
  if (blush) out.push(['path', { d: ell(x - 2.15 * s, y + 0.95 * s, 0.72 * s, 0.44 * s) + ell(x + 2.15 * s, y + 0.95 * s, 0.72 * s, 0.44 * s), fill: BLUSH, 'fill-opacity': 0.6, stroke: 'none' }])
  out.push(['path', { d: disc(x - ex, y, er) + disc(x + ex, y, er), fill: FACE, stroke: 'none' }])
  out.push(['path', { d: `M${r2(x - 0.5 * s)} ${r2(y + 0.7 * s)}Q${r2(x)} ${r2(y + 1.3 * s)} ${r2(x + 0.5 * s)} ${r2(y + 0.7 * s)}`, stroke: FACE, 'stroke-width': r2(0.55 * s) }])
  out.push(['path', { d: disc(x - ex - 0.2 * s, y - 0.22 * s, 0.21 * s) + disc(x + ex - 0.2 * s, y - 0.22 * s, 0.21 * s), fill: SHINE, stroke: 'none', class: 'wm-shine' }])
  return out
}
// a rounded tube: ink rim with a colour core
const tube = (d, w, paint, cls = 'wm-k', core = 1.1) => [
  ['path', { d, 'stroke-width': w, class: cls }],
  ['path', { d, stroke: paint, 'stroke-width': r2(w - 2 * core), class: cls }],
]
const DOUGH = 'var(--with-kawaii-fill-2, #FF9A66)'
const SPARK = 'var(--with-kawaii-sparkle, #FFD23A)'

const ROPE = 'M6.6 15.8C8.6 14.2 10.6 12.8 12 11.2C13.4 9.6 14 7.6 14.6 6C15.3 4.2 16.4 3.4 17.6 3.5C19.6 3.7 20.6 6 20.5 8.8C20.4 14.6 16.8 18.8 12 18.8C7.2 18.8 3.6 14.6 3.5 8.8C3.4 6 4.4 3.7 6.4 3.5C7.6 3.4 8.7 4.2 9.4 6C10 7.6 10.6 9.6 12 11.2C13.4 12.8 15.4 14.2 17.4 15.8'
const OVER = 'M9.4 6C10 7.6 10.6 9.6 12 11.2C13.4 12.8 15.4 14.2 17.4 15.8'
const BELLY = 'M9 18.35Q12 19.3 15 18.35'

export default function render() {
  return [
    ['path', { d: ROPE, 'stroke-width': 4.6, class: 'wm-k' }],
    ['path', { d: BELLY, 'stroke-width': 6, class: 'wm-k' }],
    ['path', { d: ROPE, stroke: DOUGH, 'stroke-width': 2.6, class: 'wm-k' }],
    ['path', { d: BELLY, stroke: DOUGH, 'stroke-width': 4, class: 'wm-k' }],
    ['path', { d: OVER, 'stroke-width': 4.6, 'stroke-linecap': 'butt', class: 'wm-k' }],
    ['path', { d: OVER, stroke: DOUGH, 'stroke-width': 2.6, 'stroke-linecap': 'butt', class: 'wm-k' }],
    ['path', { d: 'M3.5 8.8Q3.5 6.6 4.6 5.2M17.4 3.5Q18.9 3.6 19.7 4.9', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: ell(4, 12.4, 0.4, 0.28) + ell(20, 11.8, 0.4, 0.28) + ell(14.3, 7.2, 0.4, 0.28) + ell(10, 13.6, 0.4, 0.28) + ell(18.2, 4.1, 0.4, 0.28), fill: SHINE, stroke: 'none' }],
    ...face(12, 18.3, 0.62),
    ['path', { d: 'M20.6 1.6Q20.75 3.15 22.3 3.3Q20.75 3.45 20.6 5Q20.45 3.45 18.9 3.3Q20.45 3.15 20.6 1.6Z', fill: SPARK, stroke: 'none', class: 'wm-deco' }],
  ]
}
