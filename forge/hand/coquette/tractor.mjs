// forge/hand/coquette/tractor.mjs — a farm tractor facing right: a blush cab with a cream window under a rose roof, a long blush hood with a gold exhaust pipe tied with a little bow, a big rose rear wheel and a small front wheel with cream hubs; replaces a lump that read as a hair dryer.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const wheel = (x, y, r) => [k.rose(k.disc(x, y, r), { plate: 'K' }), k.cream(k.disc(x, y, r * 0.48), { ow: 0.4 }), k.fill(k.disc(x, y, r * 0.16), 'accent')]
export default function render() {
  return paint([[
    k.gold(k.pill(16.2, 5.2, 17.6, 11), { plate: 'K', ow: 0.4 }),
    k.body(k.union(k.rr(4.6, 4.8, 11.4, 15, 1), k.rr(9.6, 9.8, 21, 16.4, 1.4))),
    k.cream(k.rr(6.2, 6.4, 10, 10.6, 0.6), { ow: 0.4 }),
    k.rose(k.pill(3.8, 3.2, 12.2, 5.2), { plate: 'K', ow: 0.45 }),
    k.ink('M13 12.2 H18.6 M13 14 H18.6', 0.5),
    wheel(7.8, 16.6, 4.6),
    wheel(18.4, 18.8, 2.6),
    k.bow(16.9, 6.6, 0.4, 15),
  ]].flat(Infinity).filter(Boolean))
}
