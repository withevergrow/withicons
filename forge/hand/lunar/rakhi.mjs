// forge/hand/lunar/rakhi.mjs — a centred rakhi: a round medallion of eight red lacquer petals with gold-foil rims around a
// gold ring and a jade gem, on a short gold thread ending in two red tassels; the generated one read as a gear or medal.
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

const P = (a, r) => [r2(12 + r * Math.cos(a)), r2(11 + r * Math.sin(a))]
const petal = a => {
  const b = P(a, 2.6), l1 = P(a - 0.62, 5.2), l2 = P(a - 0.3, 7.1), t = P(a, 7.15), q2 = P(a + 0.3, 7.1), q1 = P(a + 0.62, 5.2)
  return `M${b[0]} ${b[1]}C${l1[0]} ${l1[1]} ${l2[0]} ${l2[1]} ${t[0]} ${t[1]}C${q2[0]} ${q2[1]} ${q1[0]} ${q1[1]} ${b[0]} ${b[1]}Z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  let petals = ''
  for (let i = 0; i < 8; i++) petals += petal(-Math.PI / 2 + i * Math.PI / 4)
  const tassels = 'M2.45 13.25H3.55L4.25 18.5H1.75ZM20.45 13.25H21.55L22.25 18.5H19.75Z'
  return [
    grads(id, 3.5, 18.5),
    ['path', { d: 'M3 12.75V11.75Q3 11 3.75 11H20.25Q21 11 21 11.75V12.75', fill: 'none', stroke: url(1), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: tassels, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(3, 13, 0.75) + disc(21, 13, 0.75), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: petals, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(12, 11, 3.3), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: disc(12, 11, 2), fill: C.c3, ...line, class: 'wm-s' }],
    ['path', { d: glint(11.35, 10.35, 0.7), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: glint(18.75, 4, 0.9), fill: C.accent, class: 'wm-deco' }],
  ]
}
