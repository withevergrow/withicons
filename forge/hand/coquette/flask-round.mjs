// forge/hand/coquette/flask-round.mjs — a round-bottomed flask of clear cream glass, half full of rose potion with pearl bubbles
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const b = k.union(k.disc(12, 14.4, 7.8), k.rect(9.3, 3.6, 14.7, 10))
  return paint([
    k.cream(b),
    k.rose(k.inter(k.inset(k.disc(12, 14.4, 7.8), 1.3), k.path('M0 13.6 C4 12.2 8 12.2 12 13.6 C16 15 20 15 24 13.6 V24 H0 Z')), { ow: 0.5 }),
    k.pearl(9.4, 17, 1.15, { plate: 'A' }), k.pearl(13.2, 18.6, 0.85, { plate: 'A' }), k.pearl(14.6, 16.6, 0.7, { plate: 'A' }),
    k.gold(k.pill(7.9, 1.9, 16.1, 4.5), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
