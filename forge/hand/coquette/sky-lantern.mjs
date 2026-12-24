// forge/hand/coquette/sky-lantern.mjs: an akash kandil: a faceted paper lantern with gold trims, a glowing heart and three satin tails
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.gold(k.ring(12, 2.4, 1.2, 1.1), { plate: 'K', ow: 0.35 }),
    k.satin(k.path('M10.6 15 H13.4 L13 22.4 L12 21.2 L11 22.4 Z')),
    k.rose(k.union(k.path('M7 14.4 H9.6 L8.6 21 L7.6 20 L6.3 20.8 Z'), k.path('M17 14.4 H14.4 L15.4 21 L16.4 20 L17.7 20.8 Z'))),
    k.rose(k.poly([[9, 3.6], [15, 3.6], [19.6, 7.6], [4.4, 7.6]], 0.6), { plate: 'K', detail: k.union(k.tube('M10.8 4.2 L9.2 7', 0.55), k.tube('M13.2 4.2 L14.8 7', 0.55)) }),
    k.rose(k.poly([[4.4, 12.4], [19.6, 12.4], [15.6, 16.4], [8.4, 16.4]], 0.6), { plate: 'K' }),
    k.body(k.rr(3.8, 6.8, 20.2, 13.2, 0.9), { detail: k.union(k.seg(8.4, 7.4, 8.4, 12.6, 0.6), k.seg(15.6, 7.4, 15.6, 12.6, 0.6)) }),
    k.gold(k.union(k.pill(3.2, 6, 20.8, 7.7), k.pill(3.2, 12.3, 20.8, 14)), { plate: 'K', ow: 0.4 }),
    k.heart(12, 10, 3.8, 0, { plate: 'K' }), k.fill(k.union(k.disc(6, 10, 0.75), k.disc(18, 10, 0.75)), 'c3'),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
