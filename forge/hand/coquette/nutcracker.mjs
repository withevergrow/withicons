// forge/hand/coquette/nutcracker.mjs — the toy soldier as a bust: tall gold-trimmed hat, cream beard, big moustache and square teeth, epaulettes
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const both = f => k.union(f, k.mirrorX(f, 12))

export default function render() {
  return paint([
    k.satin(k.path('M3.6 22 C3.6 18.4 5.6 16.8 8.6 16.4 H15.4 C18.4 16.8 20.4 18.4 20.4 22 Z'), { plate: 'K' }),
    k.gold(both(k.pill(2.4, 16.8, 7, 19.4)), { plate: 'K' }),
    k.gold(k.union(k.disc(12, 20.8, 0.7)), { plate: 'K', ow: 0.3 }),
    k.cream(k.rr(5.8, 8, 18.2, 17, 2.6)),
    k.body(k.rr(7.8, 7.4, 16.2, 13.6, 1.6), { ow: 0.45 }),
    k.cream(k.path('M8.2 13.4 H15.8 V15.4 C15.8 18 14 19.4 12 19.8 C10 19.4 8.2 18 8.2 15.4 Z'), { ow: 0.5 }),
    k.fill(k.rr(9.6, 13.9, 14.4, 15.7, 0.3), 'shine'),
    k.ink('M9.6 13.9 H14.4 V15.7 H9.6 Z M11.2 13.9 V15.7 M12.8 13.9 V15.7', 0.4),
    k.ink(both(k.ellipse(9.9, 10, 0.55, 0.75)), 0),
    k.ink(k.path('M12 11.9 C10.8 11 9 11.4 7.4 13 C9 13.9 11 13.8 12 12.9 C13 13.8 15 13.9 16.6 13 C15 11.4 13.2 11 12 11.9 Z'), 0),
    k.rose(k.rr(6.8, 1.8, 17.2, 7.6, [2.6, 2.6, 0.4, 0.4]), { plate: 'K' }),
    k.gold(k.rr(6, 6.2, 18, 8.4, 1), { plate: 'K' }),
    k.heart(12, 4.3, 3.2, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
