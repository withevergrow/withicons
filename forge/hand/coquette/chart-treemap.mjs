// forge/hand/coquette/chart-treemap.mjs — a treemap of five satin tiles, each its own size and colour, the largest marked with a heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(2.4, 2.4, 12, 14.2, [2.6, 0.9, 0.9, 0.9])),
    k.rose(k.rr(12.8, 2.4, 21.6, 9.4, [0.9, 2.6, 0.9, 0.9])),
    k.cream(k.rr(2.4, 15, 12, 21.6, [0.9, 0.9, 0.9, 2.6])),
    k.satin(k.rr(12.8, 10.2, 16.9, 21.6, 0.9), { plate: 'A' }),
    k.body(k.rr(17.7, 10.2, 21.6, 21.6, [0.9, 0.9, 2.6, 0.9]), { plate: 'A' }),
    k.heart(7.2, 8.4, 4.6, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
