// forge/hand/kawaii/rotate-3d.mjs: a lilac cube inside a turning arrow.
export default function render() {
  return [
    ['path', { d: 'M20.9 7.2A10 10 0 1 0 22 12', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M21.6 2.8V7.4H17', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M6.6 8.8l5.4 3.2v6.4l-5.4-3.2v-6.4z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6.6 8.8l5.4-3 5.4 3-5.4 3.2-5.4-3.2z', fill: 'var(--with-kawaii-fill-6, #D9CBFF)', 'fill-opacity': 0.75, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M12 12l5.4-3.2v6.4l-5.4 3.2v-6.4z', fill: 'var(--with-kawaii-fill-6, #8A6BF0)', 'fill-opacity': 0.75, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M12 5.8L17.4 8.8V15.2L12 18.4L6.6 15.2V8.8Z', 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M6.8 8.9L12 12L17.2 8.9M12 12V18', 'stroke-width': 1.15, class: 'wm-a' }],
  ]
}
