// forge/hand/coquette/puja-thali.mjs: a gold worship plate: a lit diya, a flower and a bowl of red kumkum
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a scalloped disc: n petals of radius q on a circle of radius R
const scallop = (cx, cy, R, q, n, a0 = -90) => k.union(k.disc(cx, cy, R), Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return k.disc(cx + R * Math.cos(a), cy + R * Math.sin(a), q) }))

const parts = () => {
  return [
    k.gold(k.path('M1.8 15.4 C2.2 19.4 6 22 12 22 C18 22 21.8 19.4 22.2 15.4 Z'), { plate: 'K' }),
    k.gold(k.ellipse(12, 15.4, 10.2, 4.2), { plate: 'K' }), k.cream(k.ellipse(12, 15.4, 8.3, 2.9), { ow: 0.45 }),
    k.satin(k.disc(5.6, 11.8, 2.1), { plate: 'K' }), k.rose(k.path('M2.6 12 H8.6 C8.6 14.8 7.4 16 5.6 16 C3.8 16 2.6 14.8 2.6 12 Z'), { plate: 'K', ow: 0.5 }),
    k.satin(scallop(18.4, 13.2, 1.8, 1.3, 6), { plate: 'K', ow: 0.5 }), k.pearl(18.4, 13.2, 1.05, { plate: 'K' }),
    k.gold(k.path('M12 2 C14 4.6 15.2 6.4 15.1 8.6 A3.1 3.1 0 0 1 8.9 8.6 C8.8 6.4 10 4.6 12 2 Z')), k.satin(k.path('M12 5.6 C12.9 7 13.5 8 13.4 9 A1.4 1.4 0 0 1 10.6 9 C10.5 8 11.1 7 12 5.6 Z'), { plate: 'A', ow: 0.35 }),
    k.body(k.path('M8 11.6 C9.8 12.6 14.2 12.6 16 11.6 C15.8 15.4 14.4 17.6 12 17.6 C9.6 17.6 8.2 15.4 8 11.6 Z')),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
