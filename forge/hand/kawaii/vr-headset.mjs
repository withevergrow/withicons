// forge/hand/kawaii/vr-headset.mjs: a lavender VR headset with a head strap, a glossy dark visor and a happy face on the glass.
export default function render() {
  return [
    ['path', { d: 'M16.55 7.8c-.82-.91-2.01-1.46-3.24-1.53l-1.31-.07-1.31 .07c-1.23 .07-2.42 .62-3.24 1.53h-1.05c-.76 .01-1.49 .3-2.12 .71 .4-1.89 1.36-3.19 3.11-4.02 .52-.24 1.1-.48 1.67-.58l1.32-.22c.94-.16 2.3-.16 3.24 0l1.32 .22c.57 .1 1.15 .34 1.67 .58 1.75 .83 2.71 2.13 3.11 4.02-.64-.4-1.35-.7-2.12-.71h-1.05z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, stroke: 'none' }],
    ['path', { d: 'M1.41 15.59c.35 .91 .77 .79 1.63 .81-.02-.2-.04-.4-.04-.6v-4.4c0-.26 .05-.54 .07-.8-.56 .01-1.66-.04-1.66 .81v4.18zM22.6 11.6c-.16-1.05-.77-1-1.67-1 .02 .26 .07 .54 .07 .8v4.4c0 .2-.02 .4-.04 .6 .75-.01 1.64 .02 1.64-1v-3.8z', fill: 'var(--with-kawaii-fill-6, #8A55E8)', 'fill-opacity': 0.66, 'fill-rule': 'evenodd', stroke: 'none' }],
    ['path', { d: 'M19 12.2c-.08-.99-.54-1.74-1.44-2.18-.21-.11-.52-.21-.76-.21h-9.4c-1.15-.01-2.39 .97-2.39 2.19v1.6c0 1.07 1.12 2.19 2.19 2.19h9.4c1.3 .01 2.4-1.09 2.4-2.39v-1.2zM21 11.2c-.17-2.08-1.46-3.4-3.6-3.4h-10.8c-2.16 0-3.6 1.44-3.6 3.6v4.4c0 2.15 1.44 3.61 3.6 3.6h1.21c.7-.01 1.4-.38 1.88-.85l.71-.69c.89-.86 2.31-.86 3.2 0l.71 .69c.56 .55 1.3 .85 2.09 .85h1.2c2.06-.01 3.4-1.62 3.4-3.6v-4.6z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'fill-rule': 'evenodd', stroke: 'none' }],
    ['path', { d: 'M7.4 9.8H16.6A2.4 2.4 0 0 1 19 12.200000000000001V13.4A2.4 2.4 0 0 1 16.6 15.8H7.4A2.4 2.4 0 0 1 5 13.4V12.200000000000001A2.4 2.4 0 0 1 7.4 9.8Z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.75, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M4.3 8.44C4.88 5.06 8.03 3.6 12 3.6C15.97 3.6 19.12 5.06 19.7 8.44M16.51 7.75C15.65 6.67 14.06 6.2 12 6.2C9.94 6.2 8.35 6.67 7.49 7.75', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M2.99 16.4L2.4 16.4C1.8 16.4 1.4 16 1.4 15.4L1.4 11.6C1.4 11 1.8 10.6 2.4 10.6L3.02 10.6M21.01 16.4L21.6 16.4C22.2 16.4 22.6 16 22.6 15.4L22.6 11.6C22.6 11 22.2 10.6 21.6 10.6L20.98 10.6', 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M6.6 7.8H17.4C19.6 7.8 21 9.2 21 11.4V15.8C21 18 19.6 19.4 17.4 19.4H16.4C14 19.4 14 17.2 12 17.2S10 19.4 7.6 19.4H6.6C4.4 19.4 3 18 3 15.8V11.4C3 9.2 4.4 7.8 6.6 7.8Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M6.8 11.4H8.4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M7.27 13.3a.98 .6 0 1 0 1.96 0a.98 .6 0 1 0 -1.96 0ZM14.77 13.3a.98 .6 0 1 0 1.96 0a.98 .6 0 1 0 -1.96 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.79 12.4a.86 .86 0 1 0 1.72 0a.86 .86 0 1 0 -1.72 0ZM13.49 12.4a.86 .86 0 1 0 1.72 0a.86 .86 0 1 0 -1.72 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M11.4 13.06Q12 13.8 12.6 13.06', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.55 }],
    ['path', { d: 'M9.1 12.11a.29 .29 0 1 0 .58 0a.29 .29 0 1 0 -.58 0ZM13.8 12.11a.29 .29 0 1 0 .58 0a.29 .29 0 1 0 -.58 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
  ]
}
