// forge/hand/anime/gulal.mjs - a round brass bowl heaped with a cone of vivid magenta gulal powder, a pink puff of
// powder rising off the peak and flecks of other holi colours floating up (puff and flecks are plate S).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c2: '#FF3D9A', c3: '#F5B23C' }
export default function render(icon) {
  const bowl = k.path('M2.8 14.2 H21.2 C21.2 18.4 17.2 21.4 12 21.4 C6.8 21.4 2.8 18.4 2.8 14.2 Z')
  const rim = k.pill(2.4, 13.2, 21.6, 15.2)
  const mound = k.path('M3.6 14.2 C6.4 13 8 9.4 10.3 6.6 C11.2 5.6 12.8 5.6 13.7 6.6 C16 9.4 17.6 13 20.4 14.2 Z')
  const puff = k.unite(k.circle(14.6, 3.4, 1.7), k.circle(17, 2.8, 1.9), k.circle(19, 4.2, 1.5))
  const ops = [
    k.surf(mound, 'c2', { part: 'a', shineSize: 0.8 }),
    k.paint(k.join(k.circle(9.4, 12, 0.35), k.circle(14.4, 11.2, 0.3), k.circle(12.2, 9.4, 0.3)), 'tint', { part: 'a', op: 0.7 }),
    k.surf(bowl, 'c3', { shineSize: 0.85 }),
    k.surf(rim, 'c3', { shine: 'none' }),
    k.paint(k.join(k.circle(7.4, 18, 0.45), k.circle(12, 19, 0.45), k.circle(16.6, 18, 0.45)), 'accent', { op: 0.8 }),
    k.surf(puff, 'c2', { part: 's', shine: 'dot', shineSize: 0.5, ol: 0.4 }),
    k.surf(k.circle(7.4, 4.4, 1), 'c4', { part: 's', shine: 'none', ol: 0.35 }),
    k.surf(k.circle(21, 8.4, 0.9), 'c1', { part: 's', shine: 'none', ol: 0.35 }),
    k.surf(k.circle(10.2, 2, 0.75), 'c3', { part: 's', shine: 'none', ol: 0.35 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
