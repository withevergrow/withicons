// forge/hand/lunar/castle.mjs — a red lacquer castle: two tall towers with gold pointed roofs flanking a crenellated keep with a dark arched gate and cream tower windows; the generated drawing floated the roofs over a block.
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
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const keep = 'M7.5 21.25V9.25H9.5V10.75H11V9.25H13V10.75H14.5V9.25H16.5V21.25Z'
  const towers = 'M3 21.25V9H8V21.25ZM16 21.25V9H21V21.25Z'
  const roofs = 'M2.25 9.25L5.5 2.75L8.75 9.25ZM15.25 9.25L18.5 2.75L21.75 9.25Z'
  const gate = 'M10 21.25V16.75A2 2 0 0 1 14 16.75V21.25Z'
  const wins = 'M4.85 15V13.25A0.65 0.65 0 0 1 6.15 13.25V15ZM17.85 15V13.25A0.65 0.65 0 0 1 19.15 13.25V15Z'
  return [
    grads(id, 2.75, 21.25),
    ['path', { d: keep, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: towers, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: roofs, fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: gate, fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: wins, fill: C.tint, class: 'wm-k' }],
    ['path', { d: glint(9.25, 13.25, 0.65), fill: C.shine, class: 'wm-shine' }],
  ]
}
