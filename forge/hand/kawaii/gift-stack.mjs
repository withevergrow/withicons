// forge/hand/kawaii/gift-stack.mjs: three wrapped presents in pink, mint and lemon with crossed ribbons and a red bow.
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C1_2 = 'var(--with-kawaii-fill-1, #FF4F5E)'
const C4 = 'var(--with-kawaii-fill-4, #45D99A)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M7 13.4h-3.32c-.61 0-1.08 .47-1.08 1.08v5.92c0 .58 .33 1.19 .98 1.19h3.42v-8.19zM21.4 14.48c-.13-.71-.41-1.08-1.2-1.08h-10.4v8.2h10.62c.66-.01 .98-.62 .98-1.2v-5.92z', fill: C1, 'fill-opacity': 0.55, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M7 13.4L9.8 13.4L9.8 21.6L7 21.6ZM14.9 9.6L19.6 9.6L19.6 11.3L14.9 11.3Z', fill: C1_2, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M8 6.6h-2.91c-.5 0-.89 .39-.89 .89v4.91c0 .45 .26 .98 .78 .99h3.02v-6.79zM14.2 7.49c-.09-.49-.33-.89-.89-.89h-2.91v6.8h2.8c.62 0 1-.39 1-1v-4.91z', fill: C4, 'fill-opacity': 0.55, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M8 6.6L10.4 6.6L10.4 13.4L8 13.4Z', fill: C3, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M4.88 5.82c.55 1.57 2.55 .41 3.39-.23-.31-.75-.17-1.07 .44-1.57-.78-.73-2.25-1.86-3.38-1.27-.2 .11-.45 .39-.45 .64v2.43zM13.52 3.39c-.75-1.76-2.94-.2-3.83 .63 .61 .5 .75 .82 .44 1.57 .72 .53 2.31 1.55 3.14 .7 .09-.08 .25-.32 .25-.47v-2.43z', fill: C1_2, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M8.1 5A1.1 1.1 0 1 1 10.3 5A1.1 1.1 0 1 1 8.1 5Z', fill: C1_2, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M19.6 9.6h-1.5v-1.4h-1.7v1.4h-1.5v1.7h1.5v1.5h1.7v-1.5h1.5v-1.7zM20.2 8.38c-.11-.41-.28-.78-.78-.78h-4.32c-.48 0-.9 .28-.9 .79v4.11c0 .56 .35 .9 .9 .9h4.42c.47-.02 .68-.51 .68-.9v-4.12z', fill: C3, 'fill-opacity': 0.72, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M18.1 8.2h-1.7v1.4h1.7v-1.4zM18.1 11.3h-1.7v1.5h1.7v-1.5z', fill: C1_2, 'fill-opacity': 0.72, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M4.8 16V18.4M6 8.8V10.2', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M2.6 14.6Q2.6 13.4 3.8 13.4L20.2 13.4Q21.4 13.4 21.4 14.6L21.4 20.4Q21.4 21.6 20.2 21.6L3.8 21.6Q2.6 21.6 2.6 20.4ZM2.6 14.6Q2.6 13.4 3.8 13.4L20.2 13.4Q21.4 13.4 21.4 14.6L21.4 20.4Q21.4 21.6 20.2 21.6L3.8 21.6Q2.6 21.6 2.6 20.4ZM4.2 7.6Q4.2 6.6 5.2 6.6L13.2 6.6Q14.2 6.6 14.2 7.6L14.2 12.4Q14.2 13.4 13.2 13.4L5.2 13.4Q4.2 13.4 4.2 12.4ZM4.2 7.6Q4.2 6.6 5.2 6.6L13.2 6.6Q14.2 6.6 14.2 7.6L14.2 12.4Q14.2 13.4 13.2 13.4L5.2 13.4Q4.2 13.4 4.2 12.4Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M7 13.4V21.6M9.8 13.4V21.6M8 6.6V13.4M10.4 6.6V13.4', 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: 'M8.69 4c-.77-.7-1.59-1.31-2.66-1.38-.38-.02-1.13 .19-1.13 .7v2.5c-.02 .12 .04 .23 .11 .32 .17 .28 .5 .42 .81 .45 .92 .08 1.76-.47 2.45-1M9.71 4c.77-.7 1.59-1.31 2.66-1.38 .38-.02 1.13 .19 1.13 .7v2.5c.02 .12-.04 .23-.11 .32-.17 .28-.5 .42-.81 .45-.92 .08-1.76-.47-2.45-1', 'stroke-width': 1.25, class: 'wm-a' }],
    ['path', { d: 'M8.1 5A1.1 1.1 0 1 1 10.3 5A1.1 1.1 0 1 1 8.1 5Z', 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: 'M14.2 8.5Q14.2 7.6 15.1 7.6L19.3 7.6Q20.2 7.6 20.2 8.5L20.2 12.5Q20.2 13.4 19.3 13.4L15.1 13.4Q14.2 13.4 14.2 12.5ZM14.2 8.5Q14.2 7.6 15.1 7.6L19.3 7.6Q20.2 7.6 20.2 8.5L20.2 12.5Q20.2 13.4 19.3 13.4L15.1 13.4Q14.2 13.4 14.2 12.5Z', 'stroke-width': 1.4, class: 'wm-k' }],
  ]
}
