// forge/hand/line/toran.mjs — a toran over a doorway: a door frame with a marigold string across the lintel and three
// mango leaves hanging from it, marigolds between them (was a bar of leaves that read as feathers or drips).
const leaf = (x, y, h) => `M${x} ${y}C${x - 2} ${y + 1.75} ${x - 2} ${y + h - 2} ${x} ${y + h}C${x + 2} ${y + h - 2} ${x + 2} ${y + 1.75} ${x} ${y}Z`
export default function render() {
  return [
    ['path', { d: 'M2.5 3H21.5M4.5 3V21.5M19.5 3V21.5', class: 'wm-k' }],
    ['path', { d: 'M4.5 5.5C7 7 9.5 7.5 12 7.5C14.5 7.5 17 7 19.5 5.5', class: 'wm-a' }],
    ['path', { d: leaf(7.5, 6.75, 6.5) + leaf(12, 7.5, 8) + leaf(16.5, 6.75, 6.5), class: 'wm-a' }],
  ]
}
