// forge/hand/kawaii/sleigh.mjs: Santa's sleigh in side view: a strawberry body with a tall back, a low seat and a scrolled
// front, a mint gift with a lemon ribbon on the seat, a sweet face on the side and curled runners on two struts.
import { sparkleD } from '../../styles/_kawaii-face.mjs'
const BODY_C = 'var(--with-kawaii-fill-1, #FF6FA5)'
const GIFT = 'var(--with-kawaii-fill-4, #45D99A)'
const RIBBON = 'var(--with-kawaii-fill-3, #FFD23A)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const SPARKLE = 'var(--with-kawaii-sparkle, #FFB627)'
const disc = (x, y, r) => `M${Math.round((x - r) * 100) / 100} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${Math.round((x - rx) * 100) / 100} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const BODY = 'M5.5 16.5Q3.5 16.5 3.5 14.5V8.5Q3.5 6.5 5.5 6.5H6.5Q8.5 6.5 8.5 8.5V11.5H15.5C16.6 11.5 17 10.8 17.4 10C18 8.8 20.6 9 20.6 11C20.6 14 18.6 16.5 15.5 16.5Z'
const GIFT_D = 'M10 11.5V7.9Q10 7 10.9 7H14.6Q15.5 7 15.5 7.9V11.5Z'
const RUNNER = 'M2.5 20H17.5C19.8 20 21.5 18.8 21.5 17.2C21.5 16.2 20.6 15.8 20 16.4'

export default function render() {
  return [
    ['path', { d: BODY, fill: BODY_C, 'fill-opacity': 0.82, stroke: 'none' }],
    ['path', { d: GIFT_D, fill: GIFT, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: 'M12.75 7V11.5', stroke: RIBBON, 'stroke-width': 1.2 }],
    ['path', { d: 'M5.1 11V8.7Q5.1 8 5.8 8', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: GIFT_D, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: 'M12.75 7C11.8 4.9 10.2 4.6 10.3 5.8Q10.5 6.9 12.75 7C13.7 4.9 15.3 4.6 15.2 5.8Q15 6.9 12.75 7', fill: RIBBON, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: BODY, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: RUNNER + 'M7 16.5V20M14.5 16.5V20', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: disc(10.6, 13.6, 0.65) + disc(14, 13.6, 0.65), fill: FACE, stroke: 'none' }],
    ['path', { d: disc(10.8, 13.35, 0.22) + disc(14.2, 13.35, 0.22), fill: SHINE, stroke: 'none' }],
    ['path', { d: 'M11.8 14.3Q12.3 14.85 12.8 14.3', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: ell(9.1, 14.6, 0.6, 0.38) + ell(15.5, 14.6, 0.6, 0.38), fill: BLUSH, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: sparkleD(19.6, 4.4, 1.7) + sparkleD(16.6, 2.8, 0.9), fill: SPARKLE, stroke: 'none', class: 'wm-deco' }],
  ]
}
