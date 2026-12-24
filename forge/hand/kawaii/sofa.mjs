// forge/hand/kawaii/sofa.mjs: a squashy mint sofa: tufted back, round arms, seat cushions and a yellow pillow
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M5.4 19.84v1.56M18.6 19.84v1.56', 'stroke-width': 1.9, class: 'wm-k', stroke: 'var(--with-kawaii-fill-2, #B86A35)'}],
  ['path', {d: 'M18.99 7.35c-.04-.36-.09-.7-.22-1.04-.45-1.23-1.7-1.91-2.97-1.91h-7.6c-1.73 0-3.19 1.24-3.2 3.03v2.83c.97 .63 .98 1.3 1 2.34h4.98c.36 0 .55 .18 .8 .4 .15 0 .3 .05 .44 0 .11-.04 .16-.18 .26-.24 .1-.06 .21-.1 .32-.13 .3-.07 .64-.03 .94-.03 .13-.52 .2-1.06 .82-1.16 .19-.04 .19-.05 .4 0l1.9 .48c.13 .03 .3 .18 .38 .29 .16 .23 .05 .13 .15 .39 .2 0 .41 0 .61 0 .02-1.04 .03-1.71 1-2.34v-2.91z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M5 10.21v-2.97c.02-.3 .16-.71 .27-.98 .49-1.22 1.64-1.86 2.93-1.86h7.79c1.65 .01 3.01 1.41 3.01 3.04v2.77M12.18 13c-.12 0-.24 0-.36 0', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M7.55 9.3C7.55 9.03 7.91 8.8 8.35 8.8C8.79 8.8 9.15 9.03 9.15 9.3C9.15 9.57 8.79 9.8 8.35 9.8C7.91 9.8 7.55 9.57 7.55 9.3ZM14.85 9.3C14.85 9.03 15.21 8.8 15.65 8.8C16.09 8.8 16.45 9.03 16.45 9.3C16.45 9.57 16.09 9.8 15.65 9.8C15.21 9.8 14.85 9.57 14.85 9.3Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M11.38 8.83Q12 9.57 12.62 8.83', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62}],
  ['path', {d: 'M8.78 8.2C8.78 7.75 9.15 7.38 9.6 7.38C10.05 7.38 10.42 7.75 10.42 8.2C10.42 8.65 10.05 9.02 9.6 9.02C9.15 9.02 8.78 8.65 8.78 8.2ZM13.58 8.2C13.58 7.75 13.95 7.38 14.4 7.38C14.85 7.38 15.22 7.75 15.22 8.2C15.22 8.65 14.85 9.02 14.4 9.02C13.95 9.02 13.58 8.65 13.58 8.2Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M9.07 7.91C9.07 7.75 9.2 7.63 9.35 7.63C9.51 7.63 9.64 7.75 9.64 7.91C9.64 8.07 9.51 8.2 9.35 8.2C9.2 8.2 9.07 8.07 9.07 7.91ZM13.87 7.91C13.87 7.75 14 7.63 14.15 7.63C14.31 7.63 14.44 7.75 14.44 7.91C14.44 8.07 14.31 8.2 14.15 8.2C14 8.2 13.87 8.07 13.87 7.91Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M11.98 13.47c-.11-.28 .02-.16-.18-.44-.2-.29-.56-.43-.9-.43h-4.9v3.4h5.97c.01-.1 .03-.2 .03-.3v-2.23z', fill: 'var(--with-kawaii-fill-4, #35B96B)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M6 12.6h4.9c.44 0 .88 .25 1.03 .68 .04 .12 .05 .25 .07 .37', 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M18 12.6c-.2 0-.41 0-.61 0-.01 .12 0 .24-.03 .36l-.48 1.9c-.11 .44-.65 .6-1.04 .5l-1.75-.43c-.29-.07-.56-.29-.65-.58-.03-.12-.05-.24-.03-.36l.33-1.39c-.65 0-1.39-.08-1.66 .67-.05 .14-.08 .19-.08 .35v2.08c0 .1 .02 .2 .03 .3h5.97v-3.4z', fill: 'var(--with-kawaii-fill-4, #35B96B)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M12.03 15.99c-.01-.1-.03-.19-.03-.29v-2.05c0-.25 .09-.45 .23-.64 .37-.48 .93-.41 1.47-.41M17.42 12.6c.19 0 .39 0 .58 0', 'stroke-width': 1.3, class: 'wm-k'}],
  ['path', {d: 'M5 19.8c-.15-.03-.29-.06-.44-.09 .13-.05 .27-.09 .4-.15 .61-.31 1.03-1.02 1.04-1.7v-1.86h12v1.86c.01 .66 .41 1.33 .98 1.66 .13 .08 .3 .14 .45 .2-.3 .06-.11 .08-.43 .08h-14z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M6.02 16h11.96M19.41 19.73c-.14 .02-.27 .07-.41 .07h-14c-.14 0-.27-.05-.41-.07', 'stroke-width': 1.45, class: 'wm-k'}],
  ['path', {d: 'M1.6 12.1C1.6 10.84 2.44 10 3.7 10L3.9 10C5.16 10 6 10.84 6 12.1L6 17.7C6 18.96 5.16 19.8 3.9 19.8L3.7 19.8C2.44 19.8 1.6 18.96 1.6 17.7Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M18 12.1C18 10.84 18.84 10 20.1 10L20.3 10C21.56 10 22.4 10.84 22.4 12.1L22.4 17.7C22.4 18.96 21.56 19.8 20.3 19.8L20.1 19.8C18.84 19.8 18 18.96 18 17.7Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M13.87 12.09C14 11.57 14.44 11.31 14.96 11.44L16.71 11.87C17.23 12 17.49 12.44 17.36 12.96L16.93 14.71C16.8 15.23 16.36 15.49 15.84 15.36L14.09 14.93C13.57 14.8 13.31 14.36 13.44 13.84Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.2, class: 'wm-k'}],
  ['path', {d: 'M3 12.8Q3 11.8 3.7 11.5', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
