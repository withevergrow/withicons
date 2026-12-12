// forge/hand/line/octopus.mjs — an octopus front view: round mantle with two eyes over four wavy tentacles spread
// symmetrically, the outer pair curling outward at the tips (was a hollow ghost-like head with dangling legs).
export default function render() {
  return [
    ['path', { d: 'M6.5 13.5V9.5A5.5 5.5 0 0 1 17.5 9.5V13.5', class: 'wm-k' }],
    ['circle', { cx: 10, cy: 9.75, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 14, cy: 9.75, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M6.5 13.5C6.5 17 5 18.5 3.25 18.25C2.25 18 2.25 16.75 3.25 16.5M17.5 13.5C17.5 17 19 18.5 20.75 18.25C21.75 18 21.75 16.75 20.75 16.5M10 14.25C10 17 11 18.5 9.5 20.25C8.75 21 7.75 20.75 7.75 20M14 14.25C14 17 13 18.5 14.5 20.25C15.25 21 16.25 20.75 16.25 20', class: 'wm-a' }],
  ]
}
