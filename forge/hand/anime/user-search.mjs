// forge/hand/anime/user-search.mjs - the plain user bust of the family (cream head with catch-lit eyes over sky
// shoulders) with a gold magnifier badge at the lower right: a glassy lens and a short handle (plate S).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const lx = 16.6, ly = 14.8
  const glass = k.unite(k.circle(lx, ly, 3.5), k.seg(lx + 2.4, ly + 2.4, 21.2, 19.4, 2.2))
  const ops = [
    k.surf(k.path('M2.2 21.4 V19.6 C2.2 16.9 4.4 14.9 7 14.9 H10.6 C13.2 14.9 15.4 16.9 15.4 19.6 V21.4 Z'), 'c1', { shine: 'none' }),
    k.surf(k.circle(8.8, 8, 4.2), 'tint', { shine: 'none', shade: 1.1 }),
    k.paint(k.join(k.ellipse(7.3, 8.4, 0.62, 0.9), k.ellipse(10.3, 8.4, 0.62, 0.9)), 'ink'),
    k.shine(k.join(k.circle(7.12, 8.05, 0.26), k.circle(10.12, 8.05, 0.26))),
    k.paint(k.join(k.ellipse(6.1, 10.2, 0.9, 0.55), k.ellipse(11.5, 10.2, 0.9, 0.55)), 'accent', { op: 0.55 }),
    k.moat(glass, 0.75),
    k.surf(glass, 'c3', { part: 's', shine: 'none', ol: 0.4 }),
    k.surf(k.circle(lx, ly, 2.2), 'edge', { part: 's', shine: 'glass', shineSize: 0.7, ol: 0.3 }),
  ]
  return compose(ops, { seed: icon.name })
}
