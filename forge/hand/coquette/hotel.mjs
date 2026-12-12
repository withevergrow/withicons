// forge/hand/coquette/hotel.mjs — a blush hotel facade under a rose cornice with lace trim, a ribbon-red 'H' badge,
// a grid of cream windows and a red arched entrance; replaces a framed bed that read as a picture.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const win = (x, y) => k.rr(x, y, x + 2.6, y + 2.6, 0.5)
export default function render() {
  return paint([[
    k.lace('M4.4 5.6 H19.6', 0.62, { eyelets: false }),
    k.body(k.rr(4, 4.6, 20, 21.6, [0.6, 0.6, 1, 1])),
    k.rose(k.pill(2.6, 2.6, 21.4, 5.4), { plate: 'K', ow: 0.5 }),
    k.cream(k.union(win(5.8, 7.4), win(15.6, 7.4), win(5.8, 12), win(10.7, 12), win(15.6, 12), win(5.8, 16.6), win(15.6, 16.6)), { ow: 0.4 }),
    k.satin(k.disc(12, 8.7, 2.3), { plate: 'K', ow: 0.4 }),
    k.fill(k.tube('M11 7.5 V9.9 M13 7.5 V9.9 M11 8.7 H13', 0.6), 'edge'),
    k.satin(k.arch(9.9, 16.2, 14.1, 21.6), { plate: 'A', ow: 0.5 }),
  ]].flat(Infinity).filter(Boolean))
}
