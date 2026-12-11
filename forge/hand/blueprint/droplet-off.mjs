// forge/hand/blueprint/droplet-off.mjs — the drafted teardrop kept as one continuous outline (straight flanks to a sharp tip,
// round belly), opened only where one diagonal slash crosses it; the generated drawing split the drop into loose arcs.
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M5.5 23H18.5M5.5 21.7V23.3M18.5 21.7V23.3', ...con }],
    ['path', { d: 'M4.85 23.65L6.15 22.35M17.85 23.65L19.15 22.35', ...tick }],
    ['path', { d: 'M9.58 6.26L12 2.5L17.46 10.98A6.5 6.5 0 0 1 18.44 15.41M16.15 19.51A6.5 6.5 0 0 1 6.54 10.98L6.98 10.3', class: 'wm-k' }],
    ['path', { d: 'M3.5 3.5L20.5 20.5', class: 'wm-s' }],
  ]
}
