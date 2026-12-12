// forge/hand/lunar/volcano.mjs — a volcano: a red lacquer cone with a notched crater, gold lava pooling in it and running
// down one flank, and a cream cloud plume with gold sparks rising above; the generated drawing read as a tent.
import { C } from '../../styles/_lunar-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0z`
const glint = (x, y, r) => {
  const w = r * 0.09
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
    `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}z`
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// red lacquer (0), gold foil (1) and toasted gold (2) gradients, shared by every shape
const grads = (id, y0, y1) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.c1), st(0.45, C.c1), st(1, C.c2)]],
  ['linearGradient', { id: id(1), x1: 3.5, y1: y0, x2: 20.5, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
  ['linearGradient', { id: id(2), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine), st(0.4, C.accent), st(1, C.edge)]],
]]
const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const cone = 'M2.5 20.5L8.25 10Q8.75 9.25 9.5 9.5L10.75 10.25Q12 10.9 13.25 10.25L14.5 9.5Q15.25 9.25 15.75 10L21.5 20.5Q21.75 21 21.25 21H2.75Q2.25 21 2.5 20.5Z'
  const lava = 'M10.5 10.25Q12 11 13.5 10.25L14.25 12.5Q13.25 13.75 14.25 15.25Q15.25 16.75 14.5 19L13 18.75Q13.6 17 12.75 15.75Q11.6 14 12.25 12.5Z'
  const puffs = disc(10, 6.25, 1.6) + disc(12.4, 4.9, 2) + disc(14.6, 6.1, 1.5)
  return [
    grads(id, 2.5, 21),
    ['path', { d: puffs, fill: 'none', stroke: url(1), 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: puffs, fill: C.tint, class: 'wm-a' }],
    ['path', { d: 'M10 7Q11 6.25 12 7Q13 7.75 14 7', ...cap, stroke: C.accent, 'stroke-width': 0.4, class: 'wm-a' }],
    ['path', { d: cone, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: lava, fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: 'M7 17.75L8.5 15.25M16.75 14.25L18 16.5', ...cap, stroke: C.c2, 'stroke-width': 0.5, opacity: 0.7, class: 'wm-k' }],
    ['path', { d: glint(6.75, 4.5, 0.65) + glint(18, 3.75, 0.75) + glint(17.25, 8.25, 0.5), fill: C.accent, class: 'wm-deco' }],
    ['path', { d: glint(8.5, 12.6, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
