// forge/hand/coquette/tickets-plane.mjs — a blush boarding ticket with side notches and a short rose perforation, a bold ribbon-red plane silhouette flying right, and a small bow tied on the top-right corner; replaces a muddy scalloped ticket.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const ticket = k.path('M4.5 5 H19.5 A2 2 0 0 1 21.5 7 V9.6 A2.4 2.4 0 0 0 21.5 14.4 V17 A2 2 0 0 1 19.5 19 H4.5 A2 2 0 0 1 2.5 17 V14.4 A2.4 2.4 0 0 0 2.5 9.6 V7 A2 2 0 0 1 4.5 5 Z')
  const plane = k.union(k.pill(4.6, 11.1, 14.6, 12.9), k.poly([[8.6, 11.4], [11, 11.4], [8.4, 6.6], [7, 6.6]], 0.5), k.poly([[8.6, 12.6], [11, 12.6], [8.4, 17.4], [7, 17.4]], 0.5),
    k.poly([[4.8, 11.6], [6.4, 11.6], [5.4, 8.8], [4.4, 8.8]], 0.4), k.poly([[4.8, 12.4], [6.4, 12.4], [5.4, 15.2], [4.4, 15.2]], 0.4))
  return paint([[
    k.body(ticket),
    k.fill(k.union([7.6, 10.4, 13.6, 16.4].map(y => k.disc(16.8, y, 0.5))), 'c2'),
    k.satin(plane, { plate: 'S', ow: 0.45 }),
    k.bow(19.6, 5.4, 0.5, 18),
  ]].flat(Infinity).filter(Boolean))
}
