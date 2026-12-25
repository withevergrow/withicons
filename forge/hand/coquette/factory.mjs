// forge/hand/coquette/factory.mjs — a sawtooth roof, a banded chimney with a puff of smoke, cream windows
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.cream(k.union(k.disc(17.6, 4.8, 2), k.disc(15, 3.6, 1.8), k.disc(18.6, 2.8, 1.9), k.disc(20.6, 4.2, 1.6))),
    k.rose(k.poly([[15.6, 14], [16.2, 8], [20.6, 8], [21.2, 14]], 0.5), { plate: 'K' }),
    k.satin(k.rr(15.4, 6.4, 21.4, 8.8, 0.8), { plate: 'K' }),
    k.body(k.poly([[2.2, 21.4], [2.2, 12.8], [8.4, 8.6], [8.4, 12.8], [14.6, 8.6], [14.6, 12.8], [21.8, 12.8], [21.8, 21.4]], 0.8)),
    k.cream(k.union(k.rr(4.8, 15.4, 7.8, 18.4, 0.6), k.rr(10.5, 15.4, 13.5, 18.4, 0.6), k.rr(16.2, 15.4, 19.2, 18.4, 0.6)), { plate: 'A', ow: 0.45 }),
  ].flat(Infinity).filter(Boolean))
}
