// forge/hand/solid/wreath.mjs — a thick ring of leaf lobes around a wide open centre with berry holes cut in, and a bow with two short tails at the bottom set off by a channel.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
export default function render() {
  const cx = 12, cy = 10.4, R = 6.5, n = 12
  const lobes = []
  for (let i = 0; i < n; i++) { const t = ((i + 0.5) / n) * 2 * Math.PI; lobes.push(disc(cx + R * Math.cos(t), cy + R * Math.sin(t), 2.5)) }
  let ring = cut(unionSets(lobes), disc(cx, cy, 4))
  const berries = [-165, -135, -45, -15].map(deg => { const t = deg * Math.PI / 180; return disc(cx + R * Math.cos(t), cy + R * Math.sin(t), 0.8) })
  ring = cut(ring, ...berries)
  const bow = unionSets([
    shape('M12 17.4C10 15.2 6.4 14.9 6.4 17.4C6.4 19.9 10 19.6 12 17.4Z'),
    shape('M12 17.4C14 15.2 17.6 14.9 17.6 17.4C17.6 19.9 14 19.6 12 17.4Z'),
    shape('M11.2 17.8L9 22.4H10.9L12 19.6L13.1 22.4H15L12.8 17.8Z'),
    disc(12, 17.4, 1.4),
  ])
  ring = cut(ring, dilate(unionSets([bow, shape('M9.8 15.6H14.2V18H9.8Z')]), 1))
  return [
    ['path', { d: D(ring.filter(r => Math.abs(area(r)) > 1.5)), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(bow), class: 'wm-a' }],
  ]
}
