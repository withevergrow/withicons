// forge/hand/kawaii/user-round-check.mjs: the kawaii person family: a big smiling head with swept hair on soft shoulders (centre parting), mint check badge
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M3.2 21.3c-.31-.04-.6-.06-.81-.33-.39-.5-.1-2.19 .04-2.79 .46-1.94 1.45-3.77 3.1-4.96 .46-.33 .97-.56 1.47-.8 .22 .09 .44 .2 .66 .28 1.43 .51 2.78 .33 4.14-.28 .51 .23 1.01 .48 1.47 .8 .46 .34 .85 .75 1.25 1.15-.3 .4-.58 .81-.76 1.28-.67 1.7-.21 3.75 1.15 4.99 .28 .25 .58 .45 .9 .65h-.05h-12.56z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M3.9 18.7Q4.1 16.9 5.5 16.1', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M15.81 21.29h-12.66c-.37 .01-.73-.17-.87-.52-.09-.22-.07-.47-.07-.7 .02-.63 .09-1.24 .21-1.85 .4-2.08 1.65-4.08 3.45-5.22 .35-.23 .74-.4 1.12-.58M11.81 12.42c.5 .23 .99 .47 1.44 .79 .47 .34 .86 .75 1.26 1.16', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M12.37 7.22c-1.31-.66-2.1-1.24-2.97-2.44-.76 1.05-1.75 1.95-2.97 2.44l-1.77 .72c-.15 .06-.3 .15-.45 .22 .09 .81 .29 1.58 .71 2.28 1.68 2.85 5.62 3.42 8.03 1.16 .98-.92 1.49-2.12 1.64-3.44-.15-.07-.3-.16-.45-.22l-1.77-.72z', fill: 'var(--with-kawaii-fill-2, #FFC49B)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M4.21 8.16C4.11 6.72 4.61 5.31 5.6 4.25C6.58 3.2 7.96 2.6 9.4 2.6C10.84 2.6 12.22 3.2 13.2 4.25C14.19 5.31 14.69 6.72 14.59 8.16C13.66 7.59 10.96 7.18 9.4 4.78C7.84 7.18 5.14 7.59 4.21 8.16Z', fill: 'var(--with-kawaii-fill-6, #4A4560)', 'fill-opacity': 0.72, stroke: 'none'}],
  ['path', {d: 'M4.2 7.8C4.2 4.93 6.53 2.6 9.4 2.6C12.27 2.6 14.6 4.93 14.6 7.8C14.6 10.67 12.27 13 9.4 13C6.53 13 4.2 10.67 4.2 7.8Z', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M14.59 8.16C13.66 7.59 10.96 7.18 9.4 4.78C7.84 7.18 5.14 7.59 4.21 8.16', 'stroke-width': 1.08, class: 'wm-k'}],
  ['path', {d: 'M6.28 5.51Q7.01 4.37 8.57 4.06', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.78, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M5.89 10.61C5.89 10.36 6.22 10.16 6.62 10.16C7.02 10.16 7.35 10.36 7.35 10.61C7.35 10.86 7.02 11.06 6.62 11.06C6.22 11.06 5.89 10.86 5.89 10.61ZM11.45 10.61C11.45 10.36 11.78 10.16 12.18 10.16C12.58 10.16 12.91 10.36 12.91 10.61C12.91 10.86 12.58 11.06 12.18 11.06C11.78 11.06 11.45 10.86 11.45 10.61Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none'}],
  ['path', {d: 'M8.75 10.07Q9.4 10.84 10.05 10.07', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.5720000000000001}],
  ['path', {d: 'M6.7 9.31C6.7 8.88 7.05 8.53 7.48 8.53C7.91 8.53 8.26 8.88 8.26 9.31C8.26 9.74 7.91 10.09 7.48 10.09C7.05 10.09 6.7 9.74 6.7 9.31ZM10.54 9.31C10.54 8.88 10.89 8.53 11.32 8.53C11.75 8.53 12.1 8.88 12.1 9.31C12.1 9.74 11.75 10.09 11.32 10.09C10.89 10.09 10.54 9.74 10.54 9.31Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none'}],
  ['path', {d: 'M6.97 9.04C6.97 8.88 7.09 8.76 7.24 8.76C7.39 8.76 7.52 8.88 7.52 9.04C7.52 9.19 7.39 9.31 7.24 9.31C7.09 9.31 6.97 9.19 6.97 9.04ZM10.82 9.04C10.82 8.88 10.94 8.76 11.09 8.76C11.24 8.76 11.36 8.88 11.36 9.04C11.36 9.19 11.24 9.31 11.09 9.31C10.94 9.31 10.82 9.19 10.82 9.04Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine'}],
  ['path', {d: 'M13.45 17.3C13.45 14.79 15.49 12.75 18 12.75C20.51 12.75 22.55 14.79 22.55 17.3C22.55 19.81 20.51 21.85 18 21.85C15.49 21.85 13.45 19.81 13.45 17.3Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.35, class: 'wm-s'}],
  ['path', {d: 'M15.9 17.5L17.4 19L20.2 16', 'stroke-width': 1.5, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
