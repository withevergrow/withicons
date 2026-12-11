// forge/hand/blueprint/cursor.mjs — the drafted pointer: one clean closed arrow with a short tail, construction rings only at the tip and the wing corner, over a dimension line (replaces a kinked, broken outline with stray nodes at the tail).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const ring = (x, y) => `M${x + 0.8} ${y}A.8.8 0 1 0 ${x - 0.8} ${y}A.8.8 0 1 0 ${x + 0.8} ${y}`

export default function render() {
  return [
    ['path', { d: 'M5.5 23H18M5.5 21.7V23.3M18 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M4.85 23.65L6.15 22.35M17.35 23.65L18.65 22.35', ...tick }],
    // keyline through the tip, faint
    ['path', { d: 'M5.5 1V2.1M5.5 20.9V21.5', ...con(0.5) }],
    ['path', { d: 'M5.5 3V18.5L9.5 14.75L12.25 20.75L14.75 19.6L12 13.75H17.5Z', class: 'wm-k' }],
    ['path', { d: ring(17.5, 13.75), color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-k' }],
  ]
}
