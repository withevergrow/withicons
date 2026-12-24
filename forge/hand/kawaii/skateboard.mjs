// forge/hand/kawaii/skateboard.mjs: a lilac skateboard with kicked-up ends, trucks and chunky lemon wheels.
export default function render() {
  return [
    ['path', { d: 'M7 13.88v.24M17 13.88v.24', 'stroke-width': 2.4, class: 'wm-k' }],
    ['path', { d: 'M3 6.4C4.8 6.6 5 9 7.4 9H16.6C19 9 19.2 6.6 21 6.4C22.6 6.2 23.2 8 22.2 9.4C20.8 11.8 19.4 13.4 16.8 13.4H7.2C4.6 13.4 3.2 11.8 1.8 9.4C0.8 8 1.4 6.2 3 6.4Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M4.1 17.6a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M14.1 17.6a2.9 2.9 0 1 0 5.8 0a2.9 2.9 0 1 0 -5.8 0Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M6.2 17.6a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0ZM16.2 17.6a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M11.57 11.18Q12 11.71 12.43 11.18', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.42 }],
    ['path', { d: 'M9.69 10.7a.62 .62 0 1 0 1.24 0a.62 .62 0 1 0 -1.24 0ZM13.07 10.7a.62 .62 0 1 0 1.24 0a.62 .62 0 1 0 -1.24 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M9.91 10.49a.21 .21 0 1 0 .42 0a.21 .21 0 1 0 -.42 0ZM13.3 10.49a.21 .21 0 1 0 .42 0a.21 .21 0 1 0 -.42 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M3.8 8.6Q4.8 10.6 6.4 11.1', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
