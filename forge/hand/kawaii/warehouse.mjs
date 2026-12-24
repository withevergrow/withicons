// forge/hand/kawaii/warehouse.mjs: a storage barn: pitched blue roof, half-raised shutter and stacked parcels inside
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M17.8 21c.26-.1 .2 .07 .44-.16 .11-.12 .16-.28 .16-.44v-9.6c0-.23-.17-.4-.4-.4h-12c-.23 0-.4 .17-.4 .4v9.6c0 .16 .05 .32 .17 .44 .23 .23 .17 .06 .43 .16h-3.8c-.23 0-.4-.17-.4-.4v-11.01c.2 0 .4 .02 .59-.08l9.41-4.51 9.41 4.51c.19 .1 .39 .08 .59 .08v11.09c-.01 .14-.18 .31-.32 .31h-3.88z', fill: 'var(--with-kawaii-fill-5, #C4D4EC)', 'fill-opacity': 0.32, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M22 9.6v11c0 .23-.17 .4-.4 .4h-19.2l-.21-.05-.14-.14-.05-.21v-11', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M16.1 21c.22-.07 .5-.11 .5-.43v-3.34c0-.26-.27-.43-.5-.43h-3.67c-.21 0-.43 .22-.43 .43v3.27c0 .13 .04 .27 .14 .36 .17 .17 .14 .06 .36 .14h-1.4c.22-.07 .5-.11 .5-.43v-4.47c0-.29-.21-.5-.5-.5h-4c-.29 0-.5 .21-.5 .5v4.47c0 .32 .28 .36 .5 .43h-.98c-.31 0-.52-.31-.52-.6v-7c.07 .23 .08 .4 .4 .4h12c.32 0 .33-.17 .4-.4v7.08c0 .21-.22 .5-.45 .51h-1.85z', fill: 'var(--with-kawaii-fill-6, #6C5FA8)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M18.4 11.2v9.25c0 .23-.2 .54-.46 .54h-11.74c-.3 .01-.6-.22-.6-.54v-7.04', 'stroke-width': 1.35, class: 'wm-a'}],
  ['path', {d: 'M9.8 16.1l-.06-.14-.14-.06h-1l-.14 .06-.06 .14v1.6l.06 .15 .14 .05h1l.14-.05 .06-.15v-1.6zM11.6 16.1c-.08-.22 .03-.19-.14-.36-.09-.1-.23-.14-.36-.14h-4c-.29 0-.5 .21-.5 .5v4.4c0 .29 .21 .5 .5 .5h4.07c.26 0 .43-.27 .43-.5v-4.4z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M6.6 16.1C6.6 15.8 6.8 15.6 7.1 15.6L11.1 15.6C11.4 15.6 11.6 15.8 11.6 16.1L11.6 20.5C11.6 20.8 11.4 21 11.1 21L7.1 21C6.8 21 6.6 20.8 6.6 20.5Z', 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M14.9 17.3l-.05-.14c-.5-.08 .27-.06-.35-.06-.13 0-.27 0-.4 0-.62 0 .15-.02-.34 .06l-.06 .14v1l.06 .15c.43 .07-.17 .05 .31 .05 .2 0 .83 .1 .83-.2v-1zM16.6 17.3c-.13-.28 .1-.16-.18-.4-.08-.07-.22-.1-.32-.1h-3.6c-.29 0-.5 .21-.5 .5v3.2c0 .29 .21 .5 .5 .5h3.67c.26 0 .43-.27 .43-.5v-3.2z', fill: 'var(--with-kawaii-fill-2, #D9A066)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M8.4 16.1C8.4 15.98 8.48 15.9 8.6 15.9L9.6 15.9C9.72 15.9 9.8 15.98 9.8 16.1L9.8 17.7C9.8 17.82 9.72 17.9 9.6 17.9L8.6 17.9C8.48 17.9 8.4 17.82 8.4 17.7ZM13.7 17.3C13.7 17.18 13.78 17.1 13.9 17.1L14.7 17.1C14.82 17.1 14.9 17.18 14.9 17.3L14.9 18.3C14.9 18.42 14.82 18.5 14.7 18.5L13.9 18.5C13.78 18.5 13.7 18.42 13.7 18.3Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M12 17.3C12 17 12.2 16.8 12.5 16.8L16.1 16.8C16.4 16.8 16.6 17 16.6 17.3L16.6 20.5C16.6 20.8 16.4 21 16.1 21L12.5 21C12.2 21 12 20.8 12 20.5Z', 'stroke-width': 1.1, class: 'wm-a'}],
  ['path', {d: 'M5.6 10.8C5.6 10.56 5.76 10.4 6 10.4L18 10.4C18.24 10.4 18.4 10.56 18.4 10.8L18.4 13.4C18.4 13.64 18.24 13.8 18 13.8L6 13.8C5.76 13.8 5.6 13.64 5.6 13.4Z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, 'stroke-width': 1.2, class: 'wm-a'}],
  ['path', {d: 'M6 12.1H18', 'stroke-width': 0.8, class: 'wm-a'}],
  ['path', {d: 'M12 2.4C12.4 2.4 12.8 2.5 13.2 2.7L22.4 7.4C23 7.8 23.2 8.4 22.8 9C22.4 9.6 21.8 9.8 21.2 9.4L12 5L2.8 9.4C2.2 9.8 1.6 9.6 1.2 9C.8 8.4 1 7.8 1.6 7.4L10.8 2.7C11.2 2.5 11.6 2.4 12 2.4Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M1.4 21.2H22.6', 'stroke-width': 1.55, class: 'wm-k'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
