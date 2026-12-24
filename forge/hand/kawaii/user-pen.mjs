// forge/hand/kawaii/user-pen.mjs: the kawaii person family: a big smiling head with swept hair on soft shoulders, pencil
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M2.2 20c.02 .18 .02 .35 .08 .52 .17 .42 .59 .77 1.06 .77h9.03l1.4-3.36-.06-.06 2.71-2.72c-.13-.37-.25-.74-.45-1.09-.58-1-1.65-1.77-2.79-1.96-.13-.03-.59-.14-.69-.12-.14 .03-.53 .35-.69 .44-.71 .36-1.53 .57-2.32 .58-.84 .01-1.73-.2-2.48-.58-.16-.09-.55-.41-.69-.44-.12-.02-.24 .04-.36 .06-.28 .04-.55 .11-.82 .19-1.79 .53-2.93 2.34-2.93 4.17v3.6zM14.86 21.3c.47-.01 1 .02 1.37-.33 .1-.09 .16-.22 .24-.33l-1.61 .66z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.9 18.7Q4.1 16.9 5.5 16.1', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M12.36 21.3h-8.96c-.65 0-1.2-.55-1.2-1.2v-3.74c0-1.62 .92-3.19 2.37-3.91 .54-.27 1.11-.38 1.69-.47M12.54 11.98c.45 .08 .9 .14 1.33 .31 1.02 .39 1.88 1.2 2.32 2.2 .09 .2 .15 .42 .22 .63M16.45 20.67c-.08 .11-.14 .23-.24 .32-.37 .33-.87 .3-1.33 .31', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M13.23 7.26l-.82-.69c-.51-.44-.86-1.08-1.14-1.68-.26 .33-.51 .66-.84 .93-.76 .62-1.76 1.04-2.7 1.31l-3.52 1.03c.15 1.32 .66 2.52 1.64 3.44 2.41 2.26 6.35 1.69 8.03-1.16 .42-.7 .62-1.47 .71-2.28l-1.36-.9z', fill: 'var(--with-kawaii-fill-2, #FFC49B)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M4.21 8.16C4.11 6.72 4.61 5.31 5.6 4.25C6.58 3.2 7.96 2.6 9.4 2.6C10.84 2.6 12.22 3.2 13.2 4.25C14.19 5.31 14.69 6.72 14.59 8.16C13.56 7.49 12 6.66 11.27 4.89C9.92 6.97 6.8 7.28 4.21 8.16Z', fill: 'var(--with-kawaii-fill-2, #B86A35)', 'fill-opacity': 0.68, stroke: 'none'}],
  ['path', {d: 'M4.2 7.8C4.2 4.93 6.53 2.6 9.4 2.6C12.27 2.6 14.6 4.93 14.6 7.8C14.6 10.67 12.27 13 9.4 13C6.53 13 4.2 10.67 4.2 7.8Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M14.59 8.16C13.56 7.49 12 6.66 11.27 4.89C9.92 6.97 6.8 7.28 4.21 8.16', 'stroke-width': 1.08, class: 'wm-k'}],
  ['path', {d: 'M6.28 5.51Q7.01 4.37 8.57 4.06', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.78, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.89 10.61C5.89 10.36 6.22 10.16 6.62 10.16C7.02 10.16 7.35 10.36 7.35 10.61C7.35 10.86 7.02 11.06 6.62 11.06C6.22 11.06 5.89 10.86 5.89 10.61ZM11.45 10.61C11.45 10.36 11.78 10.16 12.18 10.16C12.58 10.16 12.91 10.36 12.91 10.61C12.91 10.86 12.58 11.06 12.18 11.06C11.78 11.06 11.45 10.86 11.45 10.61Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M8.75 10.07Q9.4 10.84 10.05 10.07', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.5720000000000001}],
  ['path', {d: 'M6.7 9.31C6.7 8.88 7.05 8.53 7.48 8.53C7.91 8.53 8.26 8.88 8.26 9.31C8.26 9.74 7.91 10.09 7.48 10.09C7.05 10.09 6.7 9.74 6.7 9.31ZM10.54 9.31C10.54 8.88 10.89 8.53 11.32 8.53C11.75 8.53 12.1 8.88 12.1 9.31C12.1 9.74 11.75 10.09 11.32 10.09C10.89 10.09 10.54 9.74 10.54 9.31Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M6.97 9.04C6.97 8.88 7.09 8.76 7.24 8.76C7.39 8.76 7.52 8.88 7.52 9.04C7.52 9.19 7.39 9.31 7.24 9.31C7.09 9.31 6.97 9.19 6.97 9.04ZM10.82 9.04C10.82 8.88 10.94 8.76 11.09 8.76C11.24 8.76 11.36 8.88 11.36 9.04C11.36 9.19 11.24 9.31 11.09 9.31C10.94 9.31 10.82 9.19 10.82 9.04Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M13.77 17.93l-1.41 3.4c-.05 .12-.03 .26 0 .39 .06 .29 .45 .43 .71 .32l3.4-1.41-2.7-2.7z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-s'}],
  ['path', {d: 'M16.46 20.64l-3.39 1.4c-.11 .05-.25 .02-.37 .01-.19-.03-.3-.16-.35-.35-.03-.12-.04-.26 .01-.37l1.4-3.39', 'stroke-width': 1.25, class: 'wm-s'}],
  ['path', {d: 'M18.8 12.77L21.63 15.6L16.53 20.69L13.71 17.87Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, stroke: 'none', class: 'wm-s'}],
  ['path', {d: 'M21.59 15.56l.04 .04-5.1 5.09-2.82-2.82 5.05-5.06', 'stroke-width': 1.25, class: 'wm-s'}],
  ['path', {d: 'M18.8 12.77L19.43 12.14Q20.35 11.22 21.27 12.14L22.26 13.13Q23.18 14.05 22.26 14.97L21.63 15.6Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, 'stroke-width': 1.25, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
