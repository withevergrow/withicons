// forge/hand/lunar/crutch.mjs — a slanted underarm crutch: a dark padded underarm rest, two red lacquer side rails meeting in one shaft, a gold handgrip across the middle and a rubber foot; the generated drawing read as a pin.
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
// the crutch is drawn upright around (0, 0) and baked at a slant onto the grid
const A = 22 * Math.PI / 180, CX = 12, CY = 11.9
const T = (x, y) => `${r2(CX + x * Math.cos(A) - y * Math.sin(A))} ${r2(CY + x * Math.sin(A) + y * Math.cos(A))}`
const poly = pts => pts.map((p, i) => (i ? 'L' : 'M') + T(p[0], p[1])).join('')
const bar = (x1, x2, y, h) => {
  const r = h
  return `M${T(x1, y - h)}L${T(x2, y - h)}A${r} ${r} 0 0 1 ${T(x2, y + h)}L${T(x1, y + h)}A${r} ${r} 0 0 1 ${T(x1, y - h)}z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const tube = (w, c) => ({ fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  const frame = poly([[-3.1, -8.5], [-0.9, 3.75], [0.9, 3.75], [3.1, -8.5]]) + poly([[0, 3.75], [0, 8.75]])
  const foot = `M${T(-1.15, 8.5)}L${T(1.15, 8.5)}L${T(1.15, 10.25)}A1.15 1.15 0 0 1 ${T(-1.15, 10.25)}Z`
  return [
    grads(id, 1.5, 22),
    ['path', { d: frame, ...tube(2.5, url(1)), class: 'wm-k' }],
    ['path', { d: frame, ...tube(1.6, url(0)), class: 'wm-k' }],
    ['path', { d: bar(-2.6, 2.6, -1.5, 0.8), fill: url(1), stroke: C.c2, 'stroke-width': 0.42, class: 'wm-a' }],
    ['path', { d: bar(-4, 4, -9.25, 1.2), fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: foot, fill: C.ink, ...rim, class: 'wm-k' }],
    ['path', { d: glint(...T(-3.75, -5).split(' ').map(Number), 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
