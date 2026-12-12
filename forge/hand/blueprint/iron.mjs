// forge/hand/blueprint/iron.mjs — the drafted clothes iron in profile: a soleplate that sweeps to a pointed tip, an
// arched handle with a clear opening, a temperature dial and a wisp of steam rising off the tip (the generated drawing
// had a low boxy handle that read as a shoe or a car and dashes under a blunt plate).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })

export default function render() {
  return [
    ['path', { d: 'M2 21.5H21.5M2 20.85V22.15M21.5 20.85V22.15', ...con(0.5) }],
    ['path', { d: 'M1.35 22.15L2.65 20.85M20.85 22.15L22.15 20.85', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }],
    // body sweeping to the tip, soleplate band
    ['path', { d: 'M2 18.5C3.5 14 7 12 11.5 12H20A1.5 1.5 0 0 1 21.5 13.5V18.5ZM4 16.25H21.5', class: 'wm-k' }],
    // arched handle
    ['path', { d: 'M10.5 12C10.75 9 12.25 7 15 7H19.75A1.75 1.75 0 0 1 21.5 8.75V12', class: 'wm-k' }],
    ['circle', { cx: 16.5, cy: 14.15, r: 0.8, class: 'wm-k' }],
    // steam
    ['path', { d: 'M4.5 11C3.5 10 5.5 9 4.5 8M7 10C6 9 8 8 7 7', class: 'wm-a' }],
  ]
}
