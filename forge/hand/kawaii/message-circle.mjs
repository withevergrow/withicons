// forge/hand/kawaii/message-circle.mjs: a round blue speech bubble with a smile.
export default function render() {
  return [
    ['path', { d: 'M8 19.29A9 9 0 1 0 4.71 16L4.03 17.69Q2.5 21.5 6.31 19.97L8 19.29Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M5.9 8Q7 5.9 9.1 5', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M6.29 12.83a1.23 .75 0 1 0 2.45 0a1.23 .75 0 1 0 -2.45 0ZM15.66 12.83a1.23 .75 0 1 0 2.45 0a1.23 .75 0 1 0 -2.45 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M8.19 11.7a1.08 1.08 0 1 0 2.15 0a1.08 1.08 0 1 0 -2.15 0ZM14.06 11.7a1.08 1.08 0 1 0 2.15 0a1.08 1.08 0 1 0 -2.15 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M11.45 12.52Q12.2 13.45 12.95 12.52', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62, class: 'wm-k' }],
    ['path', { d: 'M8.57 11.33a.37 .37 0 1 0 .73 0a.37 .37 0 1 0 -.73 0ZM14.45 11.33a.37 .37 0 1 0 .73 0a.37 .37 0 1 0 -.73 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
  ]
}
