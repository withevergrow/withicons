// forge/hand/coquette/crayon.mjs — a fat crayon: red wax tip and end, blush paper sleeve with rose bands and a cream heart label; the old one read as a marker stub
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const Q = (pts, r = 0.4) => k.poly(rotP(pts, 45), r)
const box = (x0, y0, x1, y1, r) => Q([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], r)
const [lx, ly] = rotP([[12, 7]], 45)[0]

export default function render() {
  return paint([
    k.satin(k.union(Q([[8.9, 14], [15.1, 14], [13.5, 22.4], [10.5, 22.4]], 1), box(8.5, -1.6, 15.5, 4, 1)), { plate: 'K' }),
    k.body(box(7.9, 0.4, 16.1, 16.4, 0.7)),
    k.fill(k.inter(k.union(box(7, 2, 17, 3.1, 0), box(7, 13.6, 17, 14.7, 0)), k.inset(box(7.9, 0.4, 16.1, 16.4, 0.7), 0.6)), 'c2'),
    k.cream(k.ellipse(lx, ly + 0.6, 3.9, 2.7, -45), { ow: 0.42 }),
    k.heart(lx, ly + 0.6, 3, 0),
  ].flat(Infinity).filter(Boolean))
}
