// forge/hand/kawaii/wink.mjs: a winking lemon face: one oval eye, one happy closed eye, blush and a lopsided smile.
export default function render() {
  return [
    ['path', { d: 'M2.25 12a9.75 9.75 0 1 0 19.5 0a9.75 9.75 0 1 0 -19.5 0Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M2.25 12a9.75 9.75 0 1 0 19.5 0a9.75 9.75 0 1 0 -19.5 0Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M14 10.6Q15.6 8.2 17.2 10.6', 'stroke-width': 1.35, class: 'wm-a' }],
    ['path', { d: 'M7.8 14.4C9.4 17.8 14.8 17.9 16.4 14', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M4.9 8.8Q6.1 6.2 8.8 5', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M4.7 13.6a1.3 .8 0 1 0 2.6 0a1.3 .8 0 1 0 -2.6 0ZM16.7 13.6a1.3 .8 0 1 0 2.6 0a1.3 .8 0 1 0 -2.6 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.7 10a.8 1.35 0 1 0 1.6 0a.8 1.35 0 1 0 -1.6 0Z', fill: 'currentColor', stroke: 'none' }],
  ]
}
