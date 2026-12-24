// forge/hand/coquette/guitar.mjs — an acoustic guitar with strings, gold bridge, waisted body and pearl pegs; the old one had no strings or frets
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// round the inner corners where joined shapes meet
const soft = (f, r = 0.8) => k.inset(k.grow(f, r), r)

const P = (d, o = 0) => [11.4 - (d - o) * 0.7071, 12.6 + (d + o) * 0.7071]
const quad = (d0, d1, w) => k.poly([P(d0, -w), P(d1, -w), P(d1, w), P(d0, w)], 0.5)

export default function render() {
  return paint([
    [-11.6, -13.6].flatMap(d => [-2.3, 2.3].map(o => k.pearl(...P(d, o), 0.8, { plate: 'K' }))),
    k.rose(quad(-14.8, -10.4, 1.9), { plate: 'K' }),
    k.gold(quad(-11, 1, 1.2), { plate: 'K' }),
    k.body(soft(k.union(k.disc(...P(7), 5), k.disc(...P(0.8), 4)), 0.8)),
    k.satin(k.disc(...P(2.8), 1.75), { plate: 'A', ow: 0.45 }),
    k.gold(k.seg(...P(8.4, -2.1), ...P(8.4, 2.1), 1.5), { plate: 'K', ow: 0.38 }),
    k.ink(k.union(k.tube([P(8.2, -0.5), P(-2.8, -0.5)], 0.34), k.tube([P(8.2, 0.5), P(-2.8, 0.5)], 0.34)), 0),
  ].flat(Infinity).filter(Boolean))
}
