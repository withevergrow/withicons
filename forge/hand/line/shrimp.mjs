// forge/hand/line/shrimp.mjs — a shrimp curled into a C: tapering segmented body with ridge arcs, a split tail fan at the
// bottom, an eye on the head and two long antennae sweeping back (was a spiral tangle).
export default function render() {
  return [
    ['path', { d: 'M17.5 4.5C10.5 3.75 4 7.5 4 13C4 16.75 6.75 19.25 10 19.5L11.5 16.75C9.25 16.5 7.75 15 7.75 13C7.75 10.25 10.5 8.75 14.75 9C17.75 9.25 19.5 8 19.5 6.5C19.5 5.25 18.75 4.5 17.5 4.5Z', class: 'wm-k' }],
    ['path', { d: 'M10.5 4.5C11 6 11.25 7.5 11.25 9.25M5.5 8.5C6.75 9.25 7.75 10 8.5 10.75M4 13H7.75M5 17C6 16.25 7 15.75 8.5 15.5', class: 'wm-k' }],
    ['path', { d: 'M10.75 18L14.75 15.75L15.5 21L10.75 18Z', class: 'wm-k' }],
    ['circle', { cx: 16.75, cy: 6.5, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M19.25 7.75C21.5 9 22 12.5 20.25 15.5M19 5C20.25 3.75 21.5 3 22.5 3', class: 'wm-a' }],
  ]
}
