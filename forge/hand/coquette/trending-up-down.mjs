// forge/hand/coquette/trending-up-down.mjs — two satin ribbon trend lines that never cross: a blush zigzag rising to an
// arrowhead in the upper half, a ribbon-red zigzag falling to an arrowhead in the lower half, a gold twinkle top-left.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.tube('M2.8 12 L7.4 7.4 L10.6 10.6 L16.4 4.8', 2.5), k.tube('M12.2 4 H17.2 V9', 2.5))),
    k.satin(k.union(k.tube('M7.4 14.2 L12 18.8 L15.2 15.6 L20 20.4', 2.5), k.tube('M20.6 15.6 V20.8 H15.6', 2.5)), { plate: 'A' }),
    k.sparkle(4.2, 4.2, 1.6),
  ].flat(Infinity).filter(Boolean))
}
