// forge/hand/coquette/shoe.mjs — a low sneaker facing right: a blush upper with a rose ankle collar, a cream toe cap, cream laces on the instep, a separate rose sole band, and a small bow at the heel; replaces a flat sneaker whose sole merged with the upper.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const UP = 'M3 17 V10.6 C3 9.6 3.7 8.8 4.7 8.8 H8 C8.8 8.8 9.3 9.3 9.7 10 C10.6 11.4 12 12.2 14 12.6 L18.2 13.4 C20.3 13.8 21.6 15.2 21.6 17 Z'
export default function render() {
  return paint([[
    k.body(k.path(UP)),
    k.cream(k.inter(k.path(UP), k.rect(17.4, 0, 24, 24)), { ow: 0.45 }),
    k.rose(k.pill(2.6, 7.8, 10, 10), { plate: 'K', ow: 0.45 }),
    k.cream(k.union(k.seg(10.6, 11.8, 11.6, 10.4, 0.9), k.seg(12.4, 12.8, 13.2, 11.4, 0.9), k.seg(14.2, 13.4, 14.8, 12, 0.9)), { plate: 'A', ow: 0.35 }),
    k.rose(k.rr(2.2, 16.6, 22.4, 20.4, [0.8, 1.4, 1.8, 1.4]), { plate: 'K' }),
    k.bow(3.4, 12.6, 0.42, -10),
  ]].flat(Infinity).filter(Boolean))
}
