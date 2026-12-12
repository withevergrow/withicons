// forge/hand/blueprint/person-walking.mjs — the drafted walker in mid-stride: a round head, one leaning torso line,
// both arms swinging from the shoulder with bent elbows and both legs from one hip join, one knee forward and one back,
// all at the person set's limb weight (the generated drawing was spindly stick limbs with a crosshair head).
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
    ['circle', { cx: 13.5, cy: 4, r: 2, class: 'wm-k' }],
    ['path', { d: 'M12.75 7.75L11.25 13.25', ...limb, class: 'wm-k' }],
    ['path', { d: 'M12.5 8.75L14.5 11.25L16.75 11.5M12.5 8.75L10 10.5L8.75 13', ...limb, class: 'wm-k' }],
    ['path', { d: 'M11.25 13.25L13.75 16.25L14.5 20.25H16M11.25 13.25L9.75 17L7 19.75', ...limb, class: 'wm-k' }],
  ]
}
