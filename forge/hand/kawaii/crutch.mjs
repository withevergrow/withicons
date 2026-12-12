// forge/hand/kawaii/crutch.mjs: a chunky underarm crutch: a pink padded arm rest with a little face, two lavender side
// rails joined by a yellow hand grip, a collar, a single shaft and an orange rubber tip (replaces spindly bare strokes).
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
const PAD = 'var(--with-kawaii-fill-1, #FF6FA5)'
const RAIL = 'var(--with-kawaii-fill-6, #A98BFF)'
const GRIP = 'var(--with-kawaii-fill-3, #FFD23A)'
const TIP = 'var(--with-kawaii-fill-2, #FF9A66)'

const PADD = 'M7.6 2.6Q12 1.4 16.4 2.6A1.9 1.9 0 0 1 16.4 6.4Q12 5.6 7.6 6.4A1.9 1.9 0 0 1 7.6 2.6Z'
const GRIPD = 'M8.2 8.6H15.8A1.2 1.2 0 0 1 15.8 11H8.2A1.2 1.2 0 0 1 8.2 8.6Z'
const TIPD = 'M10.2 19H13.8V20.4Q13.8 22 12.2 22H11.8Q10.2 22 10.2 20.4Z'

export default function render() {
  return [
    ...tube('M8.9 6L11 13.8M15.1 6L13 13.8', 3.4, RAIL, 'wm-k', 0.65),
    ...tube('M12 14.4V19.4', 3.6, RAIL, 'wm-k', 0.65),
    ['path', { d: 'M10.3 13.4H13.7V15.2H10.3Z', fill: 'currentColor', 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: TIPD, fill: TIP, 'fill-opacity': 0.95, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: GRIPD, fill: GRIP, 'fill-opacity': 0.95, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: PADD, fill: PAD, 'fill-opacity': 0.85, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M7.4 3.9Q8.2 3.3 9.2 3.2', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ...face(12, 3.7, 0.62),
  ]
}
