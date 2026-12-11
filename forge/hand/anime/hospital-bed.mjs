// forge/hand/anime/hospital-bed.mjs - a ward bed seen from the side: a tall sky headboard and a lower footboard on legs,
// a sakura mattress on a sky rail with a cream pillow at the head, and a red medical cross floating above (plate S, it pulses).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c3: '#FF4F6A' }
export default function render(icon) {
  const cross = k.unite(k.rr(14.2, 2.4, 17, 10, 0.7), k.rr(11.8, 4.8, 19.4, 7.6, 0.7))
  const ops = [
    k.surf(k.rr(4.2, 15.6, 20, 18.2, 0.8), 'c1', { shine: 'none', ol: 0.4 }),
    k.surf(k.rr(2.4, 7.6, 5.4, 21.4, [1.5, 1.5, 0.8, 0.8]), 'c1', { shineSize: 0.7 }),
    k.surf(k.rr(18.6, 12, 21.6, 21.4, [1.5, 1.5, 0.8, 0.8]), 'c1', { shine: 'none' }),
    k.surf(k.rr(5.4, 12.4, 18.6, 15.8, [1.2, 1.2, 0, 0]), 'c2', { shineSize: 0.7 }),
    k.surf(k.rr(6.2, 9.8, 10.6, 12.8, 1.4), 'tint', { shine: 'none', ol: 0.4 }),
    k.surf(cross, 'c3', { part: 's', shineSize: 0.6 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
