// forge/hand/kawaii/cooking-pot.mjs: a red enamel pot with a glossy lid, side handles, a curl of steam under the knob and a smile
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M4.2 12.6v3.4h-1c-.53 0-1.15-.14-1.5-.58-.19-.25-.28-.58-.29-.88-.02-.99 .49-1.93 1.59-1.93h1.2z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M4.16 12.6h-1.32c-.18 .03-.4 .12-.57 .21-1.11 .56-1.22 2.5-.01 3.01 .16 .07 .37 .15 .55 .16h1.35', 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M19.8 12.6v3.4h1.35c.19-.02 .4-.1 .58-.17 1.24-.53 1.11-2.51-.05-3.05-.17-.08-.4-.16-.59-.16h-1.29z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M19.81 12.6h1.35c.18 .03 .4 .12 .57 .21 1.11 .56 1.22 2.5 .01 3.01-.16 .07-.37 .15-.55 .16h-1.38', 'stroke-width': 1.4, class: 'wm-k'}],
  ['path', {d: 'M19.8 11h-15.6v7.4c0 1.81 1.27 3.2 3.12 3.2h9.28c1.88 0 3.2-1.32 3.2-3.2v-7.4z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M19.8 11.02v7.48c0 1.85-1.39 3.1-3.2 3.1h-9.45c-.29-.01-.59-.09-.87-.17-1.34-.39-2.08-1.68-2.08-3.03v-7.38', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M11.42 5.01c-.32-.15-.62-.29-.84-.58-.84-1.12 .28-2.38 1.5-2.33 .73 .03 1.49 .53 1.6 1.29 .1 .59-.24 1.16-.74 1.46-.11 .07-.23 .16-.36 .16h-1.16z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M11.38 5c-.17-.08-.32-.14-.48-.26-.22-.15-.4-.38-.5-.63-.44-1.09 .57-2.01 1.6-2.01 1.03 0 2.04 .92 1.6 2.01-.1 .25-.28 .48-.5 .63-.16 .12-.31 .18-.48 .26', 'stroke-width': 1.35, class: 'wm-a'}],
  ['path', {d: 'M8.14 5.54l1.17-.3 1.3-.18 1.39-.06 1.39 .06 1.3 .18 1.17 .3 1.03 .41c.81 .32 1.67 1.09 2.1 1.84 .14 .26 .23 .53 .33 .81h-14.64c.1-.28 .19-.55 .33-.81 .43-.75 1.29-1.52 2.1-1.84l1.03-.41z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M4.69 8.58c.09-.27 .18-.53 .32-.77 .48-.88 1.34-1.53 2.25-1.93 .28-.12 .57-.26 .87-.34l1.17-.3 1.3-.18 1.4-.06 1.4 .06 1.3 .18 1.17 .3c.3 .08 .59 .22 .87 .34 .91 .4 1.77 1.05 2.25 1.93 .14 .24 .23 .5 .32 .77', 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M3 9.8C3 9.08 3.48 8.6 4.2 8.6L19.8 8.6C20.52 8.6 21 9.08 21 9.8L21 9.8C21 10.52 20.52 11 19.8 11L4.2 11C3.48 11 3 10.52 3 9.8Z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'stroke-width': 1.4, class: 'wm-a'}],
  ['path', {d: 'M7.2 7.4Q8.6 6.6 10.4 6.5', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-a'}],
  ['path', {d: 'M11.38 15.83Q12 16.57 12.62 15.83', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.28 15.2C8.28 14.69 8.69 14.28 9.2 14.28C9.71 14.28 10.12 14.69 10.12 15.2C10.12 15.71 9.71 16.12 9.2 16.12C8.69 16.12 8.28 15.71 8.28 15.2ZM13.88 15.2C13.88 14.69 14.29 14.28 14.8 14.28C15.31 14.28 15.72 14.69 15.72 15.2C15.72 15.71 15.31 16.12 14.8 16.12C14.29 16.12 13.88 15.71 13.88 15.2Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M8.6 14.88C8.6 14.7 8.75 14.56 8.92 14.56C9.1 14.56 9.25 14.7 9.25 14.88C9.25 15.06 9.1 15.2 8.92 15.2C8.75 15.2 8.6 15.06 8.6 14.88ZM14.2 14.88C14.2 14.7 14.35 14.56 14.52 14.56C14.7 14.56 14.85 14.7 14.85 14.88C14.85 15.06 14.7 15.2 14.52 15.2C14.35 15.2 14.2 15.06 14.2 14.88Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M6.7 16.3C6.7 15.97 7.15 15.7 7.7 15.7C8.25 15.7 8.7 15.97 8.7 16.3C8.7 16.63 8.25 16.9 7.7 16.9C7.15 16.9 6.7 16.63 6.7 16.3ZM15.3 16.3C15.3 15.97 15.75 15.7 16.3 15.7C16.85 15.7 17.3 15.97 17.3 16.3C17.3 16.63 16.85 16.9 16.3 16.9C15.75 16.9 15.3 16.63 15.3 16.3Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', 'fill-opacity': 0.36, stroke: 'none'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
