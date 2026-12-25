// forge/hand/coquette/avatar-bear.mjs: a blush teddy bear: rose inner ears, cream muzzle, wine nose, a small smile and a bow
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  return [
    k.body(both(k.disc(5, 6.2, 3.2))), k.rose(both(k.disc(5.1, 6.4, 1.6)), { plate: 'K', ow: 0.35 }),
    k.body(k.ellipse(12, 12.8, 8.8, 8.3)),
    k.cream(k.ellipse(12, 16.2, 4, 3.3), { ow: 0.45 }),
    k.ink(both(k.ellipse(8, 11.8, 1.05, 1.3)), 0, { plate: 'A' }), k.fill(k.union(k.disc(8.4, 11.3, 0.4), k.disc(16.4, 11.3, 0.4)), 'shine', { plate: 'A' }),
    k.ink(k.union(k.ellipse(12, 14.9, 1.6, 1.15), k.tube('M12 15 V17 C11.5 18.1 10.3 18 9.9 17.2 M12 17 C12.5 18.1 13.7 18 14.1 17.2', 0.7)), 0), k.fill(k.ellipse(11.5, 14.5, 0.5, 0.28), 'shine', { op: 0.8 }),
    k.bow(12, 5, 0.66),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
