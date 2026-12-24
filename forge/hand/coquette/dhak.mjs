// forge/hand/coquette/dhak.mjs: a tall Bengali drum: cream skin, red barrel laced in gold, white plumes and a pair of sticks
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
  const b = k.path('M4.6 11 C3 14.6 4 18.6 6.4 21 C9.4 22.6 14.6 22.6 17.6 21 C20 18.6 21 14.6 19.4 11 Z')
  return [
    k.cream(k.union(leaf(8, 10, -112, 9, 3.6), leaf(16, 10, -68, 9, 3.6))), k.cream(leaf(12, 10, -90, 9.4, 4.2), { detail: k.seg(12, 4, 12, 8, 0.55) }),
    k.satin(b, { plate: 'K' }),
    k.gold(k.inter(k.inset(b, 0.5), k.tube('M4 13 L7.2 20.8 L10.2 13.8 L12 21.8 L13.8 13.8 L16.8 20.8 L20 13', 1.1)), { ow: 0.28 }),
    k.rose(k.ellipse(12, 11.4, 8, 2.9), { plate: 'K' }), k.cream(k.ellipse(12, 11, 6.6, 2), { ow: 0.45 }),
    k.gold(k.seg(21.4, 5.6, 14.2, 10.8, 1.5), { ow: 0.4 }), k.pearl(14, 10.9, 1, { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
