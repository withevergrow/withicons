// forge/hand/coquette/candy-bucket.mjs: a trick-or-treat pumpkin pail brimming with a lollipop, a wrapped sweet and candy corn
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const pail = k.path('M3.2 11.4 H20.8 C21.8 17 19 22 15.4 22 H8.6 C5 22 2.2 17 3.2 11.4 Z')
  return [
    k.gold(k.tube('M3.8 11.4 C3.4 -0.6 20.6 -0.6 20.2 11.4', 1.5), { plate: 'K' }),
    k.cream(k.seg(15.2, 6, 14.4, 12, 1.1), { plate: 'A', ow: 0.35 }), k.satin(k.disc(15.4, 6.6, 2.9)), k.fill(k.tube('M15.4 6.7 A0.8 0.8 0 0 1 16.6 7.2 A1.6 1.6 0 0 1 13.8 7.2 A2 2 0 0 1 16.4 4.9', 0.6), 'edge', { plate: 'A' }),
    k.gold(k.poly([[8.2, 4], [11.4, 11.6], [5.2, 11.6]], 1.1)), k.fill(k.poly([[8.2, 4.8], [9.1, 7], [7.3, 7]], 0.2), 'edge', { plate: 'A' }),
    k.rose(pail, { plate: 'K' }), k.ink(k.inter(k.inset(pail, 0.5), k.union(k.tube('M7.6 13 C6.6 15.6 6.8 18.6 8.6 21.4', 0.6), k.tube('M16.4 13 C17.4 15.6 17.2 18.6 15.4 21.4', 0.6))), 0),
    k.ink(k.union(k.poly([[9, 14.2], [10.4, 16.4], [7.6, 16.4]], 0.15), k.poly([[15, 14.2], [16.4, 16.4], [13.6, 16.4]], 0.15), k.path('M7.8 17.6 L9.6 18.2 L10.6 17.6 L12 18.4 L13.4 17.6 L14.4 18.2 L16.2 17.6 C15.4 19.8 14 20.6 12 20.6 C10 20.6 8.6 19.8 7.8 17.6 Z')), 0),
    k.body(k.pill(2, 10.2, 22, 13)),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
