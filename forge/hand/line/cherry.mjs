// forge/hand/line/cherry.mjs — two round cherries with a small shine each, their stems curving up to one knotted joint
// that carries a broad leaf; replaces the thin sparse stems and the leaf that floated off on its own.
export default function render() {
  return [
    ['circle', { cx: 7, cy: 16.75, r: 4 }],
    ['circle', { cx: 17, cy: 16.75, r: 4 }],
    ['path', { d: 'M5 15.75A2.25 2.25 0 0 1 6.25 14.5M15 15.75A2.25 2.25 0 0 1 16.25 14.5' }],
    ['path', { d: 'M7 12.75C7.5 8.75 9.75 5.75 12.5 4.25M17 12.75C16.25 9.25 14.75 6.25 12.5 4.25', class: 'wm-a' }],
    ['path', { d: 'M12.5 4.25C14.25 2 18 1.75 20.5 3.5C18.75 5.75 15 6.25 12.5 4.25Z', class: 'wm-a' }],
    ['circle', { cx: 12.5, cy: 4.25, r: 1.25, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
