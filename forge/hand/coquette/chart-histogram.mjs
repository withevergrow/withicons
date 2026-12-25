// forge/hand/coquette/chart-histogram.mjs — touching blush, rose and red bars under a bell shape, standing in gold axes
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const hs = [14.4, 9.4, 4.4, 8.2, 13.6]
  return paint([
    ...hs.map((y, i) => { const f = k.rr(5 + i * 3.4, y, 9 + i * 3.4, 20.6, [1, 1, 0, 0]); return i === 2 ? k.satin(f, { plate: 'K' }) : i % 2 ? k.rose(f, { plate: 'K' }) : k.body(f) }),
    k.gold(k.tube('M3.4 3 V20.6 H21.8', 2.1), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
