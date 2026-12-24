// forge/hand/kawaii/chart-bubble.mjs: a bubble chart: a big smiling pink bubble and two smaller ones over an axis.
export default function render() {
  return [
    ['path', { d: 'M2.6 2.6V19.4Q2.6 21.4 4.6 21.4H21.4', 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: 'M9.8 8a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0 -11.2 0Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M5 14.6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M15.5 17a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M11.05 9.03a.9 .55 0 1 0 1.8 0a.9 .55 0 1 0 -1.8 0ZM17.95 9.03a.9 .55 0 1 0 1.8 0a.9 .55 0 1 0 -1.8 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M14.85 8.81Q15.4 9.49 15.95 8.81', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.51 }],
    ['path', { d: 'M12.45 8.2a.79 .79 0 1 0 1.58 0a.79 .79 0 1 0 -1.58 0ZM16.77 8.2a.79 .79 0 1 0 1.58 0a.79 .79 0 1 0 -1.58 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M12.73 7.93a.27 .27 0 1 0 .54 0a.27 .27 0 1 0 -.54 0ZM17.06 7.93a.27 .27 0 1 0 .54 0a.27 .27 0 1 0 -.54 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M12.2 6Q13 4.6 14.4 4.2M6.4 14.2Q6.6 13.3 7.4 13', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
