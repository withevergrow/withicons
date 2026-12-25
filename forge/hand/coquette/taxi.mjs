// forge/hand/coquette/taxi.mjs: a taxi from the side: gold roof sign, cream windows, a checker band
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const row = (y, x0) => Array.from({ length: 5 }, (_, i) => k.rect(x0 + i * 2.4, y, x0 + i * 2.4 + 1.2, y + 1.2))
  return [
    k.gold(k.rr(9, 2.6, 15, 6.4, 1), { plate: 'A' }), k.ink('M10.8 4.5 H13.2', 0.9, { plate: 'A' }),
    k.body(k.path('M4 11.6 L6.9 6.9 Q7.5 5.8 8.8 5.8 H15 Q16.2 5.8 16.9 6.8 L20 11.6 Z')),
    k.cream(k.poly([[8.6, 7.2], [11.5, 7.2], [11.5, 11.6], [6, 11.6]], 0.5), { ow: 0.45 }), k.cream(k.poly([[12.7, 7.2], [15.4, 7.2], [18.2, 11.6], [12.7, 11.6]], 0.5), { ow: 0.45 }),
    k.body(k.rr(1.6, 10.4, 22.4, 17.8, [2.4, 3, 1.8, 1.8])),
    k.fill(k.union(row(12.3, 6.1), row(13.5, 7.3)), 'ink'),
    k.gold(k.rr(20.2, 12, 22.4, 14.2, 0.8), { plate: 'K', ow: 0.4 }), k.satin(k.rr(1.6, 12, 3.4, 14.2, 0.7), { plate: 'K', ow: 0.4 }),
    k.rose(k.disc(6.6, 17.8, 3.1)), k.cream(k.disc(6.6, 17.8, 1.35), { plate: 'A', ow: 0.4 }),
    k.rose(k.disc(17.4, 17.8, 3.1)), k.cream(k.disc(17.4, 17.8, 1.35), { plate: 'A', ow: 0.4 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
