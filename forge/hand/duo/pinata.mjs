// forge/hand/duo/pinata.mjs: a donkey pinata hanging from a rope: one tinted body-neck-head silhouette with upright ears, four legs, a fringe tail and accent fringe bands across the body.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M4.75 10 H12.25 V6.25 C12.25 5.25 13 4.5 14 4.5 H19 C20.1 4.5 21 5.4 21 6.5 C21 7.6 20.1 8.5 19 8.5 H16.25 V14.25 C16.25 15.1 15.6 15.75 14.75 15.75 H4.75 C3.9 15.75 3.25 15.1 3.25 14.25 V11.5 C3.25 10.65 3.9 10 4.75 10 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TINT, class: 'wm-k' }],
    ['path', { d: 'M8.5 10 V2', class: 'wm-a' }],
    ['path', { d: 'M3.5 12.75 L5 11.5 L6.5 12.75 L8 11.5 L9.5 12.75 L11 11.5 L12.5 12.75 L14 11.5 L15.5 12.75', stroke: ACC, class: 'wm-a' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: 'M5 15.75 V20.5 M8 15.75 V20.5 M11.5 15.75 V20.5 M14.5 15.75 V20.5 M13.75 4.5 L13.25 2 M16.25 4.5 L16.75 2 M3.25 11.5 L2 14', class: 'wm-k' }],
    ['circle', { cx: 18.25, cy: 6.5, r: 0.85, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
