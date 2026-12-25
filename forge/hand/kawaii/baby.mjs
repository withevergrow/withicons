// forge/hand/kawaii/baby.mjs: a laughing baby face with one curl of hair, little ears and rosy cheeks.
const C2 = 'var(--with-kawaii-fill-2, #FFC49B)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const ACCENT = 'var(--with-kawaii-accent, #FF5C78)'

export default function render() {
  return [
    ['path', { d: 'M3.61 12.96c.03 .39 .04 .81 .13 1.19l.27 1.05c-3.86 1.3-4.21-4.92-.27-4.11-.04 .3-.11 .61-.12 .91v.96zM20.23 14.27l.15-1.07v-1.08l-.12-1.03c3.94-.69 3.62 5.3-.27 4.11l.24-.93z', fill: C2, 'fill-opacity': 0.72, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M3.6 12.6A8.4 8.4 0 1 1 20.4 12.6A8.4 8.4 0 1 1 3.6 12.6Z', fill: C2, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M6.2 10.2Q7.2 7.8 9.2 6.7', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M4 15.21c-.4 .12-.78 .23-1.19 .16-1.85-.33-2.52-2.41-1.21-3.76 .28-.28 .69-.49 1.09-.57 .35-.07 .68-.01 1.03 .05M20 15.21c.4 .12 .78 .23 1.19 .16 1.85-.33 2.52-2.41 1.21-3.76-.28-.28-.69-.49-1.09-.57-.35-.07-.68-.01-1.03 .05M3.6 12.6A8.4 8.4 0 1 1 20.4 12.6A8.4 8.4 0 1 1 3.6 12.6Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M12 4.4C10.8 6.8 13 8.6 14.6 7.2', 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: 'M5.38 14.17A1.23 .75 0 1 1 7.84 14.17A1.23 .75 0 1 1 5.38 14.17ZM16.17 14.17A1.23 .75 0 1 1 18.63 14.17A1.23 .75 0 1 1 16.17 14.17Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.26 12.8A1.23 1.23 0 1 1 9.72 12.8A1.23 1.23 0 1 1 7.26 12.8ZM14.28 12.8A1.23 1.23 0 1 1 16.74 12.8A1.23 1.23 0 1 1 14.28 12.8Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M10.99 13.84H13.01C12.97 15.99 11.03 15.99 10.99 13.84Z', fill: ACCENT, stroke: FACE, 'stroke-width': 0.81 }],
    ['path', { d: 'M7.73 12.41A.42 .42 0 1 1 8.57 12.41A.42 .42 0 1 1 7.73 12.41ZM14.75 12.41A.42 .42 0 1 1 15.59 12.41A.42 .42 0 1 1 14.75 12.41Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
