// forge/hand/coquette/barcode.mjs: a cream label with crisp wine bars of mixed widths and a ribbon-red scan line
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const bars = [[4.6, 1.5], [7.3, 0.8], [9.2, 1.9], [12.2, 0.8], [14, 1.4], [16.6, 0.8], [18.2, 1.4]].map(([x, w]) => k.rr(x, 6.6, x + w, 17.4, 0.15))
  return paint([
    k.cream(k.rr(1.8, 3.8, 22.2, 20.2, 2.2)),
    k.fill(k.union(bars), 'ink'),
    k.satin(k.pill(0.9, 10.9, 23.1, 13.1), { plate: 'A', ow: 0.45 }),
  ].flat(Infinity).filter(Boolean))
}
