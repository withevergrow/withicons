// forge/hand/kawaii/bot-message-square.mjs: a chat bubble that is a cheerful robot: pink antenna, little ears and a white face screen.
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, #34231E)'

export default function render() {
  return [
    ['path', { d: 'M10.3 3.1A1.7 1.7 0 1 1 13.7 3.1A1.7 1.7 0 1 1 10.3 3.1Z', fill: C1, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M3 10.4c-.93 0-1.8 0-1.8 1.2v2.2c0 1.22 .88 1.19 1.8 1.2v-4.6zM22.8 11.48c-.16-1.11-.85-1.08-1.8-1.08v4.6c.92-.01 1.8 .01 1.8-1.2v-2.32z', fill: C6, 'fill-opacity': 0.58, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M18.39 11.07c-.15-1.58-.97-2.37-2.59-2.37h-7.6c-1.68 0-2.6 .92-2.6 2.6v2.42c0 1.63 1.03 2.48 2.6 2.48h7.6c1.69 0 2.6-.93 2.6-2.6v-2.53zM21 9.2c-.13-1.69-1.04-3-2.88-3h-12.47c-1.5 .02-2.65 1.46-2.65 2.88v6.72c0 1.5 1.03 2.51 2.4 2.9v2.8c.01 .58 .78 .85 1.2 .5l3.8-3.2h7.72c1.68 0 2.88-1.36 2.88-3v-6.6z', fill: C5, 'fill-opacity': 0.55, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M5.6 11.3Q5.6 8.7 8.2 8.7L15.8 8.7Q18.4 8.7 18.4 11.3L18.4 13.6Q18.4 16.2 15.8 16.2L8.2 16.2Q5.6 16.2 5.6 13.6Z', fill: SHINE, 'fill-opacity': 0.92, stroke: 'none' }],
    ['path', { d: 'M12 6.16v-1.33', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M10.3 3.1A1.7 1.7 0 1 1 13.7 3.1A1.7 1.7 0 1 1 10.3 3.1Z', 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M3 15c-.93-.02-1.8 .05-1.8-1.2v-2.32c0-1.1 .99-1.08 1.8-1.08M21 15c.93-.02 1.8 .05 1.8-1.2v-2.32c0-1.1-.99-1.08-1.8-1.08', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M6 6.2H18C19.8 6.2 21 7.4 21 9.2V15.8C21 17.6 19.8 18.8 18 18.8H10.4L6.6 22C6 22.4 5.4 22 5.4 21.4V18.7C4 18.4 3 17.3 3 15.8V9.2C3 7.4 4.2 6.2 6 6.2Z', 'stroke-width': 1.55, class: 'wm-k' }],
    ['path', { d: 'M5.6 11.3Q5.6 8.7 8.2 8.7L15.8 8.7Q18.4 8.7 18.4 11.3L18.4 13.6Q18.4 16.2 15.8 16.2L8.2 16.2Q5.6 16.2 5.6 13.6Z', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M6.9 13.1A1 .61 0 1 1 8.9 13.1A1 .61 0 1 1 6.9 13.1ZM15.1 13.1A1 .61 0 1 1 17.1 13.1A1 .61 0 1 1 15.1 13.1Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.17 12A1.1 1.1 0 1 1 10.37 12A1.1 1.1 0 1 1 8.17 12ZM13.63 12A1.1 1.1 0 1 1 15.83 12A1.1 1.1 0 1 1 13.63 12Z', fill: FACE, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M11.35 12.89Q12 13.79 12.65 12.89', stroke: FACE, 'stroke-width': 0.65 }],
    ['path', { d: 'M8.59 11.65A.37 .37 0 1 1 9.33 11.65A.37 .37 0 1 1 8.59 11.65ZM14.05 11.65A.37 .37 0 1 1 14.79 11.65A.37 .37 0 1 1 14.05 11.65Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
