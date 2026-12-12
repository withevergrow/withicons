// forge/hand/duo/ice-cream-bowl.mjs: a sundae: two round tinted scoops (front one overlapping the back one) in a footed bowl, topped with an accent cherry.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BOWL = 'M3.5 12.75 H20.5 C20.5 16.5 16.75 18.75 12 18.75 C7.25 18.75 3.5 16.5 3.5 12.75 Z'
const FOOT = 'M8.75 21.25 C9.25 19.75 10.5 18.75 12 18.75 C13.5 18.75 14.75 19.75 15.25 21.25 Z'
const BACK = 'M16.62 12.75 A3.75 3.75 0 1 0 11.44 7.74'
const BACK_FILL = BACK + ' A3.5 3.5 0 0 1 12 12.05 L12.4 12.75 Z'
const FRONT = 'M6.55 12.75 A3.5 3.5 0 1 1 11.45 12.75'
export default function render() {
  return [
    ['path', { d: BACK_FILL, ...TINT, class: 'wm-a' }],
    ['path', { d: FRONT + ' Z', ...TINT, class: 'wm-a' }],
    ['path', { d: BOWL, ...TINT, class: 'wm-k' }],
    ['path', { d: FOOT, ...TINT, class: 'wm-k' }],
    ['path', { d: BACK, class: 'wm-a' }],
    ['path', { d: FRONT, class: 'wm-a' }],
    ['path', { d: BOWL, class: 'wm-k' }],
    ['path', { d: FOOT, class: 'wm-k' }],
    ['circle', { cx: 15.25, cy: 4.25, r: 1.25, fill: ACC, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M15.75 3.25 C16 2.5 16.75 2 17.5 2', stroke: ACC, class: 'wm-a' }],
  ]
}
