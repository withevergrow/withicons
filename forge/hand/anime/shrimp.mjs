// forge/hand/anime/shrimp.mjs - a coral shrimp curled in a fat C: a big head with a pointed beak and catch-lit eye on the
// left, two long antennae sweeping back, ringed tail segments arching over and a fanned tail tucked underneath.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { accent: '#FF7A5C' }
const P = (a, r, cx = 13.2, cy = 12.4) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]
export default function render(icon) {
  const A = Array.from({ length: 23 }, (_, i) => 195 + i * 12)
  const body = k.unite(...A.map((a, i) => { const [x, y] = P(a, 5); return k.circle(x, y, 3.9 - i * 0.1) }))
  const end = P(195 + 22 * 12, 5)
  const fan = k.join(
    k.poly([[end[0] + 0.4, end[1] - 0.6], [end[0] - 4.2, end[1] + 2.4], [end[0] - 2.8, end[1] + 4.4]], 0.6),
    k.poly([[end[0] + 0.6, end[1] - 0.4], [end[0] - 1.2, end[1] + 4.8], [end[0] + 1.4, end[1] + 4.4]], 0.6),
  )
  const head = k.unite(k.ellipse(7.6, 10.6, 4.4, 3.6, -20), k.poly([[5, 8.4], [1.4, 7.8], [4.4, 10.8]], 0.4))
  const rings = [255, 285, 315, 345, 15, 45].map(a => [P(a, 1.6 + (a > 200 ? 0 : 0.6)), P(a, 8.4 - (a > 200 ? 0 : 0.8))])
  return compose([
    k.ink([[[5.4, 13.4], [5, 15.6]], [[7.2, 14.2], [7.2, 16.4]], [[9.2, 14.6], [9.6, 16.8]]], { w: 0.7, taper: 0.5 }),
    k.surf(fan, 'accent', { shine: 'none', ol: 0.45 }),
    k.surf(body, 'accent', { shineSize: 0.8 }),
    k.ink(rings, { w: 0.55, taper: 0.4, shift: 0, role: 'shadow', op: 0.75 }),
    k.surf(head, 'accent', { shine: 'none' }),
    k.ink([[[4.4, 8.4], [4.6, 4.2], [8.6, 2]], [[5.4, 8], [8, 4.4], [12.6, 3]]], { w: 0.65, taper: 0.6 }),
    k.paint(k.ellipse(7.2, 9.6, 0.8, 0.95), 'ink'),
    k.shine(k.circle(7, 9.3, 0.3)),
    k.paint(k.ellipse(9.4, 11.8, 0.8, 0.45), 'c2', { op: 0.7 }),
  ], { seed: icon.name, hex })
}
