// forge/hand/line/hotel.mjs — a hotel front: a tall block with an "H" sign up top, a row of windows and a canopied
// entrance on the ground line, replacing the bed-in-a-box that read as a door or a lift.
export default function render() {
  return [
    ['path', { d: 'M5 21.5V4.5A1.5 1.5 0 0 1 6.5 3H17.5A1.5 1.5 0 0 1 19 4.5V21.5', class: 'wm-k' }],
    ['path', { d: 'M3 21.5H21', class: 'wm-k' }],
    ['path', { d: 'M10 6V10M14 6V10M10 8H14' }],
    ['path', { d: 'M8.5 13H8.51M12 13H12.01M15.5 13H15.51' }],
    ['path', { d: 'M8.5 17H15.5M10 17V21.5M14 17V21.5', class: 'wm-a' }],
  ]
}
