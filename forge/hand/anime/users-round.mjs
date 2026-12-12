// forge/hand/anime/users-round.mjs - two plain user busts of the family: a sakura-shouldered friend behind at the upper
// right (plate A, partly hidden) and the sky-shouldered front bust at the lower left, both cream heads with eyes.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const backBody = k.path('M10.2 18.6 V17.4 C10.2 14.9 12.2 13 14.6 13 H18 C20.4 13 22.2 14.9 22.2 17.4 V18.6 Z')
  const frontBody = k.path('M1.8 21.6 V19.9 C1.8 17.4 3.8 15.5 6.2 15.5 H9.8 C12.2 15.5 14.2 17.4 14.2 19.9 V21.6 Z')
  const frontHead = k.circle(8, 9.6, 3.9)
  const ops = [
    k.surf(backBody, 'c2', { part: 'a', shine: 'none' }),
    k.surf(k.circle(16.3, 6.9, 3.6), 'tint', { part: 'a', shine: 'none', shade: 1.1 }),
    k.paint(k.join(k.ellipse(15.1, 7.3, 0.55, 0.8), k.ellipse(17.7, 7.3, 0.55, 0.8)), 'ink', { part: 'a' }),
    k.shine(k.join(k.circle(14.95, 6.98, 0.23), k.circle(17.55, 6.98, 0.23))),
    k.moat(k.unite(frontBody, frontHead), 0.7),
    k.surf(frontBody, 'c1', { shine: 'none' }),
    k.surf(frontHead, 'tint', { shine: 'none', shade: 1.1 }),
    k.paint(k.join(k.ellipse(6.6, 10, 0.6, 0.88), k.ellipse(9.4, 10, 0.6, 0.88)), 'ink'),
    k.shine(k.join(k.circle(6.43, 9.65, 0.25), k.circle(9.23, 9.65, 0.25))),
    k.paint(k.join(k.ellipse(5.4, 11.7, 0.85, 0.5), k.ellipse(10.6, 11.7, 0.85, 0.5)), 'accent', { op: 0.55 }),
  ]
  return compose(ops, { seed: icon.name })
}
