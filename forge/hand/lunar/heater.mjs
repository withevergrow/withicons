// forge/hand/lunar/heater.mjs — a red lacquer radiator: four even fins on gold rails with two feet and two gold heat waves rising above; the generated drawing read as a fence with fussy jade steam.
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
  const fins = [4.25, 8.25, 12.25, 16.25].map(x => `M${x + 1.5} 8.5Q${x + 3} 8.5 ${x + 3} 10V18.5Q${x + 3} 20 ${x + 1.5} 20Q${x} 20 ${x} 18.5V10Q${x} 8.5 ${x + 1.5} 8.5Z`).join('')
  const rails = 'M5.5 10.6H18.5V11.9H5.5ZM5.5 16.6H18.5V17.9H5.5Z'
  const feet = 'M4.75 19H7V20.75Q7 21.5 6.25 21.5H5.5Q4.75 21.5 4.75 20.75ZM17 19H19.25V20.75Q19.25 21.5 18.5 21.5H17.75Q17 21.5 17 20.75Z'
  const waves = 'M9.5 6.5Q8.25 5.25 9.5 4T9.5 1.5M14.5 6.5Q13.25 5.25 14.5 4T14.5 1.5'
  return [
    grads(id, 1.5, 21.5),
    ['path', { d: feet, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: rails, fill: url(1), class: 'wm-k' }],
    ['path', { d: fins, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M5.75 11.25V17.25M9.75 11.25V17.25M13.75 11.25V17.25M17.75 11.25V17.25', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: waves, fill: 'none', stroke: url(1), 'stroke-width': 1.4, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: glint(5.3, 9.9, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
