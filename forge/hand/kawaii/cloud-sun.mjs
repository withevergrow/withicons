// forge/hand/kawaii/cloud-sun.mjs: a friendly sun peeking over a soft cloud
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M5.21 14.96c-.04 .3-.26 .55-.49 .73-.13 .11-.26 .25-.43 .31-.61 .21-1.24-.15-1.36-.78-.08-.46 .2-.79 .52-1.05 .09-.08 .17-.16 .27-.23 .43-.28 1.04-.09 1.32 .31 .14 .21 .2 .45 .17 .71z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.05, class: 'wm-a'}],
  ['path', {d: 'M3.39 9.95c-.2 1.3-2.59 1.1-2.38-.3 .2-1.3 2.59-1.1 2.38 .3z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.05, class: 'wm-a'}],
  ['path', {d: 'M5.67 4.43c-.04 .25-.18 .47-.37 .62-.84 .67-2.11-.38-1.86-1.34 .06-.2 .19-.36 .34-.48 .55-.44 1.06-.21 1.48 .24 .27 .27 .47 .56 .41 .96z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.05, class: 'wm-a'}],
  ['path', {d: 'M11.2 2c.01-.27 .02-.59-.1-.83-.36-.76-1.43-.72-1.8 0-.1 .18-.1 .42-.1 .63 0 .16 0 .34 .04 .49 .06 .2 .19 .36 .34 .48 .67 .54 1.57 .06 1.62-.77z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.05, class: 'wm-a'}],
  ['path', {d: 'M16.99 4.15c-.03 .22-.15 .4-.3 .55-.18 .2-.36 .4-.6 .51-.59 .27-1.25-.2-1.36-.78-.07-.39 .15-.72 .41-.98 .14-.15 .18-.2 .36-.32 .44-.28 1.04-.09 1.32 .31 .14 .21 .21 .46 .17 .71z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, 'stroke-width': 1.05, class: 'wm-a'}],
  ['path', {d: 'M14.1 10.61l-.96 .12c-1.1 .15-2.43 1.06-3.1 1.92-.37 .47-.6 1.01-.84 1.55-.18 .02-.36 .03-.54 .06-.13 .02-.36 .13-.49 .11-.13-.02-.22-.12-.33-.18-.27-.14-.5-.3-.75-.49-1.34-.99-2.03-2.79-1.86-4.42 .36-3.53 4.13-5.47 7.26-3.92 .9 .45 1.6 1.18 2.09 2.04 .42 .73 .65 1.63 .62 2.48-.01 .25-.05 .51-.07 .76l-1.03-.03z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M7 8.6Q7.5 6.9 9.1 6.3', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-a'}],
  ['path', {d: 'M8.15 14.36c-.19-.1-.4-.19-.59-.31-.55-.35-1-.81-1.4-1.32-.39-.5-.65-1.11-.8-1.72-1-4 3.03-7.43 6.82-5.79 .58 .25 1.15 .61 1.58 1.08 .47 .51 .89 1.08 1.11 1.75 .21 .61 .35 1.24 .33 1.89-.01 .23-.05 .47-.07 .7', 'stroke-width': 1.5, class: 'wm-a'}],
  ['path', {d: 'M6.15 10C6.15 9.71 6.53 9.47 7 9.47C7.47 9.47 7.85 9.71 7.85 10C7.85 10.29 7.47 10.53 7 10.53C6.53 10.53 6.15 10.29 6.15 10ZM12.55 10C12.55 9.71 12.93 9.47 13.4 9.47C13.87 9.47 14.25 9.71 14.25 10C14.25 10.29 13.87 10.53 13.4 10.53C12.93 10.53 12.55 10.29 12.55 10Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.5, stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M9.58 9.53Q10.2 10.27 10.82 9.53', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.62, class: 'wm-a'}],
  ['path', {d: 'M7.42 8.9C7.42 8.47 7.77 8.12 8.2 8.12C8.63 8.12 8.98 8.47 8.98 8.9C8.98 9.33 8.63 9.68 8.2 9.68C7.77 9.68 7.42 9.33 7.42 8.9ZM11.42 8.9C11.42 8.47 11.77 8.12 12.2 8.12C12.63 8.12 12.98 8.47 12.98 8.9C12.98 9.33 12.63 9.68 12.2 9.68C11.77 9.68 11.42 9.33 11.42 8.9Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M7.69 8.63C7.69 8.48 7.82 8.35 7.97 8.35C8.12 8.35 8.24 8.48 8.24 8.63C8.24 8.78 8.12 8.9 7.97 8.9C7.82 8.9 7.69 8.78 7.69 8.63ZM11.69 8.63C11.69 8.48 11.82 8.35 11.97 8.35C12.12 8.35 12.24 8.48 12.24 8.63C12.24 8.78 12.12 8.9 11.97 8.9C11.82 8.9 11.69 8.78 11.69 8.63Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M9.8 21.9C7.2 21.9 5.4 20.3 5.4 18.1C5.4 15.9 7 14.3 9.2 14.2C10 11.9 12.1 10.6 14.4 10.6C17.3 10.6 19.4 12.4 19.8 15C21.7 15.2 23 16.6 23 18.4C23 20.5 21.4 21.9 19.2 21.9Z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M11.4 14.4Q12.4 12.7 14.2 12.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
