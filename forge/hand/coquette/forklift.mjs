// forge/hand/coquette/forklift.mjs — a side-on forklift: blush body with a rose cab, gold mast and forks lifting a parcel tied with ribbon
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.cream(k.poly([[5.4, 4.4], [10.6, 4.4], [12.4, 11], [5.4, 11]], 0.6), { ow: 0.45 }),
    k.rose(k.tube('M4.8 11.4 V4.2 H10.8 L12.8 11.4', 2), { plate: 'K' }),
    k.gold(k.union(k.seg(15.6, 2.6, 15.6, 20.2, 2.1), k.seg(15.6, 20.2, 22.4, 20.2, 1.9))),
    k.cream(k.rr(17.1, 13.4, 22.7, 19.2, 0.9), { plate: 'A' }),
    k.satin(k.rect(19.2, 13.9, 20.6, 18.7), { plate: 'A', ow: 0.01 }),
    k.body(k.path('M1.6 12.6 A2.2 2.2 0 0 1 3.8 10.4 H12.6 A1.6 1.6 0 0 1 14.2 12 V18.4 H3.2 A1.6 1.6 0 0 1 1.6 16.8 Z')),
    k.heart(7.9, 13.6, 3, 0, { plate: 'K' }),
    k.rose(k.disc(4.6, 18.8, 2.8)), k.rose(k.disc(11.4, 18.8, 2.8)),
    k.pearl(4.6, 18.8, 1.1, { plate: 'A' }), k.pearl(11.4, 18.8, 1.1, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
