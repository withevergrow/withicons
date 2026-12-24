// forge/hand/coquette/ring-box.mjs: an open jewel box: cream lining, a gold ring standing in its cushion with a big faceted gem
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  return [
    k.rose(k.rr(3.8, 1.8, 20.2, 14.6, 3), { plate: 'K' }), k.cream(k.rr(5.6, 3.6, 18.4, 14.6, 1.8), { ow: 0.5 }),
    k.gold(k.ring(12, 13, 3.6, 1.6)),
    k.satin(k.poly([[8.3, 7.2], [10, 5], [14, 5], [15.7, 7.2], [12, 11]], 0.4), { ow: 0.5 }), k.fill(k.union(k.tube('M8.9 7.2 H15.1', 0.45), k.tube('M10.6 7.2 L12 10', 0.45), k.tube('M13.4 7.2 L12 10', 0.45)), 'edge', { plate: 'S' }),
    k.body(k.rr(3, 14, 21, 22, 2.4)), k.rose(k.pill(2.2, 13, 21.8, 15.8), { plate: 'K' }),
    k.gold(k.heartShape(12, 18.7, 3.4), { plate: 'K', ow: 0.45 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
