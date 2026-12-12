// forge/hand/coquette/shapes.mjs — a rounded blush triangle on top with a rose square and a ribbon-red circle below it,
// all the same size in a tidy triangle, and one small bow on the square's corner; replaces a scattered, cluttered trio.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.body(k.poly([[12, 1.8], [17.4, 10.8], [6.6, 10.8]], 1.2), { plate: 'A' }),
    k.rose(k.rr(2.8, 12.8, 11.2, 21.2, 1.8), { plate: 'K' }),
    k.satin(k.disc(17, 17, 4.3), { plate: 'A' }),
    k.bow(4.2, 13.6, 0.5, -20),
  ]].flat(Infinity).filter(Boolean))
}
