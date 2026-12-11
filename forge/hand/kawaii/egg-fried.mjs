// forge/hand/kawaii/egg-fried.mjs: a smooth cream egg-white blob with a big yellow yolk that wears the face and cheeks
// (replaces a lumpy muddy white with a blue yolk that read as an eye or a donut).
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
const WHITE = 'var(--with-kawaii-shine, #FFFFFF)'
const YOLK = 'var(--with-kawaii-fill-3, #FFD23A)'

const BLOB = 'M12.2 3.2C15.2 3.1 17.2 4.6 17.8 6.8C20.2 7.6 21.3 9.8 20.9 12.4C20.6 14.9 19.3 16.6 17.4 17.3C16.5 19.7 14 21 11.3 20.7C8.6 20.9 5.9 19.7 4.8 17.2C2.8 16 2.3 13 3.4 10.6C3.6 7.2 5.8 4.6 8.7 4.4C9.7 3.6 10.9 3.2 12.2 3.2Z'

export default function render() {
  return [
    ['path', { d: BLOB, fill: WHITE, 'fill-opacity': 0.96, 'stroke-width': 2, class: 'wm-k' }],
    ['path', { d: 'M5.6 9.4Q6.4 7 8.6 6.2', stroke: YOLK, 'stroke-width': 0.9, 'stroke-opacity': 0.55, class: 'wm-shine' }],
    ['path', { d: disc(11, 12.25, 4.5), fill: YOLK, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M8.2 10.6Q8.8 9.1 10.3 8.6', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine wm-a' }],
    ...face(11, 12.6, 0.82).map(([t, a]) => [t, { ...a, class: ((a.class || '') + ' wm-a').trim() }]),
  ]
}
