// forge/hand/lunar/beef.mjs — a red lacquer steak cut: a kidney-shaped slab with a cream fat edge, a round cream bone with a
// marrow dot at the narrow end, pale marbling streaks, gold-foil rim; the generated drawing was a red swirl (a spiral).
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
  const fat = 'M2.75 11.75C2.5 6.75 7.5 3.75 13 4.5C18.25 5.25 21.5 8.75 21 13.75C20.5 18.5 16 20.75 12 19.25C10.25 18.6 9.25 17.5 7.5 17.4C4.75 17.25 2.9 14.75 2.75 11.75Z'
  const meat = 'M4.6 10.6C5.1 7.1 8.6 5.25 12.9 5.85C17.2 6.45 19.85 9.25 19.55 13.45C19.2 17.1 15.9 18.9 12.6 17.8C10.9 17.2 9.9 16.2 8.1 16Z'
  const marble = 'M13.5 8.5Q15.75 9.25 16.75 11.25M11.25 12.25Q13 12.25 14 14M15.75 14.75Q16.75 15 17.25 16'
  return [
    grads(id, 4, 20),
    ['path', { d: fat, fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: meat, fill: url(0), ...line, class: 'wm-k' }],
    ['path', { d: marble, fill: 'none', stroke: C.tint, 'stroke-width': 0.4, 'stroke-linecap': 'round', opacity: 0.6, class: 'wm-shine' }],
    ['path', { d: disc(6.9, 12.2, 2.5), fill: C.tint, ...line, class: 'wm-k' }],
    ['path', { d: disc(6.9, 12.2, 1), fill: C.c4, stroke: C.c2, 'stroke-width': 0.35, class: 'wm-k' }],
    ['path', { d: glint(9.6, 6.6, 0.85), fill: C.shine, class: 'wm-shine' }],
  ]
}
