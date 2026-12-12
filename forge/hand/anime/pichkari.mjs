// forge/hand/anime/pichkari.mjs - a holi pichkari aimed up-right: a sky pump cylinder with gold end bands, a gold
// plunger rod and T-handle at the back, a slim nozzle, and a spray of pink, gold and green droplets (plate S).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

// drawn along the x axis, then turned -38 degrees about the barrel centre
const R = -38, C = [11, 13]
const r = sh => k.rot(sh, R, C[0], C[1])

export default function render(icon) {
  const barrel = r(k.rr(6.2, 10, 15.8, 16, 1.4))
  const bandA = r(k.rr(6, 9.7, 7.6, 16.3, 0.6))
  const bandB = r(k.rr(14.4, 9.7, 16, 16.3, 0.6))
  const nozzle = r(k.poly([[15.8, 11.8], [20.2, 12.6], [20.2, 13.4], [15.8, 14.2]], 0.4))
  const rod = r(k.rr(1.8, 12.4, 6.2, 13.6, 0.3))
  const grip = r(k.rr(0.8, 10.2, 2.4, 15.8, 0.8))
  const ops = [
    k.surf(rod, 'c3', { shine: 'none', ol: 0.4 }),
    k.surf(grip, 'c3', { shine: 'none', ol: 0.4 }),
    k.surf(nozzle, 'c3', { shine: 'none', ol: 0.4 }),
    k.surf(barrel, 'c1', { shine: 'glass', shineSize: 0.8 }),
    k.surf(bandA, 'c3', { shine: 'none', ol: 0.4, cast: false }),
    k.surf(bandB, 'c3', { shine: 'none', ol: 0.4, cast: false }),
    k.surf(k.circle(19.6, 4.6, 1.3), 'c2', { part: 's', shine: 'dot', shineSize: 0.4, ol: 0.4 }),
    k.surf(k.circle(21.6, 7.8, 1.05), 'c3', { part: 's', shine: 'none', ol: 0.4 }),
    k.surf(k.circle(16.8, 2.4, 0.95), 'c4', { part: 's', shine: 'none', ol: 0.4 }),
    k.surf(k.circle(21.8, 3.2, 0.8), 'accent', { part: 's', shine: 'none', ol: 0.35 }),
  ]
  return compose(ops, { seed: icon.name })
}
