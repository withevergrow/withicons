// forge/hand/coquette/bamboo.mjs — three tall blush stalks of different heights with rose node rings, two rose leaves
// sprouting outward and a small bow tied on the middle stalk; replaces two stubby pipe-like stalks.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const stalk = (x, top, nodes) => [
  k.body(k.rr(x - 1.6, top, x + 1.6, 21.6, [1.4, 1.4, 0.4, 0.4])),
  nodes.map(y => k.rose(k.pill(x - 2.05, y - 0.6, x + 2.05, y + 0.6), { plate: 'K', ow: 0.4 })),
]
const leafD = (x0, y0, x1, y1, b) => {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L * b, ny = dx / L * b
  return `M${x0} ${y0} Q${(mx + nx).toFixed(2)} ${(my + ny).toFixed(2)} ${x1} ${y1} Q${(mx - nx).toFixed(2)} ${(my - ny).toFixed(2)} ${x0} ${y0} Z`
}
export default function render() {
  return paint([[
    k.rose(k.path(leafD(4.6, 10, 0.6, 4.6, 2.3)), { plate: 'K', ow: 0.45 }),
    k.rose(k.path(leafD(19.4, 13.8, 23.4, 8.6, 2.3)), { plate: 'K', ow: 0.45 }),
    stalk(6, 4.4, [9.6, 15]),
    stalk(12, 2.4, [7.6, 13, 18.2]),
    stalk(18, 6.4, [11.6, 16.8]),
    k.bow(12, 10.4, 0.46, 0),
  ]].flat(Infinity).filter(Boolean))
}
