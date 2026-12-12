// forge/hand/lunar/ferris-wheel.mjs — a ferris wheel: a red lacquer rim with six gold spokes and six red gondolas on it,
// a gold hub, standing on a gold A-frame with a red base; the generated drawing read as an umbrella.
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

const CX = 12, CY = 9.75, R = 7
const pts = [-60, 0, 60, 120, 180, 240].map(a => [CX + R * Math.cos(a * Math.PI / 180), CY + R * Math.sin(a * Math.PI / 180)])

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const ring = disc(CX, CY, R)
  const spokes = pts.map(([x, y]) => `M${CX} ${CY}L${r2(x)} ${r2(y)}`).join('')
  const legs = 'M7 20.25L12 9.75L17 20.25'
  return [
    grads(id, 2.5, 21.5),
    ['path', { d: legs, ...cap, stroke: C.c2, 'stroke-width': 1.9, class: 'wm-k' }],
    ['path', { d: legs, ...cap, stroke: url(2), 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: spokes, ...cap, stroke: url(1), 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: ring, ...cap, stroke: url(1), 'stroke-width': 2.1, class: 'wm-k' }],
    ['path', { d: ring, ...cap, stroke: url(0), 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M4.75 19.75H19.25Q20 19.75 20 20.5Q20 21.25 19.25 21.25H4.75Q4 21.25 4 20.5Q4 19.75 4.75 19.75Z', fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: pts.map(([x, y]) => disc(x, y + 0.35, 1.35)).join(''), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: pts.map(([x, y]) => `M${r2(x - 0.7)} ${r2(y + 0.1)}H${r2(x + 0.7)}`).join(''), ...cap, stroke: C.tint, 'stroke-width': 0.55, class: 'wm-k' }],
    ['path', { d: disc(CX, CY, 1.35), fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: glint(6.9, 5.3, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
