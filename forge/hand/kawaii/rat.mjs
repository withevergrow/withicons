// forge/hand/kawaii/rat.mjs: a chubby side-view rat facing right (arched body, pointed snout with a pink nose, round
// ear with a pink inside, two stubby feet, long curled tail). The generated drawing put the kawaii face in the middle of
// the body, which turned the rat into a blob with a tail; here the face (one shiny eye, blush, tiny smile) sits on the head.
const BODY = 'var(--with-kawaii-fill-1, #B9B4C7)'
const PINK = 'var(--with-kawaii-fill-2, #FFB0C4)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const BODY_D = 'M9 18.5C5.5 18.5 3.75 16.25 3.75 13.5C3.75 9.5 7 6.75 11.25 6.75C14.5 6.75 16.75 8.5 18.25 10.5L20.75 13.5C21.5 14.5 21 16 19.75 16.25C18.5 17.75 17 18.5 15.25 18.5H9Z'
const EAR = 'M12.53 6.84A2.3 2.3 0 1 1 15.94 8.22'
const TAIL = 'M4.75 16.75C2.5 17.5 1.75 19.25 2.75 20.25C3.75 21.25 6.25 21 8.25 20.5'
const FEET = 'M10.25 18.5V19.75M15.75 18.5V19.75'

export default function render() {
  return [
    ['path', { d: disc(14.75, 6.25, 2.3), fill: BODY, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: BODY_D, fill: BODY, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: disc(14.75, 5.85, 1.05), fill: PINK, stroke: 'none' }],
    ['path', { d: ell(12, 16.25, 3.25, 1.5), fill: SHINE, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: ell(17.1, 14.1, 0.85, 0.5), fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M5.5 12.25Q5.9 10 7.75 8.75', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: TAIL, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: FEET, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: BODY_D + EAR, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: disc(20.6, 14.1, 0.65), fill: BLUSH, stroke: 'none' }],
    ['path', { d: disc(16.75, 11.75, 0.85), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M18.3 15.05Q18.85 15.6 19.4 15.15', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(16.5, 11.45, 0.3), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
