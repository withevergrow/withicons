// forge/hand/lunar/sky-lantern.mjs — a round red lacquer paper lantern hanging from a gold hook: gold-foil cap and base,
// curved paper ribs with a gold centre rib, and a fat red tassel under a gold knot; the generated one read as a kite or cross.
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
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const body = 'M8.5 4.75H15.5C19.25 5.5 20.5 8 20.5 10.75C20.5 13.5 19.25 16 15.5 16.75H8.5C4.75 16 3.5 13.5 3.5 10.75C3.5 8 4.75 5.5 8.5 4.75Z'
  const ribs = 'M8.75 5.1Q5.75 10.75 8.75 16.4M15.25 5.1Q18.25 10.75 15.25 16.4'
  const cap = 'M8.75 3H15.25Q16 3 16 3.75V5.25H8V3.75Q8 3 8.75 3Z'
  const base = 'M8 16.25H16V17.75Q16 18.5 15.25 18.5H8.75Q8 18.5 8 17.75Z'
  const tassel = 'M11.1 19.75H12.9L13.75 23H10.25Z'
  return [
    grads(id, 1, 23),
    ['path', { d: 'M12 0.9V3', fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: ribs, fill: 'none', stroke: C.c2, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M12 5.25V16.25', fill: 'none', stroke: url(1), 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: cap + base, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: tassel, fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: disc(12, 19.35, 0.85), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: glint(7.25, 8.25, 0.85), fill: C.shine, class: 'wm-shine' }],
  ]
}
