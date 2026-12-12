// forge/hand/solid/mistletoe.mjs — mistletoe sprig hanging from a small bow: a stem with two pairs of pointed oval leaves fanning out and a cluster of three berries at its foot, each part separated by paper so nothing clumps.
import { parsePath, circle, simplify, polyD, area, transform } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'

const shape = d => unionSets(parsePath(d, 0.15).map(s => normalize(s.pts)))
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
const ell = (cx, cy, rx, ry, a = 0) => normalize(transform(circle(0, 0, 1, 0.03).map(([x, y]) => [cx + x * rx, cy + y * ry]), { rotate: a * Math.PI / 180, about: [cx, cy] }))
const stroke = (d, w) => unionSets(parsePath(d, 0.15).map(s => roundStrokeSet(s.pts, w)))
const cut = (a, ...bs) => bs.reduce((s, b) => differenceSets(s, b), a)
const D = set => set.filter(r => r.length > 2 && Math.abs(area(r)) > 0.08).map(r => polyD(simplify(r, 0.035, true), true)).join('')
// pointed oval leaf from a (stem end) to b (tip), half-width w
const leaf = (a, b, w) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy)
  const nx = -dy / L * w * 1.9, ny = dx / L * w * 1.9
  return shape(`M${a[0]} ${a[1]}C${a[0] + dx * 0.15 + nx} ${a[1] + dy * 0.15 + ny} ${b[0] - dx * 0.1 + nx * 0.7} ${b[1] - dy * 0.1 + ny * 0.7} ${b[0]} ${b[1]}` +
    `C${b[0] - dx * 0.1 - nx * 0.7} ${b[1] - dy * 0.1 - ny * 0.7} ${a[0] + dx * 0.15 - nx} ${a[1] + dy * 0.15 - ny} ${a[0]} ${a[1]}Z`)
}

export default function render() {
  const berries = unionSets([disc(12, 15.4, 1.45), disc(10.3, 18.3, 1.45), disc(13.7, 18.3, 1.45)])
  const bow = unionSets([
    shape('M12 3.6C10.6 1.8 7.8 1.4 7.8 3.2C7.8 5 10.4 4.8 12 3.6Z'),
    shape('M12 3.6C13.4 1.8 16.2 1.4 16.2 3.2C16.2 5 13.6 4.8 12 3.6Z'),
    disc(12, 3.6, 1.1),
  ])
  const sprig = unionSets([
    stroke('M12 4.8V13.4', 1.4),
    leaf([11.6, 8.8], [2.6, 6.6], 1.6), leaf([12.4, 8.8], [21.4, 6.6], 1.6),
    leaf([11.4, 12.6], [4, 18], 1.55), leaf([12.6, 12.6], [20, 18], 1.55),
  ])
  return [
    ['path', { d: D(unionSets([bow, cut(sprig, dilate(berries, 0.95), dilate(bow, 0.9))])), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: D(berries), class: 'wm-s' }],
  ]
}
