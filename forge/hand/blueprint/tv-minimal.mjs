// forge/hand/blueprint/tv-minimal.mjs — the drafted flat TV: one wide screen on a slim neck and a base plate (the
// generated drawing split the screen with a centre divider and had no stand, so it read as a window or a tablet).
// Construction is a dimension line under the base and control rings on two screen corners.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const ring = (x, y) => `M${x + 0.8} ${y}A.8.8 0 1 0 ${x - 0.8} ${y}A.8.8 0 1 0 ${x + 0.8} ${y}`

export default function render() {
  return [
    ['path', { d: 'M2.5 22.75H21.5M2.5 22.1V23.4M21.5 22.1V23.4', ...con(0.5) }],
    ['path', { d: 'M1.85 23.4L3.15 22.1M20.85 23.4L22.15 22.1', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }],
    ['path', { d: 'M4 4H20A1.5 1.5 0 0 1 21.5 5.5V15A1.5 1.5 0 0 1 20 16.5H4A1.5 1.5 0 0 1 2.5 15V5.5A1.5 1.5 0 0 1 4 4Z', class: 'wm-k' }],
    ['path', { d: 'M12 16.5V20M7.5 20.25H16.5', class: 'wm-k' }],
    ['path', { d: ring(2.5, 4) + ring(21.5, 4), color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-deco' }],
  ]
}
