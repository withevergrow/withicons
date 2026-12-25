// forge/hand/coquette/kalash.mjs: a brass kalash: round gold pot on its foot, a red sash, mango leaves round a rose coconut
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a pointed petal from (x, y) along deg, l long and w wide
const leaf = (x, y, deg, l, w) => {
  const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), pts = []
  const P = (t, sg) => { const u = t * l, v = sg * w / 2 * Math.sin(Math.PI * Math.pow(t, 0.8)); pts.push([x + u * c - v * s, y + u * s + v * c]) }
  for (let i = 0; i <= 16; i++) P(i / 16, 1)
  for (let i = 15; i > 0; i--) P(i / 16, -1)
  return k.poly(pts, 0.25)
}

const parts = () => {
  return [
    k.body(k.union([-132, -48].map(a => leaf(12, 11.6, a, 10, 3.8))), { plate: 'A' }),
    k.cream(k.path('M12 1.4 C12.6 2.8 16.4 3.8 16.4 8 C16.4 10.8 14.4 12.4 12 12.4 C9.6 12.4 7.6 10.8 7.6 8 C7.6 3.8 11.4 2.8 12 1.4 Z'), { detail: k.tube('M12 3.4 V5.6 M10 5 L9.4 6.8 M14 5 L14.6 6.8', 0.6) }),
    k.body(k.union(leaf(10.6, 12, -150, 7.4, 3.6), leaf(13.4, 12, -30, 7.4, 3.6)), { plate: 'A' }),
    k.gold(k.pill(7.6, 19.8, 16.4, 22.2), { plate: 'K' }),
    k.gold(k.ellipse(12, 16.4, 7.8, 5), { plate: 'K' }),
    k.satin(k.inter(k.ellipse(12, 16.4, 7.2, 4.4), k.path('M2 15 C7 17 17 17 22 15 V17.8 C17 19.8 7 19.8 2 17.8 Z')), { plate: 'K', ow: 0.4 }),
    k.pearls('M6.8 17.4 C9.4 18.3 14.6 18.3 17.2 17.4', 0.62, { step: 2, plate: 'K' }),
    k.gold(k.pill(6.4, 10.2, 17.6, 12.9), { plate: 'K' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
