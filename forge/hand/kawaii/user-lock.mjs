// forge/hand/kawaii/user-lock.mjs: a smiling person with a gold padlock in front of the shoulder.
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const C2 = 'var(--with-kawaii-fill-2, #FFC49B)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M13.4 20.5c.02 .24 .05 .46 .11 .7h-11.51c.02-.3 .01-.63 .07-.93l.2-.97c.32-1.58 1.86-3.31 3.36-3.89l.89-.34 1.09-.28 1.18-.15 1.14-.04 1.12 .06 1.16 .18 1.07 .3 .9 .38c-.39 .21-.76 .55-.76 1.04v3.94z', fill: C5, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M4.7 8A5.1 5.1 0 1 1 14.9 8A5.1 5.1 0 1 1 4.7 8Z', fill: C2, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M13.4 16.9Q13.4 15.4 14.9 15.4L20.7 15.4Q22.2 15.4 22.2 16.9L22.2 20.5Q22.2 22 20.7 22L14.9 22Q13.4 22 13.4 20.5Z', fill: C3, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-s' }],
    ['path', { d: 'M6.6 7.2Q7.2 5.5 8.7 4.9', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M13.5 21.2h-11.5l.08-.99c.02-.18 .08-.37 .11-.55 .35-1.67 1.4-3.12 2.89-3.95 .16-.08 .32-.2 .48-.27l.95-.37 1.04-.26 1.18-.17 1.2-.04 1.19 .07 1.1 .17 1.03 .28 .93 .39M4.7 8A5.1 5.1 0 1 1 14.9 8A5.1 5.1 0 1 1 4.7 8Z', 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M15.2 15.4v-1.56c0-3.36 5.2-3.36 5.2 0v1.56M13.4 16.9Q13.4 15.4 14.9 15.4L20.7 15.4Q22.2 15.4 22.2 16.9L22.2 20.5Q22.2 22 20.7 22L14.9 22Q13.4 22 13.4 20.5Z', 'stroke-width': 1.4, class: 'wm-s' }],
    ['path', { d: 'M17.8 17.9V19.4', 'stroke-width': 1.3, class: 'wm-s' }],
    ['path', { d: 'M5.43 9.6A.9 .55 0 1 1 7.23 9.6A.9 .55 0 1 1 5.43 9.6ZM12.37 9.6A.9 .55 0 1 1 14.17 9.6A.9 .55 0 1 1 12.37 9.6Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M6.85 8.6A.86 .86 0 1 1 8.57 8.6A.86 .86 0 1 1 6.85 8.6ZM11.03 8.6A.86 .86 0 1 1 12.75 8.6A.86 .86 0 1 1 11.03 8.6Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M9.21 9.41Q9.8 10.22 10.39 9.41', stroke: FACE, 'stroke-width': 0.59 }],
    ['path', { d: 'M7.18 8.32A.29 .29 0 1 1 7.76 8.32A.29 .29 0 1 1 7.18 8.32ZM11.36 8.32A.29 .29 0 1 1 11.94 8.32A.29 .29 0 1 1 11.36 8.32Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
