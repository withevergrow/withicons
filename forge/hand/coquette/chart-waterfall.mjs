// forge/hand/coquette/chart-waterfall.mjs — a waterfall chart: a start column, a red step down, two rose steps up joined by fine lines, and the final total
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.ink('M4 10.4 H8 M8 14.6 H12 M12 8 H16 M16 3.6 H20', 0.65),
    k.body(k.rr(1.9, 9.8, 5.3, 20.6, 0.9)),
    k.satin(k.rr(6.1, 9.8, 9.5, 15.2, 0.9), { plate: 'K' }),
    k.rose(k.rr(10.3, 7.4, 13.7, 15.2, 0.9), { plate: 'K' }),
    k.rose(k.rr(14.5, 3, 17.9, 8.6, 0.9), { plate: 'K' }),
    k.body(k.rr(18.7, 3, 22.1, 20.6, 0.9)),
    k.gold(k.pill(1, 19.6, 23, 21.8), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
