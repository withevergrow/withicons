// forge/hand/blueprint/skateboard.mjs — the drafted skateboard in side view: a thick deck with kicked-up nose and tail, two trucks hanging under it and a small wheel on each (replaces a thin deck curve that read as a cart).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const wheel = (x, y) => `M${x + 1.6} ${y}A1.6 1.6 0 1 0 ${x - 1.6} ${y}A1.6 1.6 0 1 0 ${x + 1.6} ${y}Z`

export default function render() {
  return [
    ['path', { d: 'M3 22.2H21M3 21.5V22.8M21 21.5V22.8', ...con(0.5) }],
    ['path', { d: 'M2.35 22.85L3.65 21.55M20.35 22.85L21.65 21.55', ...tick }],
    // deck with upturned ends
    ['path', { d: 'M1.75 10.25L3 9.75C3.5 11 4.25 11.5 5.5 11.5H18.5C19.75 11.5 20.5 11 21 9.75L22.25 10.25C21.75 12.25 20.5 13.5 18.5 13.5H5.5C3.5 13.5 2.25 12.25 1.75 10.25Z', class: 'wm-k' }],
    // trucks
    ['path', { d: 'M5.5 13.5L7 15.75L8.5 13.5M15.5 13.5L17 15.75L18.5 13.5', class: 'wm-k' }],
    // wheels
    ['path', { d: wheel(7, 17.35), class: 'wm-a' }],
    ['path', { d: wheel(17, 17.35), class: 'wm-a' }],
  ]
}
