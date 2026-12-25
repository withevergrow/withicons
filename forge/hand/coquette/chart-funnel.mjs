// forge/hand/coquette/chart-funnel.mjs — a round funnel in three satin stages, blush to ribbon red, its cream mouth open at the top
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { parsePath } from '../../kernel/geom.mjs'

const soft = d => k.poly(parsePath(d)[0].pts, 0.6)

export default function render() {
  return paint([
    k.body(k.union(soft('M2.4 5.2 L4.7 10.4 C8 12.2 16 12.2 19.3 10.4 L21.6 5.2 Z'), k.ellipse(12, 5.2, 9.6, 2.9))),
    k.cream(k.ellipse(12, 5.1, 7.8, 1.75), { ow: 0.45 }),
    k.rose(soft('M5.2 11.7 L7.2 16 C9.6 17.3 14.4 17.3 16.8 16 L18.8 11.7 C15.4 13.3 8.6 13.3 5.2 11.7 Z'), { plate: 'K' }),
    k.satin(soft('M7.8 17.3 L9.2 21.4 C10.6 22.3 13.4 22.3 14.8 21.4 L16.2 17.3 C13.8 18.4 10.2 18.4 7.8 17.3 Z'), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
