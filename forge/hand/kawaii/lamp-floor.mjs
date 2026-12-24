// forge/hand/kawaii/lamp-floor.mjs: a floor lamp with a lemon shade, a slim stem, a pull cord and a round foot.
export default function render() {
  return [
    ['path', { d: 'M12 11.44v7.68', 'stroke-width': 1.9, class: 'wm-k' }],
    ['path', { d: 'M16 11.24v3.16', 'stroke-width': 1, class: 'wm-a' }],
    ['path', { d: 'M15.05 15.2a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6.6 21.8Q6.8 19.4 9.4 19.4H14.6Q17.2 19.4 17.4 21.8Z', fill: 'var(--with-kawaii-fill-2, #B86A35)', 'fill-opacity': 0.68, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M9 1.8H15Q16.4 1.8 16.8 3L19 9.6Q19.4 11.2 17.8 11.2H6.2Q4.6 11.2 5 9.6L7.2 3Q7.6 1.8 9 1.8Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M7.36 7.88a.96 .59 0 1 0 1.92 0a.96 .59 0 1 0 -1.92 0ZM14.71 7.88a.96 .59 0 1 0 1.92 0a.96 .59 0 1 0 -1.92 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M11.41 7.65Q12 8.37 12.59 7.65', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.54 }],
    ['path', { d: 'M8.85 7a.84 .84 0 1 0 1.69 0a.84 .84 0 1 0 -1.69 0ZM13.46 7a.84 .84 0 1 0 1.69 0a.84 .84 0 1 0 -1.69 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M9.16 6.71a.29 .29 0 1 0 .57 0a.29 .29 0 1 0 -.57 0ZM13.76 6.71a.29 .29 0 1 0 .57 0a.29 .29 0 1 0 -.57 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M8.2 5.4L8.8 3.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
