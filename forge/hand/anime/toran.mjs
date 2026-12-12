// forge/hand/anime/toran.mjs - a festive door toran: a bold gold cord with big green mango leaves and strings of
// orange marigolds hanging evenly below it.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c3: '#FFC233', c4: '#3FB45E', c2: '#FF8A1F', accent: '#D2560A' }
const marigold = (x, y, r) => k.star(x, y, r, r * 0.8, 10, -90, 0.3)
export default function render(icon) {
  const leaves = [4, 12, 20].map(x => k.lens(x, 4.6, x, 16.2, 1.9))
  const flowers = [8, 16].flatMap(x => [marigold(x, 8, 1.9), marigold(x, 12.2, 1.9)])
  const ops = [
    k.surf(k.join(...leaves), 'c4', { part: 'a', shine: 'dot' }),
    k.ink([[4, 6], [4, 14.6]].length && [[[4, 6.4], [4, 14]], [[12, 6.4], [12, 14]], [[20, 6.4], [20, 14]]], { w: 0.5, role: 'shadow', part: 'a', shift: 0 }),
    k.ink([[[8, 4], [8, 6.4]], [[16, 4], [16, 6.4]]], { w: 0.6, part: 'a', taper: false }),
    k.surf(k.join(...flowers), 'c2', { part: 'a', shine: 'none' }),
    k.paint(k.join(k.circle(8, 8, 0.6), k.circle(8, 12.2, 0.6), k.circle(16, 8, 0.6), k.circle(16, 12.2, 0.6)), 'c3', { part: 'a' }),
    k.surf(k.pill(1.6, 2.6, 22.4, 4.6), 'c3', { shineSize: 0.7 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
