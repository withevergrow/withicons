// forge/hand/line/caravan.mjs — a touring caravan in profile: rounded body, one window, a door, a wheel half-circle on the
// bottom edge and a short tow bar (replaces the crowded body where window, door and wheel merged).
export default function render() {
  return [
    ['path', { d: 'M4 17H17.5A1.5 1.5 0 0 0 19 15.5V10C19 7.25 16.75 5 14 5H7C4.5 5 2.5 7 2.5 9.5V15.5A1.5 1.5 0 0 0 4 17Z', class: 'wm-k' }],
    ['rect', { x: 5.5, y: 8, width: 5, height: 3.5, rx: 1, class: 'wm-k' }],
    ['path', { d: 'M13.5 17V9.5H16.5V17', class: 'wm-k' }],
    ['path', { d: 'M19 15H21.5', class: 'wm-k' }],
    ['path', { d: 'M5.75 17A2.5 2.5 0 0 0 10.75 17', class: 'wm-a' }],
  ]
}
