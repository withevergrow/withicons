// forge/hand/kawaii/hand-metal.mjs: the horns sign as a chubby yellow hand: index and pinky raised, middle and ring curled
// into knuckle bumps, the thumb folded over them, a pink cuff and a small face on the palm (replaces an unreadable blue blob).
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
const SKIN = 'var(--with-kawaii-fill-3, #FFD23A)'
const CUFF = 'var(--with-kawaii-fill-1, #FF6FA5)'
const SPARK = 'var(--with-kawaii-sparkle, #FFD23A)'

const HAND = 'M6.6 20V17.6C5.8 16.4 5.4 14.8 5.4 13V5A1.9 1.9 0 0 1 9.2 5V10.6A1.45 1.45 0 0 1 12.1 10.6A1.45 1.45 0 0 1 15 10.6V6.6A1.8 1.8 0 0 1 18.6 6.6V13.8C18.6 16 18 17.8 16.8 19V20Z'
const THUMB = 'M5.5 13.2C7.6 12.2 10.6 11.9 12.6 12.3C13.8 12.6 13.8 14.4 12.6 14.7C10.6 15.2 8.2 15.6 5.9 16.4'
const CUFFD = 'M6.6 19.2H16.8Q17.8 19.2 17.8 20.2V20.8Q17.8 21.8 16.8 21.8H6.6Q5.6 21.8 5.6 20.8V20.2Q5.6 19.2 6.6 19.2Z'

export default function render() {
  return [
    ['path', { d: HAND, fill: SKIN, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: HAND, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: THUMB + 'Z', fill: SKIN, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: THUMB, 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: 'M12.1 10.6V12.1', 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: CUFFD, fill: CUFF, 'fill-opacity': 0.85, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M6.9 11.2V5.6', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ...face(13.2, 16.7, 0.58),
    ['path', { d: 'M21 1.2Q21.15 2.75 22.7 2.9Q21.15 3.05 21 4.6Q20.85 3.05 19.3 2.9Q20.85 2.75 21 1.2Z', fill: SPARK, stroke: 'none', class: 'wm-deco' }],
  ]
}
