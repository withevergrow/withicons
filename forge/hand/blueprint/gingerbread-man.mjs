// forge/hand/blueprint/gingerbread-man.mjs — the drafted gingerbread man: one clean cookie silhouette (round head, rounded arms and splayed legs), wavy icing at the wrists and ankles, two eye dots and three button dots (replaces blobby limbs with floating dashes).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dot = (cx, cy, r) => ['circle', { cx, cy, r, fill: 'currentColor', stroke: 'none', class: 'wm-k' }]

export default function render() {
  return [
    ['path', { d: 'M3 23H21M3 21.7V23.3M21 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M2.35 23.65L3.65 22.35M20.35 23.65L21.65 22.35', ...tick }],
    ['path', { d: 'M12 .5V1.5', ...con(0.5) }],
    // cookie silhouette
    ['path', { d: 'M10.2 8.75A3.5 3.5 0 1 1 13.8 8.75L18.75 9.5A1.9 1.9 0 0 1 18.75 13.3L15.25 13.3L17.6 18.4A1.9 1.9 0 0 1 14.2 20.1L12 16L9.8 20.1A1.9 1.9 0 0 1 6.4 18.4L8.75 13.3L5.25 13.3A1.9 1.9 0 0 1 5.25 9.5Z', class: 'wm-k' }],
    // icing squiggles at wrists and ankles
    ['path', { d: 'M18 10.1Q17.4 10.75 18 11.4T18 12.7M6 10.1Q6.6 10.75 6 11.4T6 12.7M14.85 17.95Q15.75 17.95 16.15 17.4T17.2 16.95M9.15 17.95Q8.25 17.95 7.85 17.4T6.8 16.95', 'stroke-width': 0.75, class: 'wm-a' }],
    // eyes and buttons
    dot(10.75, 5.5, 0.7), dot(13.25, 5.5, 0.7),
    dot(12, 10.6, 0.75), dot(12, 12.6, 0.75), dot(12, 14.6, 0.6),
  ]
}
