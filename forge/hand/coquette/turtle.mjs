// forge/hand/coquette/turtle.mjs — a rose domed shell with blush plates on a rim, a smiling head and stubby feet
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const dome = k.path('M2.8 16 A7.6 8.4 0 0 1 18 16 Z')

export default function render() {
  return paint([
    k.body(k.union(k.rr(4, 15, 8, 20.8, 1.7), k.rr(12.6, 15, 16.6, 20.8, 1.7), k.poly([[1, 17.6], [4, 14.6], [4, 17.6]], 0.3))),
    k.body(k.union(k.tube('M16 16 C18.6 15.6 19.4 14 19.4 11', 3.4), k.ellipse(19.8, 9.6, 2.9, 2.8))),
    k.rose(dome, { plate: 'K' }),
    k.body(k.poly([[8.2, 9.6], [12.6, 9.6], [14.4, 12.4], [12.6, 15], [8.2, 15], [6.4, 12.4]], 0.5), { ow: 0.55 }),
    k.ink('M8.4 9.8 L7.2 8.2 M12.4 9.8 L13.6 8.2 M6.6 12.4 H3.8 M14.2 12.4 H17', 0.8),
    k.rose(k.pill(1.8, 14.6, 19, 17.2), { plate: 'K' }),
    k.ink(k.union(k.disc(20.4, 9, 0.75), k.tube('M20 11 C20.6 11.3 21.2 11.2 21.6 10.8', 0.6)), 0, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
