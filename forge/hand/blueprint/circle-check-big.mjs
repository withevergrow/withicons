// forge/hand/blueprint/circle-check-big.mjs — the drafted ring with a deliberate clean break at the upper right through which the big check sweeps out; rings mark the two cut ends of the arc (replaces a check that overshot the ring with nodes scattered outside it).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const ring = (x, y) => `M${x + 0.8} ${y}A.8.8 0 1 0 ${x - 0.8} ${y}A.8.8 0 1 0 ${x + 0.8} ${y}`

export default function render() {
  return [
    ['path', { d: 'M2.5 23H21.5M2.5 21.7V23.3M21.5 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M1.85 23.65L3.15 22.35M20.85 23.65L22.15 22.35', ...tick }],
    ['path', { d: 'M.75 12H1.75M22.25 12H23.25M12 .75V1.75', ...con(0.5) }],
    // ring broken at the upper right
    ['path', { d: 'M20.81 8.44A9.5 9.5 0 1 1 18.11 4.72', class: 'wm-k' }],
    // check sweeping out through the break
    ['path', { d: 'M7.5 11.5L11 15L20.5 5.5', class: 'wm-a' }],
    ['path', { d: ring(20.81, 8.44) + ring(18.11, 4.72), color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-k' }],
  ]
}
