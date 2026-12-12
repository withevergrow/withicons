// forge/hand/kawaii/squirrel.mjs: a sitting squirrel facing right (round head, pointed ear, smiling face, cream belly,
// little paw) with a separate big S-curled tail in its own deeper tone, clear of the head so both read at 24px.
const TAIL = 'var(--with-kawaii-fill-2, #FF9A66)'
const BODY = 'var(--with-kawaii-fill-3, #FFC58F)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

// head (centre 16.6 8.6, r 3.8) and pear body as one contour
const BODY_D = 'M13.91 11.29A3.8 3.8 0 1 1 19.04 11.51C20.6 13.4 20.9 17.8 19.2 20.5H13.4C12.1 18.2 12.1 13.6 13.91 11.29Z'
const EAR = 'M14.42 5.49Q13.9 1.8 15.4 1.4Q17.2 2 17.9 5.03'
const TAIL_D = 'M13 19.7C7 21 2.4 17.6 2.6 12.6C2.8 8.8 5.2 8 4.9 5.4C4.7 3.2 6.6 1.6 8.8 1.8C11 2 12.3 4 11.4 6.2C10.6 6.4 9.4 7.2 9.6 10.2C9.8 13.2 10.4 15.8 12.6 16.4'

export default function render() {
  return [
    ['path', { d: TAIL_D + 'Z', fill: TAIL, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: BODY_D + EAR + 'Z', fill: BODY, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: ell(16.9, 17.1, 1.9, 2.5), fill: SHINE, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: ell(14.8, 10.5, 0.8, 0.48) + ell(19.6, 10.4, 0.6, 0.45), fill: BLUSH, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M4.9 14.2Q4.7 11.6 6.1 10', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: TAIL_D, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: BODY_D + EAR, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M15.9 13.9Q17.2 14.6 18.3 13.5', 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: disc(15.7, 8.5, 0.68) + disc(18.5, 8.5, 0.68), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M16.55 9.8Q17.1 10.4 17.65 9.8', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(15.48, 8.26, 0.24) + disc(18.28, 8.26, 0.24), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
