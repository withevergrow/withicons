// forge/hand/coquette/popcorn.mjs: a striped carton heaped with puffed cream kernels
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const tub = k.poly([[4.2, 10.6], [19.8, 10.6], [17.6, 21.6], [6.4, 21.6]], 0.9), I = k.inset(tub, 0.6)
  const puff = (x, y, r) => k.cream(k.union(k.disc(x - r * 0.45, y + r * 0.1, r * 0.72), k.disc(x + r * 0.5, y + r * 0.2, r * 0.68), k.disc(x + r * 0.05, y - r * 0.45, r * 0.7)), { plate: 'A', ow: 0.5 })
  return [
    puff(12, 4.4, 3.2), puff(7.6, 7, 3.2), puff(16.4, 7, 3.2), puff(6, 10, 2.6), puff(18, 10, 2.6), puff(12, 9, 3.3),
    k.fill(k.union(k.disc(12.4, 8.6, 0.65), k.disc(7.8, 6.6, 0.6), k.disc(16.6, 6.6, 0.6)), 'accent', { plate: 'A' }),
    k.cream(tub), k.fill(k.inter(I, k.union(k.poly([[6.2, 10], [8.6, 10], [9.4, 22.4], [7.8, 22.4]], 0), k.poly([[10.8, 10], [13.2, 10], [12.9, 22.4], [11.1, 22.4]], 0), k.poly([[15.4, 10], [17.8, 10], [16.2, 22.4], [14.6, 22.4]], 0))), 'c3'),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
