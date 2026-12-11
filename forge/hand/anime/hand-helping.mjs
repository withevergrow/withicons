// forge/hand/anime/hand-helping.mjs - a helping hand: a cream open palm turned up, reaching in from a sky cuff on the
// left, four stacked fingers pointing right with clear separations and a raised thumb, cradling a sakura heart.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const palm = k.path('M5.4 13.2 C7.6 12.6 10 12.6 12.2 13 L13.4 17.6 C11.2 19.6 8 20.2 5.4 19.6 Z')
  const finger = (y, x1) => k.pill(10.8, y, x1, y + 1.9)
  return compose([
    k.surf(finger(17.6, 18.4), 'tint', { shine: 'none', ol: 0.42, shade: 0.7 }),
    k.surf(finger(16, 19.8), 'tint', { shine: 'none', ol: 0.42, shade: 0.7 }),
    k.surf(finger(14.4, 20.8), 'tint', { shine: 'none', ol: 0.42, shade: 0.7 }),
    k.surf(finger(12.8, 21.4), 'tint', { shine: 'none', ol: 0.42, shade: 0.7 }),
    k.surf(palm, 'tint', { shine: 'none' }),
    k.surf(k.rot(k.pill(8.6, 9.6, 10.8, 14.6), 28, 9.7, 14), 'tint', { shine: 'none', ol: 0.42, shade: 0.7 }),
    k.surf(k.rr(1.6, 12.2, 5.6, 20.6, 1.2), 'c1', { shine: 'none', ol: 0.5 }),
    k.surf(k.heartShape(16.4, 9.2, 0.4), 'c2', { shineSize: 0.6 }),
  ], { seed: icon.name })
}
