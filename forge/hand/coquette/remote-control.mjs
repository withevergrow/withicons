// forge/hand/coquette/remote-control.mjs — a slim blush remote with a red power button, a rose d-pad round a cream
// OK key and three pearl buttons, two rose signal arcs over its nose; replaces the bowed pill that read as a bottle.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const arc = r => k.circlePts(10.25, 7.4, r, -140, -40)
export default function render() {
  return paint([[
    k.rose(k.union(k.tube(arc(2.4), 1.3), k.tube(arc(4.9), 1.3)), { plate: 'S' }),
    k.body(k.rr(6.5, 8, 14, 22.5, 3.2)),
    k.satin(k.disc(10.25, 10.6, 1.1), { plate: 'K', ow: 0.45 }),
    k.rose(k.union(k.pill(8, 13.3, 12.5, 15.3), k.pill(9.25, 12.05, 11.25, 16.55)), { plate: 'A', ow: 0.5 }),
    k.fill(k.disc(10.25, 14.3, 0.65), 'c4', { plate: 'A' }),
    k.pearl(8.95, 18.3, 0.8, { plate: 'K' }), k.pearl(11.55, 18.3, 0.8, { plate: 'K' }), k.pearl(10.25, 20.5, 0.8, { plate: 'K' }),
  ]].flat(Infinity).filter(Boolean))
}
