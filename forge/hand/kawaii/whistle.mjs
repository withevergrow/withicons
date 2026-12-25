// forge/hand/kawaii/whistle.mjs: an orange referee whistle with a sound slot, a round chamber and a lanyard ring.
export default function render() {
  return [
    ['path', { d: 'M5.9 6.4c0-1.7-2.6-1.69-2.6 0 0 1.7 2.6 1.69 2.6 0zM4.19 8.3c-.27 .25-.53 .5-.78 .76-.48-.27-.91-.61-1.23-1.07-.33-.49-.53-1.19-.46-1.77 .33-2.99 4.21-3.78 5.51-.98 .23 .49 .26 .98 .25 1.51-.83 .2-1.74 .44-2.45 .94l-.84 .61z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M16.4 11.8c.14 .43 .3 .85 .36 1.3 .16 1.24-.06 2.53-.46 3.69-.46 1.31-1.38 2.5-2.5 3.31-1.05 .76-2.25 1.25-3.54 1.42-3.74 .49-7.36-1.69-8.37-5.38-.99-3.55 .6-7.4 4.04-8.9 .8-.35 1.73-.62 2.61-.63h4.06v2.79h2.2l1.2-2.8h5c.93 0 1.6 .51 1.6 1.48v2.24c0 .96-.68 1.48-1.6 1.48h-4.6z', fill: 'var(--with-kawaii-fill-2, #FF8A2B)', 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M5.9 6.4c0-1.7-2.6-1.69-2.6 0 0 1.7 2.6 1.69 2.6 0zM3.41 9.06c-.49-.29-.92-.63-1.24-1.1-.18-.25-.29-.57-.37-.87-.69-2.52 2.41-4.65 4.49-3.03 .4 .31 .76 .7 .95 1.18 .19 .5 .27 .96 .24 1.49', 'stroke-width': 1.15, class: 'wm-a' }],
    ['path', { d: 'M16.04 6.6h5.11c.83 0 1.45 .63 1.45 1.45v2.38c-.01 .74-.63 1.36-1.37 1.36h-4.83c.13 .38 .27 .76 .33 1.15 .12 .71 .08 1.47-.01 2.18-.35 2.5-1.82 4.54-4.07 5.68-.62 .31-1.43 .62-2.12 .69l-.95 .1h-.98l-.95-.14c-.71-.09-1.45-.41-2.08-.74-3.28-1.72-4.77-5.71-3.57-9.2 1.01-2.93 3.83-4.91 6.92-4.91h3.6', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M12.6 6.6H16L14.8 9.4H12.6Z', fill: 'var(--with-kawaii-fill-6, #4A4560)', 'fill-opacity': 0.72, 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M4.23 14.85a1.03 .63 0 1 0 2.06 0a1.03 .63 0 1 0 -2.06 0ZM12.11 14.85a1.03 .63 0 1 0 2.06 0a1.03 .63 0 1 0 -2.06 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M8.57 14.59Q9.2 15.37 9.83 14.59', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.58 }],
    ['path', { d: 'M5.83 13.9a.9 .9 0 1 0 1.81 0a.9 .9 0 1 0 -1.81 0ZM10.76 13.9a.9 .9 0 1 0 1.81 0a.9 .9 0 1 0 -1.81 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M6.15 13.59a.31 .31 0 1 0 .61 0a.31 .31 0 1 0 -.61 0ZM11.09 13.59a.31 .31 0 1 0 .61 0a.31 .31 0 1 0 -.61 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M4 12.2Q4.8 10 6.6 9.1', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
