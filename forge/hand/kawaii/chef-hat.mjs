// forge/hand/kawaii/chef-hat.mjs: a puffy chef hat: three soft lobes, pleats, a neat band and a sleepy smile
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M17.6 13.6v3.85c-.13-.02-.27-.05-.4-.05h-10.4c-.13 0-.27 .03-.4 .05v-3.85l-.97-.21c-.42-.1-.97-.4-1.34-.62-2.43-1.44-3.08-4.84-1.22-7.02 .73-.86 1.81-1.43 2.93-1.54 .26-.03 .54-.01 .8-.01 .16-.24 .31-.5 .49-.72 .34-.42 .78-.81 1.24-1.1 2.29-1.46 5.99-1.32 8.04 .53 .41 .37 .72 .83 1.03 1.29 .26 0 .54-.02 .8 .01 1.14 .11 2.25 .71 2.97 1.59 1.79 2.21 1.17 5.53-1.26 6.97-.37 .22-.92 .52-1.34 .62l-.97 .21z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M6.4 17.42v-3.82c-.4-.08-.81-.15-1.2-.29-1.23-.42-2.31-1.27-2.91-2.44-1.08-2.11-.31-4.87 1.72-6.08 .56-.34 1.25-.55 1.9-.59 .23-.02 .46 0 .69 0 .16-.24 .31-.5 .48-.72 .36-.43 .82-.83 1.29-1.13 2.28-1.42 5.91-1.28 7.95 .52 .44 .38 .76 .85 1.08 1.33 .23 0 .46-.02 .69 0 .65 .04 1.34 .25 1.9 .59 2.03 1.21 2.8 3.97 1.72 6.08-.6 1.17-1.68 2.02-2.91 2.44-.39 .14-.8 .21-1.2 .29v3.82', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M8.4 6.4C7.6 5.6 7 5 6.6 4.2M15.6 6.4C16.4 5.6 17 5 17.4 4.2', 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M9.4 17.34v-1.74M12 17.34v-1.54M14.6 17.34v-1.74', 'stroke-width': 1.15, class: 'wm-k'}],
  ['path', {d: 'M5.4 18.8C5.4 17.96 5.96 17.4 6.8 17.4L17.2 17.4C18.04 17.4 18.6 17.96 18.6 18.8L18.6 20.4C18.6 21.24 18.04 21.8 17.2 21.8L6.8 21.8C5.96 21.8 5.4 21.24 5.4 20.4Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M4 9Q4 7.2 5.6 6.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M6.95 11.3C6.95 10.97 7.38 10.71 7.9 10.71C8.42 10.71 8.85 10.97 8.85 11.3C8.85 11.63 8.42 11.89 7.9 11.89C7.38 11.89 6.95 11.63 6.95 11.3ZM15.15 11.3C15.15 10.97 15.58 10.71 16.1 10.71C16.62 10.71 17.05 10.97 17.05 11.3C17.05 11.63 16.62 11.89 16.1 11.89C15.58 11.89 15.15 11.63 15.15 11.3Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M8.45 10.54Q9.3 9.26 10.15 10.54M13.85 10.54Q14.7 9.26 15.55 10.54', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M11.3 10.8H12.7C12.7 11.79 11.3 11.79 11.3 10.8Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
