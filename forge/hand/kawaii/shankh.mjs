// forge/hand/kawaii/shankh.mjs: a conch shell standing tip-up: a spire of slanted spiral whorls with knobbed shoulders
// tapering to a point, a plump cream body with a tiny face, and a flared lip on the right around a pink opening.
const SHELL = 'var(--with-kawaii-fill-3, #FFD23A)'
const MOUTH = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${r2(y)}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
const ell = (x, y, rx, ry) => `M${r2(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${r2(2 * rx)} 0a${rx} ${ry} 0 1 0 ${r2(-2 * rx)} 0Z`

const BODY = 'M11.2 1.8C12.4 2.6 13.4 3.4 14 4.6C15.2 5 16 5.9 16.2 7.4C17.6 7.9 18.6 9 18.8 10.6' +
  'C20.6 11 21.8 12.4 21.6 14.4C21.4 17 19 19.2 15.6 19.8C14.6 20.8 13.6 21.6 12.4 22.2' +
  'C11.8 21.4 11 20.8 9.8 20.6C6.6 19.8 5 17.2 5.2 14.2C5.4 11.8 6.4 10.2 7.6 9.4' +
  'C7.8 7.8 8.4 6.4 9.4 5.6C9.6 4.2 10.2 2.8 11.2 1.8Z'
const BANDS = 'M9.4 5.6Q11.8 6 14 4.6M7.6 9.4Q12.2 10 16.2 7.4M7.4 12.8Q13.6 13 18.8 10.6'
const OPENING = 'M17.2 13.2C18.8 12.8 20 13.6 19.8 15C19.6 16.6 18 17.8 15.8 18.2C15 17.4 14.8 16.2 15 15.2' +
  'C15.2 14.2 16 13.4 17.2 13.2Z'

export default function render() {
  return [
    ['path', { d: BODY, fill: SHELL, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: OPENING, fill: MOUTH, 'fill-opacity': 0.85, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M7.2 16Q7 14.2 7.8 13.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BODY, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: BANDS, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: OPENING, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: ell(8.4, 17.2, 0.6, 0.38) + ell(13.2, 17.2, 0.6, 0.38), fill: BLUSH, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: disc(9.6, 15.8, 0.55) + disc(12, 15.8, 0.55), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M10.2 17Q10.8 17.7 11.4 17', stroke: FACE, 'stroke-width': 0.55 }],
  ]
}
