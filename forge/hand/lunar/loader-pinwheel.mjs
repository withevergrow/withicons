// forge/hand/lunar/loader-pinwheel.mjs — a paper pinwheel of four separate sails, red lacquer and gold foil in turn, around
// a cream hub with a gold pin; the generated drawing was a swirl of overlapping blades.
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

const rot = (k, x, y) => { for (let i = 0; i < k; i++) [x, y] = [-y, x]; return `${r2(12 + x)} ${r2(12 + y)}` }
// one sail, pointing up, in coordinates around the centre; k quarter turns clockwise
const sail = k => `M${rot(k, 0.9, -1.6)}L${rot(k, 0.9, -9.25)}Q${rot(k, 6.5, -8.75)} ${rot(k, 7.6, -3.1)}Z`

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  return [
    grads(id, 2.5, 21.5),
    ['path', { d: sail(0) + sail(2), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: sail(1) + sail(3), fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: disc(12, 12, 1.6), fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: disc(12, 12, 0.6), fill: C.c2, class: 'wm-k' }],
    ['path', { d: glint(14.6, 5.4, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
