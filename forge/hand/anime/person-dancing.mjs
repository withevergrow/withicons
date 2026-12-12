// forge/hand/anime/person-dancing.mjs - an anime dancer mid-twirl: cream face with sky hair, one arm flung up and one
// out, a sakura top with a flared skirt, one leg standing and one kicked out to the side.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  return compose([
    k.tube(['M11.6 14.6 L11 18 L9.4 21', 'M13.4 14.6 L16.6 16.4 L20.4 15.4'], 'c1', { w: 1.9, ol: 0.42 }),
    k.tube(['M12.8 8.4 L15.8 5.8 L17.2 2.8', 'M10.6 8.6 L7.2 9.8 L4.4 8.4'], 'tint', { w: 1.8, ol: 0.42 }),
    k.surf(k.join(k.circle(17.4, 2.4, 0.95), k.circle(4, 8.2, 0.95)), 'tint', { shine: 'none', ol: 0.4, shade: 0 }),
    k.surf(k.poly([[10.4, 7.6], [13.4, 7.4], [13.2, 12.2], [11.2, 12.4]], [1, 1, 0.4, 0.4]), 'c2', { shine: 'none' }),
    k.surf(k.poly([[10.8, 11.6], [13.8, 11.4], [17.4, 15], [8.4, 16.2]], [0.5, 0.5, 0.8, 0.8]), 'c2', { shineSize: 0.6 }),
    k.surf(k.circle(10.2, 4.4, 2.5), 'tint', { shine: 'none', ol: 0.45 }),
    k.surf(k.unite(k.clip(k.circle(10.2, 4.3, 2.8), k.poly([[6.8, 0.8], [13.6, 0.8], [13.4, 3.4], [11.6, 3.2], [10.4, 4], [9.2, 3.4], [7.6, 5.4], [6.8, 5]])), k.circle(7.6, 3, 1.2)), 'c1', { shine: 'dot', shineSize: 0.45, ol: 0.4 }),
    k.paint(k.ellipse(11.1, 4.8, 0.36, 0.55), 'ink'),
    k.paint(k.ellipse(11.6, 5.9, 0.45, 0.28), 'accent', { op: 0.55 }),
  ], { seed: icon.name })
}
