// forge/hand/line/gulal.mjs — gulal: a rounded heap of colour powder rising to a soft pointed peak over a wide bowl,
// with three dust specks drifting up, replacing the flat triangle mound that read as a salad bowl.
export default function render() {
  return [
    ['path', { d: 'M2.5 13H21.5C21.5 17.5 17.5 21 12 21C6.5 21 2.5 17.5 2.5 13Z' }],
    ['path', { d: 'M5 13C5 10.5 7.75 9.75 9.75 8.25C10.75 7.5 11.5 6.5 12 5C12.5 6.5 13.25 7.5 14.25 8.25C16.25 9.75 19 10.5 19 13', class: 'wm-a' }],
    ['circle', { cx: 5.5, cy: 7, r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
    ['circle', { cx: 18.5, cy: 6.5, r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
    ['circle', { cx: 15.75, cy: 3, r: 0.85, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
  ]
}
