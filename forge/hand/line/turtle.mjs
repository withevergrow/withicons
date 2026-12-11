// forge/hand/line/turtle.mjs — a turtle walking right in profile: a domed shell with clean plate lines over a rim,
// a round head on a short neck, two stubby legs and a tail tip (was a hatched shell over a fringe of legs).
export default function render() {
  return [
    ['path', { d: 'M3.5 16C3.5 10.75 6.75 7.5 10.75 7.5C14.75 7.5 18 10.75 18 16Z', class: 'wm-k' }],
    ['path', { d: 'M7.75 16C7.5 13 8.25 10.25 9.75 8.25M13.75 16C14 13 13.25 10.25 11.75 8.25M4.75 12.25H16.75' }],
    ['path', { d: 'M18 14.5L18.5 13.75A2.25 2.25 0 1 1 21.5 15.75C20.5 16.25 19.5 16.25 18 16', class: 'wm-k' }],
    ['circle', { cx: 20.25, cy: 13, r: 0.7, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M5.5 16V18.5A1 1 0 0 0 7.5 18.5V16M14 16V18.5A1 1 0 0 0 16 18.5V16M3.5 16L2 17', class: 'wm-k' }],
  ]
}
