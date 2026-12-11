// forge/hand/lunar/lighthouse.mjs — a lighthouse: a tapered red lacquer tower with two cream bands, a gold gallery, a glowing
// lantern room under a red cap, and short gold rays fanning from the lantern; the generated rays floated apart.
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

// the tower's edge at height y (x from 9.25..14.75 at y 10 to 7.5..16.5 at y 20)
const L = y => 9.25 - (y - 10) * 0.175, Rr = y => 14.75 + (y - 10) * 0.175
const band = (a, b) => `M${r2(L(a))} ${a}H${r2(Rr(a))}L${r2(Rr(b))} ${b}H${r2(L(b))}Z`

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const tower = `M${r2(L(10))} 10H${r2(Rr(10))}L${r2(Rr(20))} 20H${r2(L(20))}Z`
  const rays = 'M8.25 6.25L5 4.75M8 7.75H4.5M8.25 9.25L5 10.75M15.75 6.25L19 4.75M16 7.75H19.5M15.75 9.25L19 10.75'
  return [
    grads(id, 2.5, 21.5),
    ['path', { d: rays, ...cap, stroke: url(1), 'stroke-width': 1.1, class: 'wm-s' }],
    ['path', { d: tower, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: band(12.5, 14) + band(16.5, 18), fill: C.tint, class: 'wm-k' }],
    ['path', { d: 'M11 20V18.25Q11 17.25 12 17.25Q13 17.25 13 18.25V20Z', fill: C.c2, class: 'wm-k' }],
    ['path', { d: 'M3.5 19.75H20.5Q21.25 19.75 21.25 20.5Q21.25 21.25 20.5 21.25H3.5Q2.75 21.25 2.75 20.5Q2.75 19.75 3.5 19.75Z', fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M9.75 5.75H14.25V9H9.75Z', fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: 'M12 5.75V9', ...cap, stroke: C.c2, 'stroke-width': 0.42, class: 'wm-k' }],
    ['path', { d: 'M8 9H16Q16.5 9 16.5 9.5Q16.5 10.25 16 10.25H8Q7.5 10.25 7.5 9.5Q7.5 9 8 9Z', fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: 'M9 6L12 3.25L15 6Z', fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(12, 2.6, 0.55), fill: url(2), class: 'wm-k' }],
    ['path', { d: glint(10.6, 11.6, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
