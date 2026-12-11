// forge/hand/lunar/flower-2.mjs — a red lacquer tulip head (three petals, gold paper-cut seams) on a jade stem with one jade leaf; the generated drawing hid the stem and read as a bulb in a bowl.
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
  ['linearGradient', { id: id(1), x1: 3, y1: y0, x2: 21, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
]]

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const tube = (w, c) => ({ fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  const head = 'M6.5 5.25Q9 5.75 9.75 7.75Q10.75 4.75 12 2.75Q13.25 4.75 14.25 7.75Q15 5.75 17.5 5.25Q17.75 8.5 17.5 10.5Q17 14.75 12 14.75Q7 14.75 6.5 10.5Q6.25 8.5 6.5 5.25Z'
  const seams = 'M9.75 7.75Q9.75 11.75 12 14M14.25 7.75Q14.25 11.75 12 14'
  const stem = 'M12 14.5V21.5'
  const leaf = 'M12.4 20.5Q12.75 15.5 18.5 14.25Q18.25 19.75 12.4 20.5Z'
  const leaf2 = 'M11.6 19.25Q11.5 16.25 7.25 15.25Q7.25 18.75 11.6 19.25Z'
  return [
    grads(id, 2.5, 21.5),
    ['path', { d: stem, ...tube(2.3, url(1)), class: 'wm-k' }],
    ['path', { d: stem, ...tube(1.4, C.c3), class: 'wm-k' }],
    ['path', { d: leaf + leaf2, fill: C.c3, ...rim, class: 'wm-k' }],
    ['path', { d: head, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: seams, fill: 'none', stroke: C.accent, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: glint(8.4, 9.6, 0.75), fill: C.shine, class: 'wm-shine' }],
  ]
}
