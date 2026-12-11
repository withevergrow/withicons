// forge/hand/lunar/music-off.mjs — one clean red lacquer eighth note (filled head, stem, curling flag) in a gold-foil rim, crossed by the jade slash of the other lunar -off icons; the generated drawing broke the note apart.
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
  ['linearGradient', { id: id(1), x1: 3, y1: y0, x2: 21, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
]]
const capsule = (x1, y1, x2, y2, h) => {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L * h, ny = -(x2 - x1) / L * h
  return `M${r2(x1 + nx)} ${r2(y1 + ny)}L${r2(x2 + nx)} ${r2(y2 + ny)}A${h} ${h} 0 0 1 ${r2(x2 - nx)} ${r2(y2 - ny)}` +
    `L${r2(x1 - nx)} ${r2(y1 - ny)}A${h} ${h} 0 0 1 ${r2(x1 + nx)} ${r2(y1 + ny)}z`
}
// a tilted ellipse as four cubic arcs
const oval = (cx, cy, rx, ry, deg) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), k = 0.5523
  const p = (x, y) => `${r2(cx + x * c - y * s)} ${r2(cy + x * s + y * c)}`
  return `M${p(rx, 0)}C${p(rx, ry * k)} ${p(rx * k, ry)} ${p(0, ry)}C${p(-rx * k, ry)} ${p(-rx, ry * k)} ${p(-rx, 0)}` +
    `C${p(-rx, -ry * k)} ${p(-rx * k, -ry)} ${p(0, -ry)}C${p(rx * k, -ry)} ${p(rx, -ry * k)} ${p(rx, 0)}z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const tube = (w, c) => ({ fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  const stem = 'M12.5 17V3.75Q13 6.25 16 7.75Q19 9.25 18 13'
  const head = oval(9.25, 17.4, 3.75, 2.75, -22)
  return [
    grads(id, 3.5, 20),
    ['path', { d: stem, ...tube(2.8, url(1)), class: 'wm-k' }],
    ['path', { d: head, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: stem, ...tube(2, url(0)), class: 'wm-k' }],
    ['path', { d: capsule(3.9, 3.9, 20.1, 20.1, 0.95), fill: C.c3, ...rim, class: 'wm-s' }],
    ['path', { d: glint(7.6, 16.4, 0.9), fill: C.shine, class: 'wm-shine' }],
  ]
}
