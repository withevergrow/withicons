// forge/hand/lunar/roller-coaster.mjs — one gold-foil track running hill, dip, hill on three gold trestle legs, with a red lacquer
// cart on the first crest; the generated drawing was disconnected strokes and a squiggle.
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
const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const track = 'M1.75 18C4.25 18 5.25 9 8 9C10.75 9 11.25 16.5 14 16.5C16.5 16.5 16.75 11.5 19 11.5C20.75 11.5 21.5 13.5 22.25 15.5'
  const legs = 'M4.75 13.6V21.25M14 16.5V21.25M19 11.5V21.25M3 21.25H21'
  return [
    grads(id, 3.5, 21.5),
    ['path', { d: legs, ...cap, stroke: C.edge, 'stroke-width': 1.9, class: 'wm-k' }],
    ['path', { d: legs, ...cap, stroke: url(1), 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: track, ...cap, stroke: C.edge, 'stroke-width': 2.3, class: 'wm-k' }],
    ['path', { d: track, ...cap, stroke: url(1), 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M5 5.75Q5 4.5 6.25 4.5H9.75Q11 4.5 11 5.75V7.25Q11 8 10.25 8H5.75Q5 8 5 7.25Z', fill: url(0), ...rim, class: 'wm-s' }],
    ['path', { d: 'M6.25 6.1H9.75', ...cap, stroke: C.tint, 'stroke-width': 0.9, class: 'wm-s' }],
    ['path', { d: disc(6.6, 8.1, 0.75) + disc(9.4, 8.1, 0.75), fill: C.ink, stroke: C.accent, 'stroke-width': 0.4, class: 'wm-s' }],
    ['path', { d: glint(6.1, 5.2, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
