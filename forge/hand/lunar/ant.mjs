// forge/hand/lunar/ant.mjs — a red lacquer ant in side view facing right: three separate segments (round abdomen, small thorax,
// round head), three gold-foil legs (the near side of each pair), two curved gold antennae and a cream eye; was an unreadable blob.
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
  const ell = (cx, cy, rx, ry) => `M${r2(cx - rx)} ${r2(cy)}a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(2 * rx)} 0a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(-2 * rx)} 0z`
  const near = 'M11.25 13.4L8.75 15.25L7.5 18.75M12.4 13.75L12 16.25L11.25 19M13.5 13.4L15.75 15L16.75 18.75'
  const ant = 'M17.25 9C17.5 7.25 17.75 5.5 19 4.25Q19.75 3.5 20.75 3.75M18.5 9.25C19.25 7.75 20.25 6.5 21.25 6Q21.75 5.75 22.25 6'
  return [
    grads(id, 3.5, 20.5),
    ['path', { d: ant, ...cap, stroke: C.edge, 'stroke-width': 1.5, class: 'wm-a' }],
    ['path', { d: ant, ...cap, stroke: url(1), 'stroke-width': 0.8, class: 'wm-a' }],
    ['path', { d: 'M9.5 12.5L11 12.5M14 12L15.5 11.5', ...cap, stroke: C.c2, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: ell(6.25, 12.5, 4, 3.1), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: ell(12.4, 12.35, 1.95, 1.5), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(17.4, 11.1, 2.4), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: near, ...cap, stroke: C.edge, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: near, ...cap, stroke: url(1), 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: 'M19.1 12.4L20.3 13.25', ...cap, stroke: C.accent, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: disc(18.1, 10.45, 0.75), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(18.25, 10.5, 0.4), fill: C.ink, class: 'wm-k' }],
    ['path', { d: glint(5, 11, 0.8), fill: C.shine, class: 'wm-shine' }],
  ]
}
