// forge/hand/anime/avatar-owl.mjs - an owl: round brown body with two tufted ear points, a cream face mask with two big
// ringed amber eyes, a small orange beak and a cream belly with ink chevrons.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#B57B4E', c2: '#FFF1DC', c3: '#FFFFFF', c4: '#FFA43A' }
export default function render(icon) {
  const body = k.path('M5.2 3.2 L8.6 5.6 C10.8 5 13.2 5 15.4 5.6 L18.8 3.2 L19.2 8.4 C19.9 10 20.2 11.8 20.2 13.6 C20.2 18.4 16.6 21.4 12 21.4 C7.4 21.4 3.8 18.4 3.8 13.6 C3.8 11.8 4.1 10 4.8 8.4 Z')
  const ops = [
    k.surf(body, 'c1', { shine: 'streak', shineSize: 0.8, shade: 1.1 }),
    k.surf(k.ellipse(12, 17.4, 4.6, 3.4), 'c2', { shine: 'none', shade: 0.5, ol: 0.3, cast: false }),
    k.ink(['M10 16.2 L11 17 L12 16.2', 'M12 16.2 L13 17 L14 16.2', 'M11 18.4 L12 19.2 L13 18.4'], { w: 0.6, taper: false, shift: 0 }),
    k.surf(k.join(k.circle(8.6, 10.6, 3.2), k.circle(15.4, 10.6, 3.2)), 'c2', { shine: 'none', shade: 0.4, ol: 0.4 }),
    k.paint(k.join(k.circle(8.6, 10.6, 2.1), k.circle(15.4, 10.6, 2.1)), 'c4'),
    k.paint(k.join(k.circle(8.6, 10.6, 1.25), k.circle(15.4, 10.6, 1.25)), 'ink'),
    k.shine(k.join(k.circle(8.1, 10, 0.5), k.circle(14.9, 10, 0.5))),
    k.surf(k.poly([[10.8, 12.9], [13.2, 12.9], [12, 15.1]], [0.5, 0.5, 0.6]), 'c4', { shine: 'none', shade: 0.4, ol: 0.35, cast: false }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
