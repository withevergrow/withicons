// forge/hand/coquette/banana.mjs — one plump cream banana with a gold stem and tip, a soft ridge along its side and a heart fruit sticker
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.poly([[16.5, 1.7], [19.1, 1.5], [19.9, 6.4], [16.9, 6.6]], 0.5), { plate: 'K' }),
    k.gold(k.disc(2.9, 16.6, 1.5), { plate: 'K' }),
    k.cream(k.path('M16.9 5.4 C17.8 4.6 19.2 4.6 19.9 5.4 C22.9 9.4 22.4 15.4 18 18.9 C13.4 22.4 6.4 22 3 18.2 C2.2 17.2 2.4 15.6 3.6 15.2 C9 14.8 14.6 12.4 16.9 5.4 Z')),
    k.ink('M18.7 8 C18.8 13 13.6 17.4 6 17.7', 0.75),
    k.heart(17.4, 15.9, 3, 28, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
