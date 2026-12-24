// forge/hand/kawaii/heart-balloon.mjs: a glossy red heart balloon with a knot, a curly string and a happy face.
const C1 = 'var(--with-kawaii-fill-1, #FF4F5E)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M12.63 16.55c-.21 .15-.42 .3-.63 .45-.21-.15-.42-.3-.63-.45l-.69 1.03c-.17 .26-.11 .42 .22 .42h2.3l.19-.08c-.07-.33 .33 .26-.07-.34l-.69-1.03zM12 17C8 14.2 4 11 4 7C4 3.4 6.4 2.04 8.4 2.04C10.4 2.04 11.52 3.4 12 4.76C12.48 3.4 13.6 2.04 15.6 2.04C17.6 2.04 20 3.4 20 7C20 11 16 14.2 12 17Z', fill: C1, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M6 7.6Q6.4 4.9 8.6 4.2', stroke: SHINE, 'stroke-width': 1.1, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M11.65 18.01c-.13 .42-.13 .7 .08 1.11l.56 1.09c.37 .74 .09 1.54-.29 2.19', 'stroke-width': 1.25, class: 'wm-a' }],
    ['path', { d: 'M12.64 16.55l.74 1.12 .04 .18-.06 .1-.26 .05h-2.2c-.54 0-.01 0-.32-.15l.04-.18 .74-1.12', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M12 17C8 14.2 4 11 4 7C4 3.4 6.4 2.04 8.4 2.04C10.4 2.04 11.52 3.4 12 4.76C12.48 3.4 13.6 2.04 15.6 2.04C17.6 2.04 20 3.4 20 7C20 11 16 14.2 12 17Z', 'stroke-width': 1.65, class: 'wm-k' }],
    ['path', { d: 'M6.14 10.01A1.09 .67 0 1 1 8.32 10.01A1.09 .67 0 1 1 6.14 10.01ZM15.68 10.01A1.09 .67 0 1 1 17.86 10.01A1.09 .67 0 1 1 15.68 10.01Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.81 8.8A1.09 1.09 0 1 1 9.99 8.8A1.09 1.09 0 1 1 7.81 8.8ZM14.02 8.8A1.09 1.09 0 1 1 16.2 8.8A1.09 1.09 0 1 1 14.02 8.8Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.29 9.78Q12 10.76 12.71 9.78', stroke: FACE, 'stroke-width': 0.71 }],
    ['path', { d: 'M8.22 8.45A.37 .37 0 1 1 8.96 8.45A.37 .37 0 1 1 8.22 8.45ZM14.43 8.45A.37 .37 0 1 1 15.17 8.45A.37 .37 0 1 1 14.43 8.45Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
