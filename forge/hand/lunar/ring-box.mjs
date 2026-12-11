// forge/hand/lunar/ring-box.mjs — an open red lacquer ring box: a deep crimson lid on gold hinges behind a gold ring set with a cream diamond, held in the box's slot; the generated drawing floated a faint diamond outline over the box.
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
  const lid = 'M4.75 15L5.5 4.75Q5.6 3.5 6.85 3.5H17.15Q18.4 3.5 18.5 4.75L19.25 15Z'
  const base = 'M3.75 15.25H20.25V19.75Q20.25 21.5 18.5 21.5H5.5Q3.75 21.5 3.75 19.75Z'
  const gem = 'M10.4 8.6L11.2 7.4H12.8L13.6 8.6L12 10.6Z'
  return [
    grads(id, 3.5, 21.5),
    ['path', { d: lid, fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: 'M6.6 13.9L7.1 5.6Q7.15 5 7.75 5H16.25Q16.85 5 16.9 5.6L17.4 13.9', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-shine' }],
    ['path', { d: disc(12, 13.6, 2.9), fill: 'none', stroke: url(1), 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: gem, fill: C.tint, stroke: url(1), 'stroke-width': 0.55, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: 'M10.4 8.6H13.6', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, class: 'wm-s' }],
    ['path', { d: base, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M6.25 15.25H8.75V16.5H6.25ZM15.25 15.25H17.75V16.5H15.25Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: glint(16.4, 7.2, 0.85), fill: C.shine, class: 'wm-deco' }],
    ['path', { d: glint(5.6, 17.4, 0.55), fill: C.shine, class: 'wm-shine' }],
  ]
}
