// forge/hand/kawaii/roller-coaster.mjs: a thick coaster track over a big hill and a small one, mint fill under the
// track, four simple supports on the ground line, and a pink smiling cart riding the hilltop (wm-s, it rolls).
const HILL = 'var(--with-kawaii-fill-4, #45D99A)'
const CART = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const TRACK = 'M1.75 19C4 19 5 9.5 9.5 9.5C14 9.5 14.5 16 17.5 16C20 16 20.8 13 22.25 12.5'
const CART_D = 'M6.4 1.6H12.6Q14.4 1.6 14.4 3.4V5.6Q14.4 7.1 12.9 7.1H6.1Q4.6 7.1 4.6 5.6V3.4Q4.6 1.6 6.4 1.6Z'

export default function render() {
  return [
    ['path', { d: TRACK + 'V20.5H1.75Z', fill: HILL, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: CART_D, fill: CART, 'fill-opacity': 0.62, stroke: 'none', class: 'wm-s' }],
    ['path', { d: 'M5.25 14.6V20.5M9.5 11.2V20.5M13.6 13V20.5M20.6 15V20.5', 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: 'M3.2 15.4Q4.2 12.4 5.6 11', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: TRACK, 'stroke-width': 1.65, class: 'wm-k' }],
    ['path', { d: 'M1.5 21.1H22.5', 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: ell(7, 5.2, 0.7, 0.42) + ell(12, 5.2, 0.7, 0.42), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none', class: 'wm-s' }],
    ['path', { d: CART_D, 'stroke-width': 1.35, class: 'wm-s' }],
    ['path', { d: disc(7.4, 7.6, 0.95) + disc(11.6, 7.6, 0.95), fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
    ['path', { d: disc(8.2, 4, 0.62) + disc(10.8, 4, 0.62), fill: FACE, stroke: 'none', class: 'wm-s' }],
    ['path', { d: 'M9 5.1Q9.5 5.6 10 5.1', stroke: FACE, 'stroke-width': 0.6, class: 'wm-s' }],
  ]
}
