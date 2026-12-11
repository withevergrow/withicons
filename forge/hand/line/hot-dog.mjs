// forge/hand/line/hot-dog.mjs — a hot dog in profile: a sausage poking out of both ends of a soft bun, with a zigzag
// mustard line along the top (replaces the diagonal capsule that read as a pill).
export default function render() {
  return [
    ['path', { d: 'M4.5 13.5V14A4 4 0 0 0 8.5 18H15.5A4 4 0 0 0 19.5 14V13.5' }],
    ['path', { d: 'M5 7.5H19A3 3 0 0 1 19 13.5H5A3 3 0 0 1 5 7.5Z', class: 'wm-a' }],
    ['path', { d: 'M6.5 10.5L8.25 9.5L10 11L12 9.5L14 11L15.75 9.5L17.5 10.5', class: 'wm-a' }],
  ]
}
