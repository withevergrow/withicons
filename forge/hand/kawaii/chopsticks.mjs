// forge/hand/kawaii/chopsticks.mjs: two wooden chopsticks resting in a red bowl heaped with rice, smiling.
const C2 = 'var(--with-kawaii-fill-2, #D9A066)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const C1 = 'var(--with-kawaii-fill-1, #FF4F5E)'
const C5 = 'var(--with-kawaii-fill-5, #B9C6DC)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'

export default function render() {
  return [
    ['path', { d: 'M13.4 7.62c.85 .09 1.47 .34 2.12 .9l3.28-5.76c.69-1.2-1.26-2.43-1.96-1.19l-3.44 6.05zM15.99 9.36v.04c1.01-.17 1.82-.12 2.77 .22l3.92-4.68c.7-.84-.13-2.09-1.16-1.83-.18 .04-.37 .09-.49 .24l-5.04 6.01z', fill: C2, 'fill-opacity': 0.66, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M3.6 12.4C3.2 9.8 5.4 8.6 6.8 9C7.4 7 10.4 6.6 11.6 8.2C13.2 7 15.6 7.8 16 9.4C18.4 8.8 20.6 10.2 20.4 12.4Z', fill: SHINE, 'fill-opacity': 0.92, stroke: 'none' }],
    ['path', { d: 'M1.9 12.4H22.1C22 16.4 19.6 19.4 16.2 20.4V21C16.2 21.6 15.8 22 15.2 22H8.8C8.2 22 7.8 21.6 7.8 21V20.4C4.4 19.4 2 16.4 1.9 12.4Z', fill: C1, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M7.4 10.8L8 10.2M10.6 9.8L11.4 10.2M14 10.6L14.6 10.2', stroke: C5, 'stroke-width': 0.8 }],
    ['path', { d: 'M4.4 14.6Q4.8 16.2 6 17.4', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M15.54 8.48l3.33-5.88c.06-.1 .07-.34 .06-.44-.05-.8-1.05-1.45-1.75-.93-.11 .08-.24 .17-.31 .3l-3.46 6.07M18.77 9.61l3.91-4.67c.72-.86-.13-2.11-1.18-1.83-.12 .04-.34 .09-.44 .2l-5.04 6.01', 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: 'M3.6 12.4C3.2 9.8 5.4 8.6 6.8 9C7.4 7 10.4 6.6 11.6 8.2C13.2 7 15.6 7.8 16 9.4C18.4 8.8 20.6 10.2 20.4 12.4Z', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M1.9 12.4H22.1C22 16.4 19.6 19.4 16.2 20.4V21C16.2 21.6 15.8 22 15.2 22H8.8C8.2 22 7.8 21.6 7.8 21V20.4C4.4 19.4 2 16.4 1.9 12.4Z', 'stroke-width': 1.55, class: 'wm-k' }],
    ['path', { d: 'M6.5 16.56A1.05 .64 0 1 1 8.6 16.56A1.05 .64 0 1 1 6.5 16.56ZM15.4 16.56A1.05 .64 0 1 1 17.51 16.56A1.05 .64 0 1 1 15.4 16.56Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.09 15.4A1.05 1.05 0 1 1 10.19 15.4A1.05 1.05 0 1 1 8.09 15.4ZM13.81 15.4A1.05 1.05 0 1 1 15.91 15.4A1.05 1.05 0 1 1 13.81 15.4Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.32 16.34Q12 17.27 12.68 16.34', stroke: FACE, 'stroke-width': 0.68 }],
    ['path', { d: 'M8.49 15.06A.36 .36 0 1 1 9.21 15.06A.36 .36 0 1 1 8.49 15.06ZM14.21 15.06A.36 .36 0 1 1 14.93 15.06A.36 .36 0 1 1 14.21 15.06Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
