// forge/hand/coquette/hotel.mjs — a blush facade with a cream H sign, tidy windows, a lace awning and red doors
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const win = (x, y) => k.rr(x - 1.15, y - 1.3, x + 1.15, y + 1.3, 0.5)

export default function render() {
  return paint([
    k.body(k.rr(3.4, 4, 20.6, 21.8, [1, 1, 1.2, 1.2])),
    k.rose(k.pill(2, 2.2, 22, 5.6), { plate: 'K' }),
    k.cream(k.union([8.6, 12.8, 17].flatMap(y => [win(6.2, y), win(17.8, y)])), { ow: 0.42 }),
    k.cream(k.rr(8.7, 7, 15.3, 12.8, 1.1), { ow: 0.5 }),
    k.fill(k.tube('M10.6 8.4 V11.4 M13.4 8.4 V11.4 M10.6 9.9 H13.4', 1.15), 'c3'),
    k.satin(k.rr(9.4, 15.6, 14.6, 21.8, [0.4, 0.4, 0, 0]), { plate: 'A' }), k.ink('M12 17 V21.4', 0.6, { plate: 'A' }),
    k.lace('M9.2 16 H14.8', 0.8, { eyelets: false }), k.rose(k.rr(8.2, 14, 15.8, 16.2, 0.7), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
