// forge/hand/coquette/rakhi.mjs — a rakhi: one round blush flower ornament with a red jewel and a pearl centre on a
// rose thread whose two short tails end in pearl tassels; replaces a tangled diamond with cords going every way.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const petals = k.union(k.disc(12, 12, 4.4), Array.from({ length: 8 }, (_, i) => {
    const a = (i * 45 - 90) * Math.PI / 180
    return k.disc(12 + 4.9 * Math.cos(a), 12 + 4.9 * Math.sin(a), 2)
  }))
  return paint([[
    k.rose(k.union(k.tube('M2 14.6 Q4.4 11.4 7.5 12', 1.5), k.tube('M22 14.6 Q19.6 11.4 16.5 12', 1.5)), { plate: 'K', ow: 0.4 }),
    k.pearl(2.3, 15.4, 1.1, { plate: 'K' }),
    k.pearl(21.7, 15.4, 1.1, { plate: 'K' }),
    k.body(petals),
    k.satin(k.disc(12, 12, 3), { plate: 'S', ow: 0.45 }),
    k.pearl(12, 12, 1.2, { plate: 'S' }),
  ]].flat(Infinity).filter(Boolean))
}
