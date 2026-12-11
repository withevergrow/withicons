// forge/hand/lunar/octopus.mjs — a red lacquer octopus: a round dome head with cream eyes and a small smile, joined to four
// evenly spaced wavy tentacles of the same red lacquer that curl at the tips, all rimmed in gold foil; was a ghost with blobs.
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
  const arms = 'M8 12.5C6.75 15.25 4.25 15.5 3.5 17.75C3 19.5 4.75 20.25 5.75 19.25' +
    'M10.5 13.5C10.5 16.5 8.75 17.5 9 19.75C9.25 21.25 11 21.25 11.25 20' +
    'M13.5 13.5C13.5 16.5 15.25 17.5 15 19.75C14.75 21.25 13 21.25 12.75 20' +
    'M16 12.5C17.25 15.25 19.75 15.5 20.5 17.75C21 19.5 19.25 20.25 18.25 19.25'
  const head = 'M12 2.75C16.25 2.75 18.5 5.75 18.5 9.25C18.5 12.5 16 14.5 12 14.5C8 14.5 5.5 12.5 5.5 9.25C5.5 5.75 7.75 2.75 12 2.75Z'
  return [
    grads(id, 2.5, 21.5),
    ['path', { d: arms, ...cap, stroke: url(1), 'stroke-width': 2.75, class: 'wm-a' }],
    ['path', { d: arms, ...cap, stroke: url(0), 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: head, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(9.75, 9.75, 1.05) + disc(14.25, 9.75, 1.05), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(9.9, 9.9, 0.58) + disc(14.1, 9.9, 0.58), fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M11 12.1Q12 12.75 13 12.1', ...cap, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: disc(7.6, 11.4, 0.55) + disc(16.4, 11.4, 0.55), fill: C.c4, opacity: 0.85, class: 'wm-k' }],
    ['path', { d: glint(9, 5.75, 0.85), fill: C.shine, class: 'wm-shine' }],
  ]
}
