// forge/hand/kawaii/shoe.mjs: a pink high-top sneaker (toe right) with a pale blue rounded toe cap, three laces on the tongue,
// a thick white sole with a coloured stripe, and a small happy face with blush on the toe cap.
const BODY = 'var(--with-kawaii-fill-1, #FF6FA5)'
const STRIPE = 'var(--with-kawaii-fill-5, #5AB4FF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const SHOE = 'M3.6 4.5H7.6Q8.7 4.5 8.8 5.6C9.1 8.6 10.8 10.2 13.4 10.9L17.6 11.9C20.2 12.5 21.6 14.2 21.6 16.4V18.4Q21.6 20 20 20H4Q2.4 20 2.4 18.4V5.7Q2.4 4.5 3.6 4.5Z'
const UPPER = 'M3.6 4.5H7.6Q8.7 4.5 8.8 5.6C9.1 8.6 10.8 10.2 13.4 10.9L17.6 11.9C20.2 12.5 21.6 14.2 21.6 16.4V16.6H2.4V5.7Q2.4 4.5 3.6 4.5Z'
const CAP = 'M14.2 16.6C14 13.8 14.8 11.6 15.4 11.3L17.6 11.9C20.2 12.5 21.6 14.2 21.6 16.4V16.6Z'

export default function render() {
  return [
    ['path', { d: UPPER, fill: BODY, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M2.4 16.6H21.6V18.4Q21.6 20 20 20H4Q2.4 20 2.4 18.4Z', fill: SHINE, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: CAP, fill: SHINE, 'fill-opacity': 0.5, stroke: 'none' }],
    ['path', { d: CAP, fill: STRIPE, 'fill-opacity': 0.45, stroke: 'none' }],
    ['path', { d: 'M3.6 18.3H20.4', stroke: STRIPE, 'stroke-width': 0.9, 'stroke-opacity': 0.9 }],
    ['path', { d: ell(16.1, 15.1, 0.6, 0.4) + ell(20.3, 15.1, 0.6, 0.4), fill: BLUSH, 'fill-opacity': 0.65, stroke: 'none' }],
    ['path', { d: 'M4.2 7.2V10.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: SHOE + 'M2.4 16.6H21.6', 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: 'M14.2 16.6C14 13.8 14.8 11.6 15.4 11.3', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M8.7 7.9L7.2 8.8M10 10L8.9 11.3M12.2 11.2L11.8 12.7', 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: disc(17, 14.1, 0.6) + disc(19.4, 14.1, 0.6), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M17.75 15.1Q18.2 15.6 18.65 15.1', stroke: FACE, 'stroke-width': 0.55 }],
    ['path', { d: disc(16.8, 13.9, 0.2) + disc(19.2, 13.9, 0.2), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
