// forge/hand/lunar/walkie-talkie.mjs — a red lacquer two-way radio with a tall gold antenna stub, a jade display, a gold speaker grille and a gold push-to-talk key on the side; the generated drawing read as a battery.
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
  const body = 'M8.25 7H16.75Q18.75 7 18.75 9V20Q18.75 22 16.75 22H8.25Q6.25 22 6.25 20V9Q6.25 7 8.25 7Z'
  const antenna = 'M14.5 2.5A1.1 1.1 0 0 1 16.7 2.5V7.5H14.5Z'
  const knob = 'M8.5 5.25H11V7.25H8.5Z'
  const ptt = 'M5.1 10.25H6.5V15H5.1A0.7 0.7 0 0 1 4.4 14.3V10.95A0.7 0.7 0 0 1 5.1 10.25Z'
  const screen = 'M9 9H16Q16.75 9 16.75 9.75V12.25Q16.75 13 16 13H9Q8.25 13 8.25 12.25V9.75Q8.25 9 9 9Z'
  const grille = 'M9.25 15.25H15.75M9.25 17.25H15.75M9.25 19.25H15.75'
  return [
    grads(id, 2, 21.75),
    ['path', { d: antenna, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: knob, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: ptt, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: screen, fill: C.c3, stroke: url(1), 'stroke-width': 0.45, class: 'wm-a' }],
    ['path', { d: grille, fill: 'none', stroke: url(1), 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: glint(10, 10.4, 0.65), fill: C.shine, class: 'wm-shine' }],
  ]
}
