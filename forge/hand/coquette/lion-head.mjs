// forge/hand/coquette/lion-head.mjs: a lion dance head: ruffled cream mane, gold horn, big gold-rimmed eyes, red muzzle and a toothy jaw
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))
// a scalloped disc: n petals of radius q on a circle of radius R
const scallop = (cx, cy, R, q, n, a0 = -90) => k.union(k.disc(cx, cy, R), Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return k.disc(cx + R * Math.cos(a), cy + R * Math.sin(a), q) }))

const parts = () => {
  return [
    k.rose(both(k.ellipse(4, 7, 2.6, 3.2, -35)), { plate: 'K' }),
    k.cream(scallop(12, 13, 8, 2, 13), { noShade: true }),
    k.body(k.path('M12 5 C17 5 18.6 8 18.6 12 C18.6 15 18 20.6 12 20.6 C6 20.6 5.4 15 5.4 12 C5.4 8 7 5 12 5 Z')),
    k.gold(k.path('M12 1 C13.2 3 14.4 4.4 14.2 6.2 A2.2 2.2 0 0 1 9.8 6.2 C9.6 4.4 10.8 3 12 1 Z'), { plate: 'K' }),
    k.satin(k.rr(7.4, 14, 16.6, 19.6, [1.4, 1.4, 3.4, 3.4]), { ow: 0.5 }),
    k.fill(k.union(k.rect(9, 15.2, 11.6, 17.2), k.rect(12.4, 15.2, 15, 17.2)), 'edge', { plate: 'S' }),
    k.gold(both(k.disc(8.4, 9.8, 2.9)), { ow: 0.5 }), k.fill(both(k.disc(8.4, 9.8, 1.8)), 'edge', { plate: 'A' }), k.ink(both(k.disc(8.7, 10, 1.05)), 0, { plate: 'A' }),
    k.rose(k.union(k.ellipse(12, 13, 2.2, 1.7), k.pill(7, 13.2, 17, 15.4)), { plate: 'K', ow: 0.5 }), k.fill(k.union(k.disc(11, 13.2, 0.45), k.disc(13, 13.2, 0.45)), 'ink'),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
