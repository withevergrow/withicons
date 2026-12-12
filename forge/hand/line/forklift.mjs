// forge/hand/line/forklift.mjs — a forklift facing right: low body with an overhead driver guard, two wheels, an upright
// mast and forks carrying a crate (replaces the cart-like box with a detached L).
export default function render() {
  return [
    ['path', { d: 'M3 18.5H2.5V13A1 1 0 0 1 3.5 12H13.5V18.5M7 18.5H9.5', class: 'wm-k' }],
    ['path', { d: 'M4 12V4.5H11M10 4.5L12 12', class: 'wm-k' }],
    ['circle', { cx: 5, cy: 18.5, r: 2, class: 'wm-k' }],
    ['circle', { cx: 11.5, cy: 18.5, r: 2, class: 'wm-k' }],
    ['path', { d: 'M15.5 3V20.5', class: 'wm-k' }],
    ['path', { d: 'M15.5 20.5H21.5', class: 'wm-a' }],
    ['rect', { x: 17.5, y: 15, width: 4, height: 5.5, rx: 0.5, class: 'wm-a' }],
  ]
}
