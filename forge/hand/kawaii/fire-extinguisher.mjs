// forge/hand/kawaii/fire-extinguisher.mjs: a red extinguisher with a domed top, a white label band that wears the face,
// a valve with a carry handle and squeeze lever, and a clear hose arching away to a nozzle (replaces a bottle/gas-can read).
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
const RED = 'var(--with-kawaii-accent, #FF5C6C)'
const VALVE = 'var(--with-kawaii-fill-3, #FFD23A)'
const HOSE = 'var(--with-kawaii-fill-6, #A98BFF)'

const BODY = 'M5.6 19.6V11.8C5.6 9.4 7.4 8 10 8C12.6 8 14.4 9.4 14.4 11.8V19.6Q14.4 21 13 21H7Q5.6 21 5.6 19.6Z'
const LABEL = 'M5.6 13.2H14.4V18H5.6Z'
const HOSED = 'M12.2 6.4H15.6C17.8 6.4 19 7.6 19 10V14'
const NOZZLE = 'M18.1 13.8H19.9L20.5 17.4H17.5Z'

export default function render() {
  return [
    ['path', { d: HOSED, 'stroke-width': 2.7, class: 'wm-a' }],
    ['path', { d: HOSED, stroke: HOSE, 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: NOZZLE, fill: 'currentColor', 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: 'M8.6 5.2H12.2V8.2H8.6Z', fill: VALVE, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: 'M9.2 4.4L13.6 3.1M8.6 4.6L6.2 3.4', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: BODY, fill: RED, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: LABEL, fill: SHINE, 'fill-opacity': 0.95, stroke: 'none' }],
    ['path', { d: 'M7.6 11.6Q7.8 10 9 9.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BODY, 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M5.6 13.2H14.4M5.6 18H14.4', 'stroke-width': 0.9, class: 'wm-k' }],
    ...face(10, 15.2, 0.7),
  ]
}
