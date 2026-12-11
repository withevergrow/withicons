// forge/hand/blueprint/signal-zero.mjs — the drafted empty signal ladder: the same four rising bars as signal-high,
// all drawn as hollow fine-line slots on a baseline, none lit (the generated drawing kept only four dots on a line and
// read as an ellipsis). A dimension line runs under the ladder.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const bar = (x, top) => `M${x} 19.5V${top}H${x + 3}V19.5`

export default function render() {
  return [
    ['path', { d: 'M2.5 22.25H20.5M2.5 21.6V22.9M20.5 21.6V22.9', ...con(0.5) }],
    ['path', { d: 'M1.85 22.9L3.15 21.6M19.85 22.9L21.15 21.6', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }],
    ['path', { d: bar(2.5, 16) + bar(7.5, 12.5) + bar(12.5, 9) + bar(17.5, 5.5), 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: 'M2.5 19.5H20.5', class: 'wm-k' }],
  ]
}
