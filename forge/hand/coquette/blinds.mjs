// forge/hand/coquette/blinds.mjs — window blinds: a rose top rail with a small bow, five even blush slats on two ink ladder cords, and a side pull cord ending in a pearl; replaces slats that read as a shelf or a table.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const SL = [7.2, 9.9, 12.6, 15.3, 18]
export default function render() {
  return paint([[
    k.ink('M7 5 V19 M15.6 5 V19', 0.45, { plate: 'A' }),
    SL.map(y => k.body(k.pill(3.6, y, 19, y + 1.9), { plate: 'A', ow: 0.45 })),
    k.wire('M20.6 5 V17.6', 0.75, { plate: 'K' }),
    k.pearl(20.6, 18.8, 1.2, { plate: 'K' }),
    k.rose(k.rr(2.4, 2.6, 21.6, 5.4, 1.2), { plate: 'K' }),
    k.bow(12, 4, 0.48, 0),
  ]].flat(Infinity).filter(Boolean))
}
