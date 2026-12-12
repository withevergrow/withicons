// forge/hand/anime/drone.mjs - a quadcopter seen from above: a chunky sky body with a dark camera lens, four ink arms
// out to the corners and a spinning rotor disc with a gold two-blade propeller at each end (plate A, they buzz).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const P = [[5.4, 5.4], [18.6, 5.4], [5.4, 18.6], [18.6, 18.6]]
export default function render(icon) {
  const rotor = ([x, y], i) => [
    k.surf(k.circle(x, y, 3.9), 'edge', { part: 'a', shine: 'none', ol: 0.4, shade: 0.6 }),
    k.surf(k.rot(k.pill(x - 3.2, y - 0.6, x + 3.2, y + 0.6), i % 3 ? -30 : 30, x, y), 'c3', { part: 'a', shine: 'none', ol: 0.3, shade: 0 }),
    k.surf(k.circle(x, y, 0.9), 'ink', { part: 'a', shine: 'none', ol: 0, shade: 0, inkRim: false }),
  ]
  const ops = [
    k.surf(k.stroke([[P[0], P[3]], [P[1], P[2]]], 2), 'c1', { shine: 'none', ol: 0.45 }),
    ...P.map(rotor),
    k.surf(k.rr(8, 8, 16, 16, 2.6), 'c1', { shineSize: 0.8 }),
    k.surf(k.circle(12, 12.6, 2), 'ink', { shine: 'glint', shineSize: 0.7, ol: 0.35, inkRim: true }),
  ]
  return compose(ops, { seed: icon.name })
}
