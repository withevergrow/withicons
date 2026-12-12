// forge/hand/anime/wifi-low.mjs - weak wifi at the full wifi footprint: a solid sky dot and the first arc as thick
// outlined tubes, with the two outer arcs ghosted in place, so it sits beside wifi at the same size.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const arc = r => k.arcPts(12, 19.2, r, 222, 318)
  const ops = [
    k.paint(k.stroke(arc(13.2), 2.6), 'c1', { op: 0.26 }),
    k.paint(k.stroke(arc(9), 2.6), 'c1', { op: 0.26 }),
    k.tube([arc(4.9)], 'c1', { w: 2.2 }),
    k.surf(k.circle(12, 19.2, 1.75), 'c1', { shine: 'dot', shineSize: 0.7 }),
  ]
  return compose(ops, { seed: icon.name })
}
