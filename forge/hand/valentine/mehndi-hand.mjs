// forge/hand/valentine/mehndi-hand.mjs — an open cream palm with five separate fingers, chocolate henna tips and a big henna
// flower with a red heart centre (plate A twinkles); the generated one was a pink fist with muddy scribbles.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = d => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: 'wm-k' }]
const ink = (d, fill, cls = 'wm-k') => ['path', { d, fill, stroke: C.ink, 'stroke-width': 0.72, ...LJ, class: cls }]
const f = v => Math.round(v * 100) / 100

// fingers [left, right, top]; each a capsule running down into the palm
const FINGERS = [[6, 8.6, 5.6], [8.8, 11.4, 3.4], [11.6, 14.2, 4.2], [14.4, 16.8, 6.8]]
const cap = ([a, b, t], y0) => { const r = f((b - a) / 2); return `M${a} ${y0}V${f(t + r)}A${r} ${r} 0 0 1 ${b} ${f(t + r)}V${y0}Z` }
const tip = ([a, b, t]) => { const r = f((b - a) / 2); return `M${a} ${f(t + r + 0.5)}V${f(t + r)}A${r} ${r} 0 0 1 ${b} ${f(t + r)}V${f(t + r + 0.5)}Z` }
const FINGER_D = FINGERS.map(q => cap(q, 13)).join(' ')
const THUMB = 'M7.4 15.6L4.4 11.5C3.7 10.6 2.2 11.2 2.4 12.4C2.8 14.6 4.2 17 6.4 18.6Z'
const PALM = 'M5.9 11.6H17V15.8C17 17.6 16.3 18.9 15.3 19.8V21.5H8V19.9C6.7 19 5.9 17.6 5.9 15.8Z'
// henna flower on the palm
const FC = [11.45, 15.3]
const PETALS = Array.from({ length: 8 }, (_, i) => {
  const a = i * Math.PI / 4, x = f(FC[0] + Math.cos(a) * 2.2), y = f(FC[1] + Math.sin(a) * 2.2)
  return `M${f(x - 0.68)} ${y}a0.68 0.68 0 1 0 1.36 0a0.68 0.68 0 1 0 -1.36 0Z`
}).join(' ')

export default function render() {
  return [
    rim(THUMB), rim(FINGER_D), rim(PALM),
    ['path', { d: heartD(20.6, 4.4, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ...FINGERS.map(q => ink(cap(q, 13), C.c4)),
    ink(THUMB, C.c4),
    ink(PALM, C.c4),
    ['path', { d: 'M16.3 12.2V15.8C16.3 17.3 15.7 18.4 14.75 19.2V21', fill: 'none', stroke: C.shadow, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.3, class: 'wm-shadow' }],
    // henna: dyed finger tips, a ring of petals with a heart centre, a cuff line at the wrist (plate A)
    ['path', { d: FINGERS.map(tip).join(' ') + ' M2.55 12.6C2.4 11.3 3.7 10.8 4.4 11.5L5.15 12.5C4.3 12.75 3.3 12.8 2.55 12.6Z', fill: C.c3, class: 'wm-a' }],
    ['path', { d: PETALS, fill: C.c3, class: 'wm-a' }],
    ['path', { d: heartD(FC[0], FC[1] + 0.05, 1.05), fill: C.c2, stroke: C.c3, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M8.4 20.3H14.9', fill: 'none', stroke: C.c3, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-dasharray': '0.01 1.1', class: 'wm-a' }],
    ['path', { d: 'M6.65 12.4V14', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
