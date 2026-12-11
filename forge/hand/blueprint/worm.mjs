// forge/hand/blueprint/worm.mjs — the drafted earthworm: one thick S-shaped body drawn as a closed tube (a hump, a dip,
// a rounded tail), its head raised at the right with an eye dot, and ring segments across the body (the generated drawing
// was a thin wavy ribbon that read as a squiggle or a bandage).
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dim = (a, b) => [
  ['path', { d: `M${a} 23H${b}M${a} 21.7V23.3M${b} 21.7V23.3`, ...con }],
  ['path', { d: `M${a - 0.65} 23.65L${a + 0.65} 22.35M${b - 0.65} 23.65L${b + 0.65} 22.35`, ...tick }],
]
const f = v => Math.round(v * 100) / 100
const rings = (cx, cy, degs) => degs.map(a => {
  const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180)
  return `M${f(cx + 2.85 * c)} ${f(cy + 2.85 * s)}L${f(cx + 5.15 * c)} ${f(cy + 5.15 * s)}`
}).join('')

export default function render() {
  return [
    ...dim(2, 22),
    ['path', { d: 'M2 13A6 6 0 0 1 14 13A2 2 0 0 0 18 13V11A2 2 0 0 1 22 11V13A6 6 0 0 1 10 13A2 2 0 0 0 6 13A2 2 0 0 1 2 13Z', class: 'wm-k' }],
    ['path', { d: rings(8, 13, [215, 270, 325]) + rings(16, 13, [35, 90, 145]), class: 'wm-k' }],
    ['circle', { cx: 20, cy: 10.75, r: 0.55, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
