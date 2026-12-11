// forge/hand/lunar/snowboard.mjs — a rounded red lacquer snowboard at a gentle tilt with a jade lengthwise stripe and two gold bindings standing across it; the generated drawing was a diagonal capsule that read as a bandage or a surfboard.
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
// a capsule from (x1, y1) to (x2, y2) with radius r
const cap = (x1, y1, x2, y2, r) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r
  return `M${r2(x1 + nx)} ${r2(y1 + ny)}L${r2(x2 + nx)} ${r2(y2 + ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x2 - nx)} ${r2(y2 - ny)}` +
    `L${r2(x1 - nx)} ${r2(y1 - ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x1 + nx)} ${r2(y1 + ny)}Z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const x1 = 5, y1 = 15.5, x2 = 19, y2 = 8.5
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux
  const at = (t, s) => [x1 + dx * t + nx * s, y1 + dy * t + ny * s]
  const bind = t => { const [ax, ay] = at(t, -2.1), [bx, by] = at(t, 2.1); return cap(ax, ay, bx, by, 1.05) }
  const strap = t => { const [ax, ay] = at(t, -1.1), [bx, by] = at(t, 1.1); return `M${r2(ax)} ${r2(ay)}L${r2(bx)} ${r2(by)}` }
  const [sa, sb] = [at(-0.12, 0), at(1.12, 0)]
  return [
    grads(id, 4, 20),
    ['path', { d: cap(x1, y1, x2, y2, 3.1), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: cap(sa[0], sa[1], sb[0], sb[1], 0.55), fill: C.c3, class: 'wm-k' }],
    ['path', { d: bind(0.2) + bind(0.8), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: strap(0.2) + strap(0.8), fill: 'none', stroke: C.c2, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: glint(4.6, 12.9, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
