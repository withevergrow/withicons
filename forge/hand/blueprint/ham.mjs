// forge/hand/blueprint/ham.mjs — the drafted ham leg: a cone of meat from a big oval cut face (with the round bone showing in it) at the bottom left to the shank, where a bare bone shaft runs out to a two-knob bone end (replaces an egg with a tiny knob that read as a lollipop).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M2.5 22.4H21.5M2.5 21.7V23M21.5 21.7V23', ...con(0.5) }],
    ['path', { d: 'M1.85 23.05L3.15 21.75M20.85 23.05L22.15 21.75', ...tick }],
    // skin from the cut face up to the shank
    ['path', { d: 'M3.25 11.75C4 8.25 9.5 5.5 13.75 7.5L16.5 10.25C18.5 14.5 15.75 20 12.25 20.75', class: 'wm-k' }],
    // oval cut face and the bone in it
    ['path', { d: 'M3.25 11.75A5.25 3.25 45 1 0 12.25 20.75A5.25 3.25 45 1 0 3.25 11.75Z'
      + 'M9.1 15.25A1.35 1.35 0 1 0 6.4 15.25A1.35 1.35 0 1 0 9.1 15.25Z', class: 'wm-k' }],
    // bone shaft and bone end
    ['path', { d: 'M14.4 8.15L17.25 5.25M15.85 9.6L18.75 6.75'
      + 'M17.25 5.25A1.5 1.5 0 1 1 19.25 3.25A1.5 1.5 0 1 1 20.75 5.25A1.5 1.5 0 1 1 18.75 6.75', class: 'wm-a' }],
  ]
}
