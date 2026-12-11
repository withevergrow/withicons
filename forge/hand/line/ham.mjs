// forge/hand/line/ham.mjs — a ham leg: a teardrop joint tapering to a cut end, a bone with a two-knob tip and a curved
// highlight on the meat (replaces the round blob that read as a bomb or a plum).
export default function render() {
  return [
    ['path', { d: 'M16.41 10.41C16.75 13 15.99 16.49 12.99 19.49A6 6 0 0 1 4.51 11.01C7.51 8.01 11 7.25 13.59 7.59Z' }],
    ['path', { d: 'M15 9L17.75 6.25', class: 'wm-a' }],
    ['circle', { cx: 17.4, cy: 4.9, r: 1.25, class: 'wm-a' }],
    ['circle', { cx: 19.1, cy: 6.6, r: 1.25, class: 'wm-a' }],
    ['path', { d: 'M6.5 17C5.75 15.5 6 13.75 7.25 12.5', class: 'wm-k' }],
  ]
}
