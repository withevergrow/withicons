// forge/hand/kawaii/mouse-pointer-click.mjs: a plump peach pointer with four click rays bursting from its tip.
const C2 = 'var(--with-kawaii-fill-2, #FF9A66)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M7.88 8.61Q7.4 7.4 8.63 7.83L20.57 11.97Q21.8 12.4 20.6 12.9L16.06 14.81Q15.6 15 15.41 15.46L13.41 20.2Q12.9 21.4 12.42 20.19Z', fill: C2, 'fill-opacity': 0.66, stroke: 'none' }],
    ['path', { d: 'M10 10.4L11.6 14.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M7.88 8.61Q7.4 7.4 8.63 7.83L20.57 11.97Q21.8 12.4 20.6 12.9L16.06 14.81Q15.6 15 15.41 15.46L13.41 20.2Q12.9 21.4 12.42 20.19Z', 'stroke-width': 1.65, class: 'wm-k' }],
    ['path', { d: 'M6.4 1.9L6.9 4M1.9 6.4L4 6.9M2.8 2.8L4.6 4.6M10.8 2.7L9.9 4.6M2.7 10.8L4.6 9.9', 'stroke-width': 1.5, class: 'wm-s' }],
  ]
}
