// forge/hand/blueprint/stroller.mjs — the drafted pram: a closed bowl-shaped basket, a quarter-round canopy over its back
// half, one push handle rising to the right and two wheels with hub dots (the generated drawing scattered hood,
// handle and wheels as loose strokes and control rings, so the body never closed). Dimension line under the wheels.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M4.75 23.25H17.25M4.75 21.95V23.55M17.25 21.95V23.55', ...con(0.5) }],
    ['path', { d: 'M4.1 23.9L5.4 22.6M16.6 23.9L17.9 22.6', ...tick }],
    // basket and handle
    ['path', { d: 'M2.75 10.5H17.25C17.25 13.75 14.5 15.75 10 15.75C5.5 15.75 2.75 13.75 2.75 10.5ZM17.25 10.5L19 5.25H21.5', class: 'wm-k' }],
    // canopy
    ['path', { d: 'M2.75 10.5A7 7 0 0 1 9.75 3.5V10.5', class: 'wm-a' }],
    // wheels
    ['circle', { cx: 6.25, cy: 19.25, r: 2, class: 'wm-k' }],
    ['circle', { cx: 14.25, cy: 19.25, r: 2, class: 'wm-k' }],
    ['circle', { cx: 6.25, cy: 19.25, r: 0.55, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['circle', { cx: 14.25, cy: 19.25, r: 0.55, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
