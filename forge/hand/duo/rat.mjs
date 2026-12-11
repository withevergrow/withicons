// forge/hand/duo/rat.mjs: a rat in side view facing right: arched tinted body with a pointed snout, a round ear with an accent inner curve, an eye dot, two feet and a long curling tail.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M4.5 16.5 C4 12 7 8.75 11 8.75 C14.25 8.75 16.25 10.75 18.25 12.75 L20.75 14.75 C21.4 15.3 21.1 16.5 20 16.5 Z'
const EAR = 'M11.75 9.25 A3 3 0 1 1 16.75 11.25'
export default function render() {
  return [
    ['path', { d: BODY, ...TINT, class: 'wm-k' }],
    ['path', { d: EAR + ' C15.25 9.75 13.75 9 11.75 9.25 Z', ...TINT, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: EAR, class: 'wm-k' }],
    ['path', { d: 'M17.5 16.5 L18 18.75 M11.5 16.5 L11 18.75', class: 'wm-k' }],
    ['path', { d: 'M4.5 15.5 C2.25 15.75 1.75 18.5 3.25 19.75 C4.75 21 7.75 20.5 9.25 20.25', stroke: ACC, class: 'wm-k' }],
    ['circle', { cx: 17.25, cy: 13.25, r: 0.9, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
