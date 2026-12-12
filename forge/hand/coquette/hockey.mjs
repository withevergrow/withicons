// forge/hand/coquette/hockey.mjs — a chunky blush hockey stick (rose grip tape, a broad curved blade) laid on a short rose ice line beside a ribbon-red puck; replaces a thin bent fragment that read as a boot.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const stick = k.union(k.seg(18.2, 2.8, 9.6, 16.4, 2.3), k.poly([[8.4, 14.6], [11.2, 16.4], [10, 19.8], [3.4, 19.8], [2.6, 18.6], [2.8, 16.6], [4, 16.2]], 1))
  return paint([[
    k.fill(k.tube('M2.6 21.6 H21.4', 0.9), 'c2'),
    k.body(stick),
    k.rose(k.seg(18.2, 2.8, 16, 6.3, 2.7), { plate: 'K', ow: 0.45 }),
    k.ink('M4.4 18.1 H8.8', 0.6),
    k.satin(k.union(k.ellipse(17.2, 19.2, 3.6, 1.4), k.rect(13.6, 17.4, 20.8, 19.2)), { plate: 'A' }),
    k.rose(k.ellipse(17.2, 17.4, 3.6, 1.4), { plate: 'A', ow: 0.45 }),
    k.sparkle(5.4, 6, 1.9),
  ]].flat(Infinity).filter(Boolean))
}
