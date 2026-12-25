// forge/hand/coquette/thumbs-up.mjs: a plump satin hand, thumb up, three rounded fingers folded over the palm, a rose cuff with a pearl button
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const F = [[10.4, 13.1], [14, 16.6], [17.5, 19.9]]
  return paint([
    k.body(k.union(k.path('M7.6 10.4 L10.6 3.6 C11 2.4 12 1.8 13 2 C14.6 2.3 15.4 3.7 15 5.4 L14 9.6 H16 V21 H9.6 C8.6 21 7.6 20.4 7.6 19.6 Z'), k.rr(12, 9.4, 21.6, 13.4, 2), k.rr(12, 12.9, 21.2, 16.6, 1.9), k.rr(12, 16.1, 20.2, 21, 2.2)), { detail: k.tube('M20.4 13.1 H15.4 M20 16.4 H15.2', 0.85) }),
    k.rose(k.rr(2.4, 9.6, 7.9, 21.6, 1.6), { plate: 'A' }),
    k.pearl(5.15, 18.4, 1.05, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
