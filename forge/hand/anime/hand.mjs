// forge/hand/anime/hand.mjs - an open waving palm in cream: four separate rounded fingers, a thumb angled out to the
// left and a sky cuff at the wrist (it sways from the wrist).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const fingers = [[6, 6.2], [8.85, 3], [11.7, 2.6], [14.55, 4.8]]
  const hand = k.unite(
    k.path('M6 10.6 H16.85 V15.4 C16.85 18.6 15 20.4 11.4 20.4 C8 20.4 6 18.6 6 15.4 Z'),
    ...fingers.map(([x, y]) => k.pill(x, y, x + 2.3, 12.4)),
    k.seg(3.4, 10.2, 7, 16, 2.5),
  )
  const ops = [
    k.surf(hand, 'tint', { shine: 'none', shade: 1.15 }),
    k.shine(k.lens(9.6, 4.6, 9.6, 8.8, 0.4)),
    k.surf(k.rr(7.2, 18.8, 15.6, 22.2, 1.2), 'c1', { shine: 'none', ol: 0.45 }),
  ]
  return compose(ops, { seed: icon.name })
}
