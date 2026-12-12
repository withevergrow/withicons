// forge/hand/anime/kalash.mjs - a round copper-gold kalash pot with a red band, five mango leaves fanned out of its
// mouth and a brown coconut crowning it.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c3: '#F5AE3C', accent: '#D83A2A', c4: '#3FAE5A', c2: '#8B5A2B', shadow: '#6E2A1E' }
export default function render(icon) {
  const pot = k.unite(k.ellipse(12, 16.4, 6.8, 5.2), k.rr(9.4, 10, 14.6, 13, 0.6))
  const leaves = k.join(k.lens(10.4, 10.2, 3, 8.2, 1.4), k.lens(10.8, 9.4, 5.2, 4.2, 1.4), k.lens(13.6, 10.2, 21, 8.2, 1.4), k.lens(13.2, 9.4, 18.8, 4.2, 1.4))
  const band = k.clip(k.grow(pot, 0.2), k.rect(0, 15, 24, 17.2))
  const ops = [
    k.ground(12, 21.8, 6.4, 0.8),
    k.surf(leaves, 'c4', { part: 'a', shine: 'none' }),
    k.surf(k.ellipse(12, 6.6, 3.1, 3.5), 'c2', { part: 'a', shine: 'dot' }),
    k.ink(['M12 3.1 C11.6 2.4 11 2 10.2 1.8', 'M12.2 3.1 C12.6 2.4 13.2 2 14 1.8'], { w: 0.6, part: 'a' }),
    k.surf(pot, 'c3', { shineSize: 0.9 }),
    k.surf(k.pill(8.2, 9.4, 15.8, 11), 'c3', { shine: 'none' }),
    k.surf(band, 'accent', { shine: 'none', ol: 0.35 }),
    k.paint(k.join(k.circle(8.6, 16.1, 0.4), k.circle(12, 16.1, 0.4), k.circle(15.4, 16.1, 0.4)), 'c3'),
  ]
  return compose(ops, { seed: icon.name, hex })
}
