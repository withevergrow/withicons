// forge/hand/kawaii/cake.mjs: a two-layer strawberry cake on a stand: pink icing drips, berries, cream seam and one lit candle
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M12 .9C13.1 2.1 13.6 2.9 13.6 3.6C13.6 4.5 12.9 5.2 12 5.2C11.1 5.2 10.4 4.5 10.4 3.6C10.4 2.9 10.9 2.1 12 .9Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.15, class: 'wm-a'}],
  ['path', {d: 'M12.9 6.2c-.17-.4-.04-.16-.32-.39h-1.08c-.23-.01-.4 .15-.4 .39v3.4h1.8v-3.4z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M11.1 9.56v-3.41c0-.21 .2-.35 .4-.35h1.09l.15 .07c.11 .23 .16 .07 .16 .33v3.36', 'stroke-width': 1.05, class: 'wm-a'}],
  ['path', {d: 'M5.73 9.6c-.28-.28-.51-.54-.63-.93-.09-.27-.11-.54-.07-.83 .06-.51 .33-.95 .74-1.26 1.52-1.13 3.59 .46 2.88 2.22-.13 .33-.33 .56-.58 .8h-2.34z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M5.7 9.57c-.33-.31-.56-.63-.65-1.08-.06-.29-.06-.58 .02-.86 .48-1.88 3.18-1.88 3.66 0 .09 .33 .09 .68-.01 1.01-.12 .38-.34 .66-.62 .93', 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M15.93 9.6c-.28-.28-.51-.54-.63-.93-.09-.27-.11-.54-.07-.83 .06-.51 .33-.95 .74-1.26 1.52-1.13 3.59 .46 2.88 2.22-.13 .33-.33 .56-.58 .8h-2.34z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M15.9 9.57c-.33-.31-.56-.63-.65-1.08-.06-.29-.06-.58 .02-.86 .48-1.88 3.18-1.88 3.66 0 .09 .33 .09 .68-.01 1.01-.12 .38-.34 .66-.62 .93', 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M5.32 9.6c-1.21 .15-1.82 .78-1.92 2 .1-1.32 .7-1.88 2-2h-.08zM20.6 11.53c-.14-1.23-.78-1.83-2-1.93 1.32 .1 1.88 .7 2 2v-.07zM20.6 13.2c-.02 .29-.06 .6-.23 .84-.44 .61-1.3 .7-1.89 .25-.41-.32-.35-.67-.55-1.07-.17-.35-.61-.48-.96-.39-.6 .15-.52 .7-.72 1.15-.26 .59-.89 .95-1.53 .95-.48-.01-.97-.22-1.25-.62-.2-.27-.19-.59-.34-.88-.18-.37-.67-.47-1.04-.41-.8 .13-.64 .82-.89 1.37-.27 .61-.88 1.03-1.55 1.04-.65 0-1.25-.41-1.5-1.01-.21-.51-.11-1.09-.73-1.33-.29-.1-.63-.1-.89 .07-.39 .25-.34 .78-.67 1.09-.61 .55-1.79 .46-2.24-.26-.16-.24-.2-.51-.22-.79v4h17.2v-4zM20.6 18.6h-17.2v1.2l.03 .2h17.14l.03-.2v-1.2z', fill: 'var(--with-kawaii-fill-3, #FFE2A8)', 'fill-opacity': 0.6, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M20.6 17.2h-17.2v1.4h17.2v-1.4z', fill: 'var(--with-kawaii-fill-2, #B86A35)', 'fill-opacity': 0.68, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.4 11.55c.12-1.25 .7-1.83 1.95-1.95M18.6 9.6c.24 .02 .47 .03 .7 .1 .83 .26 1.3 1.05 1.3 1.9v8.2v.18M3.42 19.98v-.18v-6.58', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M5.4 9.6H18.6C19.8 9.6 20.6 10.5 20.6 11.6V13.2C20.6 15 18.2 15 18 13.4C17.8 12.6 16.6 12.6 16.4 13.4C16.2 15.4 13.4 15.4 13.2 13.6C13 12.8 11.6 12.8 11.4 13.6C11.2 16 8.2 16 8 13.8C7.8 12.8 6.4 12.8 6.2 13.6C6 15 3.4 15 3.4 13.2V11.6C3.4 10.5 4.2 9.6 5.4 9.6Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M1.4 21.1C1.4 20.44 1.84 20 2.5 20L21.5 20C22.16 20 22.6 20.44 22.6 21.1L22.6 21.1C22.6 21.76 22.16 22.2 21.5 22.2L2.5 22.2C1.84 22.2 1.4 21.76 1.4 21.1Z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M5.6 11.3H8.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
