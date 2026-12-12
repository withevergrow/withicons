// forge/hand/anime/stroller.mjs - a side-view pram: a sakura hood (plate A) over a sky bassinet, one gold chassis bar
// that carries the basket, runs up into the push handle and drops to both wheels, so nothing floats.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const basket = k.path('M2.6 10.6 H17.4 C17.4 14.6 14.2 17 10 17 C5.8 17 2.6 14.6 2.6 10.6 Z')
  const hood = k.path('M2.6 10.6 C2.6 6.2 5.8 3 10 3 V10.6 Z')
  const ops = [
    k.tube([[[16.2, 11.4], [19.6, 4.8], [21.6, 4.8]]], 'c3', { w: 1.3 }),
    k.tube([[[6, 19.6], [8.2, 17.4], [12.8, 17.4], [15, 19.6]]], 'c3', { w: 1.3 }),
    k.surf(basket, 'c1', { shineSize: 0.8 }),
    k.surf(hood, 'c2', { part: 'a', shineSize: 0.7 }),
    k.ink(['M4.6 6.2 L10 10.6', 'M7 4 L10 10.6'], { w: 0.6, part: 'a' }),
    k.surf(k.circle(6, 19.6, 2.1), 'c1', { shine: 'none', ol: 0.45 }),
    k.surf(k.circle(15, 19.6, 2.1), 'c1', { shine: 'none', ol: 0.45 }),
    k.paint(k.join(k.circle(6, 19.6, 0.7), k.circle(15, 19.6, 0.7)), 'tint'),
  ]
  return compose(ops, { seed: icon.name })
}
