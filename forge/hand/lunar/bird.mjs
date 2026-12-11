// forge/hand/lunar/bird.mjs — a red lacquer songbird in profile with a gold-foil rim: a gold wing with lacquer feather
// lines, a forked tail, a cream eye, a gold beak and gold legs; the generated drawing was a teal duck.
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
  const body = 'M19 8.75C19 6.25 17.5 4.75 15.5 4.75C13.25 4.75 12 6.25 11.75 8.25C11.5 10.25 10.5 11.25 8.75 11.75L2.75 10.25L5.5 14.25C6.75 16.75 9.25 18.25 12.5 18.25C16.75 18.25 19.25 15.5 19.25 11.75C19.25 10.5 19.1 9.5 19 8.75Z'
  const wing = 'M8.5 12.6C10.75 11 14.25 10.75 16 12.75C14.75 15.5 11.25 16.25 8.25 15.25C9.25 14.6 9.4 13.6 8.5 12.6Z'
  const beak = 'M18.75 8L21.75 9.25L18.75 10.5Z'
  const legs = 'M11.5 18.25L11 21M10 21H12M14 18.25L14.25 21M13.25 21H15.25'
  return [
    grads(id, 4.75, 21),
    ['path', { d: legs, fill: 'none', stroke: url(1), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: beak, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: wing, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: 'M10.5 13.6Q12.5 12.75 14.5 13.1M10.25 14.75Q12 14.6 13.4 14.1', fill: 'none', stroke: C.c2, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: disc(16, 8.1, 1), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(16.2, 8.15, 0.5), fill: C.ink, class: 'wm-k' }],
    ['path', { d: glint(13.6, 6.3, 0.75), fill: C.shine, class: 'wm-shine' }],
  ]
}
