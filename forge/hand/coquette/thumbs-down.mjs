// forge/hand/coquette/thumbs-down.mjs: the thumbs-up hand turned over: thumb down, folded fingers, a rose cuff with a pearl button
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.path('M7.6 13.6 L10.6 20.4 C11 21.6 12 22.2 13 22 C14.6 21.7 15.4 20.3 15 18.6 L14 14.4 H16 V3 H9.6 C8.6 3 7.6 3.6 7.6 4.4 Z'), k.rr(12, 10.6, 21.6, 14.6, 2), k.rr(12, 7.4, 21.2, 11.1, 1.9), k.rr(12, 3, 20.2, 7.9, 2.2)), { detail: k.tube('M20.4 10.9 H15.4 M20 7.6 H15.2', 0.85) }),
    k.rose(k.rr(2.4, 2.4, 7.9, 14.4, 1.6), { plate: 'A' }),
    k.pearl(5.15, 5.6, 1.05, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
