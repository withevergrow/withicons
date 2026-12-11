// forge/hand/blueprint/rat.mjs — the drafted rat in clean side profile: an arched back running down to a pointed nose,
// a round ear standing off the back, an eye, two small feet and a long tail that leaves the rump in one smooth curve
// (the generated drawing was a dome with a mouse ear and stray nodes on the tail).
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dim = (a, b) => [
  ['path', { d: `M${a} 23H${b}M${a} 21.7V23.3M${b} 21.7V23.3`, ...con }],
  ['path', { d: `M${a - 0.65} 23.65L${a + 0.65} 22.35M${b - 0.65} 23.65L${b + 0.65} 22.35`, ...tick }],
]

export default function render() {
  return [
    ...dim(2, 22),
    ['path', { d: 'M4.5 17C4.5 12.5 7.5 9.5 12 9.5C16 9.5 18.75 12.25 21.75 16L20.75 17Z', class: 'wm-k' }],
    ['path', { d: 'M13.6 9.75A2.25 2.25 0 1 1 17.4 11.6', class: 'wm-k' }],
    ['path', { d: 'M10 17V18.75M16 17V18.75', class: 'wm-k' }],
    ['path', { d: 'M4.6 16.25C2.5 16.5 1.75 18.25 2.5 19.5C3.25 20.75 5.25 20.75 7.5 20.5', class: 'wm-a' }],
    ['circle', { cx: 17.75, cy: 13.25, r: 0.55, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
