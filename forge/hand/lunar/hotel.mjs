// forge/hand/lunar/hotel.mjs — a tall red lacquer hotel with a gold-foil rim: a gold sign with three lacquer stars on the
// roof, a grid of cream lit windows and an arched gold door; the generated drawing was a slab with a bed cutout.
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

const star = (cx, cy, R) => {
  const p = []
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.45 : R; p.push(`${r2(cx + r * Math.cos(a))} ${r2(cy + r * Math.sin(a))}`) }
  return 'M' + p.join('L') + 'Z'
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const tower = 'M6 6H18Q19 6 19 7V21.5H5V7Q5 6 6 6Z'
  const sign = 'M8 1.75H16Q17 1.75 17 2.75V4.25Q17 5.25 16 5.25H8Q7 5.25 7 4.25V2.75Q7 1.75 8 1.75Z'
  const win = []
  for (const y of [8, 11, 14]) for (const x of [7, 11, 15]) win.push(`M${x} ${y}h2v1.75h-2z`)
  const door = 'M10 21.5V18.25A2 2 0 0 1 14 18.25V21.5Z'
  return [
    grads(id, 1.75, 21.5),
    ['path', { d: 'M9 5.25V6M15 5.25V6', fill: 'none', stroke: url(1), 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: tower, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: sign, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: star(9.5, 3.55, 1) + star(12, 3.55, 1) + star(14.5, 3.55, 1), fill: C.c1, class: 'wm-k' }],
    ['path', { d: win.join(''), fill: C.tint, class: 'wm-k' }],
    ['path', { d: 'M8.75 21.5V18.25A3.25 3.25 0 0 1 15.25 18.25V21.5', fill: 'none', stroke: url(1), 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: door, fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: 'M3.75 21.5H20.25', fill: 'none', stroke: url(1), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: glint(6.6, 7.7, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
