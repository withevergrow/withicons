// forge/hand/anime/thandai.mjs - a tall glass of creamy saffron-tinted thandai with a frothy top, a pink straw, and
// almond and saffron garnish floating on the foam.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { tint: '#FFEFD2', c3: '#FF9F1C', c4: '#7CC36A', c2: '#C98A4B', accent: '#FF5D78' }
export default function render(icon) {
  const glass = k.poly([[5.6, 5.4], [18.4, 5.4], [16.8, 21.4], [7.2, 21.4]], 0.9)
  const drink = k.path('M6.3 9.4 C8 8.4 9.6 10 11.2 9.2 C12.8 8.4 14.4 10 16 9.2 L17.6 9.2 L16.2 20.6 H7.8 Z')
  const ops = [
    k.tube([[[13.6, 14], [18.2, 1.6]]], 'accent', { w: 1.3 }),
    k.surf(glass, 'edge', { shine: 'glass', shineSize: 0.8 }),
    k.surf(drink, 'tint', { shine: 'none', inset: true, ol: 0 }),
    k.surf(k.lens(8.2, 8.6, 11.4, 8, 1), 'c2', { part: 'a', shine: 'dot', ol: 0.4 }),
    k.paint(k.join(k.seg(12.6, 8.8, 13.8, 8.2, 0.45), k.seg(14.6, 9.4, 15.6, 8.8, 0.45), k.circle(10.2, 11.4, 0.4)), 'c3', { part: 'a' }),
    k.paint(k.join(k.circle(12.6, 11, 0.42), k.circle(9.2, 13, 0.35)), 'c4', { part: 'a' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
