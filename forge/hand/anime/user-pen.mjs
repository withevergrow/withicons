// forge/hand/anime/user-pen.mjs - the plain user bust of the family (cream head with catch-lit eyes over sky
// shoulders) with a gold pencil badge writing at the lower right: sakura eraser, gold barrel, cream cone, ink tip.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

// a point along the pencil axis (from the tip at T, up-right) at distance s, offset h across it
const T = [13.4, 20.6], U = [0.7071, -0.7071], N = [0.7071, 0.7071]
const at = (s, h = 0) => [+(T[0] + U[0] * s + N[0] * h).toFixed(2), +(T[1] + U[1] * s + N[1] * h).toFixed(2)]

export default function render(icon) {
  const w = 1.65
  const barrel = k.poly([at(2.6, -w), at(8.4, -w), at(8.4, w), at(2.6, w)], 0.2)
  const eraser = k.poly([at(8.4, -w), at(10.6, -w), at(10.6, w), at(8.4, w)], [0, 0.9, 0.9, 0])
  const cone = k.poly([at(0), at(2.7, -w), at(2.7, w)], [0.3, 0.1, 0.1])
  const tip = k.poly([at(0), at(0.95, -0.6), at(0.95, 0.6)], 0.1)
  const all = k.unite(barrel, eraser, cone)
  const ops = [
    k.surf(k.path('M2.2 21.4 V19.6 C2.2 16.9 4.4 14.9 7 14.9 H10.6 C13.2 14.9 15.4 16.9 15.4 19.6 V21.4 Z'), 'c1', { shine: 'none' }),
    k.surf(k.circle(8.8, 8, 4.2), 'tint', { shine: 'none', shade: 1.1 }),
    k.paint(k.join(k.ellipse(7.3, 8.4, 0.62, 0.9), k.ellipse(10.3, 8.4, 0.62, 0.9)), 'ink'),
    k.shine(k.join(k.circle(7.12, 8.05, 0.26), k.circle(10.12, 8.05, 0.26))),
    k.paint(k.join(k.ellipse(6.1, 10.2, 0.9, 0.55), k.ellipse(11.5, 10.2, 0.9, 0.55)), 'accent', { op: 0.55 }),
    k.moat(all, 0.75),
    k.surf(cone, 'tint', { part: 's', shine: 'none', ol: 0.4, cast: false }),
    k.surf(barrel, 'c3', { part: 's', shine: 'none', ol: 0.4 }),
    k.surf(eraser, 'c2', { part: 's', shine: 'none', ol: 0.4 }),
    k.paint(tip, 'ink', { part: 's' }),
  ]
  return compose(ops, { seed: icon.name })
}
