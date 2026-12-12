// forge/hand/line/hockey.mjs — an ice-hockey stick leaning in from the top right with a wide flat blade, a puck as a
// short cylinder on the ice and an ice line (was a thin cane-like hook with a detached rounded box).
export default function render() {
  return [
    ['path', { d: 'M16 2.5L10.25 16M10.25 16L9.5 17.75C9.25 18.25 8.75 18.5 8.25 18.5H4.25C3.5 18.5 3 18 3 17.25C3 16.5 3.5 16 4.25 16H10.25', class: 'wm-k' }],
    ['path', { d: 'M2 21H22', class: 'wm-k' }],
    ['ellipse', { cx: 17, cy: 16.75, rx: 3, ry: 1.25, class: 'wm-a' }],
    ['path', { d: 'M14 16.75V18A3 1.25 0 0 0 20 18V16.75', class: 'wm-a' }],
  ]
}
