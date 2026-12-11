// forge/hand/anime/user-cog.mjs - the plain user bust of the family (cream head with catch-lit eyes over sky
// shoulders) with a gold cog badge at the lower right that spins on its own (plate S).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const gx = 17.5, gy = 16.5
  const cog = k.cut(k.gearShape(gx, gy, 3.6, 8, 1.6, 1.8), k.circle(gx, gy, 1.35))
  const ops = [
    k.surf(k.path('M2.2 21.4 V19.6 C2.2 16.9 4.4 14.9 7 14.9 H10.6 C13.2 14.9 15.4 16.9 15.4 19.6 V21.4 Z'), 'c1', { shine: 'none' }),
    k.surf(k.circle(8.8, 8, 4.2), 'tint', { shine: 'none', shade: 1.1 }),
    k.paint(k.join(k.ellipse(7.3, 8.4, 0.62, 0.9), k.ellipse(10.3, 8.4, 0.62, 0.9)), 'ink'),
    k.shine(k.join(k.circle(7.12, 8.05, 0.26), k.circle(10.12, 8.05, 0.26))),
    k.paint(k.join(k.ellipse(6.1, 10.2, 0.9, 0.55), k.ellipse(11.5, 10.2, 0.9, 0.55)), 'accent', { op: 0.55 }),
    k.moat(k.circle(gx, gy, 5.2), 0.5),
    k.surf(cog, 'c3', { part: 's', shine: 'dot', shineSize: 0.5, ol: 0.4 }),
  ]
  return compose(ops, { seed: icon.name })
}
