// forge/hand/coquette/columns.mjs: a blush window holding two even cream columns, each with its own short lines of text
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(1.8, 2.6, 22.2, 21.4, 2.8)),
    k.cream(k.union(k.rr(4, 4.8, 11.1, 19.2, 1), k.rr(12.9, 4.8, 20, 19.2, 1)), { plate: 'A', ow: 0.5 }),
    k.fill(k.tube('M6 8.2 H9.1 M6 11.2 H9.1 M6 14.2 H7.9', 1.35), 'c3', { plate: 'A' }),
    k.fill(k.tube('M14.9 8.2 H18 M14.9 11.2 H18 M14.9 14.2 H16.8', 1.35), 'c2', { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
