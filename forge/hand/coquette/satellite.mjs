// forge/hand/coquette/satellite.mjs — a symmetric satellite: a blush body with two flat cream solar wings ruled into
// cells on gold struts and a small rose dish on top; replaces the diagonal tangle of panels and body.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const wing = x0 => k.rr(x0, 8.6, x0 + 6.4, 15.4, 0.8)
  const grid = x0 => k.ink(`M${x0 + 3.2} 8.9 V15.1 M${x0 + 0.3} 12 H${x0 + 6.1}`, 0.6)
  return paint([[
    k.wire('M7.4 12 H16.6', 1.3, { plate: 'K' }),
    k.cream(wing(1.2), { ow: 0.55 }), grid(1.2),
    k.cream(wing(16.4), { ow: 0.55 }), grid(16.4),
    k.ink('M12 9 V6.6', 1.1),
    k.rose(k.path('M8.8 3.6 H15.2 A3.2 3.2 0 0 1 8.8 3.6 Z'), { plate: 'S', ow: 0.5 }),
    k.body(k.rr(9, 8.8, 15, 15.2, 1.6)),
    k.satin(k.disc(12, 12, 1.15), { plate: 'K', ow: 0.4 }),
    k.wire('M12 15.2 V18.2', 1.1, { plate: 'K' }),
    k.gold(k.disc(12, 18.8, 1), { plate: 'K' }),
  ]].flat(Infinity).filter(Boolean))
}
