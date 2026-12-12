// forge/hand/lunar/spy.mjs — an incognito agent: a red lacquer fedora with a gold band over a cream face wearing round dark lacquer glasses, above a turned-up red trench-coat collar; the generated drawing was a hat floating over sunglasses with no head.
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
  const face = 'M7 9.5H17V13Q17 18.25 12 18.25Q7 18.25 7 13Z'
  const coat = 'M2.75 21.75Q3 18 7.75 16.75L12 20.5L16.25 16.75Q21 18 21.25 21.75Z'
  const crown = 'M7 8.5L7.75 4.25Q8 2.75 9.5 3.25L12 4L14.5 3.25Q16 2.75 16.25 4.25L17 8.5Z'
  const brim = 'M2.75 9.25Q2.75 8 4.25 8H19.75Q21.25 8 21.25 9.25Q21.25 10.25 19.75 10.25H4.25Q2.75 10.25 2.75 9.25Z'
  return [
    grads(id, 2.75, 21.75),
    ['path', { d: face, fill: C.tint, stroke: C.c2, 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: coat, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M12 20.5V21.75', fill: 'none', stroke: C.accent, 'stroke-width': 0.4, class: 'wm-shine' }],
    ['path', { d: crown, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M7.2 6.6H16.8L17.05 8.1H6.95Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: brim, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(9.4, 13, 2) + disc(14.6, 13, 2), fill: C.ink, stroke: url(1), 'stroke-width': 0.6, class: 'wm-a' }],
    ['path', { d: 'M11.4 12.75Q12 12.25 12.6 12.75', fill: 'none', stroke: url(1), 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: glint(8.75, 12.35, 0.55) + glint(13.95, 12.35, 0.55), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: glint(9, 4.6, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
