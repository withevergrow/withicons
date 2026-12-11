// forge/hand/coquette/signal-zero.mjs — four ascending empty cream bars (no signal) in the signal family's pill shape, with a small ribbon-red x badge in the free corner; replaces three tiny dots under a bow.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.cream(k.union(k.pill(3.4, 16, 6.2, 20.6), k.pill(8.2, 12.4, 11, 20.6), k.pill(13, 8.8, 15.8, 20.6), k.pill(17.8, 3.4, 20.6, 20.6)), { ow: 0.55 }),
    k.satin(k.disc(5.6, 6.2, 3), { plate: 'S' }),
    k.fill(k.tube('M4.3 4.9 L6.9 7.5 M6.9 4.9 L4.3 7.5', 0.8), 'edge', { plate: 'S' }),
  ]].flat(Infinity).filter(Boolean))
}
