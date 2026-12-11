// forge/hand/lunar/vacuum.mjs — a red lacquer canister vacuum on two gold wheels whose hose loops up into a gold wand that runs down to a red floor nozzle; the generated drawing read as a hat and a stick.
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
// a capsule from (x1, y1) to (x2, y2) with radius r
const cap = (x1, y1, x2, y2, r) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r
  return `M${r2(x1 + nx)} ${r2(y1 + ny)}L${r2(x2 + nx)} ${r2(y2 + ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x2 - nx)} ${r2(y2 - ny)}` +
    `L${r2(x1 - nx)} ${r2(y1 - ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x1 + nx)} ${r2(y1 + ny)}Z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const body = 'M2.75 18.75V15.75Q2.75 11.75 7.25 11.75Q11.75 11.75 11.75 15.75V18.75Q11.75 19.75 10.75 19.75H3.75Q2.75 19.75 2.75 18.75Z'
  const hose = 'M9.5 12.25C9.5 6.25 11 4.5 14.5 5.5'
  const nozzle = 'M15.5 19.25H21.25Q22 19.25 22 20V20.75Q22 21.5 21.25 21.5H15.5Q14.75 21.5 14.75 20.75V20Q14.75 19.25 15.5 19.25Z'
  return [
    grads(id, 3, 22),
    ['path', { d: hose, fill: 'none', stroke: url(1), 'stroke-width': 2.1, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: hose, fill: 'none', stroke: C.c2, 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: cap(14.5, 4.25, 18.75, 19.75, 0.6), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: cap(14.25, 3.5, 15.1, 6.6, 1), fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: nozzle, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M4.5 15.25Q4.75 13.5 7.25 13.5Q9.75 13.5 10 15.25', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: disc(5, 20.25, 1.35) + disc(9.5, 20.25, 1.35), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: glint(5.2, 13.6, 0.55), fill: C.shine, class: 'wm-shine' }],
  ]
}
