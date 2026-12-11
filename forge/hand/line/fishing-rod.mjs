// forge/hand/line/fishing-rod.mjs — a fishing rod: one long thin diagonal rod with a spool reel near the grip, the line
// dropping from the tip to a bold J hook (replaces the cane-like rod with tiny reel and hook).
export default function render() {
  return [
    ['path', { d: 'M3 21L19.5 3.5' }],
    ['circle', { cx: 9, cy: 18, r: 2.25 }],
    ['path', { d: 'M9 18H9.01' }],
    ['path', { d: 'M19.5 3.5V15A2.25 2.25 0 0 1 15 15V13.5', class: 'wm-a' }],
  ]
}
