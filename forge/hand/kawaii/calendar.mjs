// forge/hand/kawaii/calendar.mjs: a wall calendar with a red header, two rings and a smiling page.
export default function render() {
  return [
    ['path', { d: 'M21 10h-18v9.23c.01 .11 .06 .2 .08 .3 .21 .85 1.06 1.47 1.92 1.47h14.23c.16-.01 .34-.08 .49-.15 .75-.32 1.28-1 1.28-1.85v-9z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M3 10V7A2 2 0 0 1 5 5H19A2 2 0 0 1 21 7V10Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M5 5H19A2 2 0 0 1 21 7V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V7A2 2 0 0 1 5 5Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M3 10H21', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M8 3V7M16 3V7', 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: 'M4.8 7.7Q4.8 6.8 5.7 6.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M6.56 15.74a1.13 .69 0 1 0 2.25 0a1.13 .69 0 1 0 -2.25 0ZM15.19 15.74a1.13 .69 0 1 0 2.25 0a1.13 .69 0 1 0 -2.25 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M8.31 14.7a.99 .99 0 1 0 1.98 0a.99 .99 0 1 0 -1.98 0ZM13.71 14.7a.99 .99 0 1 0 1.98 0a.99 .99 0 1 0 -1.98 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M11.31 15.46Q12 16.31 12.69 15.46', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62, class: 'wm-k' }],
    ['path', { d: 'M8.66 14.36a.34 .34 0 1 0 .67 0a.34 .34 0 1 0 -.67 0ZM14.07 14.36a.34 .34 0 1 0 .67 0a.34 .34 0 1 0 -.67 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
  ]
}
