// forge/hand/kawaii/fishing-rod.mjs: a chubby rod with an orange grip and a yellow reel, the line dropping to a little
// blue fish with a face hooked by its mouth (replaces bare ink lines with a single dot).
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
const GRIP = 'var(--with-kawaii-fill-2, #FF9A66)'
const REEL = 'var(--with-kawaii-fill-3, #FFD23A)'
const FISH = 'var(--with-kawaii-fill-5, #5AB4FF)'
const ACCENT = 'var(--with-kawaii-accent, #FF5C9A)'

const ROD = 'M3.5 20.5L18.5 3.5'
const BODY = 'M18.5 11.6C20.5 11.6 21.6 13.6 21.6 15.4C21.6 17.3 20.3 18.5 18.5 18.5C16.7 18.5 15.4 17.3 15.4 15.4C15.4 13.6 16.5 11.6 18.5 11.6Z'
const TAIL = 'M18.5 18.2L16.5 21.2Q18.5 20.5 20.5 21.2Z'

export default function render() {
  return [
    ['path', { d: ROD, 'stroke-width': 1.35, class: 'wm-k' }],
    ...tube('M4 19.9L7.4 16.05', 4.2, GRIP, 'wm-k', 0.8),
    ['path', { d: disc(10.1, 16.3, 2.3), fill: REEL, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: disc(10.1, 16.3, 0.65), fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M18.5 3.5V11.6', 'stroke-width': 0.85, class: 'wm-a' }],
    ['path', { d: TAIL, fill: FISH, 'stroke-width': 1, class: 'wm-a' }],
    ['path', { d: BODY, fill: FISH, 'stroke-width': 1.05, class: 'wm-a' }],
    ...face(18.5, 15, 0.72, true).map(([t, a]) => [t, { ...a, class: ((a.class || '') + ' wm-a').trim() }]),
    ['path', { d: 'M5.6 4.8C4.95 4.3 4.05 3.65 4.05 2.9C4.05 2.2 4.55 1.8 5.05 1.8C5.4 1.8 5.6 2 5.6 2.3C5.6 2 5.8 1.8 6.15 1.8C6.65 1.8 7.15 2.2 7.15 2.9C7.15 3.65 6.25 4.3 5.6 4.8Z', fill: ACCENT, stroke: 'none', class: 'wm-deco' }],
  ]
}
