// forge/hand/blueprint/person-dancing.mjs — the drafted dancer at the person set's limb weight: a round head, a torso
// tilted into the move, one arm flung up high and one out low, a straight standing leg and a kicked, bent leg (the
// generated drawing was a thin scattered stick figure with a crosshair head).
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dim = (a, b) => [
  ['path', { d: `M${a} 23H${b}M${a} 21.7V23.3M${b} 21.7V23.3`, ...con }],
  ['path', { d: `M${a - 0.65} 23.65L${a + 0.65} 22.35M${b - 0.65} 23.65L${b + 0.65} 22.35`, ...tick }],
]
const limb = { 'stroke-width': 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }

export default function render() {
  return [
    ...dim(6, 18),
    ['circle', { cx: 13.25, cy: 4.25, r: 2, class: 'wm-k' }],
    ['path', { d: 'M12.75 8L11.25 13.5', ...limb, class: 'wm-k' }],
    ['path', { d: 'M12.5 9L15.75 8L18 4.5M12.5 9L9.5 11L6.5 10.25', ...limb, class: 'wm-k' }],
    ['path', { d: 'M11.25 13.5L10.5 17L9.25 20.75M11.25 13.5L15 15.25L16 19', ...limb, class: 'wm-k' }],
  ]
}
