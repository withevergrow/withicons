// forge/hand/anime/water-balloon.mjs - a round glossy sky water balloon with a big specular highlight, a pinched knot
// on top and a water droplet dripping from it (plate A) - full, round and ready to throw.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const body = k.drop(11.4, 13.4, 7.2, 11.4, 4.2)
  const knot = k.unite(k.ellipse(11.4, 2.5, 1.9, 0.95), k.rr(10.6, 2.4, 12.2, 5, 0.6))
  const ops = [
    k.ground(11.4, 21.8, 5.2, 0.7),
    k.surf(knot, 'c1', { shine: 'none', ol: 0.4 }),
    k.surf(body, 'c1', { shine: 'glass', shineSize: 1 }),
    k.shine(k.ellipse(8.4, 11.2, 1.3, 2.4, 30), { op: 0.85 }),
    k.surf(k.drop(20.4, 19.4, 1.35, 20.4, 16.4), 'edge', { part: 'a', shine: 'dot', shineSize: 0.4, ol: 0.4 }),
  ]
  return compose(ops, { seed: icon.name })
}
