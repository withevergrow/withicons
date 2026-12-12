// forge/hand/kawaii/person-walking.mjs: a chibi walker striding right: round head with hair, dot eyes and blush, a sky
// shirt, lavender trousers in mid-stride and swinging skin arms (replaces a heavy black stick figure with a dot head).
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
const SHIRT = 'var(--with-kawaii-c4, #95B9EE)'
const PANTS = 'var(--with-kawaii-fill-6, #A98BFF)'

const HEAD = disc(12.2, 5.3, 3.3)
const HAIRD = 'M8.9 5.1A3.3 3.3 0 0 1 15.5 5.3C14.6 4.7 13.8 3.9 13.4 3C12.2 4.1 10.6 4.8 8.9 5.1Z'
const TORSO = 'M10.4 9.4H13.6C14.5 9.4 15 10 15 10.9V14.9H9V10.9C9 10 9.5 9.4 10.4 9.4Z'

export default function render() {
  return [
    ...tube('M10.2 11L8 14.2', 3.2, SKIN, 'wm-k', 0.85),
    ...tube('M10.6 14.6L8.2 20.6', 3.6, PANTS, 'wm-k', 0.85),
    ...tube('M13.4 14.6L15.8 20.6', 3.6, PANTS, 'wm-k', 0.85),
    ['path', { d: TORSO, fill: SHIRT, 'fill-opacity': 1, 'stroke-width': 1.6, class: 'wm-k' }],
    ...tube('M13.8 11L16.4 13.8', 3.2, SKIN, 'wm-k', 0.85),
    ['path', { d: 'M10.4 13.6Q10.4 11.4 11.4 10.6', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: HEAD, fill: SKIN, 'fill-opacity': 0.97, stroke: 'none' }],
    ['path', { d: HAIRD, fill: HAIR, 'fill-opacity': 0.95, stroke: 'none' }],
    ['path', { d: HEAD + HAIRD, 'stroke-width': 1.5, class: 'wm-k' }],
    ...face(12.6, 6.2, 0.72),
  ]
}
