// forge/hand/coquette/fireplace.mjs: a rose mantel with two hung stockings and a bow, an arched hearth and a gold fire on its log
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const st = x => [k.satin(k.path(`M${x} 6.6 H${x + 2.4} V10.2 C${x + 3.8} 10.4 ${x + 3.8} 12.6 ${x + 2.2} 12.6 H${x + 1} C${x} 12.6 ${x} 11.8 ${x} 11 Z`), { ow: 0.42 }), k.cream(k.rr(x - 0.4, 6, x + 2.8, 7.9, 0.6), { plate: 'S', ow: 0.4 })]
  return [
    k.body(k.rr(3, 5, 21, 21.2, 0.8)),
    k.rose(k.path('M7.4 20.8 V14 A4.6 4.6 0 0 1 16.6 14 V20.8 Z'), { plate: 'K' }), k.fill(k.path('M8.7 20.8 V14.2 A3.3 3.3 0 0 1 15.3 14.2 V20.8 Z'), 'ink'),
    k.gold(k.path('M12 12 C13.4 13.8 14.6 15 14.5 17 A2.5 2.5 0 0 1 9.5 17 C9.4 15.6 10.2 15 10.6 14 C11 14.4 11.8 13.4 12 12 Z'), { ow: 0 }), k.fill(k.path('M12 15 C12.8 16.2 13.3 16.8 13.2 17.8 A1.2 1.2 0 0 1 10.8 17.8 C10.7 16.8 11.2 16.2 12 15 Z'), 'c3', { plate: 'A' }),
    k.rose(k.pill(8.8, 18.2, 15.2, 20.4), { plate: 'K', ow: 0.4 }),
    st(3.8), st(17.4),
    k.rose(k.rr(1.8, 2.8, 22.2, 6.6, 1.3), { plate: 'K' }), k.gold(k.rr(2.2, 20, 21.8, 22, 0.9), { plate: 'K' }),
    k.bow(12, 5.8, 0.6),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
