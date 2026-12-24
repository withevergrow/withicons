// forge/hand/kawaii/turtle.mjs: a little turtle with a big smiling head, a patterned dome shell and stubby feet
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M7.9 17.8h-4.1v1.12c.01 .22 .12 .45 .25 .63 .84 1.16 3.85 .99 3.85-.75v-1z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.8 17.85v1.16c.02 .11 .06 .22 .11 .32 .14 .31 .41 .53 .71 .68 .9 .47 2.48 .4 3.07-.53 .08-.13 .19-.31 .19-.47v-1.16', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M16.1 17.8h-4.1v1.12c.01 .22 .12 .45 .25 .63 .84 1.16 3.85 .99 3.85-.75v-1z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M12 17.85v1.16c.02 .11 .06 .22 .11 .32 .14 .31 .41 .53 .71 .68 .9 .47 2.48 .4 3.07-.53 .08-.13 .19-.31 .19-.47v-1.16', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M1.98 15c.17-1.2 .4-2.38 .87-3.5 1.13-2.71 3.55-4.93 6.59-5.07 .75-.04 1.48-.02 2.21 .15 .92 .21 1.73 .6 2.52 1.1-.25 .5-.45 .98-.53 1.53-.31 2.1 1.1 4.12 3.08 4.76 .39 .12 .79 .17 1.19 .22 .04 .27 .07 .54 .11 .81h-.03h-16.01z', fill: 'var(--with-kawaii-fill-2, #D9A066)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M1.98 14.98l.19-1.25 .29-1.16 .39-1.09 .51-1.02 .59-.93 .68-.81 .76-.71 .83-.58 .93-.47 1-.33 1.05-.19 1.06-.04 1.03 .11 1.03 .25 .93 .38 .91 .53M17.91 14.19c.04 .27 .07 .53 .11 .79', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M2.1 15H17.9C18.9 15 19.3 15.7 19.3 16.4C19.3 17.2 18.8 17.8 17.9 17.8H2.1C1.2 17.8 .8 17.2 .8 16.4C.8 15.7 1.2 15 2.1 15Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.45, class: 'wm-k'}],
  ['path', {d: 'M7.2 9.8H11.2L12.7 12.3L11.4 14.9M7.2 9.8L5.8 12.3L7 14.9M7.2 9.8L6.2 7.8M11.2 9.8L12.2 7.8M5.8 12.3H3', 'stroke-width': 1.05, class: 'wm-k'}],
  ['path', {d: 'M13.6 9.8C13.6 7.37 15.66 5.4 18.2 5.4C20.74 5.4 22.8 7.37 22.8 9.8C22.8 12.23 20.74 14.2 18.2 14.2C15.66 14.2 13.6 12.23 13.6 9.8Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M15.4 8.4Q16.1 7.1 17.5 6.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M14.75 11.65C14.75 11.41 15.06 11.22 15.45 11.22C15.84 11.22 16.15 11.41 16.15 11.65C16.15 11.89 15.84 12.08 15.45 12.08C15.06 12.08 14.75 11.89 14.75 11.65ZM20.15 11.65C20.15 11.41 20.46 11.22 20.85 11.22C21.24 11.22 21.55 11.41 21.55 11.65C21.55 11.89 21.24 12.08 20.85 12.08C20.46 12.08 20.15 11.89 20.15 11.65Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M17.45 10.88Q18.15 11.7 18.85 10.88', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M15.35 10C15.35 9.53 15.73 9.15 16.2 9.15C16.67 9.15 17.05 9.53 17.05 10C17.05 10.47 16.67 10.85 16.2 10.85C15.73 10.85 15.35 10.47 15.35 10ZM19.25 10C19.25 9.53 19.63 9.15 20.1 9.15C20.57 9.15 20.95 9.53 20.95 10C20.95 10.47 20.57 10.85 20.1 10.85C19.63 10.85 19.25 10.47 19.25 10Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M15.65 9.7C15.65 9.54 15.78 9.41 15.94 9.41C16.11 9.41 16.24 9.54 16.24 9.7C16.24 9.87 16.11 10 15.94 10C15.78 10 15.65 9.87 15.65 9.7ZM19.55 9.7C19.55 9.54 19.68 9.41 19.85 9.41C20.01 9.41 20.14 9.54 20.14 9.7C20.14 9.87 20.01 10 19.85 10C19.68 10 19.55 9.87 19.55 9.7Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
