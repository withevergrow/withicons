// forge/hand/anime/worm.mjs - a friendly pink earthworm: a fat ringed body humping along the ground and rising to a round
// head on the right with a catch-lit eye, a smile and a blush.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c2: '#FF92B0' }
export default function render(icon) {
  const spine = k.curve([[2.6, 19], [5.4, 17.2], [7.8, 12.6], [10.6, 13.2], [13, 18.2], [15.6, 18.6], [17.4, 14.6], [17.8, 11.4]], 10)
  const body = k.stroke(spine, 3.8)
  const rings = []
  for (let i = 8; i < spine.length - 12; i += 7) {
    const a = spine[i - 1], b = spine[i + 1], [x, y] = spine[i], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = [-(b[1] - a[1]) / l * 1.5, (b[0] - a[0]) / l * 1.5]
    rings.push([[x - n[0], y - n[1]], [x + n[0], y + n[1]]])
  }
  return compose([
    k.ground(11, 21.2, 9, 0.9),
    k.surf(body, 'c2', { shine: 'none' }),
    k.ink(rings, { w: 0.5, taper: 0.4, shift: 0, role: 'shadow', op: 0.6 }),
    k.surf(k.circle(17.8, 8.8, 3.6), 'c2', { shineSize: 0.7 }),
    k.paint(k.ellipse(18.8, 8.2, 0.6, 0.85), 'ink'),
    k.shine(k.circle(18.6, 7.9, 0.25)),
    k.ink(['M17.4 10.2 C18.2 11 19.4 11 20.2 10.2'], { w: 0.5, shift: 0 }),
    k.paint(k.ellipse(16.4, 9.8, 0.75, 0.45), 'accent', { op: 0.5 }),
  ], { seed: icon.name, hex })
}
