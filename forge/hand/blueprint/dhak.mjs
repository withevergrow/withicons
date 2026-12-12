// forge/hand/blueprint/dhak.mjs — the drafted dhak: a big horizontal barrel drum with a head at each end and an X of rope lacing, with a drumstick striking down at each end of it (replaces the feathered sprout that read as a plant or a bow tie).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M3 22.75H21M3 21.45V24M21 21.45V24', ...con(0.5) }],
    ['path', { d: 'M2.35 23.4L3.65 22.1M20.35 23.4L21.65 22.1', ...tick }],
    ['path', { d: 'M.5 15.5H1.25M22.75 15.5H23.5', ...con(0.5) }],
    // barrel with a head ellipse at each end
    ['path', { d: 'M5 10.5C9.5 9.5 14.5 9.5 19 10.5M5 20.5C9.5 21.5 14.5 21.5 19 20.5M7 15.5A2 5 0 1 1 3 15.5A2 5 0 1 1 7 15.5ZM21 15.5A2 5 0 1 1 17 15.5A2 5 0 1 1 21 15.5Z', class: 'wm-k' }],
    // rope lacing
    ['path', { d: 'M9 10.1L15 20.9M9 20.9L15 10.1', class: 'wm-a' }],
    // drumsticks striking the shell
    ['path', { d: 'M2.75 2.75L7.5 8.5M21.25 2.75L16.5 8.5', class: 'wm-k' }],
    ['path', { d: 'M8.6 8.5A.85.85 0 1 1 6.9 8.5A.85.85 0 1 1 8.6 8.5ZM17.35 8.5A.85.85 0 1 1 15.65 8.5A.85.85 0 1 1 17.35 8.5Z', fill: 'currentColor', class: 'wm-k' }],
  ]
}
