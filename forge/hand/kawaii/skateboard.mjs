// forge/hand/kawaii/skateboard.mjs: side view of a chunky lavender deck with both kicktails turned up and a smiling
// face on it, two short trucks and two round lemon wheels with hubs (wm-a, they spin).
const DECK = 'var(--with-kawaii-fill-6, #A98BFF)'
const WHEEL = 'var(--with-kawaii-fill-3, #FFD23A)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const DECK_D = 'M3.4 5.8Q4.6 8.6 7 8.6H17Q19.4 8.6 20.6 5.8Q22.8 6 22.4 8.6Q21.6 14.4 17.4 14.4H6.6Q2.4 14.4 1.6 8.6Q1.2 6 3.4 5.8Z'
const WHEELS = disc(6.8, 18.2, 2.3) + disc(17.2, 18.2, 2.3)

export default function render() {
  return [
    ['path', { d: DECK_D, fill: DECK, 'fill-opacity': 0.62, stroke: 'none' }],
    ['path', { d: WHEELS, fill: WHEEL, 'fill-opacity': 0.8, stroke: 'none', class: 'wm-a' }],
    ['path', { d: ell(8.6, 12.3, 0.85, 0.48) + ell(15.4, 12.3, 0.85, 0.48), fill: BLUSH, 'fill-opacity': 0.65, stroke: 'none' }],
    ['path', { d: 'M3.6 9.8Q4.2 11.2 5.4 11.8', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M6.8 14.4V15.4M17.2 14.4V15.4M5.2 15.4H8.4M15.6 15.4H18.8', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: DECK_D, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: WHEELS, 'stroke-width': 1.35, class: 'wm-a' }],
    ['path', { d: disc(6.8, 18.2, 0.6) + disc(17.2, 18.2, 0.6), fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
    ['path', { d: disc(10.5, 11, 0.72) + disc(13.5, 11, 0.72), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.4 12.3Q12 12.95 12.6 12.3', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(10.26, 10.74, 0.25) + disc(13.26, 10.74, 0.25), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
