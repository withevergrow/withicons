// forge/hand/anime/squirrel.mjs - a sitting squirrel facing left: an orange round body and head with a tall ear and a
// catch-lit eye, a big separate S-curved bushy tail behind with a light inner stripe, and a gold acorn held in its paws.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#E8924A', tint: '#FFE2BF', c3: '#FFC740', c2: '#A9672E' }
export default function render(icon) {
  const tail = k.path('M13.8 20.6 C18.6 21 22 17.4 21.2 12.8 C20.6 10.2 18.4 9.4 18.6 7.2 C18.8 5.4 20.8 5 21.6 6.4 C22.2 3.4 19.8 1.6 17 2.4 C13.8 3.4 13.2 7.2 14.4 10 C15.4 12.4 16.4 14.6 14.6 16.8 Z')
  const stripe = k.path('M15.4 18.8 C18.4 18.6 20 16.4 19.4 13.4 C19 11.6 17.2 10.4 16.8 8.4 C16.4 6.4 17.2 4.6 19 4 C17.6 4.6 16.6 6.4 17.2 8.6 C17.8 10.6 19.4 11.8 19.6 13.6 C19.8 16.2 18.2 18.4 15.4 18.8 Z')
  const body = k.unite(k.ellipse(10.8, 15.8, 4.2, 4.8), k.ellipse(9, 20.4, 2.6, 1.1), k.ellipse(13.2, 20.4, 2, 1))
  return compose([
    k.surf(tail, 'c1', { shine: 'none', shade: 0.8 }),
    k.paint(k.grow(stripe, 0.35), 'tint', { op: 0.75 }),
    k.surf(body, 'c1', { shine: 'none' }),
    k.paint(k.ellipse(9.6, 16.6, 2, 3), 'tint', { op: 0.85 }),
    k.surf(k.poly([[8.6, 6.2], [9.6, 2.4], [11.4, 6]], 0.5), 'c1', { shine: 'none', ol: 0.45 }),
    k.surf(k.unite(k.circle(9.4, 8.8, 3.4), k.ellipse(6.4, 9.8, 1.8, 1.4)), 'c1', { shine: 'none' }),
    k.paint(k.poly([[9.4, 5.6], [9.9, 3.6], [10.6, 5.6]], 0.2), 'c2', { op: 0.6 }),
    k.paint(k.ellipse(8.4, 8.6, 0.65, 0.85), 'ink'),
    k.shine(k.circle(8.2, 8.3, 0.25)),
    k.paint(k.circle(4.8, 9.6, 0.5), 'ink'),
    k.paint(k.ellipse(9.4, 10.6, 0.7, 0.4), 'c2', { op: 0.5 }),
    k.surf(k.ellipse(7, 14.6, 1.7, 2), 'c3', { shine: 'dot', shineSize: 0.45, ol: 0.45 }),
    k.surf(k.unite(k.ellipse(7, 12.9, 2, 0.9), k.seg(7, 12, 7.4, 11, 0.5)), 'c2', { shine: 'none', ol: 0.4 }),
    k.surf(k.join(k.ellipse(5.6, 15.2, 1, 0.8), k.ellipse(8.6, 15.4, 1, 0.8)), 'c1', { shine: 'none', ol: 0.4, shade: 0 }),
  ], { seed: icon.name, hex })
}
