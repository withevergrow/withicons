// forge/hand/kawaii/nutcracker.mjs: a nutcracker soldier, simplified: a tall baby-blue shako with a lemon band and pom, a
// peach face with dot eyes and blush, a big white beard-jaw with one mouth line, and a strawberry coat with two buttons.
const HAT = 'var(--with-kawaii-fill-5, #5AB4FF)'
const BAND = 'var(--with-kawaii-fill-3, #FFD23A)'
const SKIN = 'var(--with-kawaii-fill-2, #FF9A66)'
const BEARD = 'var(--with-kawaii-shine, #FFFFFF)'
const COAT = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${Math.round((x - r) * 100) / 100} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${Math.round((x - rx) * 100) / 100} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const HAT_D = 'M8.8 7.6V4.6Q8.8 3.2 10.2 3.2H13.8Q15.2 3.2 15.2 4.6V7.6Z'
const BAND_D = 'M8.8 6.2H15.2V7.6H8.8Z'
const HEAD_D = 'M8.6 7.6H15.4V12.4Q15.4 14.4 13.4 14.4H10.6Q8.6 14.4 8.6 12.4Z'
const BEARD_D = 'M8.6 11H15.4V12.4Q15.4 14.4 13.4 14.4H10.6Q8.6 14.4 8.6 12.4Z'
const COAT_D = 'M6.8 20.6V16.4Q6.8 14.4 8.8 14.4H15.2Q17.2 14.4 17.2 16.4V20.6Z'

export default function render() {
  return [
    ['path', { d: COAT_D, fill: COAT, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: HEAD_D, fill: SKIN, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: HAT_D, fill: HAT, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: BAND_D, fill: BAND, stroke: 'none' }],
    ['path', { d: BEARD_D, fill: BEARD, stroke: 'none' }],
    ['path', { d: 'M10.1 5.4V4.9Q10.1 4.5 10.5 4.5', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: COAT_D + HAT_D + HEAD_D + 'M9.4 20.6V21.6M14.6 20.6V21.6', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: disc(12, 2, 1.05), fill: BAND, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: 'M8.6 11H15.4M10.6 12.6H13.4', 'stroke-width': 0.75, class: 'wm-k' }],
    ['path', { d: disc(10.7, 9.2, 0.6) + disc(13.3, 9.2, 0.6), fill: FACE, stroke: 'none' }],
    ['path', { d: ell(9.7, 10.3, 0.5, 0.3) + ell(14.3, 10.3, 0.5, 0.3), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: disc(12, 16.5, 0.7) + disc(12, 18.7, 0.7), fill: BAND, 'stroke-width': 0.7, class: 'wm-k' }],
  ]
}
