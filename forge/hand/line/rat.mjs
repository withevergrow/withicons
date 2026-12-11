// forge/hand/line/rat.mjs — a rat in profile facing right: rounded body tapering to a pointed snout, a round ear, eye and
// nose, two tiny feet and a long tail curling back on the left (was a flat helmet-like blob).
export default function render() {
  return [
    ['path', { d: 'M6.25 17.5C5.25 12.75 8.25 9 12.5 9C15.75 9 18 11.25 20.75 14.75C21.5 15.75 21 17.5 19.5 17.5Z', class: 'wm-k' }],
    ['path', { d: 'M12.5 9.1C12 7.25 13.25 5.5 15 5.5C16.75 5.5 17.75 7.25 17.25 9C17 9.75 16.5 10.5 15.75 11', class: 'wm-k' }],
    ['circle', { cx: 17.5, cy: 12.75, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M9.5 17.5V19.25M15.5 17.5V19.25', class: 'wm-k' }],
    ['path', { d: 'M6 16.5C3.5 16.25 2 17.5 2.25 19.25C2.5 21 5 21.25 8 20.75', class: 'wm-a' }],
  ]
}
