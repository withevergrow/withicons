// forge/hand/coquette/bird.mjs — a round songbird with a folded rose wing, gold beak and a crown bow
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.tube('M10.4 17.6 V21.4 H12 M14.2 17.6 V21.4 H15.8', 1.4), { plate: 'A' }),
    k.gold(k.poly([[18.6, 6], [23, 8.2], [18.6, 10]], 0.3), { plate: 'A' }),
    k.body(k.path('M1.8 8.8 L8.8 10 C10 9.4 10.4 8.4 10.8 7.2 A5 5 0 0 1 20.3 8.4 C20.7 12 20 14.6 17.8 16.8 C14.6 19.8 9.2 19.4 6.2 16.4 C4 14.2 3 11.6 1.8 8.8 Z')),
    k.rose(k.path('M6.4 12.2 C9.2 10.6 14.2 10.8 15.8 12.4 C15.2 15.8 11.6 17.4 9 16 C7.4 15.2 6.4 13.8 6.4 12.2 Z'), { plate: 'A' }),
    k.ink('M9 13.8 C10.6 14.4 12 14.2 13.2 13.4', 0.75, { plate: 'A' }),
    k.ink(k.disc(17, 7.6, 1.1), 0, { plate: 'A' }), k.fill(k.disc(17.3, 7.2, 0.36), 'edge', { plate: 'A' }),
    k.bow(13.6, 3.6, 0.55, -18),
  ].flat(Infinity).filter(Boolean))
}
