// forge/hand/lunar/ladybug.mjs — a red lacquer ladybug seen from above: dark spots, a dark centre seam, a dark head with cream eyes and two gold antennae; the generated drawing was a green dome with holes.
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
  const legs = 'M5.5 11.5L3.25 10.5M4.75 15L2.5 15M5.5 18.25L3.5 19.75M18.5 11.5L20.75 10.5M19.25 15L21.5 15M18.5 18.25L20.5 19.75'
  const antennae = 'M10.75 5.5Q9.75 3.25 7.75 2.75M13.25 5.5Q14.25 3.25 16.25 2.75'
  const spots = disc(8.75, 11.5, 1.35) + disc(15.25, 11.5, 1.35) + disc(7.75, 15.75, 1.25) + disc(16.25, 15.75, 1.25) +
    disc(10, 19.1, 1.05) + disc(14, 19.1, 1.05)
  return [
    grads(id, 7, 21.75),
    ['path', { d: legs, ...tube(1, C.c2), class: 'wm-k' }],
    ['path', { d: antennae, ...tube(0.9, url(1)), class: 'wm-k' }],
    ['path', { d: disc(7.75, 2.75, 0.75) + disc(16.25, 2.75, 0.75), fill: url(1), class: 'wm-k' }],
    ['path', { d: disc(12, 7.75, 3.25), fill: C.ink, ...rim, class: 'wm-k' }],
    ['path', { d: disc(12, 14.5, 7.25), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M12 8V21.5', fill: 'none', stroke: C.ink, 'stroke-width': 0.8, class: 'wm-k' }],
    ['path', { d: spots, fill: C.ink, class: 'wm-k' }],
    ['path', { d: disc(10.6, 6.25, 0.55) + disc(13.4, 6.25, 0.55), fill: C.tint, class: 'wm-k' }],
    ['path', { d: glint(8.5, 9.1, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
