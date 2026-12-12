// forge/hand/blueprint/paisley.mjs — the drafted paisley: a round-bellied teardrop whose tip curls over into a hook at
// the top right, with two inner contour lines following the belly and a dot at its heart (the generated drawing was a
// plain teardrop with a loose spiral, so it read as a leaf or an ear). Dimension line under the belly.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M5 23.25H18.5M5 21.95V23.55M18.5 21.95V23.55', ...con(0.5) }],
    ['path', { d: 'M4.35 23.9L5.65 22.6M17.85 23.9L19.15 22.6', ...tick }],
    // outline with the curled tip
    ['path', { d: 'M11.5 21.75C7.5 21.75 5 18.75 5 15.25C5 9.5 9.75 4.75 15 3.75C17 3.35 19 4.25 19 6.25C19 7.75 17.75 8.5 16.5 7.75C17.75 10 18.25 12.5 18.25 15C18.25 19 15.25 21.75 11.5 21.75Z', class: 'wm-k' }],
    // inner contours and the heart dot
    ['path', { d: 'M15.25 11C15.75 12.25 16 13.5 16 15C16 17.75 14 19.5 11.5 19.5C9 19.5 7.25 17.75 7.25 15.25C7.25 12.25 9.25 9.5 12.5 8.25', class: 'wm-a' }],
    ['path', { d: 'M11.5 13A2.25 2.25 0 1 0 13.75 15.25', class: 'wm-a' }],
    ['circle', { cx: 11.5, cy: 15.25, r: 0.75, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
