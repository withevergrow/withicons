// forge/hand/anime/weight.mjs - a kettlebell: a thick coral handle loop over a heavy round body with a flat foot and
// a gold weight plate on its face, sitting on a soft contact shadow.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const handle = k.cut(k.rr(5.4, 1.8, 18.6, 12, [5.4, 5.4, 1, 1]), k.rr(8.4, 4.8, 15.6, 12.6, [2.8, 2.8, 0, 0]))
  const body = k.clip(k.circle(12, 14.4, 7.2), k.rect(0, 0, 24, 20.8))
  const ops = [
    k.ground(12, 21.4, 7.4, 0.8),
    k.surf(handle, 'accent', { shineSize: 0.7 }),
    k.surf(k.unite(body, k.rr(7.2, 19, 16.8, 21, 0.8)), 'accent', { shineSize: 1 }),
    k.surf(k.circle(12, 14.4, 2.7), 'c3', { shine: 'dot', shineSize: 0.5, ol: 0.4 }),
    k.paint(k.circle(12, 14.4, 1), 'accent', { op: 0.55 }),
  ]
  return compose(ops, { seed: icon.name })
}
