// forge/hand/kawaii/receipt.mjs: a paper receipt with a torn zigzag end, item lines with prices and a green total.
export default function render() {
  return [
    ['path', { d: 'M17 13.79c-.08-.28 0-.17-.12-.44-.21-.44-.69-.75-1.18-.75h-7.51c-.66 .01-1.19 .68-1.19 1.3v1.2c0 .7 .6 1.3 1.3 1.3h7.4c.71 0 1.3-.59 1.3-1.3v-1.31zM19.6 4.2c-.03-.2-.03-.39-.1-.58-.24-.72-.95-1.22-1.7-1.22h-11.6c-.89 0-1.8 .75-1.8 1.68v17.32l2.54-1.7 2.53 1.7 2.53-1.7 2.53 1.7 2.53-1.7 2.54 1.7v-17.2z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M4.4 4.2A1.8 1.8 0 0 1 6.2 2.4H17.8A1.8 1.8 0 0 1 19.6 4.2V21.4L17.06 19.7L14.53 21.4L12 19.7L9.47 21.4L6.94 19.7L4.4 21.4Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M7.6 6.6H12.4M7.6 9.8H12.4M16 6.6H16.4M16 9.8H16.4', 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M8.3 12.6H15.7A1.3 1.3 0 0 1 17 13.9V15.1A1.3 1.3 0 0 1 15.7 16.4H8.3A1.3 1.3 0 0 1 7 15.1V13.9A1.3 1.3 0 0 1 8.3 12.6Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: 'M6.2 5.2V4.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.6, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
