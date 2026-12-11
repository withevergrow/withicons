// forge/hand/anime/hand-metal.mjs - the rock-on horns in cream: index and pinky fingers raised, the middle and ring fingers
// curled into two knuckles, the thumb clamped across them and a sky cuff at the wrist.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const index = k.rot(k.pill(6.4, 2.6, 9.2, 13), -10, 7.8, 13)
  const pinky = k.rot(k.pill(15, 4.6, 17.6, 13), 12, 16.3, 13)
  const fist = k.rr(6.2, 10.4, 17.8, 20, [2.6, 2.6, 4.4, 4.4])
  const ops = [
    k.surf(k.unite(fist, index, pinky), 'tint', { shine: 'none', shade: 1.15 }),
    k.surf(k.rr(9.2, 9.6, 12.2, 14.4, [1.5, 1.5, 0.6, 0.6]), 'tint', { shine: 'none', ol: 0.4, shade: 0.6 }),
    k.surf(k.rr(12.2, 9.9, 15.2, 14.4, [1.5, 1.5, 0.6, 0.6]), 'tint', { shine: 'none', ol: 0.4, shade: 0.6 }),
    k.surf(k.pill(5.6, 13.6, 14.4, 16.6), 'tint', { shine: 'none', ol: 0.4 }),
    k.shine(k.lens(7.6, 4.4, 7.2, 8.4, 0.35)),
    k.surf(k.rr(7.6, 18.8, 16.4, 22.2, 1.2), 'c1', { shine: 'none', ol: 0.45 }),
  ]
  return compose(ops, { seed: icon.name })
}
