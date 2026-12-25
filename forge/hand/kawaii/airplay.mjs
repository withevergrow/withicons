// forge/hand/kawaii/airplay.mjs: a sky screen with a sleepy happy face and a chubby lavender AirPlay triangle rising from below.
export default function render() {
  return [
    ['path', { d: 'M22 5.8c-.11-1.53-1.18-2.8-2.8-2.8h-14.6c-1.44 .01-2.6 1.44-2.6 2.8v8.2c0 1.36 1.16 2.79 2.6 2.79h3.83l1.41-1.79h-4.74c-.72-.01-1.3-.84-1.3-1.5v-7.4c.01-.59 .71-1.29 1.3-1.29h13.6c.81-.01 1.5 .68 1.5 1.49v7.2c0 .66-.58 1.49-1.3 1.49h-4.74l1.41 1.81h3.63c1.51 0 2.8-1.29 2.8-2.8v-8.2z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M20.19 6.1c-.19-.71-.69-1.3-1.49-1.3h-13.4c-.81 0-1.5 .69-1.5 1.5v7.4c.01 .72 .84 1.3 1.5 1.3h4.54l.86-1.1c.68-.87 1.92-.87 2.6 0l.86 1.1h4.74c.72-.01 1.3-.84 1.3-1.5v-7.4z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, stroke: 'none' }],
    ['path', { d: 'M10.7 13.9C11.4 13 12.6 13 13.3 13.9L17.6 19.4C18.4 20.4 17.8 21.6 16.6 21.6H7.4C6.2 21.6 5.6 20.4 6.4 19.4Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M8.37 16.8L4.8 16.8C3.25 16.8 2 15.55 2 14L2 5.8C2 4.25 3.25 3 4.8 3L19.2 3C20.75 3 22 4.25 22 5.8L22 14C22 15.55 20.75 16.8 19.2 16.8L15.63 16.8', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M10.7 13.9C11.4 13 12.6 13 13.3 13.9L17.6 19.4C18.4 20.4 17.8 21.6 16.6 21.6H7.4C6.2 21.6 5.6 20.4 6.4 19.4Z', 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: 'M5.4 6.4H7.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M7.51 9.26a.93 .57 0 1 0 1.86 0a.93 .57 0 1 0 -1.86 0ZM14.63 9.26a.93 .57 0 1 0 1.86 0a.93 .57 0 1 0 -1.86 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M11.41 8.97h1.18a.59 .59 0 0 1 -1.18 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M9.18 8.67Q9.77 7.81 10.36 8.67M13.64 8.67Q14.23 7.81 14.82 8.67', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.52 }],
    ['path', { d: 'M9.4 18.6L10.8 16.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
