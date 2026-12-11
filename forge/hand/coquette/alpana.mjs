// forge/hand/coquette/alpana.mjs — one symmetric floor rosette: eight blush petals round a cream ring, a red centre
// dot and eight pearl dots between the petal tips; replaces a tangle of spirals that was mud at 24px.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const C = 12
const pt = (deg, r) => { const a = deg * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)] }

export default function render() {
  const petals = k.union(Array.from({ length: 8 }, (_, i) => {
    const deg = i * 45 - 90, [x, y] = pt(deg, 6.1)
    return k.ellipse(x, y, 3.3, 1.75, deg)
  }))
  return paint([[
    k.body(k.union(petals, k.disc(C, C, 3.8))),
    k.cream(k.disc(C, C, 3.3), { ow: 0.5 }),
    k.satin(k.disc(C, C, 1.5), { plate: 'K', ow: 0.4 }),
    Array.from({ length: 8 }, (_, i) => { const [x, y] = pt(i * 45 - 67.5, 8.3); return k.pearl(x, y, 0.85, { plate: 'A' }) }),
  ]].flat(Infinity).filter(Boolean))
}
