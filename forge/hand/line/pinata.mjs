// forge/hand/line/pinata.mjs — a donkey piñata in profile hanging from a rope and hook: boxy body, blocky front and back
// legs, head with a pointed ear, a tail tuft and a zigzag fringe band (was a chair-like frame with a stuck-on head).
export default function render() {
  return [
    ['path', { d: 'M8 9.5H19.5V15.5H8V7.5H4.5C3.5 7.5 3 6.75 3 6C3 5 3.75 4.5 4.75 4.5H8V9.5', class: 'wm-k' }],
    ['path', { d: 'M5.75 4.5L6 1.75L7.75 4.5', class: 'wm-k' }],
    ['path', { d: 'M9.25 15.5V19.5H12.25V15.5M15.25 15.5V19.5H18.25V15.5M19.5 10L21.25 12.25', class: 'wm-k' }],
    ['path', { d: 'M14 9.5V4.25M14 4.25A1.25 1.25 0 1 1 15.25 3', class: 'wm-k' }],
    ['path', { d: 'M8 12.5L9.5 11.5L11 12.5L12.5 11.5L14 12.5L15.5 11.5L17 12.5L18.5 11.5L19.5 12.25', class: 'wm-a' }],
  ]
}
