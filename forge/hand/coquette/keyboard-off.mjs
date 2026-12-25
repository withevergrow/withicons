// forge/hand/coquette/keyboard-off.mjs — a whole blush keyboard with three rows of cream keys under one solid red slash
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { slash } from '../../styles/_coquette-family.mjs'

export default function render() {
  const keys = [...[4.9, 7.74, 10.58, 13.42, 16.26, 19.1].map(x => [x, 8.6]), ...[4.9, 7.74, 10.58, 13.42, 16.26, 19.1].map(x => [x, 11.7])]
  return paint([
    k.body(k.rr(1.6, 5, 22.4, 19, 2.6)),
    k.cream(k.union(keys.map(([x, y]) => k.rr(x - 1.05, y - 1.05, x + 1.05, y + 1.05, 0.5)), k.pill(7, 14.2, 17, 16.6)), { ow: 0.4 }),
    slash(k),
  ].flat(Infinity).filter(Boolean))
}
