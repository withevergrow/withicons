// forge/hand/anime/gallery-horizontal.mjs - a carousel: a big sky photo card (gold sun, green hills) in the centre with
// the previous and next sakura cards peeking out at its edges (plate A, they slide) and three pager dots below.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const card = k.rr(6, 3, 18, 17.6, 2)
  const hills = k.clip(k.path('M5 18 L5 14.2 C7.4 11.6 9.4 11.4 11.6 13.6 C13.6 11 15.8 10.6 19 13.8 L19 18 Z'), k.grow(card, -0.05))
  const ops = [
    k.surf(k.rr(1.4, 5.4, 9, 15.2, 1.6), 'c2', { part: 'a', shine: 'none' }),
    k.surf(k.rr(15, 5.4, 22.6, 15.2, 1.6), 'c2', { part: 'a', shine: 'none' }),
    k.moat(card, 0.9),
    k.surf(card, 'c1', { shineSize: 0.75 }),
    k.surf(hills, 'c4', { shine: 'none', ol: 0.35 }),
    k.surf(k.circle(14.6, 7.4, 1.7), 'c3', { shine: 'none', ol: 0.35 }),
    k.surf(k.circle(9.2, 21, 0.8), 'c2', { part: 'a', shine: 'none', ol: 0.35, shade: 0 }),
    k.surf(k.circle(12, 21, 0.8), 'c1', { part: 'a', shine: 'none', ol: 0.35, shade: 0 }),
    k.surf(k.circle(14.8, 21, 0.8), 'c2', { part: 'a', shine: 'none', ol: 0.35, shade: 0 }),
  ]
  return compose(ops, { seed: icon.name })
}
