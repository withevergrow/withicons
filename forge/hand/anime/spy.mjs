// forge/hand/anime/spy.mjs - an incognito agent bust: a sky fedora with an ink band pulled low, the face below
// in the brim's shadow behind ink sunglasses (plate A), and a tan trench coat with its collar turned up.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c3: '#D9A45B' }
export default function render(icon) {
  const coat = k.path('M2.6 21.6 C2.6 17.6 5.4 15.2 8.8 15.2 H15.2 C18.6 15.2 21.4 17.6 21.4 21.6 Z')
  const face = k.circle(12, 11.2, 3.9)
  const crown = k.path('M7.2 8.4 L7.8 4.2 C8 3 9 2.4 10.2 2.8 L12 3.4 L13.8 2.8 C15 2.4 16 3 16.2 4.2 L16.8 8.4 Z')
  const brim = k.ellipse(12, 8.2, 8.4, 1.7)
  const lapL = k.poly([[7.6, 13.2], [11, 16.2], [9.6, 21.6], [5.6, 17.4]], 0.5)
  const lapR = k.poly([[16.4, 13.2], [13, 16.2], [14.4, 21.6], [18.4, 17.4]], 0.5)
  const glasses = k.unite(k.rr(8.6, 10.6, 11.4, 12.6, 0.9), k.rr(12.6, 10.6, 15.4, 12.6, 0.9), k.seg(11, 11.1, 13, 11.1, 0.6))
  const ops = [
    k.surf(coat, 'c3', { shine: 'none' }),
    k.surf(k.poly([[10.4, 15.2], [13.6, 15.2], [12, 19.6]], 0.4), 'tint', { shine: 'none', ol: 0.3 }),
    k.surf(k.poly([[11.4, 15.6], [12.6, 15.6], [12.4, 18.6], [12, 19.2], [11.6, 18.6]], 0.2), 'ink', { shine: 'none', ol: 0 }),
    k.surf(face, 'tint', { shine: 'none', shade: 1.1 }),
    k.paint(k.clip(face, k.rect(6, 6, 18, 11.4)), 'shadow', { op: 0.5 }),
    k.surf(lapL, 'c3', { shine: 'none', ol: 0.4 }),
    k.surf(lapR, 'c3', { shine: 'none', ol: 0.4 }),
    k.paint(glasses, 'ink', { part: 'a' }),
    k.shine(k.join(k.seg(9.3, 11.9, 10.2, 11, 0.35), k.seg(13.3, 11.9, 14.2, 11, 0.35))),
    k.surf(crown, 'c1', { shineSize: 0.7 }),
    k.surf(k.clip(crown, k.rect(0, 5, 24, 6.8)), 'ink', { shine: 'none', ol: 0, cast: false }),
    k.surf(brim, 'c1', { shine: 'none' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
