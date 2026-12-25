// forge/hand/coquette/avatar-panda.mjs: a cream panda: rose ears and tilted eye patches, bright eyes, a heart nose and a bow
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  return [
    k.rose(both(k.disc(5, 6, 3)), { plate: 'K' }), k.satin(both(k.disc(5.1, 6.2, 1.3)), { plate: 'K', ow: 0.35 }),
    k.cream(k.ellipse(12, 12.8, 9, 8.3)),
    k.rose(k.union(k.ellipse(8.1, 12.4, 2.4, 3, 28), k.ellipse(15.9, 12.4, 2.4, 3, -28)), { plate: 'K', ow: 0.45 }),
    k.ink(both(k.ellipse(8.5, 12.2, 1.1, 1.3)), 0, { plate: 'A' }), k.fill(k.union(k.disc(8.9, 11.7, 0.42), k.disc(15.9, 11.7, 0.42)), 'shine', { plate: 'A' }),
    k.ink('M12 16 V17.2 C11.4 18.4 10 18.2 9.6 17.4 M12 17.2 C12.6 18.4 14 18.2 14.4 17.4', 0.75),
    k.heart(12, 15.6, 2.8, 0, { plate: 'K' }),
    k.bow(12, 5, 0.66),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
