// forge/hand/kawaii/person-cycling.mjs: a chibi rider on a bike riding right: two baby-blue wheels with hubs, one clean
// frame triangle, seat and handlebars, a sky shirt, lavender leg on the pedal, skin arm to the bar and a round face.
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
const WHEEL = 'var(--with-kawaii-fill-5, #5AB4FF)'
const FRAME = 'var(--with-kawaii-fill-1, #FF6FA5)'

const HEAD = disc(13.8, 4.6, 2.9)
const HAIRD = 'M10.9 4.4A2.9 2.9 0 0 1 16.7 4.6C15.9 4.1 15.2 3.4 14.9 2.6C13.8 3.6 12.4 4.2 10.9 4.4Z'

export default function render() {
  return [
    ['path', { d: disc(5.6, 17.4, 3.4) + disc(18.4, 17.4, 3.4), fill: WHEEL, 'fill-opacity': 0.5, 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: disc(5.6, 17.4, 0.8) + disc(18.4, 17.4, 0.8), fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ...tube('M5.6 17.4L9.6 12.8H15.8L11.6 17.4ZM15.8 12.8L18.4 17.4', 2.6, FRAME, 'wm-k', 0.7),
    ['path', { d: 'M15.8 12.8L15.2 10.6H17.2', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M8.4 12.2H10.8', 'stroke-width': 1.8, class: 'wm-k' }],
    ...tube('M10 11.4L13.4 13.2L11.8 17', 3.4, PANTS, 'wm-k', 0.85),
    ...tube('M10.2 11L12.2 8.4', 4.6, SHIRT, 'wm-k', 0.85),
    ...tube('M12.6 9L16.2 10.6', 2.8, SKIN, 'wm-k', 0.75),
    ['path', { d: HEAD, fill: SKIN, 'fill-opacity': 0.97, stroke: 'none' }],
    ['path', { d: HAIRD, fill: HAIR, 'fill-opacity': 0.95, stroke: 'none' }],
    ['path', { d: HEAD + HAIRD, 'stroke-width': 1.4, class: 'wm-k' }],
    ...face(14.2, 5.4, 0.66),
  ]
}
