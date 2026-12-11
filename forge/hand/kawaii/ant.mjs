// forge/hand/kawaii/ant.mjs: a side-view ant walking right: big banded abdomen, small thorax and a round head with the
// kawaii face, three evenly spaced bent legs and two clean antennae with dot tips (wm-a, they twitch).
const BODY = 'var(--with-kawaii-fill-2, #FF9A66)'
const HEAD = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const ABD = ell(5.8, 13, 4.3, 3.7)
const THX = ell(12.1, 13.5, 2.1, 1.8)
const HD = disc(18, 11.4, 3.9)

export default function render() {
  return [
    ['path', { d: ABD + THX, fill: BODY, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: HD, fill: HEAD, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: ell(15.8, 13.2, 0.75, 0.45) + ell(20.6, 13.2, 0.6, 0.42), fill: BLUSH, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M3.4 11.9Q3.8 10.4 5 10', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M10.9 15.1L9 17.6L8 20.6M12.1 15.4V20.6M13.3 15.1L15.2 17.6L16.2 20.6', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: ABD + THX + HD, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M7 9.6Q8.1 13 7 16.4', 'stroke-width': 0.95, class: 'wm-k' }],
    ['path', { d: 'M16.9 7.6Q16.4 4.8 14.4 3.4M19.3 7.7Q20.2 5 22 4.2', 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: disc(14.4, 3.4, 0.9) + disc(22, 4.2, 0.9), fill: FACE, stroke: 'none', class: 'wm-a' }],
    ['path', { d: disc(16.6, 11.4, 0.68) + disc(19.5, 11.4, 0.68), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M17.5 12.7Q18.05 13.3 18.6 12.7', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(16.38, 11.16, 0.24) + disc(19.28, 11.16, 0.24), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
