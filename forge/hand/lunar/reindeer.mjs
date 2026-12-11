// forge/hand/lunar/reindeer.mjs — a reindeer face: a red lacquer head with leaf ears, a cream muzzle, two eyes, a glowing
// red nose and branching gold-foil antlers; the generated one was a flat bar that read as a bat or a moustache.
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
  const head = 'M12 7C15.5 7 16.9 9.25 16.5 12C16.15 14.4 15.3 15.75 15.1 17.75C14.9 20.1 13.6 21.5 12 21.5C10.4 21.5 9.1 20.1 8.9 17.75C8.7 15.75 7.85 14.4 7.5 12C7.1 9.25 8.5 7 12 7Z'
  const ears = 'M8 10.4C6.25 9 4.25 8.75 2.75 9.75C3.75 11.75 5.9 12.6 7.75 12.1Z' +
    'M16 10.4C17.75 9 19.75 8.75 21.25 9.75C20.25 11.75 18.1 12.6 16.25 12.1Z'
  const inner = 'M7 10.6C5.9 10.1 4.9 10.05 4.1 10.3C4.75 11.2 5.9 11.6 6.9 11.4Z' +
    'M17 10.6C18.1 10.1 19.1 10.05 19.9 10.3C19.25 11.2 18.1 11.6 17.1 11.4Z'
  const antlers = 'M10.25 7.25C9.75 5.25 8.25 3.5 6.25 2.5M8.6 4.35L9.4 1.75M7.4 3.25L4.5 3.75' +
    'M13.75 7.25C14.25 5.25 15.75 3.5 17.75 2.5M15.4 4.35L14.6 1.75M16.6 3.25L19.5 3.75'
  const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  return [
    grads(id, 1.5, 21.5),
    ['path', { d: antlers, ...cap, stroke: C.edge, 'stroke-width': 1.9, class: 'wm-a' }],
    ['path', { d: antlers, ...cap, stroke: url(1), 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: ears, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: inner, fill: C.c4, class: 'wm-k' }],
    ['path', { d: head, fill: url(0), ...rim, class: 'wm-k' }],
    ['ellipse', { cx: 12, cy: 18.25, rx: 2.9, ry: 2.6, fill: C.tint, ...line, class: 'wm-k' }],
    ['path', { d: disc(10.1, 12.1, 0.95) + disc(13.9, 12.1, 0.95), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(10.2, 12.25, 0.55) + disc(13.8, 12.25, 0.55), fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M11.1 20Q12 20.6 12.9 20', fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: disc(12, 17.3, 1.5), fill: C.c1, ...line, class: 'wm-s' }],
    ['path', { d: glint(11.5, 16.8, 0.5), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: glint(9.6, 9.25, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
