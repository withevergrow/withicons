// forge/hand/line/tractor.mjs — a farm tractor facing right: big rear wheel under a boxy cab with a window, a long hood
// with a short exhaust stack, and a small front wheel (replaces the cramped cab that read as an excavator).
export default function render() {
  return [
    ['path', { d: 'M3.5 11V5A1 1 0 0 1 4.5 4H10A1 1 0 0 1 11 5V9H19A1.5 1.5 0 0 1 20.5 10.5V13.5H12.5', class: 'wm-k' }],
    ['rect', { x: 5.5, y: 6, width: 3.5, height: 3, rx: 0.5, class: 'wm-k' }],
    ['path', { d: 'M16 9V5.5', class: 'wm-k' }],
    ['circle', { cx: 7, cy: 16.5, r: 4.5, class: 'wm-k' }],
    ['circle', { cx: 7, cy: 16.5, r: 1, class: 'wm-k' }],
    ['circle', { cx: 18, cy: 18.5, r: 2.5, class: 'wm-k' }],
  ]
}
