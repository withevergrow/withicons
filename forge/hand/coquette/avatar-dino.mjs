// forge/hand/coquette/avatar-dino.mjs — a chubby little dinosaur in profile with red back plates and a cream tummy, in the family's fine line; the old one had a line twice as heavy
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// round the inner corners where joined shapes meet
const soft = (f, r = 0.8) => k.inset(k.grow(f, r), r)

const spike = (x, y, a, s) => { const r = a * Math.PI / 180, c = Math.cos(r), n = Math.sin(r); return k.poly([[-1.7, 0.6], [1.7, 0.6], [0, -2.4]].map(([u, v]) => [x + (u * c - v * n) * s, y + (u * n + v * c) * s]), 0.4) }
const body = k.union(soft(k.union(k.rr(9.4, 3.4, 20.8, 10.6, 3.5), k.seg(12.6, 7, 11, 14.2, 6.6), k.ellipse(11, 14.6, 6, 5), k.path('M7.6 11 C5.4 14.2 3.6 15 1.4 14.2 C2 18.2 5.6 20 9.6 19 Z')), 0.7), k.rr(6.6, 15.4, 10.2, 21.6, 1.3), k.rr(12.2, 15.4, 15.8, 21.6, 1.3))

export default function render() {
  return paint([
    k.satin(k.union(spike(9.4, 6, -62, 1), spike(8, 9.6, -66, 1), spike(5.9, 12.5, -45, 0.95), spike(3.4, 14.5, -22, 0.75)), { plate: 'A', ow: 0.42 }),
    k.body(body),
    k.cream(k.inter(k.ellipse(14.6, 15.2, 2.9, 3.4), k.inset(body, 0.55)), { ow: 0.35 }),
    k.body(k.seg(13.4, 11.7, 17.2, 12.7, 2.1), { ow: 0.45 }),
    k.fill(k.disc(15.4, 6.4, 1.05), 'ink'), k.fill(k.disc(15.05, 6.05, 0.36), 'edge'),
    k.fill(k.disc(19, 6.2, 0.38), 'ink'),
    k.ink('M16 8.7 Q18 9.3 19.4 8.2', 0.75),
    k.bow(12.2, 3.4, 0.55, -14),
  ].flat(Infinity).filter(Boolean))
}
