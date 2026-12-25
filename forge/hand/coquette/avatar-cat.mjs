// forge/hand/coquette/avatar-cat.mjs: a blush cat: rose inner ears, bright eyes, a heart nose, fine whiskers and a bow between the ears
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  return [
    k.body(k.union(k.ellipse(12, 13.6, 8.8, 7.6), k.poly([[3.6, 12.4], [4.2, 3], [11, 7.4]], 0.9), k.poly([[20.4, 12.4], [19.8, 3], [13, 7.4]], 0.9))),
    k.rose(k.union(k.poly([[5.3, 9], [5.5, 5.4], [8.4, 7.5]], 0.3), k.poly([[18.7, 9], [18.5, 5.4], [15.6, 7.5]], 0.3)), { plate: 'K', ow: 0.35 }),
    k.cream(k.union(k.ellipse(10.3, 17, 2.3, 1.9), k.ellipse(13.7, 17, 2.3, 1.9)), { ow: 0 }),
    k.ink(both(k.ellipse(8.4, 12.8, 1.15, 1.45)), 0, { plate: 'A' }), k.fill(k.union(k.disc(8.8, 12.3, 0.45), k.disc(16, 12.3, 0.45)), 'shine', { plate: 'A' }),
    k.ink(k.union(k.tube('M12 16 V17 C11.6 18.2 9.8 18.2 9.4 17.2 M12 17 C12.4 18.2 14.2 18.2 14.6 17.2', 0.75), both(k.union(k.tube('M1.8 14 L6 14.8', 0.65), k.tube('M2 17.6 L6 16.8', 0.65)))), 0),
    k.heart(12, 15.4, 2.6, 0, { plate: 'K' }),
    k.bow(12, 6.4, 0.66),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
