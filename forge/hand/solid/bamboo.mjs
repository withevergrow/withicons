// forge/hand/solid/bamboo.mjs — two straight bamboo stalks with clean node gaps and swollen joints, and two pointed leaves on twigs off the right stalk.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
const stalk = (x0, x1, top, nodes) => {
  let s = shape(`M${x0} ${top + 0.8}Q${x0} ${top} ${x0 + 0.8} ${top}H${x1 - 0.8}Q${x1} ${top} ${x1} ${top + 0.8}V21.5H${x0}Z`)
  for (const y of nodes) s = unionSets([s, shape(`M${x0 - 0.45} ${y + 0.45}H${x1 + 0.45}V${y + 1.5}H${x0 - 0.45}Z`)])
  for (const y of nodes) s = cut(s, shape(`M${x0 - 1} ${y - 0.4}H${x1 + 1}V${y + 0.4}H${x0 - 1}Z`))
  return s
}
const leaf = (a, b, w) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy)
  const nx = -dy / L * w, ny = dx / L * w
  return shape(`M${a[0]} ${a[1]}Q${mx + nx} ${my + ny} ${b[0]} ${b[1]}Q${mx - nx} ${my - ny} ${a[0]} ${a[1]}Z`)
}

export default function render() {
  const stalks = unionSets([stalk(4.6, 8.4, 2.5, [8, 14.2]), stalk(11, 14.8, 6, [11.4, 16.6])])
  const leaves = unionSets([
    leaf([15.6, 10.6], [21.6, 4.2], 2.6), leaf([15.6, 15.6], [22, 13.2], 2.2),
  ])
  return [
    ['path', { d: D(stalks), class: 'wm-k' }],
    ['path', { d: D(cut(leaves, dilate(stalks, 0.7))), class: 'wm-k' }],
  ]
}
