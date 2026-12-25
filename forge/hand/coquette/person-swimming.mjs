// forge/hand/coquette/person-swimming.mjs — front crawl: a swimmer in a red cap reaching over two satin waves
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const hd = k.disc(16.6, 11.8, 2.8)
  return paint([
    k.body(k.tube('M2.8 15.8 L11 11.8', 3.6)),
    k.body(hd),
    k.satin(k.inter(hd, k.side(16.6, 11.5, 20)), { plate: 'K' }),
    k.body(k.tube('M10.6 11.6 L13 5 Q13.4 4 14.4 4.4 L21 8.4', 2.9)),
    k.rose(k.tube('M2.2 17.6 Q4.6 15 7 17.2 Q9.4 19.4 12 17.2 Q14.6 15 17 17.2 Q19.4 19.4 21.8 17', 2.5)),
    k.cream(k.tube('M4.4 21.2 Q6.6 19.2 8.6 20.9 Q10.6 22.6 12.8 20.9 Q15 19.2 17 20.9 Q18.4 22 19.8 21.2', 2)),
  ].flat(Infinity).filter(Boolean))
}
