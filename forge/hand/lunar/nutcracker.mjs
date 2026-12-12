// forge/hand/lunar/nutcracker.mjs — a tall nutcracker soldier in red lacquer with gold-foil braid: a tall shako with a gold
// band and plume, a cream face with lacquer eyes, moustache and a hinged jaw, a coat with gold belt and buttons, dark legs
// and boots on a gold stand; the generated drawing was a muddy stack of blobs.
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
  const hat = 'M9 6.25V2.6Q9 1.75 9.85 1.75H14.15Q15 1.75 15 2.6V6.25Z'
  const face = 'M9.25 6.25H14.75V10Q14.75 11.75 12 11.75Q9.25 11.75 9.25 10Z'
  const jaw = 'M10.25 9.6H13.75V11.1Q12.9 11.75 12 11.75Q11.1 11.75 10.25 11.1Z'
  const coat = 'M8.5 11.75H15.5Q16.5 11.75 16.5 12.75V17.25H7.5V12.75Q7.5 11.75 8.5 11.75Z'
  const arms = 'M6.25 12.25Q7.5 11.9 7.5 13V16.25Q7.5 17 6.85 17Q6.25 17 6.25 16.25ZM17.75 12.25Q16.5 11.9 16.5 13V16.25Q16.5 17 17.15 17Q17.75 17 17.75 16.25Z'
  const legs = 'M8.75 17.25H11.4V20.5H8.75ZM12.6 17.25H15.25V20.5H12.6Z'
  const boots = 'M8.5 19.75H11.5V21H8.5ZM12.5 19.75H15.5V21H12.5Z'
  return [
    grads(id, 1.75, 22.5),
    ['path', { d: 'M15.75 9.25H17.5V12', fill: 'none', stroke: url(1), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: legs, fill: C.ink, ...rim, class: 'wm-k' }],
    ['path', { d: boots, fill: C.ink, ...line, class: 'wm-k' }],
    ['path', { d: 'M7 21.25H17V22.5H7Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: arms, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: coat, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M7.75 15.1H16.25', fill: 'none', stroke: url(1), 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: disc(12, 13.1, 0.4) + disc(12, 16.25, 0.4), fill: C.accent, class: 'wm-k' }],
    ['path', { d: face, fill: C.tint, ...line, class: 'wm-k' }],
    ['path', { d: jaw, fill: C.tint, ...line, class: 'wm-a' }],
    ['path', { d: 'M10 9.4Q11 8.6 12 9.25Q13 8.6 14 9.4Q13 10.1 12 9.65Q11 10.1 10 9.4Z', fill: C.ink, class: 'wm-k' }],
    ['path', { d: disc(10.75, 7.75, 0.42) + disc(13.25, 7.75, 0.42), fill: C.ink, class: 'wm-k' }],
    ['path', { d: disc(9.9, 8.75, 0.45) + disc(14.1, 8.75, 0.45), fill: C.c4, opacity: 0.8, class: 'wm-k' }],
    ['path', { d: hat, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M9 5.25H15', fill: 'none', stroke: url(1), 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: 'M12 2.4L12 0.75', fill: 'none', stroke: url(1), 'stroke-width': 1.2, 'stroke-linecap': 'round', class: 'wm-deco' }],
    ['path', { d: glint(10.25, 3, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
