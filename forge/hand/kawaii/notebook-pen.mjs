// forge/hand/kawaii/notebook-pen.mjs: a lilac spiral notebook with a cream label and a peach pencil writing across it.
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'

export default function render() {
  return [
    ['path', { d: 'M16.39 6.18c-.14-.52-.44-.78-.99-.78h-5.71c-.58 0-.89 .47-.89 1v3.11c0 .58 .47 .89 1 .89h5.82c.52-.02 .78-.56 .78-1v-3.22zM19.8 13.79l-4.79 4.79c-.24 .24-.57 .47-.9 .56l-2.8 .78c-.34 .1-.38-.18-.31-.43l.76-2.7c.09-.33 .32-.66 .56-.9l7.48-7.46v-4.17c-.02-1.23-1.09-1.86-2.2-1.86h-11.12c-1.36 0-2.08 .89-2.08 2.2v14.92c0 1.15 .77 2.07 1.97 2.07h11.23c1.43 .01 2.2-.77 2.2-2.19v-5.61z', fill: C6, 'fill-opacity': 0.58, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M8.8 6.4Q8.8 5.4 9.8 5.4L15.4 5.4Q16.4 5.4 16.4 6.4L16.4 9.4Q16.4 10.4 15.4 10.4L9.8 10.4Q8.8 10.4 8.8 9.4Z', fill: SHINE, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: 'M21.02 12.01c-.18 .06-.24 .19-.43 0l-1.7-1.7c-.13-.13-.13-.3 0-.43l.92-.91c.14-.14 .29-.14 .43 0l1.69 1.69c.14 .14 .14 .29 0 .43l-.91 .92zM20.44 8.46c-.24-.09-.45-.23-.68 0l-7.44 7.43c-.27 .27-.49 .63-.59 1l-.75 2.7c-.07 .24 .07 .41 .33 .33l2.7-.75c.37-.1 .73-.32 1-.59l7.35-7.35c.26-.26 .26-.59 0-.85l-1.92-1.92z', fill: C3, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-s', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M19.81 8.97Q20.03 8.75 20.24 8.97L21.93 10.66Q22.15 10.87 21.93 11.09L21.02 12.01Q20.8 12.22 20.59 12.01L18.89 10.31Q18.68 10.1 18.89 9.88Z', fill: C1, 'fill-opacity': 0.95, stroke: 'none', class: 'wm-s' }],
    ['path', { d: 'M19.8 13.8v5.6c0 1.36-.76 2.2-2.14 2.2h-11.29c-1.26-.01-1.97-.95-1.97-2.14v-14.98c0-1.31 .85-2.08 2.14-2.08h11.12c1.33 0 2.14 .8 2.14 2.14v3.86', 'stroke-width': 1.55, class: 'wm-k' }],
    ['path', { d: 'M10.6 7.9H14.6', 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: 'M8.8 14.4H11.6M8.8 17.6H10.4', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M2.4 6.6H6.4M2.4 10.2H6.4M2.4 13.8H6.4M2.4 17.4H6.4', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M19.67 8.54Q20.1 8.12 20.52 8.54L22.36 10.38Q22.78 10.8 22.36 11.23L15.01 18.58Q14.58 19.01 14.01 19.17L11.41 19.9Q10.83 20.07 11 19.49L11.73 16.89Q11.89 16.32 12.32 15.89Z', 'stroke-width': 1.35, class: 'wm-s' }],
    ['path', { d: 'M18.26 9.96L20.94 12.64M12.04 16.18L14.72 18.86', 'stroke-width': 0.95, class: 'wm-s' }],
  ]
}
