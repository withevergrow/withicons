// forge/hand/kawaii/file-input.mjs: a cream file with a sky corner and a chubby sky arrow going in from the left.
export default function render() {
  return [
    ['path', { d: 'M20.5 7.9h-4.01c-.7-.01-1.28-.59-1.28-1.29v-4.01h-7.22c-1.09 .01-1.98 .9-1.98 1.99v7.21h4.39v-2c0-.87 .96-1.28 1.6-.7l4 3.6c.57 .51 .57 1.29 0 1.8l-4 3.6c-.64 .58-1.6 .17-1.6-.7v-2h-4.4v4.01c.01 1.09 .9 1.98 1.99 1.98h10.31c1.32 .01 2.2-.87 2.2-2.19v-11.3z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M15.2 2.6L20.5 7.9H16.7C15.7 7.9 15.2 7.4 15.2 6.4Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M2.6 11.8L10.4 11.8L10.4 9.8C10.4 8.9 11.3 8.5 12 9.1L16 12.7C16.6 13.2 16.6 14 16 14.5L12 18.1C11.3 18.7 10.4 18.3 10.4 17.4L10.4 15.4L2.6 15.4C1.4 15.4 1.4 11.8 2.6 11.8Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6 11.75L6 4.8C6 3.4 6.8 2.6 8.2 2.6L15.15 2.6M20.5 7.95L20.5 19.2C20.5 20.6 19.7 21.4 18.3 21.4L8.2 21.4C6.8 21.4 6 20.6 6 19.2L6 15.45', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M15.2 2.6L20.5 7.9H16.7C15.7 7.9 15.2 7.4 15.2 6.4Z', 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M2.6 11.8L10.4 11.8L10.4 9.8C10.4 8.9 11.3 8.5 12 9.1L16 12.7C16.6 13.2 16.6 14 16 14.5L12 18.1C11.3 18.7 10.4 18.3 10.4 17.4L10.4 15.4L2.6 15.4C1.4 15.4 1.4 11.8 2.6 11.8Z', 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M8.8 4.3H10.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M3.4 13H6.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
