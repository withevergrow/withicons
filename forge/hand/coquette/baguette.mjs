// forge/hand/coquette/baguette.mjs — a golden baguette with broad cream scores and a red ribbon tied round it; the old one was a pale blank capsule
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const P = (d, o) => [12 + (d + o) * 0.7071, 12 + (-d + o) * 0.7071]
// a blunt spindle: the superellipse of a real loaf
const loaf = k.poly(Array.from({ length: 96 }, (_, i) => { const t = i / 48 * Math.PI, c = Math.cos(t), s = Math.sin(t); return P(12.9 * Math.sign(c) * Math.abs(c) ** 0.78, 4 * Math.sign(s) * Math.abs(s) ** 0.78) }), 0)

export default function render() {
  return paint([
    k.gold(loaf, { plate: 'K' }),
    [-8.3, 1.2, 5, 8.8].map((d, i) => { const [x, y] = P(d, 0); return k.cream(k.ellipse(x, y, i % 3 ? 2.7 : 2.2, 1.1, 5), { ow: 0.4 }) }),
    k.satin(k.inter(loaf, k.seg(...P(-3.8, -6), ...P(-3.8, 6), 2)), { plate: 'deco', ow: 0.42 }),
    k.bow(...P(-3.8, 0), 0.72, -12),
  ].flat(Infinity).filter(Boolean))
}
