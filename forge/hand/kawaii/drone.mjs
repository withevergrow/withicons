// forge/hand/kawaii/drone.mjs: a friendly quadcopter seen from the front: sky body with a face and camera, arms, spinning rotors and landing legs.
export default function render() {
  return [
    ['path', { d: 'M1 5.6a4 1.25 0 1 0 8 0a4 1.25 0 1 0 -8 0ZM15 5.6a4 1.25 0 1 0 8 0a4 1.25 0 1 0 -8 0Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M12 17.8l1.55-.07c1.63 2.45-1.76 4.54-3.2 2.38-.25-.38-.4-.85-.34-1.31 .05-.4 .24-.72 .44-1.07l1.55 .07z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, stroke: 'none' }],
    ['path', { d: 'M10 7.6H14C17.4 7.6 19 9.8 19 12.8C19 16.2 16.6 17.8 12 17.8S5 16.2 5 12.8C5 9.8 6.6 7.6 10 7.6Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M5.27 10.66L4.6 9.6L4.6 6.89M18.73 10.66L19.4 9.6L19.4 6.89', 'stroke-width': 1.7, class: 'wm-k' }],
    ['path', { d: 'M1 5.6a4 1.25 0 1 0 8 0a4 1.25 0 1 0 -8 0ZM15 5.6a4 1.25 0 1 0 8 0a4 1.25 0 1 0 -8 0Z', 'stroke-width': 1.25, class: 'wm-a' }],
    ['path', { d: 'M7.8 17.4L5.8 20.6M16.2 17.4L18.2 20.6M4.2 20.8H7.6M16.4 20.8H19.8', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M10.42 17.78C10.16 18.12 10 18.54 10 19C10 20.1 10.9 21 12 21C13.1 21 14 20.1 14 19C14 18.54 13.84 18.12 13.58 17.78', 'stroke-width': 1.25, class: 'wm-k' }],
    ['path', { d: 'M10 7.6H14C17.4 7.6 19 9.8 19 12.8C19 16.2 16.6 17.8 12 17.8S5 16.2 5 12.8C5 9.8 6.6 7.6 10 7.6Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M11.3 19.4a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0 -1.4 0Z', fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M7.2 11.4Q7.8 9.8 9.4 9.5', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M6.8 13.79a1.08 .66 0 1 0 2.16 0a1.08 .66 0 1 0 -2.16 0ZM15.05 13.79a1.08 .66 0 1 0 2.16 0a1.08 .66 0 1 0 -2.16 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.47 12.8a.95 .95 0 1 0 1.89 0a.95 .95 0 1 0 -1.89 0ZM13.64 12.8a.95 .95 0 1 0 1.89 0a.95 .95 0 1 0 -1.89 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
    ['path', { d: 'M11.34 13.53Q12 14.34 12.66 13.53', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.61 }],
    ['path', { d: 'M8.81 12.48a.32 .32 0 1 0 .64 0a.32 .32 0 1 0 -.64 0ZM13.98 12.48a.32 .32 0 1 0 .64 0a.32 .32 0 1 0 -.64 0Z', fill: 'var(--with-kawaii-shine, #FFFFFF)', stroke: 'none', class: 'wm-shine' }],
  ]
}
