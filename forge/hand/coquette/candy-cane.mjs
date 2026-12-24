// forge/hand/coquette/candy-cane.mjs: a fat cream cane wound with ribbon-red stripes, a bow at its neck
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)]

const parts = () => {
  const c = k.tube('M7.6 19.4 V8.4 A4.7 4.7 0 0 1 17 8.4 V9.6', 4.8), I = k.inset(c, 0.6)
  const arc = a => k.tube([polar(12.3, 8.4, 1.6, a + 18), polar(12.3, 8.4, 7.6, a - 10)], 1.9)
  return [
    k.cream(c), k.fill(k.inter(I, k.union(k.seg(4, 21.2, 11, 18.4, 1.9), k.seg(4, 17.4, 11, 14.6, 1.9), k.seg(4, 13.6, 11, 10.8, 1.9), k.seg(4, 9.8, 10, 7.4, 1.9), arc(-128), arc(-80), arc(-32))), 'c3', { plate: 'A' }),
    k.fill(k.tube('M6.3 19 V8.6 A6 6 0 0 1 10 3.4', 0.6), 'shine', { op: 0.75 }),
    k.bow(8.2, 14.6, 0.76, -8),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
