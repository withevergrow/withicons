// forge/hand/coquette/oven.mjs — a wide blush oven: a rose control strip with three pearl knobs and a cream clock,
// a gold bar handle and a big cream door window with a little heart cake on the rack, on two rose feet; replaces a drawing whose red-blob
// window, heavy knobs and bow read as a washing machine.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const b = k.rr(2.5, 3.5, 21.5, 19.6, 2.4)
  return paint([[
    k.rose(k.union(k.rr(4.6, 18.4, 7.6, 21.4, 0.9), k.rr(16.4, 18.4, 19.4, 21.4, 0.9)), { plate: 'K', ow: 0.45 }),
    k.body(b),
    k.rose(k.inter(b, k.rect(0, 0, 24, 7.9)), { plate: 'K', ow: 0.5 }),
    k.pearl(5.6, 5.7, 0.95, { plate: 'K' }),
    k.pearl(8.6, 5.7, 0.95, { plate: 'K' }),
    k.pearl(11.6, 5.7, 0.95, { plate: 'K' }),
    k.cream(k.pill(14.2, 4.7, 19.4, 6.7), { plate: 'K', ow: 0.4 }),
    k.gold(k.pill(7, 9.3, 17, 10.7), { plate: 'K', ow: 0.4 }),
    k.cream(k.rr(5.2, 12, 18.8, 17.8, 1.4), { plate: 'A', ow: 0.55 }),
    k.fill(k.tube('M6.8 16.2 H17.2', 0.8), 'c2', { plate: 'A' }),
    k.heart(12, 14.4, 3.6, 0, { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
