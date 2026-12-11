// forge/hand/lunar/hand-helping.mjs — an open red lacquer hand lying palm up from a gold cuff, the thumb raised apart, offering a small gold heart that floats clear above the palm; the generated drawing was a lumpy hand with a merged heart.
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

const heart = (cx, y, r) => `M${r2(cx - 2 * r)} ${r2(y)}A${r2(r)} ${r2(r)} 0 0 1 ${r2(cx)} ${r2(y)}A${r2(r)} ${r2(r)} 0 0 1 ${r2(cx + 2 * r)} ${r2(y)}` +
  `Q${r2(cx + 2 * r)} ${r2(y + 1.7 * r)} ${r2(cx)} ${r2(y + 3 * r)}Q${r2(cx - 2 * r)} ${r2(y + 1.7 * r)} ${r2(cx - 2 * r)} ${r2(y)}Z`

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const hand = 'M5.25 13.75Q8.5 13.5 10.75 14.25H19.5A1.65 1.65 0 0 1 19.5 17.55H16Q13.75 20.25 9.75 20.25H5.25Z'
  return [
    grads(id, 3, 21),
    ['path', { d: cap(10.25, 14.75, 12.5, 10.75, 1.3), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: hand, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M13.75 15.9H19.5', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M2.75 13.25H5.75V20.75H2.75Q2 20.75 2 20V14Q2 13.25 2.75 13.25Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: heart(16.5, 6.25, 1.45), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: glint(7.5, 15.6, 0.55), fill: C.shine, class: 'wm-shine' }],
  ]
}
