// forge/hand/line/firecracker.mjs — an upright paper-wrapped cracker: a round-topped cylinder with a diagonal wrap
// seam, a curled fuse from the top and three spark rays at its lit tip (was a tilted tube that read as a candle).
export default function render() {
  return [
    ['path', { d: 'M6 9.5V19.5A4 1.75 0 0 0 14 19.5V9.5', class: 'wm-k' }],
    ['ellipse', { cx: 10, cy: 9.5, rx: 4, ry: 1.75, class: 'wm-k' }],
    ['path', { d: 'M6 16.5L14 12.5' }],
    ['path', { d: 'M10 7.75C10 5.5 11.5 4.75 14 5', class: 'wm-a' }],
    ['path', { d: 'M17 3.25L18.5 1.75M17.75 5.25H20M17 7.25L18.5 8.75', class: 'wm-deco' }],
  ]
}
