// forge/hand/blueprint/ant.mjs — the drafted ant in side view: a large oval abdomen, a small thorax and a round head set
// a little higher, joined by short waists, with three bent legs from the thorax and two elbowed antennae (the generated
// drawing was three muddy blobs with a crosshair in the abdomen).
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
    ['ellipse', { cx: 5.75, cy: 12.5, rx: 3.75, ry: 3, class: 'wm-k' }],
    ['ellipse', { cx: 12.75, cy: 12, rx: 2.25, ry: 1.75, class: 'wm-k' }],
    ['circle', { cx: 18, cy: 10, r: 2, class: 'wm-k' }],
    ['path', { d: 'M9.5 12.25H10.5M14.9 11.3L15.95 10.8', class: 'wm-k' }],
    // legs
    ['path', { d: 'M11.75 13.6L9.75 16.25L8.75 19.5M12.75 13.75V16.75L12 19.5M13.75 13.6L16 16.25L17.5 19.5', class: 'wm-k' }],
    // antennae
    ['path', { d: 'M17.25 8.15L16.75 5L18.75 3M19 8.25L20.75 5.5L22.5 5.25', class: 'wm-a' }],
    ['circle', { cx: 18.75, cy: 9.75, r: 0.45, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
