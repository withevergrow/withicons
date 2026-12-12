// forge/hand/kawaii/person-dancing.mjs: a chibi dancer mid-twirl: round skin head with a hair bun, dot eyes and blush,
// a flared pink dress, one arm thrown up and one bent out, one leg kicked; limbs are skin tubes (replaces a stick figure).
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
const SKIN = 'var(--with-kawaii-c1, #F9E2D0)'
const HAIR = 'var(--with-kawaii-c2, #655046)'
const DRESS = 'var(--with-kawaii-fill-1, #FF6FA5)'
const SPARK = 'var(--with-kawaii-sparkle, #FFD23A)'

const HEAD = disc(11.5, 5.6, 3.3)
const HAIRD = 'M8.25 5.4A3.3 3.3 0 0 1 14.75 5.1C13.6 4.9 12.2 4.2 11.6 3.2C10.8 4.4 9.6 5.1 8.25 5.4Z'
const BUN = disc(13.9, 2.7, 1.25)
const DRESSD = 'M10.1 9.6H13.1C13.9 9.6 14.3 10.1 14.5 10.8L16.6 16.1Q12 17.6 7.2 16.1L8.8 10.8C9 10.1 9.4 9.6 10.1 9.6Z'

export default function render() {
  return [
    ...tube('M13.6 10.6L16.4 9.2L18.3 5.6', 3.4, SKIN, 'wm-k', 0.85),
    ...tube('M9.4 10.8L6.6 12.2L5.2 10', 3.4, SKIN, 'wm-k', 0.85),
    ...tube('M10.4 16L10.1 20.6', 3.4, SKIN, 'wm-k', 0.85),
    ...tube('M13.4 16L15.9 18.4L18.4 18', 3.4, SKIN, 'wm-k', 0.85),
    ['path', { d: DRESSD, fill: DRESS, 'fill-opacity': 1, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M9.6 14.6Q9.8 12.4 10.8 11.2', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BUN, fill: HAIR, 'fill-opacity': 0.95, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: HEAD, fill: SKIN, 'fill-opacity': 0.97, stroke: 'none' }],
    ['path', { d: HAIRD, fill: HAIR, 'fill-opacity': 0.95, stroke: 'none' }],
    ['path', { d: HEAD + HAIRD, 'stroke-width': 1.5, class: 'wm-k' }],
    ...face(11.5, 6.6, 0.72),
    ['path', { d: 'M4.6 3.2Q4.75 4.75 6.3 4.9Q4.75 5.05 4.6 6.6Q4.45 5.05 2.9 4.9Q4.45 4.75 4.6 3.2Z', fill: SPARK, stroke: 'none', class: 'wm-deco' }],
  ]
}
