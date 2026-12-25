// forge/hand/kawaii/text-cursor-input.mjs: a pale text field with a typed word and a pink I-beam cursor standing in it
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M13.55 6.6h-9.99c-1.11 .01-2.15 1.06-2.15 2.16v6.32c-.01 1.23 .97 2.32 2.23 2.32h9.91v-10.8zM22.59 8.76c-.19-1.33-.98-2.16-2.39-2.16h-4.53v10.8h4.61c1.38 0 2.32-1.06 2.32-2.4v-6.24z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M13.5 17.4h-9.7c-1.41 0-2.4-.99-2.4-2.4v-6.35c.02-.2 .11-.46 .19-.64 .38-.87 1.14-1.41 2.11-1.41h9.8M15.71 6.6h4.49c1.04 0 1.98 .58 2.28 1.6 .05 .17 .11 .37 .11 .55v5.95c.01 .4 0 .81-.13 1.19-.31 .91-1.2 1.51-2.16 1.51h-4.59', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M4.8 14.4L6.9 9.6L9 14.4M5.6 12.9H8.2', 'stroke-width': 1.35, class: 'wm-a'}],
  ['path', {d: 'M12.69 19.69c.57-.19 .86-.29 .86-.98v-13.52c-.01-.5-.38-.84-.86-.88l-.99-.1c-.13-.02-.29-.14-.38-.22-.48-.42-.47-1.15-.01-1.58 .54-.5 2.01-.16 2.62 .09 .24 .11 .45 .27 .67 .42 .17-.11 .34-.25 .51-.34 .53-.28 1.97-.59 2.53-.34 .26 .13 .49 .38 .57 .66 .07 .25 .04 .51-.06 .73-.13 .27-.36 .5-.65 .58-.58 .14-1.83-.07-1.83 .88v13.5c-.02 .58 .18 1.04 .84 1.1l.99 .1c.18 .02 .37 .2 .49 .33 .39 .46 .33 1.24-.22 1.56-.62 .37-2.05 .06-2.66-.26-.17-.09-.34-.23-.51-.34-.17 .11-.34 .25-.51 .34-.58 .3-1.25 .39-1.89 .41-.12 0-.23 .02-.35 .01-.18-.02-.4-.13-.54-.25-.43-.37-.46-1.04-.1-1.47 .12-.13 .31-.31 .49-.33l.99-.1z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.25, class: 'wm-a'}],
  ['path', {d: 'M3.6 8.8H5.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
