// forge/hand/coquette/pen-tool.mjs: a fountain-pen nib pointing down-left: gold nib with its slit and breather hole, a ribbon-red collar and a blush grip
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { rotP } from '../../styles/_coquette-family.mjs'

export default function render() {
  const R = p => rotP(p, 45, 12, 12)
  const nib = k.path('M' + R([[12, 25.2]]) + ' C' + R([[10.8, 21], [7.4, 18.4], [6.6, 14.8]]).join(' ') + ' C' + R([[6.4, 11.6], [8, 9.4], [8.8, 5.6]]).join(' ') + ' L' + R([[15.2, 5.6]]) + ' C' + R([[16, 9.4], [17.6, 11.6], [17.4, 14.8]]).join(' ') + ' C' + R([[16.6, 18.4], [13.2, 21], [12, 25.2]]).join(' ') + ' Z')
  return paint([
    k.gold(nib, { plate: 'K', detail: k.union(k.tube(R([[12, 14]]).concat(R([[12, 24]])), 0.85)) }),
    k.cream(k.disc(...R([[12, 13.2]])[0], 1.75), { ow: 0.55 }),
    k.body(k.poly(R([[8.2, -1.6], [15.8, -1.6], [15.8, 5.6], [8.2, 5.6]]), 1.5)),
    k.satin(k.poly(R([[7.8, 3.6], [16.2, 3.6], [16.2, 6.8], [7.8, 6.8]]), 0.7), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
