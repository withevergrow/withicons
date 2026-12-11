// forge/hand/blueprint/wifi-low.mjs — the wifi frame at full scale with only the dot and the inner arc inked; the two outer arcs stay as dashed construction, so it reads as one bar of signal and matches wifi and wifi-off in size (replaces a tiny lone arc floating in the grid).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const ring = (x, y) => `M${x + 0.8} ${y}A.8.8 0 1 0 ${x - 0.8} ${y}A.8.8 0 1 0 ${x + 0.8} ${y}`

export default function render() {
  return [
    ['path', { d: 'M2.25 21.75H21.75M2.25 20.25V22.5M21.75 20.25V22.5', ...con(0.5) }],
    ['path', { d: 'M1.6 22.4L2.9 21.1M21.1 22.4L22.4 21.1', ...tick }],
    // outer arcs: unlit, drawn as dashed construction at full size
    ['path', { d: 'M6.41 11.77A8.75 8.75 0 0 1 17.59 11.77M3.32 9.16A12.75 12.75 0 0 1 20.68 9.16', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.75, 'stroke-opacity': 0.45, 'stroke-dasharray': '1.2 1.2', 'stroke-linecap': 'butt', class: 'wm-deco' }],
    // lit: dot and inner arc
    ['path', { d: 'M12.88 18.5A.87.87 0 0 1 11.13 18.5A.87.87 0 0 1 12.88 18.5ZM8.36 15.45A4.75 4.75 0 0 1 15.64 15.45', class: 'wm-k' }],
    ['path', { d: ring(7.56, 15.45) + ring(16.44, 15.45), color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-k' }],
  ]
}
