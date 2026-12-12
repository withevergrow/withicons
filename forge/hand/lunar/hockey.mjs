// forge/hand/lunar/hockey.mjs — a red lacquer ice-hockey stick with a wide shaft, gold grip tape and a chunky angled blade wrapped
// in gold tape, beside a separate dark puck with a gold-foil rim resting on a gold ice line; was a thin stick and a red blob.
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
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const stick = 'M15.4 2.1L17.4 3.1L9.75 17.75Q9 19.9 7 20H3.25Q2 20 2 18.75V18.5Q2 17.5 3 17.4L6.6 17.1Q7.35 17 7.7 16.3Z'
  return [
    grads(id, 2, 21),
    ['path', { d: 'M2 21.5H22', ...cap, stroke: C.accent, 'stroke-width': 0.5, opacity: 0.7, class: 'wm-k' }],
    ['path', { d: stick, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M15.15 2.6L17.15 3.6L16.15 5.5L14.15 4.5Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: 'M3.9 17.3L4.4 19.95M5.4 17.2L5.9 19.95', ...cap, stroke: C.accent, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: 'M14.25 19.25V20.25Q14.25 21 17.5 21Q20.75 21 20.75 20.25V19.25Z', fill: C.ink, ...rim, class: 'wm-a' }],
    ['ellipse', { cx: 17.5, cy: 19.25, rx: 3.25, ry: 1.1, fill: C.ink, ...rim, class: 'wm-a' }],
    ['path', { d: glint(14.5, 5.25, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
