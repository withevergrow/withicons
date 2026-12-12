// forge/hand/line/black-cat.mjs — a sitting black cat in three-quarter view: one closed silhouette with pointed ears,
// two eyes and a front-leg line, the tail attached at the base and curling up the left side (was an open body, no face).
export default function render() {
  return [
    ['path', { d: 'M18.5 21.5C19 17.25 18.25 14 15.75 11.75C16.75 10.75 17.25 9.5 17.25 8L17 2.75L14.5 4.75H12.25L9.75 2.75L9.5 8C9.5 9.5 10 10.75 11 11.5C8.5 13.25 7.25 16.5 7.5 21.5Z', class: 'wm-k' }],
    ['circle', { cx: 11.85, cy: 7.75, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 14.9, cy: 7.75, r: 0.85, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M13.25 16.5V21.5' }],
    ['path', { d: 'M7.5 21.5H6C3.75 21.5 2.5 19.75 3 17.5C3.5 15.5 5.25 15 5.25 13', class: 'wm-a' }],
  ]
}
