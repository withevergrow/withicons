// forge/hand/lunar/mithai-box.mjs — an open sweet box: a cream paper tray inside a red lacquer box with gold-foil rims,
// holding a peach diamond (kaju katli), a gold round ladoo and a jade square barfi; the generated one read as a face.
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
  const tray = 'M4.75 9.75H19.25L21 13.5H3Z'
  const front = 'M3 13.5H21V19.75Q21 21 19.75 21H4.25Q3 21 3 19.75Z'
  const diamond = 'M6.6 7.75L9.4 11L6.6 14.25L3.8 11Z'
  const barfi = 'M15.4 8.4H19.5Q20 8.4 20 8.9V13.5H14.9V8.9Q14.9 8.4 15.4 8.4Z'
  return [
    grads(id, 7.5, 21),
    ['path', { d: tray, fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: diamond, fill: C.c4, ...line, class: 'wm-a' }],
    ['path', { d: barfi, fill: C.c3, ...line, class: 'wm-a' }],
    ['path', { d: disc(12, 10.5, 3), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: disc(11, 9.75, 0.3) + disc(12.75, 9.4, 0.3) + disc(12.4, 11.6, 0.3) + disc(17.4, 10.6, 0.35), fill: C.edge, class: 'wm-a' }],
    ['path', { d: front, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M5 15.5H19V19H5Z', fill: 'none', stroke: url(1), 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: glint(6.6, 10.4, 0.6) + glint(11, 9.4, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
