// forge/hand/kawaii/mandarin-orange.mjs: a plump mandarin with a green leaf and stem, dimpled peel and a happy face.
const C2 = 'var(--with-kawaii-fill-2, #FF8A2B)'
const C4 = 'var(--with-kawaii-fill-4, #35B96B)'
const C2_2 = 'var(--with-kawaii-fill-2, #D9601A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M6.98 18.11c-.15 .52-.83 .27-.76-.22 .07-.5 .91-.28 .76 .22zM9.38 19.71c-.15 .52-.83 .27-.76-.22 .07-.5 .91-.28 .76 .22zM15.38 19.71c-.15 .52-.83 .27-.76-.22 .07-.5 .91-.28 .76 .22zM17.78 18.11c-.15 .52-.83 .27-.76-.22 .07-.5 .91-.28 .76 .22zM19.18 11.51c-.15 .52-.83 .27-.76-.22 .07-.5 .91-.28 .76 .22zM15.67 21.08c-.6 .16-1.21 .34-1.82 .4l-.97 .09-1.01 .03-1-.04-.96-.12c-4.35-.51-7.57-3.82-7.27-8.29 .1-1.54 .71-3.08 1.78-4.21 1.52-1.62 3.79-2.27 5.96-2.26 .52 .01 1.11 .17 1.62 .12l.96-.09c2.47-.25 5.25 .56 6.87 2.51 3.15 3.77 1.36 9.88-3.23 11.52l-.93 .34z', fill: C2, 'fill-opacity': 0.75, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M12.2 5.4C13.2 2.2 17 1.4 20 2.6C19 5.8 15.4 7.4 12.2 5.4Z', fill: C4, 'fill-opacity': 0.66, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6.2 18A.4 .4 0 1 1 7 18A.4 .4 0 1 1 6.2 18ZM8.6 19.6A.4 .4 0 1 1 9.4 19.6A.4 .4 0 1 1 8.6 19.6ZM17 18A.4 .4 0 1 1 17.8 18A.4 .4 0 1 1 17 18ZM14.6 19.6A.4 .4 0 1 1 15.4 19.6A.4 .4 0 1 1 14.6 19.6ZM18.4 11.4A.4 .4 0 1 1 19.2 11.4A.4 .4 0 1 1 18.4 11.4Z', fill: C2, 'fill-opacity': 1, stroke: 'none' }],
    ['path', { d: 'M12 9.2V8.4M9.6 9.4L9 8.8M14.4 9.4L15 8.8', stroke: C2_2, 'stroke-width': 0.9 }],
    ['path', { d: 'M5 12.4Q5.6 10 7.8 9', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M12 6.8C18 6 21.4 9.4 21.4 13.8C21.4 18.6 17.4 21.6 12 21.6C6.6 21.6 2.6 18.6 2.6 13.8C2.6 9.4 6 6 12 6.8Z', 'stroke-width': 1.65, class: 'wm-k' }],
    ['path', { d: 'M12 7.4C11.8 6 11.4 4.8 10.4 3.8', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M12.2 5.4C13.2 2.2 17 1.4 20 2.6C19 5.8 15.4 7.4 12.2 5.4Z', 'stroke-width': 1.45, class: 'wm-a' }],
    ['path', { d: 'M13.4 5L16.8 3.7', 'stroke-width': 0.8, class: 'wm-a' }],
    ['path', { d: 'M6.14 15.01A1.09 .67 0 1 1 8.32 15.01A1.09 .67 0 1 1 6.14 15.01ZM15.68 15.01A1.09 .67 0 1 1 17.86 15.01A1.09 .67 0 1 1 15.68 15.01Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.81 13.8A1.09 1.09 0 1 1 9.99 13.8A1.09 1.09 0 1 1 7.81 13.8ZM14.02 13.8A1.09 1.09 0 1 1 16.2 13.8A1.09 1.09 0 1 1 14.02 13.8Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.29 14.78Q12 15.76 12.71 14.78', stroke: FACE, 'stroke-width': 0.71 }],
    ['path', { d: 'M8.22 13.45A.37 .37 0 1 1 8.96 13.45A.37 .37 0 1 1 8.22 13.45ZM14.43 13.45A.37 .37 0 1 1 15.17 13.45A.37 .37 0 1 1 14.43 13.45Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
