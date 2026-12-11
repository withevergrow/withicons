// forge/hand/anime/avatar-monster-fluffy.mjs - a round fluffy monster: a sky furball with a few big scalloped tufts,
// two big catch-lit eyes (the A part blinks), one wide happy mouth with a fang, and pink cheeks.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#5DA9FF', c3: '#FFFFFF', c4: '#FF8FB8' }
export default function render(icon) {
  const tufts = [[12, 4.6], [7.4, 5.8], [16.6, 5.8], [4.6, 9.6], [19.4, 9.6], [4, 14.2], [20, 14.2], [5.6, 18.4], [18.4, 18.4], [9.4, 20.2], [14.6, 20.2]]
  const fur = k.unite(k.circle(12, 12.8, 7.4), ...tufts.map(([x, y]) => k.circle(x, y, 2.1)))
  const ops = [
    k.surf(fur, 'c1', { shineSize: 0.9, shade: 1.1 }),
    k.surf(k.join(k.circle(9, 11, 2.4), k.circle(15, 11, 2.4)), 'c3', { part: 'a', shine: 'none', shade: 0.4, ol: 0.4, cast: false }),
    k.paint(k.join(k.circle(9.4, 11.4, 1.3), k.circle(14.6, 11.4, 1.3)), 'ink', { part: 'a' }),
    k.shine(k.join(k.circle(8.9, 10.8, 0.45), k.circle(14.1, 10.8, 0.45))),
    k.paint(k.join(k.ellipse(6.4, 14.6, 1.1, 0.65), k.ellipse(17.6, 14.6, 1.1, 0.65)), 'c4', { op: 0.75 }),
    k.surf(k.path('M8.8 14.8 C10.6 15.6 13.4 15.6 15.2 14.8 C14.8 17 13.6 18.2 12 18.2 C10.4 18.2 9.2 17 8.8 14.8 Z'), 'ink', { shine: 'none', shade: 0, ol: 0.2, cast: false }),
    k.paint(k.poly([[10.4, 15.3], [11.6, 15.4], [11, 16.5]], 0.15), 'c3'),
    k.paint(k.ellipse(12.4, 17.3, 1.4, 0.6), 'c4'),
  ]
  return compose(ops, { seed: icon.name, hex })
}
