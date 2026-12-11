// forge/hand/lunar/mehndi-hand.mjs — an open red lacquer palm with five separate fingers and a gold-foil rim, painted with a
// gold henna motif: a central flower, a vine with dots up each finger and a bracelet line at the wrist; the generated
// drawing was an ink-blot glove.
import { C } from '../../styles/_lunar-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0z`
const glint = (x, y, r) => {
  const w = r * 0.09
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
    `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}z`
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// red lacquer (0) and gold foil (1) gradients, shared by every shape
const grads = (id, y0, y1) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.c1), st(0.45, C.c1), st(1, C.c2)]],
  ['linearGradient', { id: id(1), x1: 3.5, y1: y0, x2: 20.5, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
]]

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const hand = 'M8.75 22L8.4 19.4Q7.25 18.1 7.25 16.25V15.4L4.1 11.6Q3.4 10.6 4.3 10Q5.1 9.5 5.8 10.2L7.25 11.75' +
    'V5.5A1 1 0 0 1 9.25 5.5V10.75H9.85V4.25A1 1 0 0 1 11.85 4.25V10.75H12.45V5A1 1 0 0 1 14.45 5V10.75H15.05V7.25A1 1 0 0 1 17.05 7.25' +
    'V15.75Q17.05 18.1 15.75 19.4L15.4 22Z'
  const fingers = [[8.25, 6.25], [10.85, 5], [13.45, 5.75], [16.05, 8]]
  const vines = fingers.map(([x, y]) => `M${x} 11.75V${r2(y + 0.9)}`).join('') + 'M7 13.4L5 11'
  const dots = fingers.map(([x, y]) => disc(x, y, 0.5)).join('') + disc(4.75, 10.75, 0.45)
  const petals = []
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; petals.push(disc(12.15 + 1.8 * Math.cos(a), 15 + 1.8 * Math.sin(a), 0.5)) }
  return [
    grads(id, 3.25, 22),
    ['path', { d: hand, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: vines, fill: 'none', stroke: C.accent, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: dots + petals.join(''), fill: C.accent, class: 'wm-a' }],
    ['path', { d: disc(12.15, 15, 0.95), fill: C.shine, stroke: C.accent, 'stroke-width': 0.4, class: 'wm-a' }],
    ['path', { d: 'M8.6 19.9Q12.1 20.7 15.6 19.9', fill: 'none', stroke: C.accent, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-dasharray': '0.01 0.9', class: 'wm-a' }],
  ]
}
