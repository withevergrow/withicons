// forge/hand/coquette/violin.mjs — a tilted blush violin with a waisted body, wine fingerboard, gold scroll and pegs, f-holes and a gold bridge
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const T = d => k.along(d, 0.45), R = p => rotP(p, 32, 11, 13).map(([x, y]) => [12 + (x - 10.8) * 0.91, 12.1 + (y - 12.4) * 0.91])
  const half = T('M12 9.6 C14.8 9.2 16.9 10.4 16.9 12.6 C16.9 14.2 15.3 14.4 15.3 15.8 C15.3 17.2 17.9 17.6 17.9 20.4 C17.9 23.4 15.4 24.6 12 24.6')
  return paint([
    k.gold(k.union(k.tube(R([[9.7, 1.7], [14.3, 1.7]]), 1.4), k.tube(R([[9.9, 4], [14.1, 4]]), 1.4), k.tube(R([[12, -0.6], [12, 11]]), 2.3), k.disc(...R([[12, -1.2]])[0], 1.75)), { plate: 'K' }),
    k.body(k.poly(R([...half, ...half.map(([x, y]) => [24 - x, y]).reverse()]), 0)),
    k.fill(k.poly(R([[11.2, 4.4], [12.8, 4.4], [13.2, 15.6], [10.8, 15.6]]), 0.4), 'ink'),
    k.ink(k.union(k.tube(R([[9.7, 16.2], [9.2, 17.2], [9.6, 18.4], [9.1, 19.4]]), 0.75), k.tube(R([[14.3, 16.2], [14.8, 17.2], [14.4, 18.4], [14.9, 19.4]]), 0.75)), 0),
    k.fill(k.tube(R([[12, 15], [12, 21]]), 0.7), 'edge'),
    k.gold(k.tube(R([[10.8, 18.1], [13.2, 18.1]]), 1.3), { plate: 'K' }),
    k.satin(k.poly(R([[11, 20.2], [13, 20.2], [12.7, 23.4], [11.3, 23.4]]), 0.5), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
