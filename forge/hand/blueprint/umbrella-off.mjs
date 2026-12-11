// forge/hand/blueprint/umbrella-off.mjs — the drafted umbrella kept whole (dome canopy, four scalloped ribs, a straight
// shaft ending in a J hook), opened only where one diagonal slash passes; the generated drawing broke canopy and handle
// into loose fragments with stray node dots.
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M2.5 23H21.5M2.5 21.7V23.3M21.5 21.7V23.3', ...con }],
    ['path', { d: 'M1.85 23.65L3.15 22.35M20.85 23.65L22.15 22.35', ...tick }],
    ['path', { d: 'M2.5 12A9.5 9.5 0 0 1 3.96 6.93M6.93 3.96A9.5 9.5 0 0 1 21.5 12A2.9 2.9 0 0 0 16.75 12A2.9 2.9 0 0 0 13.79 10.82M8.18 11.15A2.9 2.9 0 0 0 7.25 12A2.9 2.9 0 0 0 2.5 12', class: 'wm-k' }],
    ['path', { d: 'M12 14.97V19A2 2 0 0 1 8 19', class: 'wm-k' }],
    ['path', { d: 'M3.5 3.5L20.5 20.5', class: 'wm-s' }],
  ]
}
