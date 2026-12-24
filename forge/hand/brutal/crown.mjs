// forge/hand/brutal/crown.mjs — a gold crown with three jewelled points and a red band
import { P, draw, box, ell, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', poly([[4.6, 17.4], [2.6, 7.4], [7.8, 11], [12, 4], [16.2, 11], [21.4, 7.4], [19.4, 17.4]], 0.5), { w: 1.5 }),
    P('P', ell(2.9, 6.9, 1.45), { w: 1.2 }), P('T', ell(12, 3.7, 1.7), { w: 1.2 }), P('P', ell(21.1, 6.9, 1.45), { w: 1.2 }),
    P('R', box(4, 16.2, 16, 4.6, 1), { w: 1.5 }), P('Y', poly([[12, 16.6], [14, 18.5], [12, 20.4], [10, 18.5]], 0.3), { w: 0.9, inner: true }),
  ], { order: 'YRPT' })
}
