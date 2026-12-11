// forge/hand/kawaii/elephant.mjs: a pink side-view elephant facing right: round head on a chubby body, a big floppy ear
// over the join, a curled trunk clear of the front leg, a tail, dot eye and blush (replaces a bell-like pink slab).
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
const SKIN = 'var(--with-kawaii-fill-1, #FF6FA5)'
const EAR = 'var(--with-kawaii-blush, #FF6F9C)'

const BODY = 'M5 20.5V17.2C3.8 16.2 3 14.6 3 12.8C3 9.7 5.6 7.6 9 7.6H10.7A5 5 0 0 1 20.42 9.87C22 12 22.4 15.6 21.4 17.9C20.7 19.4 18.5 19.6 17.7 18.4A1 1 0 0 1 18.6 16.9C18.9 15.6 18.7 14.4 17.85 13.41A5 5 0 0 1 14.2 13.83V20.5H11.6V17.8H7.4V20.5Z'
const EARD = 'M13.2 6.6C15 6.8 15.9 8.4 15.8 10.3C15.7 12.4 14.4 13.9 12.7 13.9C11 13.9 9.8 12.5 9.8 10.4C9.8 8.1 11.3 6.4 13.2 6.6Z'

export default function render() {
  return [
    ['path', { d: 'M3.2 12Q1.8 12.9 2.1 14.5', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: BODY, fill: SKIN, 'fill-opacity': 0.78, stroke: 'none' }],
    ['path', { d: BODY, 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: EARD, fill: EAR, 'fill-opacity': 0.6, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M5.4 11.2Q5.8 9.4 7.6 8.7', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: ell(18.7, 10.4, 0.75, 0.45), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: disc(17.7, 8.3, 0.82), fill: FACE, stroke: 'none' }],
    ['path', { d: disc(17.44, 8.02, 0.28), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
