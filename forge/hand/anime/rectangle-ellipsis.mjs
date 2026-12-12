// forge/hand/anime/rectangle-ellipsis.mjs - a simple cream input field with an ink outline and three solid sky dots
// (plate A, they tick in like a typed password), no rings so the dots never read as eyes.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const ops = [
    k.surf(k.rr(2.2, 6.6, 21.8, 17.4, 2.6), 'tint', { shine: 'none', shade: 0.9 }),
    k.paint(k.join(k.circle(7.4, 12, 1.55), k.circle(12, 12, 1.55), k.circle(16.6, 12, 1.55)), 'c1', { part: 'a' }),
  ]
  return compose(ops, { seed: icon.name })
}
