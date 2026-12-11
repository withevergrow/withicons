// forge/hand/blueprint/spray-can.mjs — the drafted aerosol can: a tall can body with a label band, a shoulder cap and a nozzle head with its spout, and a short fan of five mist dots (replaces a stubby can with scattered noise dots).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dot = (x, y) => `M${x + 0.85} ${y}A.85.85 0 1 0 ${x - 0.85} ${y}A.85.85 0 1 0 ${x + 0.85} ${y}Z`

export default function render() {
  return [
    ['path', { d: 'M4.5 22.4H14.5M4.5 21.7V23M14.5 21.7V23', ...con(0.5) }],
    ['path', { d: 'M3.85 23.05L5.15 21.75M13.85 23.05L15.15 21.75', ...tick }],
    // can body with a label band
    ['path', { d: 'M6.25 9.5H12.75A1.75 1.75 0 0 1 14.5 11.25V18.75A1.75 1.75 0 0 1 12.75 20.5H6.25A1.75 1.75 0 0 1 4.5 18.75V11.25A1.75 1.75 0 0 1 6.25 9.5Z'
      + 'M4.5 12.75H14.5M4.5 17.25H14.5', class: 'wm-k' }],
    // shoulder cap and nozzle head with spout
    ['path', { d: 'M6 9.5V8.25A1 1 0 0 1 7 7.25H12A1 1 0 0 1 13 8.25V9.5M8.25 7.25V4H11.25V7.25M11.25 5H12.5', class: 'wm-a' }],
    // mist
    ['path', { d: dot(15.5, 3) + dot(16.25, 5.25) + dot(15.5, 7.5) + dot(19.25, 3.25) + dot(19.25, 7.25), fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
  ]
}
