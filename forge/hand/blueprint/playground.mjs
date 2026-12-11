// forge/hand/blueprint/playground.mjs — the drafted playground slide: a ladder of two rails and three rungs rising to a
// closed, railed platform, and a broad chute that curves from the platform down to a run-out on the ground (the
// generated drawing left ladder and chute as disconnected thin strokes). Dimension line under the ground line.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M3.5 23.25H21.5M3.5 21.95V23.55M21.5 21.95V23.55', ...con(0.5) }],
    ['path', { d: 'M2.85 23.9L4.15 22.6M20.85 23.9L22.15 22.6', ...tick }],
    // ladder and railed platform
    ['path', { d: 'M3.5 21.5V4.5H8V10M8 21.5V10M3.5 10H8M3.5 14H8M3.5 18H8', class: 'wm-k' }],
    // chute: running surface and underside, closed at the run-out
    ['path', { d: 'M8 10C13 10 13.75 18.5 19 18.5H21.5V21.5H18.5C14 21.5 12.75 12.75 8 12.75', class: 'wm-k' }],
  ]
}
