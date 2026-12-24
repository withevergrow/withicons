// forge/hand/coquette/ship.mjs: a little cruise liner: cream decks, ribbon-red funnels with gold bands, blush hull on a rose wave
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.satin(k.poly([[8, 2.4], [10.8, 2.4], [10.8, 7], [8, 7]], 0.5), { plate: 'K' }), k.satin(k.poly([[12.6, 2.4], [15.4, 2.4], [15.4, 7], [12.6, 7]], 0.5), { plate: 'K' }),
    k.fill(k.union(k.rect(8.5, 3.8, 10.3, 4.8), k.rect(13.1, 3.8, 14.9, 4.8)), 'edge'),
    k.cream(k.rr(6.8, 6.2, 16.8, 10.6, 1)), k.cream(k.rr(4.4, 9.4, 19.2, 14, 1)),
    k.fill(k.union(k.pill(8.4, 7.4, 10.4, 8.6), k.pill(11, 7.4, 13, 8.6), k.pill(13.6, 7.4, 15.6, 8.6)), 'c2'),
    k.body(k.path('M1.8 12.6 H22.4 C22 15.4 20.6 18.2 18.4 20.6 H5.6 C3.6 18.6 2.2 15.6 1.8 12.6 Z')),
    [6.6, 10.2, 13.8, 17.4].map(x => k.pearl(x, 15.6, 0.95, { plate: 'K' })),
    k.rose(k.tube('M2 19.8 Q3.7 18.2 5.4 19.8 T8.8 19.8 T12.2 19.8 T15.6 19.8 T19 19.8 T22 19.6', 2.2)),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
