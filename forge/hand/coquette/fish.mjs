// forge/hand/coquette/fish.mjs — a plump fish with flowing rose fins, scale marks and a bow at the tail
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union(k.path('M8 12 C6 10.4 4.8 7.4 1.8 6.2 C2.6 8.6 2.9 10.4 2.7 12 C2.9 13.6 2.6 15.4 1.8 17.8 C4.8 16.6 6 13.6 8 12 Z'), k.path('M9.6 8.4 C10 4.8 12.8 2.8 16.8 3 C16 4.6 16.2 6 17.2 7.4 Z'), k.path('M11.6 16.4 C11.6 18.8 13 20.8 15.8 21 C15.2 19.6 15.4 18.4 16.2 17 Z')), { plate: 'K' }),
    k.body(k.path('M5.6 12 C7.8 7.4 11.2 5.4 14.6 5.4 C18.6 5.4 21.4 8.4 22.4 12 C21.4 15.6 18.6 18.6 14.6 18.6 C11.2 18.6 7.8 16.6 5.6 12 Z')),
    k.ink('M16 8.4 C17.2 10.6 17.2 13.4 16 15.6', 0.85, { plate: 'A' }),
    k.fill(k.tube('M12.6 8.6 C13.6 9.4 13.6 10.6 12.6 11.4 M12.6 12.6 C13.6 13.4 13.6 14.6 12.6 15.4 M9.8 10.6 C10.8 11.4 10.8 12.6 9.8 13.4', 0.95), 'c2'),
    k.ink(k.disc(19.2, 10.8, 1.1), 0, { plate: 'A' }), k.fill(k.disc(19.5, 10.4, 0.36), 'edge', { plate: 'A' }),
    k.bow(6, 11.9, 0.52, -90),
  ].flat(Infinity).filter(Boolean))
}
