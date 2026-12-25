// forge/hand/coquette/reindeer.mjs: a reindeer face: branching gold antlers, soft ears, a cream muzzle and the famous red nose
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
// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  const antler = k.tube('M10 7.6 C9.8 5 8 4.6 6.4 2.2 M8.8 5.2 C7 6 4.8 5.4 3.4 3.4', 1.6)
  const ear = leaf(8.6, 10.4, 188, 6.8, 3.6)
  return [
    k.gold(both(antler), { ow: 0.45 }),
    k.body(both(ear)), k.fill(both(leaf(7, 10.3, 188, 4, 1.7)), 'c2'),
    k.body(k.path('M12 6.6 C15.8 6.6 17.6 9 17.4 12 C17.2 14.6 17.2 16 16.6 18 C16 20.6 14.4 22 12 22 C9.6 22 8 20.6 7.4 18 C6.8 16 6.8 14.6 6.6 12 C6.4 9 8.2 6.6 12 6.6 Z')),
    k.cream(k.ellipse(12, 18, 4.2, 3.4), { ow: 0.5 }),
    k.ink(both(k.ellipse(9.2, 12.4, 0.95, 1.25)), 0), k.fill(k.union(k.disc(9.5, 12, 0.36), k.disc(15.1, 12, 0.36)), 'shine'),
    k.ink('M10.6 20 C11.4 20.8 12.6 20.8 13.4 20', 0.75),
    k.satin(k.ellipse(12, 17.2, 2.2, 1.8)),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
