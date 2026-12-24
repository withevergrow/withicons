// forge/hand/coquette/avatar-unicorn.mjs — a unicorn bust in profile: cream head, gold horn, scalloped rose mane with a bow and one clear lashed eye; the old one had two dots for an eye
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.union(k.disc(15.4, 5.9, 2.7), k.disc(18.4, 9.2, 2.9), k.disc(19.4, 13.4, 2.8), k.disc(19.1, 17.6, 2.7), k.rr(13, 6, 18.4, 21.4, 1), k.disc(18.4, 20.2, 1.5)), { plate: 'K' }),
    k.gold(k.poly([[5.4, 0.4], [11.9, 5.4], [8.7, 7.8]], 0.35), { ow: 0.5 }),
    k.ink('M8 5 L9.4 3.7', 0.6, { plate: 'A' }),
    k.cream(k.path('M10.6 4.9 C14.6 4.4 17.6 7.6 17.8 12.4 C17.9 15.8 17.4 18.6 17.8 21.6 H9.2 C9.8 19.2 9.8 17.8 8.8 16.7 C7.4 17.3 5.8 17.8 4.3 17 C2.4 16 1.8 14 2.8 12.6 C4.2 10.8 6 10.2 7 8.4 C7.8 6.8 8.6 5.2 10.6 4.9 Z')),
    k.cream(k.poly([[11.2, 6.6], [14, 1.4], [15.4, 7.4]], 0.5), { ow: 0.5 }),
    k.rose(k.union(k.disc(13.6, 6.6, 1.9), k.disc(15.8, 9, 2), k.disc(16.6, 12.2, 1.9)), { plate: 'K' }),
    k.fill(k.disc(9.4, 10.8, 1.1), 'ink'), k.fill(k.disc(9.1, 10.4, 0.38), 'edge'),
    k.ink('M9.7 9.7 L10.4 8.4 M10.3 10.2 L11.6 9.2', 0.55),
    k.fill(k.disc(4.6, 13.7, 0.5), 'ink'),
    k.ink('M4.4 15.6 Q5.6 16 6.6 15.2', 0.6),
    k.bow(17.4, 6.4, 0.6, 24),
  ].flat(Infinity).filter(Boolean))
}
