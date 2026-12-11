// forge/hand/coquette/pinata.mjs — a chunky blush donkey pinata wrapped in ribbon-red, gold and rose fringe bands, hanging on a gold rope tied with a small bow; replaces a spindly donkey that read as an animal or sawhorse.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const sil = k.union(k.rr(3.4, 9.6, 15.6, 16, 1.8), k.rr(12, 5.4, 16.6, 12, 1.4), k.rr(12, 4.6, 20.6, 9, [1.6, 2, 2, 1.6]),
    k.rr(4.6, 14, 7.6, 20.8, 0.9), k.rr(11.4, 14, 14.4, 20.8, 0.9))
  const inn = k.inset(sil, 0.6)
  const band = (y0, y1) => k.inter(k.rect(0, y0, 24, y1), inn)
  const fringe = (y, x0 = 3.8, x1 = 21) => { let d = ''; for (let x = x0; x < x1; x += 1.3) d += 'M' + x.toFixed(2) + ' ' + y + ' v0.9 '; return k.inter(k.tube(d, 0.5), inn) }
  return paint([[
    k.wire('M9 1.2 V9.8', 0.9, { plate: 'A' }),
    k.rose(k.union(k.pill(12.8, 1.8, 14.3, 5.6), k.pill(15.3, 1.8, 16.8, 5.6)), { plate: 'K', ow: 0.4 }),
    k.satin(k.tube('M3.6 11 Q2.2 12.6 2.4 15', 1.4), { plate: 'K', ow: 0.4 }),
    k.body(sil),
    k.fill(band(10.8, 12.2), 'c3'),
    k.fill(fringe(12.2), 'c3'),
    k.fill(band(13.2, 14.5), 'accent'),
    k.fill(fringe(14.5), 'accent'),
    k.fill(band(6.2, 7.4), 'c3'),
    k.fill(fringe(7.4, 12.6), 'c3'),
    k.fill(k.disc(18.6, 6.2, 0.5), 'ink'),
    k.bow(9, 9.6, 0.45, 0, { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
