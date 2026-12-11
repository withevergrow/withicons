// forge/hand/coquette/whistle.mjs — a referee whistle: a blush round barrel with a cream chamber holding a ribbon-red ball, a long rectangular mouthpiece with a rose tip and an ink air hole, and a gold lanyard ring tied with a small bow; replaces a round body with no mouthpiece that read as a key or a pan.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const BODY = 'M9 8.2 H20.2 A1.2 1.2 0 0 1 21.4 9.4 V10.8 A1.2 1.2 0 0 1 20.2 12 H14.6 A6 6 0 1 1 9 8.2 Z'

export default function render() {
  return paint([[
    k.wire('M6.6 9.2 L5.4 7.2', 1, { plate: 'A' }),
    k.gold(k.ring(4.4, 5.4, 1.9, 1.1), { plate: 'A', ow: 0.4 }),
    k.body(k.path(BODY)),
    k.rose(k.rr(18.4, 8.2, 21.4, 12, 1.2), { plate: 'K' }),
    k.fill(k.rr(12.4, 8.9, 15, 10.3, 0.5), 'ink'),
    k.cream(k.disc(9, 14, 3.1), { ow: 0.45 }),
    k.satin(k.disc(9.7, 14.6, 1.5), { plate: 'K', ow: 0.4 }),
    k.bow(4.4, 3.2, 0.42, -15, { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
