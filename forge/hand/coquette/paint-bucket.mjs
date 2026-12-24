// forge/hand/coquette/paint-bucket.mjs — a tipped tin with red paint welling over the rim and a gold handle; the old one was a bare tilted box
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

const R = pts => rotP(pts, 42, 10.4, 11.6)
const body = k.poly(R([[4, 8], [16.8, 8], [15.4, 19.4], [5.4, 19.4]]), 1.1)
const [rx, ry] = R([[10.4, 8]])[0]

export default function render() {
  return paint([
    k.gold(k.tube(R(k.circlePts(10.4, 8.2, 6.2, 180, 360)), 1.5), { ow: 0.42 }),
    k.body(body),
    k.fill(k.inter(k.poly(R([[0, 13.2], [20, 13.2], [20, 15.8], [0, 15.8]]), 0), k.inset(body, 0.64)), 'c2'),
    k.rose(k.ellipse(rx, ry, 6.9, 2.7, 42), { plate: 'K' }),
    k.satin(k.union(k.ellipse(rx, ry, 5.4, 1.65, 42), k.tube([[rx + 3.4, ry + 3], [rx + 5.7, ry + 5.2], [rx + 5.9, ry + 7.2]], 2.4)), { plate: 'K', ow: 0.45 }),
    k.satin(k.path('M18.8 17.2 C20.1 19 21 19.7 21 21 A2.2 2.2 0 0 1 16.6 21 C16.6 19.7 17.5 19 18.8 17.2 Z'), { ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
