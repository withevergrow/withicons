// forge/hand/anime/fire-extinguisher.mjs - a red extinguisher cylinder with a cream label stripe, a silver valve head
// and squeeze handle on top, and a short dark hose curving out and down to a clear nozzle (plate A, it wiggles).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#F0475D', c2: '#6A6386', c3: '#FFF5EC', c4: '#CDD3E0' }
export default function render(icon) {
  const tank = k.rr(5.4, 8.6, 14.6, 21.4, [4.6, 4.6, 1.8, 1.8])
  const ops = [
    k.tube([{ pts: k.curve([[12.4, 6.6], [17.6, 6], [19.4, 8.6], [19.2, 13.4]]) }], 'c2', { part: 'a', w: 1.1, shade: 0 }),
    k.surf(k.poly([[18.2, 13], [20.2, 13], [20.8, 16.4], [17.6, 16.4]], 0.4), 'c2', { part: 'a', shine: 'none', ol: 0.4 }),
    k.surf(k.seg(6.4, 5.2, 13.6, 2.8, 1.6), 'c4', { shine: 'none', ol: 0.4 }),
    k.surf(k.rr(7.6, 4.6, 12.4, 9.4, [1, 1, 0.4, 0.4]), 'c4', { shine: 'none', ol: 0.4 }),
    k.surf(tank, 'c1', { shineSize: 0.85 }),
    k.surf(k.clip(tank, k.rect(4, 13.4, 16, 17)), 'c3', { shine: 'none', ol: 0.35, cast: false }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
