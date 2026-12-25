// forge/hand/kawaii/dumpling.mjs: a plump pleated dumpling with a soft gradient belly, pinched folds and a blissful face.
const C3 = 'var(--with-kawaii-fill-3, #FFF1D2)'
const C2 = 'var(--with-kawaii-fill-2, #FF9A66)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M1.9 16.4C1.6 12.6 4.4 9.6 6.6 8.8C6.6 6.6 9 6 10.2 7.4C10.8 5.6 13.2 5.6 13.8 7.4C15 6 17.4 6.6 17.4 8.8C19.6 9.6 22.4 12.6 22.1 16.4C21.9 19.6 17.6 20.6 12 20.6C6.4 20.6 2.1 19.6 1.9 16.4Z', fill: C3, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M2 16.4C6 18.6 18 18.6 22 16.4C21.8 19.6 17.6 20.6 12 20.6C6.4 20.6 2.2 19.6 2 16.4Z', fill: C2, 'fill-opacity': 0.4, stroke: 'none' }],
    ['path', { d: 'M4.2 14.6Q4.6 12.8 6 11.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M1.9 16.4C1.6 12.6 4.4 9.6 6.6 8.8C6.6 6.6 9 6 10.2 7.4C10.8 5.6 13.2 5.6 13.8 7.4C15 6 17.4 6.6 17.4 8.8C19.6 9.6 22.4 12.6 22.1 16.4C21.9 19.6 17.6 20.6 12 20.6C6.4 20.6 2.1 19.6 1.9 16.4Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M6.8 9C7 10.2 7.6 11 8.4 11.6M10.2 7.6C10.2 9 10.6 10 11 10.7M13.8 7.6C13.8 9 13.4 10 13 10.7M17.2 9C17 10.2 16.4 11 15.6 11.6', 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: 'M6.39 15.86A1.05 .64 0 1 1 8.49 15.86A1.05 .64 0 1 1 6.39 15.86ZM15.52 15.86A1.05 .64 0 1 1 17.62 15.86A1.05 .64 0 1 1 15.52 15.86Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.21 15.03Q9.03 13.76 9.85 15.03M14.15 15.03Q14.97 13.76 15.8 15.03M11.07 15.69Q11.53 16.57 12 15.75Q12.47 16.57 12.94 15.69', stroke: FACE, 'stroke-width': 0.68 }],
  ]
}
