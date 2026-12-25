// forge/hand/kawaii/ungroup.mjs: two separate blocks, pink and blue, pulled apart, with two bracket lines between them.
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M2.8 4.5Q2.8 2.8 4.5 2.8L10.7 2.8Q12.4 2.8 12.4 4.5L12.4 9.1Q12.4 10.8 10.7 10.8L4.5 10.8Q2.8 10.8 2.8 9.1Z', fill: C1, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M11.6 14.9Q11.6 13.2 13.3 13.2L19.5 13.2Q21.2 13.2 21.2 14.9L21.2 19.5Q21.2 21.2 19.5 21.2L13.3 21.2Q11.6 21.2 11.6 19.5Z', fill: C5, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M5 5H7M13.8 15.4H15.8', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M2.8 4.5Q2.8 2.8 4.5 2.8L10.7 2.8Q12.4 2.8 12.4 4.5L12.4 9.1Q12.4 10.8 10.7 10.8L4.5 10.8Q2.8 10.8 2.8 9.1ZM11.6 14.9Q11.6 13.2 13.3 13.2L19.5 13.2Q21.2 13.2 21.2 14.9L21.2 19.5Q21.2 21.2 19.5 21.2L13.3 21.2Q11.6 21.2 11.6 19.5Z', 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: 'M15.6 4.4H18.4Q19.6 4.4 19.6 5.6V9.4M8.4 19.6H5.6Q4.4 19.6 4.4 18.4V14.6', 'stroke-width': 1.4, class: 'wm-a' }],
  ]
}
