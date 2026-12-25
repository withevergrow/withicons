// forge/hand/kawaii/fireplace.mjs: a brick fireplace with a wooden mantel, a holly swag, logs and a friendly crackling fire.
const C1 = 'var(--with-kawaii-fill-1, #FF4F5E)'
const C6 = 'var(--with-kawaii-fill-6, #6C5FA8)'
const C2 = 'var(--with-kawaii-fill-2, #FF8A2B)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C2_2 = 'var(--with-kawaii-fill-2, #B86A35)'
const C1_2 = 'var(--with-kawaii-fill-1, #D9303F)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M20.6 6.6h-17.2v14.4c0 .26 .15 .4 .4 .4h3.2v-6.36c.02-5.92 9.98-5.91 9.99 0v6.36h3.32c.21-.01 .29-.23 .29-.4v-14.4z', fill: C1, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M17 15.4c-.08-1.36-.42-2.69-1.48-3.62-.92-.8-2.16-1.16-3.36-1.17-2.86-.03-5.16 1.63-5.16 4.67v6.12h1.9c-.22-.03-.47-.03-.64-.2-.34-.34-.39-1.22-.03-1.57 .34-.35 1.02-.23 1.46-.23-.58-1.28-.46-2.68 .32-3.88l1.47-2.25c.22-.33 .37-.7 .52-1.05 .15 .35 .3 .72 .52 1.05l1.47 2.25c.78 1.2 .9 2.6 .32 3.88 .44 0 1.12-.12 1.47 .23 .35 .35 .3 1.23-.04 1.57-.17 .17-.42 .17-.64 .2h1.9v-6z', fill: C6, 'fill-opacity': 0.66, stroke: 'none' }],
    ['path', { d: 'M9.69 19.4c-.64-1.2-.42-2.76 .32-3.88l1.47-2.25c.22-.33 .37-.7 .52-1.05 .14 .32 .27 .66 .46 .96l1.3 1.95 .49 .89c.58 1.03 .58 2.34 .06 3.38h-4.62z', fill: C2, 'fill-opacity': 0.75, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M10.68 19.4c-.26-.68-.21-1.43 .2-2.06l.84-1.29c.11-.18 .19-.39 .28-.57 .09 .18 .16 .4 .28 .57l.73 1.1c.45 .68 .61 1.49 .31 2.25h-2.64z', fill: C3, 'fill-opacity': 1, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M8 20.3Q8 19.4 8.9 19.4L15.1 19.4Q16 19.4 16 20.3L16 20.5Q16 21.4 15.1 21.4L8.9 21.4Q8 21.4 8 20.5ZM1.8 4.2Q1.8 3.2 2.8 3.2L21.2 3.2Q22.2 3.2 22.2 4.2L22.2 5.6Q22.2 6.6 21.2 6.6L2.8 6.6Q1.8 6.6 1.8 5.6Z', fill: C2_2, 'fill-opacity': 0.68, stroke: 'none' }],
    ['path', { d: 'M5 9.4H8M16 9.4H19M4.4 12.4H5.8M18.2 12.4H19.6M4.4 15.6H5.8M18.2 15.6H19.6M4.4 18.6H5.8M18.2 18.6H19.6M10.4 8.6H13.6', stroke: C1_2, 'stroke-width': 0.95 }],
    ['path', { d: 'M4 4.6H6.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M20.6 6.6v14.4c0 .25-.15 .4-.4 .4h-16.4c-.25 0-.4-.15-.4-.4v-14.4M7 21.4V15.4C7 12.4 9 10.6 12 10.6C15 10.6 17 12.4 17 15.4V21.4ZM1.8 4.2Q1.8 3.2 2.8 3.2L21.2 3.2Q22.2 3.2 22.2 4.2L22.2 5.6Q22.2 6.6 21.2 6.6L2.8 6.6Q1.8 6.6 1.8 5.6ZM2 21.6H22', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M9.68 19.38c-.78-1.52-.2-3.11 .69-4.43l1.11-1.68c.22-.32 .37-.7 .52-1.06 .15 .36 .3 .74 .52 1.06l1.11 1.68c.89 1.32 1.47 2.91 .69 4.43', 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: 'M8 20.3Q8 19.4 8.9 19.4L15.1 19.4Q16 19.4 16 20.3L16 20.5Q16 21.4 15.1 21.4L8.9 21.4Q8 21.4 8 20.5Z', 'stroke-width': 1.1, class: 'wm-k' }],
  ]
}
