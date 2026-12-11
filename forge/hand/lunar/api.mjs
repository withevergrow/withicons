// forge/hand/lunar/api.mjs — an API as two endpoints plugging together on a diagonal: a red lacquer plug with gold prongs meets a red lacquer socket, each trailing a gold cord; the generated drawing read as a bone or a toggle.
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

// rotate a path of absolute M L Q C A Z commands by -45 degrees round (12, 12)
const K = Math.SQRT1_2
const rp = (x, y) => [12 + (x - 12) * K + (y - 12) * K, 12 - (x - 12) * K + (y - 12) * K]
const rot = d => d.replace(/([MLQCA])([^MLQCAZ]*)/g, (m, c, a) => {
  const n = a.trim().split(/[\s,]+/).map(Number)
  if (c === 'A') { const [x, y] = rp(n[5], n[6]); return `A${n[0]} ${n[1]} ${n[2] - 45} ${n[3]} ${n[4]} ${r2(x)} ${r2(y)}` }
  const o = []
  for (let i = 0; i < n.length; i += 2) { const [x, y] = rp(n[i], n[i + 1]); o.push(r2(x) + ' ' + r2(y)) }
  return c + o.join(' ')
})

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const cords = rot('M0.5 12L5 12') + rot('M19.5 12L23.5 12')
  const plug = rot('M4.75 10Q4.75 8.75 6 8.5L9 7.75Q10.25 7.5 10.25 8.75L10.25 15.25Q10.25 16.5 9 16.25L6 15.5Q4.75 15.25 4.75 14Z')
  const prongs = rot('M10 9.5L12.25 9.5Q12.85 9.5 12.85 10.1Q12.85 10.7 12.25 10.7L10 10.7Z') +
    rot('M10 13.3L12.25 13.3Q12.85 13.3 12.85 13.9Q12.85 14.5 12.25 14.5L10 14.5Z')
  const sock = rot('M14 8.25Q14 7.25 15 7.25L18 7.75Q19.5 8 19.5 9.5L19.5 14.5Q19.5 16 18 16.25L15 16.75Q14 16.75 14 15.75Z')
  const slots = rot('M14 9.6L15.4 9.6L15.4 10.6L14 10.6Z') + rot('M14 13.4L15.4 13.4L15.4 14.4L14 14.4Z')
  return [
    grads(id, 2, 22),
    ['path', { d: cords, fill: 'none', stroke: url(1), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: prongs, fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: plug, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: sock, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: slots, fill: C.c2, class: 'wm-k' }],
    ['path', { d: glint(5.4, 15.6, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
