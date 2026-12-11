// forge/hand/lunar/cow.mjs — a symmetrical red lacquer cow face (the Ox): two curved gold-foil horns, two leaf ears with peach
// insides, cream eyes, a wide peach muzzle with two nostrils, gold-foil rim; the generated one was a lopsided mask.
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
  const horns = 'M8.25 6.5C6 6.25 4.25 4.75 4 2.5C5.25 3.75 7 4 8.75 4.25Z' + 'M15.75 6.5C18 6.25 19.75 4.75 20 2.5C18.75 3.75 17 4 15.25 4.25Z'
  const ears = 'M7.5 8.75C5.75 7.5 3.5 7.5 2 8.75C3 10.5 5.5 11.25 7.5 10.5Z' + 'M16.5 8.75C18.25 7.5 20.5 7.5 22 8.75C21 10.5 18.5 11.25 16.5 10.5Z'
  const inner = 'M6.75 9.2C5.6 8.6 4.5 8.6 3.5 9.05C4.25 9.9 5.6 10.2 6.75 9.9Z' + 'M17.25 9.2C18.4 8.6 19.5 8.6 20.5 9.05C19.75 9.9 18.4 10.2 17.25 9.9Z'
  const head = 'M12 4C15.75 4 17.25 5.75 17.25 8.5C17.25 10.75 16.5 12.5 16.5 14.5H7.5C7.5 12.5 6.75 10.75 6.75 8.5C6.75 5.75 8.25 4 12 4Z'
  return [
    grads(id, 2.5, 21.5),
    ['path', { d: horns, fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: ears, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: inner, fill: C.c4, class: 'wm-k' }],
    ['path', { d: head, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M12 13C16.25 13 17.5 14.75 17.5 16.75C17.5 19.25 15.25 20.75 12 20.75C8.75 20.75 6.5 19.25 6.5 16.75C6.5 14.75 7.75 13 12 13Z', fill: C.c4, ...rim, class: 'wm-k' }],
    ['path', { d: `M${9.2} 16.9a1 1.25 0 1 0 2 0a1 1.25 0 1 0 -2 0zM${12.8} 16.9a1 1.25 0 1 0 2 0a1 1.25 0 1 0 -2 0z`, fill: C.c2, class: 'wm-k' }],
    ['path', { d: disc(9.6, 9.75, 1) + disc(14.4, 9.75, 1), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(9.7, 9.9, 0.55) + disc(14.3, 9.9, 0.55), fill: C.ink, class: 'wm-k' }],
    ['path', { d: glint(9.4, 6.3, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
