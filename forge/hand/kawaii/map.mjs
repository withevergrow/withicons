// forge/hand/kawaii/map.mjs: a folded paper map with a dashed trail that ends at a red pin.
export default function render() {
  return [
    ['path', { d: 'M2.4 7.4Q2.4 6.6 3.1 6.3L8.8 3.8V18.2L3.9 20.3Q2.4 20.9 2.4 19.4Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M8.75 18.22l-4.85 2.08c-.89 .38-1.5 .13-1.5-.9v-12c0-.43 .19-.87 .6-1.05l5.8-2.55', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M8.8 3.8l4.91 2c-.32 .18-.64 .37-.91 .63-1.18 1.1-1.45 2.79-.91 4.26 .35 .94 .98 1.82 1.62 2.58l.64 .74 1.05 1.17v5.62l-6.4-2.6v-14.4z', fill: 'var(--with-kawaii-fill-3, #FFF1D2)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M15.15 20.78l-6.35-2.58v-14.4l4.88 1.98', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M21.6 5.09c-.11-.97-.61-1.17-1.5-.79l-3.24 1.39c.5 .26 .93 .53 1.33 .95 .36 .37 .65 .85 .8 1.35 .67 2.16-.62 4.1-2.02 5.65l-1.57 1.76c-.07-.07-.13-.15-.2-.22v5.62l5.8-2.55c.4-.17 .6-.63 .6-1.05v-12.11z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M4.3 15.9A0.6 0.6 0 1 1 5.5 15.9A0.6 0.6 0 1 1 4.3 15.9Z', fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M6.3 14.7A0.6 0.6 0 1 1 7.5 14.7A0.6 0.6 0 1 1 6.3 14.7Z', fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M10.1 15.2A0.6 0.6 0 1 1 11.3 15.2A0.6 0.6 0 1 1 10.1 15.2Z', fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M12.1 16.4A0.6 0.6 0 1 1 13.3 16.4A0.6 0.6 0 1 1 12.1 16.4Z', fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M16.89 5.67l3.21-1.37c.89-.38 1.5-.12 1.5 .9v12c0 .43-.19 .87-.6 1.05l-5.8 2.55v-5.6', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M16.64 9.32c-.15 1.63-2.64 1.39-2.48-.24 .15-1.63 2.64-1.39 2.48 .24zM13.51 13.27l.72 .84 1.17 1.29 1.17-1.29 .72-.84 .58-.75c.49-.63 .96-1.42 1.15-2.2 .18-.73 .24-1.44 .03-2.18-1.11-3.81-6.64-3.54-7.38 .35-.12 .62-.04 1.22 .11 1.83 .19 .78 .66 1.57 1.15 2.2l.58 .75z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.9, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M14.15 9.2A1.25 1.25 0 1 1 16.65 9.2A1.25 1.25 0 1 1 14.15 9.2Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', 'fill-opacity': 0.9, stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M15.4 15.4C13.6 13.4 11.6 11.4 11.6 9.2A3.8 3.8 0 0 1 19.2 9.2C19.2 11.4 17.2 13.4 15.4 15.4Z', 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M4.3 10.4V8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
