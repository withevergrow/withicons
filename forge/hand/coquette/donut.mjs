// forge/hand/coquette/donut.mjs — a golden ring under evenly dripping blush icing with sprinkles
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const N = 120, icing = k.path('M' + Array.from({ length: N }, (_, i) => { const a = i / N * 2 * Math.PI, r = 8 + 0.6 * Math.cos(7 * a + 0.6); return `${(12 + r * Math.cos(a)).toFixed(3)} ${(12 + r * Math.sin(a)).toFixed(3)}` }).join(' L') + ' Z')
const sp = d => k.tube(d, 1.2)

export default function render() {
  return paint([
    k.gold(k.cut(k.disc(12, 12, 9.9), k.disc(12, 12, 2.7)), { plate: 'K' }),
    k.body(k.cut(icing, k.disc(12, 12, 3.6))),
    k.fill(k.union(sp('M8.6 6.8 L9.6 6.2'), sp('M17.4 9.4 L17.8 10.4'), sp('M7 14.8 L7.8 15.6')), 'c3', { plate: 'A' }),
    k.fill(k.union(sp('M13.8 6 L14.8 6.6'), sp('M6.2 10.8 L6.4 9.8'), sp('M14.4 17.6 L15.4 17')), 'edge', { plate: 'A' }),
    k.fill(k.union(sp('M10.4 17.6 L11.4 18'), sp('M17 14.2 L17.6 13.4')), 'ink', { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
