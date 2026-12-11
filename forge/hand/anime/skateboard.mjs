// forge/hand/anime/skateboard.mjs - a side-view skateboard: a thick coral deck with both tails kicked up, a sky stripe
// along its edge, two ink trucks and small gold wheels tucked right under the deck (the wheels spin as plate A).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const deck = k.path('M2.2 7.4 C1.4 7.7 1.2 8.8 1.7 9.9 C2.7 12.1 4.2 13.2 6.2 13.2 H17.8 C19.8 13.2 21.3 12.1 22.3 9.9 C22.8 8.8 22.6 7.7 21.8 7.4 C21.1 7.2 20.6 7.7 20.3 8.5 C19.8 9.9 19.1 10.5 17.8 10.5 H6.2 C4.9 10.5 4.2 9.9 3.7 8.5 C3.4 7.7 2.9 7.2 2.2 7.4 Z')
  const truck = x => k.poly([[x - 2, 13], [x + 2, 13], [x + 0.9, 15], [x - 0.9, 15]], 0.4)
  return compose([
    k.ground(12, 19.2, 8.5, 0.9),
    k.surf(k.join(truck(7), truck(17)), 'ink', { shine: 'none', ol: 0.35, inkRim: false }),
    k.surf(deck, 'accent', { shineSize: 0.8 }),
    k.paint(k.clip(k.path('M1 10.8 C3 12.4 4.6 12.2 6.2 12.2 H17.8 C19.4 12.2 21 12.4 23 10.8 V11.8 C21 13.6 19.4 13.2 17.8 13.2 H6.2 C4.6 13.2 3 13.6 1 11.8 Z'), deck), 'c1', { op: 0.9 }),
    k.surf(k.circle(7, 16.1, 1.75), 'c3', { part: 'a', shine: 'dot', shineSize: 0.5, ol: 0.45 }),
    k.surf(k.circle(17, 16.1, 1.75), 'c3', { part: 'a', shine: 'dot', shineSize: 0.5, ol: 0.45 }),
    k.paint(k.join(k.circle(7, 16.1, 0.55), k.circle(17, 16.1, 0.55)), 'ink', { part: 'a' }),
  ], { seed: icon.name })
}
