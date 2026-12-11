// forge/hand/lunar/gift-stack.mjs — two stacked gifts on one centre line: a wide red lacquer box under a smaller jade box,
// each with a lid, one gold-foil ribbon running straight down both, and a gold bow on top; the generated one was a jumble.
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

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const lowBody = 'M4.75 14.25H19.25V20.5Q19.25 21.5 18.25 21.5H5.75Q4.75 21.5 4.75 20.5Z'
  const lowLid = 'M4.25 11.75H19.75Q20.5 11.75 20.5 12.5V14.25H3.5V12.5Q3.5 11.75 4.25 11.75Z'
  const topBody = 'M7.75 8.5H16.25V11.75H7.75Z'
  const topLid = 'M7.75 6.25H16.25Q17 6.25 17 7V8.5H7V7Q7 6.25 7.75 6.25Z'
  const ribbon = 'M11 6.25H13V21.5H11Z'
  const bow = 'M12 5.75L8.9 3.9Q7.9 3.35 7.9 4.4V5.65Q7.9 6.25 8.5 6.25H12Z' +
    'M12 5.75L15.1 3.9Q16.1 3.35 16.1 4.4V5.65Q16.1 6.25 15.5 6.25H12Z'
  return [
    grads(id, 3.4, 21.5),
    ['path', { d: lowBody + lowLid, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: topBody + topLid, fill: C.c3, ...rim, class: 'wm-k' }],
    ['path', { d: ribbon, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: 'M3.75 14.25H20.25M7.25 8.5H16.75', fill: 'none', stroke: C.c2, 'stroke-width': 0.45, opacity: 0.6, class: 'wm-k' }],
    ['path', { d: bow, fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: disc(12, 5.6, 0.85), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: glint(6.5, 16.75, 0.85), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: glint(19.75, 4.25, 0.9), fill: C.accent, class: 'wm-deco' }],
  ]
}
