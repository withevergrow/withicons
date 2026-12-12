// forge/hand/coquette/chart-waterfall.mjs — a waterfall: a blush start bar, a ribbon-red rise, a gold fall and a blush total
// on a rose baseline, joined by fine wine connector ticks, with one gold twinkle in the free top-left corner.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const r = [1.2, 1.2, 1.2, 1.2], top = [1.2, 1.2, 0, 0]
  return paint([
    k.ink('M6 12.3 H8 M11 5.7 H13 M16 10.3 H18', 0.65),
    k.body(k.rr(2.6, 12, 6.4, 19.6, top)),
    k.satin(k.rr(7.6, 5.4, 11.4, 12, r), { plate: 'A', ow: 0.5 }),
    k.gold(k.rr(12.6, 5.4, 16.4, 10, r), { plate: 'A', ow: 0.5 }),
    k.body(k.rr(17.6, 10, 21.4, 19.6, top)),
    k.rose(k.tube('M2.2 20.4 H21.8', 1.8), { plate: 'K' }),
    k.sparkle(4.5, 5.6, 1.7),
  ].flat(Infinity).filter(Boolean))
}
