// forge/hand/kawaii/avatar-man-bald.mjs: a smiling bald man with proper ears, dark brows, a short beard shadow and a coral shirt.
const P4 = 'var(--with-kawaii-c4, #FF6B74)'
const P1 = 'var(--with-kawaii-c1, #D9A679)'
const P2 = 'var(--with-kawaii-c2, #4E4350)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const FACE = 'var(--with-kawaii-face, #34231E)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'

export default function render() {
  return [
    ['path', { d: 'M3.6 21.6c.17-2.38 1.5-4.06 3.84-4.65 .46-.11 1.09-.32 1.56-.25 .22 .03 .45 .21 .66 .29 .72 .27 1.48 .4 2.25 .4 .75 0 1.52-.08 2.24-.33 .26-.09 .56-.32 .84-.36 .49-.07 1.16 .14 1.64 .27 2.38 .66 3.55 2.21 3.77 4.63h-16.8z', fill: P4, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: 'M6 13.03c-.58 .36-1.2 .49-1.84 .2-2.07-.94-.9-4.27 1.67-3.17-.04 1 .03 1.92 .25 2.9l-.08 .07zM20.9 11.72c-.31 1.52-1.68 2.17-2.98 1.24 .22-.98 .29-1.9 .25-2.9 1.45-.6 2.62 .05 2.73 1.66z', fill: P1, 'fill-opacity': 0.95, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M12 4.2C15.8 4.2 18.2 6.8 18.2 10.8C18.2 14.8 15.6 17.4 12 17.4C8.4 17.4 5.8 14.8 5.8 10.8C5.8 6.8 8.2 4.2 12 4.2Z', fill: P1, 'fill-opacity': 0.95, stroke: 'none' }],
    ['path', { d: 'M6.32 13.67c.84 1.86 2.53 3.51 4.67 3.66l1.01 .07 1.01-.07c1.92-.14 4.08-1.82 4.67-3.66l.3-.95c-1.02 .71-2.18 1-3.38 .56-.87-.32-1.65-.68-2.6-.68-1.2 0-1.83 .48-2.9 .78-1.13 .31-2.14-.03-3.08-.66l.3 .95z', fill: P2, 'fill-opacity': 0.38, stroke: 'none' }],
    ['path', { d: 'M8.2 7.8Q9.4 6 11.4 5.7', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M15 16.7l1.14 .15c.47 .06 .94 .25 1.37 .43 1.89 .8 2.74 2.34 2.89 4.32h-16.8c.15-1.98 1-3.52 2.89-4.32 .43-.18 .9-.37 1.37-.43l1.14-.15M6.07 12.96c-.32 .22-.64 .41-1.04 .42-1.36 .03-2.21-1.13-1.8-2.41 .14-.41 .46-.77 .85-.95 .25-.12 .5-.22 .79-.22 .34-.01 .63 .12 .94 .25M17.93 12.96c.28 .19 .56 .36 .9 .42 .35 .06 .77-.01 1.08-.19 1.62-.91 1.1-3.34-.78-3.39-.34-.01-.63 .12-.94 .25M12 4.2C15.8 4.2 18.2 6.8 18.2 10.8C18.2 14.8 15.6 17.4 12 17.4C8.4 17.4 5.8 14.8 5.8 10.8C5.8 6.8 8.2 4.2 12 4.2Z', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M9.4 17.4C10 19.3 14 19.3 14.6 17.4', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M7.9 8.8Q9 8 10 8.5M14 8.5Q15 8 16.1 8.8', stroke: FACE, 'stroke-width': 0.85 }],
    ['path', { d: 'M6.7 12.4A.95 .58 0 1 1 8.6 12.4A.95 .58 0 1 1 6.7 12.4ZM15.4 12.4A.95 .58 0 1 1 17.3 12.4A.95 .58 0 1 1 15.4 12.4Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.1 11A1 1 0 1 1 10.1 11A1 1 0 1 1 8.1 11ZM13.9 11A1 1 0 1 1 15.9 11A1 1 0 1 1 13.9 11Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M8.48 10.68A.34 .34 0 1 1 9.16 10.68A.34 .34 0 1 1 8.48 10.68ZM14.28 10.68A.34 .34 0 1 1 14.96 10.68A.34 .34 0 1 1 14.28 10.68Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M10.4 14.3Q12 16 13.6 14.3', stroke: FACE, 'stroke-width': 0.8 }],
  ]
}
