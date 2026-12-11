// forge/hand/kawaii/dolphin.mjs: a plump baby-blue dolphin leaping in an arc (beak right, tail flukes lower left) with
// a pale belly, a clear dorsal fin and flipper, a dot eye, smile and blush, and two little splash drops.
const BODY = 'var(--with-kawaii-fill-5, #5AB4FF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const DROP = 'var(--with-kawaii-fill-6, #A98BFF)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const SIL = 'M22 10.6L19 9.4C18.6 6.4 16.2 4.6 13.2 4.6C8.6 4.6 5.6 8.6 5 13.8L2.4 14.2Q2.8 16.8 5.4 17.4Q5.6 19.6 7.6 20.6L8.2 17.2C9.4 13.8 11.8 12.2 14.8 12.2C17.2 12.2 18.9 12.6 20.4 12.2Q21.8 11.8 22 10.6Z'
const BELLY = 'M8.2 17.2C9.4 13.8 11.8 12.2 14.8 12.2C17.2 12.2 18.9 12.6 20.4 12.2Q19.4 10.8 16.4 10.6C12.4 10.4 9.6 12.6 8.2 17.2Z'
const FIN = 'M10.2 5.8Q10 3.2 8.4 1.8Q11.6 1.8 13.4 4.6'
const FLIP = 'M12.4 12.6Q12.2 14.8 10.8 15.8Q13.6 15.6 14.8 12.4'

export default function render() {
  return [
    ['path', { d: SIL + FIN + 'Z' + FLIP + 'Z', fill: BODY, 'fill-opacity': 0.62, stroke: 'none' }],
    ['path', { d: BELLY, fill: SHINE, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: ell(16.4, 9.4, 0.75, 0.45), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: 'M8.2 9.4Q9.4 7.2 11.4 6.4', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: SIL + FIN + FLIP, 'stroke-width': 1.9, class: 'wm-k' }],
    ['path', { d: 'M19 9.4Q19.9 10.4 21.2 10.6', 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: disc(16.6, 7.6, 0.72), fill: FACE, stroke: 'none' }],
    ['path', { d: disc(16.36, 7.36, 0.25), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M3 21.2Q3.6 20.4 3.6 19.8Q3.6 20.4 4.2 21.2Q3.6 22 3 21.2ZM20.2 16.4Q20.8 15.6 20.8 15Q20.8 15.6 21.4 16.4Q20.8 17.2 20.2 16.4Z', fill: DROP, 'fill-opacity': 0.8, stroke: 'none', class: 'wm-deco' }],
  ]
}
