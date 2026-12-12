// forge/hand/anime/bluetooth-connected.mjs - the sky bluetooth badge with its bold white rune, flanked by two large
// mint link dots at the sides (plate A, they pulse the connection).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const rune = [[[8.6, 8.8], [15.3, 15.1], [12, 18.2], [12, 5.8], [15.3, 8.9], [8.6, 15.2]]]
  const ops = [
    k.surf(k.rr(6.4, 2.6, 17.6, 21.4, 5.6), 'c1', { shineSize: 0.85 }),
    k.ink(rune, { role: 'tint', w: 1.7, taper: false, shift: 0 }),
    k.surf(k.circle(2.8, 12, 1.7), 'c4', { part: 'a', shine: 'dot', shineSize: 0.5, ol: 0.4 }),
    k.surf(k.circle(21.2, 12, 1.7), 'c4', { part: 'a', shine: 'dot', shineSize: 0.5, ol: 0.4 }),
  ]
  return compose(ops, { seed: icon.name })
}
