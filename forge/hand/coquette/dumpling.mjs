// forge/hand/coquette/dumpling.mjs — a plump soup dumpling, its pleats twisted up into a little topknot, sitting in a gold bamboo steamer
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.gold(k.rr(4, 14.6, 20, 21, 1), { plate: 'K' }),
    k.cream(k.union(k.path('M12 5.4 C14 6.4 16.6 7 18.6 9 C21 11.4 21 14.8 19 17 H5 C3 14.8 3 11.4 5.4 9 C7.4 7 10 6.4 12 5.4 Z'), k.ellipse(12, 5, 2.4, 2))),
    k.ink('M12 7.6 V12.6 M10.6 7.4 C9.8 9.2 8.8 10.6 7.4 12 M13.4 7.4 C14.2 9.2 15.2 10.6 16.6 12 M10.8 4.8 C11.6 5.6 12.6 5.4 13 4.6', 0.7),
    k.gold(k.rr(2.4, 15, 21.6, 18.4, 1.2), { plate: 'K' }),
    k.rose(k.pill(3, 20, 21, 22.2), { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
