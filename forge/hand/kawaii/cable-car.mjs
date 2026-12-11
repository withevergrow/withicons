// forge/hand/kawaii/cable-car.mjs: a peach gondola cabin hanging from a straight cable that runs right across the top by a
// grip and arm; two blue windows side by side, a dark roof cap, and a small happy face with blush below the windows.
const BODY = 'var(--with-kawaii-fill-2, #FF9A66)'
const GLASS = 'var(--with-kawaii-fill-5, #5AB4FF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const CAB = 'M7.6 9.4H16.4Q19.6 9.4 19.6 12.6V17.8Q19.6 21 16.4 21H7.6Q4.4 21 4.4 17.8V12.6Q4.4 9.4 7.6 9.4Z'
const ROOF = 'M8.6 7.4H15.4Q16.8 7.4 16.8 8.8V9.4H7.2V8.8Q7.2 7.4 8.6 7.4Z'
const GRIP = 'M10.9 2.6H13.1Q13.9 2.6 13.9 3.4V3.6Q13.9 4.4 13.1 4.4H10.9Q10.1 4.4 10.1 3.6V3.4Q10.1 2.6 10.9 2.6Z'
const WIN_L = 'M7.6 11.6H9.8Q10.6 11.6 10.6 12.4V14.2Q10.6 15 9.8 15H7.6Q6.8 15 6.8 14.2V12.4Q6.8 11.6 7.6 11.6Z'
const WIN_R = 'M14.2 11.6H16.4Q17.2 11.6 17.2 12.4V14.2Q17.2 15 16.4 15H14.2Q13.4 15 13.4 14.2V12.4Q13.4 11.6 14.2 11.6Z'

export default function render() {
  return [
    ['path', { d: CAB, fill: BODY, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: WIN_L + WIN_R, fill: GLASS, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: ell(8.4, 18.4, 0.8, 0.5) + ell(15.6, 18.4, 0.8, 0.5), fill: BLUSH, 'fill-opacity': 0.65, stroke: 'none' }],
    ['path', { d: 'M5.9 16.6V18.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M7.6 12.8L8.4 12.5', stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M2 3.5H22', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: CAB + ROOF + 'M12 4.4V7.4', 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: GRIP, fill: 'currentColor', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: WIN_L + WIN_R, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: disc(10.3, 17.3, 0.64) + disc(13.7, 17.3, 0.64), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.4 18.4Q12 19 12.6 18.4', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(10.08, 17.08, 0.22) + disc(13.48, 17.08, 0.22), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
