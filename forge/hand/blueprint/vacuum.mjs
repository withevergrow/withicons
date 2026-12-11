// forge/hand/blueprint/vacuum.mjs — the drafted upright vacuum: a cross grip, a straight leaning tube carrying a rounded
// dust bag, and a long low floor nozzle with its rear wheel where the tube lands (the generated drawing read as a dome
// block on a pole, like an excavator).
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dim = (a, b) => [
  ['path', { d: `M${a} 23H${b}M${a} 21.7V23.3M${b} 21.7V23.3`, ...con }],
  ['path', { d: `M${a - 0.65} 23.65L${a + 0.65} 22.35M${b - 0.65} 23.65L${b + 0.65} 22.35`, ...tick }],
]

export default function render() {
  return [
    ...dim(3, 17),
    // floor nozzle wrapped round the rear wheel
    ['path', { d: 'M11.75 20.75H4.25A1.25 1.25 0 0 1 3 19.5V17.75A1.5 1.5 0 0 1 4.5 16.25H12.5C13.75 16.25 14.75 16.85 15.25 17.6', class: 'wm-k' }],
    ['circle', { cx: 15.25, cy: 19.5, r: 1.75, class: 'wm-k' }],
    ['circle', { cx: 15.25, cy: 19.5, r: 0.5, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    // grip, tube and dust bag
    ['path', { d: 'M21.22 3.55L17.78 1.95M19.5 2.75L18.13 5.7M15.4 11.6L13.25 16.25'
      + 'M19.85 7.71L18.04 11.61A1.1 1.1 0 0 1 16.58 12.14L14.22 11.05A1.1 1.1 0 0 1 13.69 9.59L15.49 5.69A1.1 1.1 0 0 1 16.95 5.15L19.31 6.25A1.1 1.1 0 0 1 19.85 7.71Z', class: 'wm-a' }],
  ]
}
