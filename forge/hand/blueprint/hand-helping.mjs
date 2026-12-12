// forge/hand/blueprint/hand-helping.mjs — the drafted helping hand: an open palm with its thumb pad reaching up from a
// cuff, met by a second hand reaching down to it from the other side (the generated drawing was a flat palm blob with a
// bar that did not read as a hand offering help).
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dim = (a, b) => [
  ['path', { d: `M${a} 23H${b}M${a} 21.7V23.3M${b} 21.7V23.3`, ...con }],
  ['path', { d: `M${a - 0.65} 23.65L${a + 0.65} 22.35M${b - 0.65} 23.65L${b + 0.65} 22.35`, ...tick }],
]

export default function render() {
  return [
    ...dim(3, 21),
    // lower hand, palm up
    ['path', { d: 'M3 13V21M5.5 13H10A2 2 0 0 1 10 17H8M5.5 21H12.5A2 2 0 0 0 13.62 20.66L19.9 16.4A1.75 1.75 0 0 0 18 13.5L12.5 16.5', class: 'wm-k' }],
    // upper hand, reaching down
    ['path', { d: 'M21 11V3M18.5 11H14A2 2 0 0 1 14 7H16M18.5 3H11.5A2 2 0 0 0 10.38 3.34L4.1 7.6A1.75 1.75 0 0 0 6 10.5L11.5 7.5', class: 'wm-a' }],
  ]
}
