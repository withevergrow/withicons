// forge/hand/kawaii/user-heart.mjs: the kawaii person family: a big smiling head with swept hair on soft shoulders, red heart badge
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M2.2 20.08c.1 .75 .5 1.22 1.3 1.22h11.88c.18 0 .41-.05 .57-.14 .39-.21 .08-.06 .4-.33-1.61-1.26-3.39-2.83-3.43-5.04-.02-.91 .25-1.63 .91-2.25 .34-.32 .75-.46 1.19-.59-.7-.5-1.35-.77-2.19-.91-.11-.02-.23-.08-.34-.06-.13 .03-.59 .38-.76 .47-.68 .34-1.44 .5-2.2 .53-.85 .04-1.63-.17-2.41-.52-.18-.08-.69-.46-.81-.48-.24-.05-1.03 .2-1.29 .28-1.4 .48-2.39 1.71-2.7 3.14-.04 .21-.1 .45-.1 .68v4z', fill: 'var(--with-kawaii-fill-1, #FF8FB8)', 'fill-opacity': 0.42, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.9 18.7Q4.1 16.9 5.5 16.1', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M16.34 20.84c-.3 .31-.6 .46-1.04 .46h-11.85c-.76 0-1.25-.56-1.25-1.3v-3.84c.01-.36 .14-.84 .24-1.18 .41-1.29 1.33-2.29 2.62-2.74 .39-.13 .8-.19 1.2-.26M12.54 11.98c.66 .11 1.32 .24 1.91 .58 .2 .12 .38 .26 .56 .38', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M13.23 7.26l-.82-.69c-.51-.44-.86-1.08-1.14-1.68-.26 .33-.51 .66-.84 .93-.76 .62-1.76 1.04-2.7 1.31l-3.52 1.03c.15 1.32 .66 2.52 1.64 3.44 2.41 2.26 6.35 1.69 8.03-1.16 .42-.7 .62-1.47 .71-2.28l-1.36-.9z', fill: 'var(--with-kawaii-fill-2, #FFC49B)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M4.21 8.16C4.11 6.72 4.61 5.31 5.6 4.25C6.58 3.2 7.96 2.6 9.4 2.6C10.84 2.6 12.22 3.2 13.2 4.25C14.19 5.31 14.69 6.72 14.59 8.16C13.56 7.49 12 6.66 11.27 4.89C9.92 6.97 6.8 7.28 4.21 8.16Z', fill: 'var(--with-kawaii-fill-2, #B86A35)', 'fill-opacity': 0.68, stroke: 'none'}],
  ['path', {d: 'M4.2 7.8C4.2 4.93 6.53 2.6 9.4 2.6C12.27 2.6 14.6 4.93 14.6 7.8C14.6 10.67 12.27 13 9.4 13C6.53 13 4.2 10.67 4.2 7.8Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M14.59 8.16C13.56 7.49 12 6.66 11.27 4.89C9.92 6.97 6.8 7.28 4.21 8.16', 'stroke-width': 1.08, class: 'wm-k'}],
  ['path', {d: 'M6.28 5.51Q7.01 4.37 8.57 4.06', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.78, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.89 10.61C5.89 10.36 6.22 10.16 6.62 10.16C7.02 10.16 7.35 10.36 7.35 10.61C7.35 10.86 7.02 11.06 6.62 11.06C6.22 11.06 5.89 10.86 5.89 10.61ZM11.45 10.61C11.45 10.36 11.78 10.16 12.18 10.16C12.58 10.16 12.91 10.36 12.91 10.61C12.91 10.86 12.58 11.06 12.18 11.06C11.78 11.06 11.45 10.86 11.45 10.61Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M8.75 10.07Q9.4 10.84 10.05 10.07', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.5720000000000001}],
  ['path', {d: 'M6.7 9.31C6.7 8.88 7.05 8.53 7.48 8.53C7.91 8.53 8.26 8.88 8.26 9.31C8.26 9.74 7.91 10.09 7.48 10.09C7.05 10.09 6.7 9.74 6.7 9.31ZM10.54 9.31C10.54 8.88 10.89 8.53 11.32 8.53C11.75 8.53 12.1 8.88 12.1 9.31C12.1 9.74 11.75 10.09 11.32 10.09C10.89 10.09 10.54 9.74 10.54 9.31Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M6.97 9.04C6.97 8.88 7.09 8.76 7.24 8.76C7.39 8.76 7.52 8.88 7.52 9.04C7.52 9.19 7.39 9.31 7.24 9.31C7.09 9.31 6.97 9.19 6.97 9.04ZM10.82 9.04C10.82 8.88 10.94 8.76 11.09 8.76C11.24 8.76 11.36 8.88 11.36 9.04C11.36 9.19 11.24 9.31 11.09 9.31C10.94 9.31 10.82 9.19 10.82 9.04Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M17.9 21.9C15.6 20.4 12.9 18.4 12.9 15.7C12.9 14 14.1 12.9 15.5 12.9C16.6 12.9 17.5 13.5 17.9 14.4C18.3 13.5 19.2 12.9 20.3 12.9C21.7 12.9 22.9 14 22.9 15.7C22.9 18.4 20.2 20.4 17.9 21.9Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'stroke-width': 1.35, class: 'wm-s'}],
  ['path', {d: 'M14.5 15.6Q14.6 14.6 15.5 14.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
