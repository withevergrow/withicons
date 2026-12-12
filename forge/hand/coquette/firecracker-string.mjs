// forge/hand/coquette/firecracker-string.mjs — three plump ribbon-red crackers with cream bands hanging from a sagging
// gold string whose end curls up into a gold fuse spark; fewer, thicker parts than the generated string of thin tubes.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const cracker = (x, y0, y1) => [
  k.satin(k.rr(x - 2.1, y0, x + 2.1, y1, 1.2), { plate: 'K' }),
  k.fill(k.rect(x - 1.5, (y0 + y1) / 2 - 0.7, x + 1.5, (y0 + y1) / 2 + 0.7), 'c4'),
]
export default function render() {
  return paint([[
    k.wire('M2.6 6.2 Q10.5 10.6 18.4 6.4 Q19.6 5.6 19.4 4.4', 1.1, { plate: 'K' }),
    cracker(6, 7.6, 17.4),
    cracker(11.4, 8.4, 20.2),
    cracker(16.6, 7.6, 16.6),
    k.sparkle(20.2, 3.2, 2.6, { plate: 'S' }),
  ]].flat(Infinity).filter(Boolean))
}
