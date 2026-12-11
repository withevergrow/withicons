// forge/hand/lunar/whale.mjs — a whale in profile: a big rounded red lacquer head, a cream grooved belly, a tail fluke raised
// at the back, a cream eye and smile, and a jade spout with gold rim above the blowhole; the generated drawing was a blob.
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
  const body = 'M2.5 14C2.25 10.25 5.25 8.25 9.25 8.25C13.25 8.25 15.75 10.5 17.25 12.75C17.75 11 17.75 9 16.75 7.25C18.5 7.25 19.75 8.25 20 9.5C20.5 8.25 21.25 7.5 22 7.25C21.75 10.25 20.5 12.5 19 14C17.25 17 14 18.5 10 18.5C5.75 18.5 2.75 17 2.5 14Z'
  const belly = 'M4.25 16.4C5.75 17.6 7.75 18 10 18C13 18 15.25 17.25 16.75 15.9C14 16.75 10.5 17 7.75 16.85C6.25 16.75 5.25 16.65 4.25 16.4Z'
  const spout = 'M8.75 7.75V4.5M8.75 4.75Q7.5 2.5 5.5 3.25M8.75 4.75Q10 2.5 12 3.25'
  return [
    grads(id, 2.5, 19),
    ['path', { d: spout, ...cap, stroke: url(1), 'stroke-width': 1.7, class: 'wm-s' }],
    ['path', { d: spout, ...cap, stroke: C.c3, 'stroke-width': 0.95, class: 'wm-s' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: belly, fill: C.tint, class: 'wm-k' }],
    ['path', { d: 'M3 13.9Q5 14.75 7.25 14.25', ...cap, stroke: C.c2, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: disc(6.5, 12, 0.85), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(6.6, 12.05, 0.45), fill: C.ink, class: 'wm-k' }],
    ['path', { d: glint(11.75, 10.1, 0.75), fill: C.shine, class: 'wm-shine' }],
  ]
}
