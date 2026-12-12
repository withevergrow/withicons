// forge/hand/kawaii/lamp-ceiling.mjs: a pendant lamp: ceiling cup and short cord, a lavender dome shade with a sleepy-happy
// face, a yellow bulb peeking below the rim and a soft yellow light cone (replaces a jellyfish read with loose ticks).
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
const SHADE = 'var(--with-kawaii-fill-6, #A98BFF)'
const BULB = 'var(--with-kawaii-fill-3, #FFD23A)'
const SPARK = 'var(--with-kawaii-sparkle, #FFD23A)'

const DOME = 'M4.5 12.6C4.5 8.4 7.8 5.6 12 5.6C16.2 5.6 19.5 8.4 19.5 12.6Z'
const CONE = 'M7.2 13.6H16.8L20 21.6H4Z'

export default function render() {
  return [
    ['path', { d: CONE, fill: BULB, 'fill-opacity': 0.45, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M9.6 2.4H14.4M12 2.4V5.6', 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: disc(12, 13.4, 2.1), fill: BULB, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: DOME, fill: SHADE, 'fill-opacity': 0.8, 'stroke-width': 2, class: 'wm-k' }],
    ['path', { d: 'M6.6 10.2Q7.2 8 9.2 7.2', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ...face(12, 9.8, 0.72),
    ['path', { d: 'M19.8 15.4Q19.95 16.95 21.5 17.1Q19.95 17.25 19.8 18.8Q19.65 17.25 18.1 17.1Q19.65 16.95 19.8 15.4Z', fill: SPARK, stroke: 'none', class: 'wm-deco' }],
  ]
}
