// forge/hand/kawaii/blinds.mjs: window blinds: an orange headrail, four pale sky slats (the last two tilted open), a pink
// bottom rail with a small face and a thin pull cord with a bead (replaces flat slats that read as a shelf).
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
const RAIL = 'var(--with-kawaii-fill-2, #FF9A66)'
const SLAT = 'var(--with-kawaii-c4, #95B9EE)'
const BAR = 'var(--with-kawaii-fill-1, #FF6FA5)'

const r = (x, y, w, h, k) => `M${r2(x + k)} ${y}H${r2(x + w - k)}A${k} ${k} 0 0 1 ${r2(x + w - k)} ${r2(y + h)}H${r2(x + k)}A${k} ${k} 0 0 1 ${r2(x + k)} ${y}Z`
const SLATS = r(4.4, 6.6, 14.2, 2.4, 1.2) + r(4.4, 10, 14.2, 2.4, 1.2) + 'M4.4 13.8L18.6 13.2V15.6L4.4 16.2Z'
const HEAD = 'M4.2 2.6H19.8Q21 2.6 21 3.8V4.2Q21 5.2 19.8 5.2H4.2Q3 5.2 3 4.2V3.8Q3 2.6 4.2 2.6Z'
const BOTTOM = 'M5.4 17.6H17.6Q19.2 17.6 19.2 19.2V19.6Q19.2 21.2 17.6 21.2H5.4Q3.8 21.2 3.8 19.6V19.2Q3.8 17.6 5.4 17.6Z'

export default function render() {
  return [
    ['path', { d: 'M6.4 5.2V17.6M16.6 5.2V17.6', 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: SLATS, fill: SLAT, 'fill-opacity': 0.75, 'stroke-width': 0.95, class: 'wm-a' }],
    ['path', { d: HEAD, fill: RAIL, 'fill-opacity': 0.85, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: BOTTOM, fill: BAR, 'fill-opacity': 0.8, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M20.3 5.2V13.4', 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: ell(20.3, 14.4, 0.8, 1.1), fill: SLAT, 'stroke-width': 0.85, class: 'wm-k' }],
    ['path', { d: 'M6 7.6H9.5', stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ...face(11.5, 19.1, 0.66),
  ]
}
