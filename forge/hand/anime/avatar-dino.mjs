// forge/hand/anime/avatar-dino.mjs - a chunky cute dinosaur, side view facing right: a green body with a round head,
// a big catch-lit eye, nostril and smile, a cream belly patch, darker back plates, two stubby legs and a short tail.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#6CCB7A', c2: '#2F9A6E', c3: '#FFF5D6', c4: '#FF8FA6', accent: '#FF8FA6' }
export default function render(icon) {
  const body = k.unite(
    k.ellipse(10, 14.6, 6.6, 5),
    k.ellipse(16.6, 8.4, 4.6, 3.9),
    k.poly([[12.4, 11.4], [14.2, 7.6], [18, 10.4], [15.6, 14]], 0.6),
    k.path('M4.2 12.4 C2.8 13.6 2 15.8 1.6 18.6 C3.6 18.2 5.6 17.8 6.4 16.4 Z'),
  )
  const plate = (x, y, s, deg) => k.rot(k.poly([[x - 1.2 * s, y + 0.6], [x, y - 1.6 * s], [x + 1.2 * s, y + 0.6]], 0.45), deg, x, y)
  const ops = [
    k.surf(k.join(plate(5.6, 10.8, 0.9, -40), plate(8.6, 9.6, 1.05, -12), plate(11.6, 9.4, 1.05, 12), plate(14.4, 5.4, 0.9, -18)), 'c2', { shine: 'none', shade: 0.4 }),
    k.surf(k.join(k.rr(6, 17, 9.4, 21.4, [0.8, 0.8, 1.3, 1.3]), k.rr(11.8, 17, 15.2, 21.4, [0.8, 0.8, 1.3, 1.3])), 'c1', { shine: 'none', shade: 0.6 }),
    k.surf(body, 'c1', { shineSize: 0.85, shade: 1 }),
    k.surf(k.ellipse(11.4, 15.6, 3.6, 2.6, -12), 'c3', { shine: 'none', shade: 0.5, ol: 0.3, cast: false }),
    k.paint(k.ellipse(17.1, 7.8, 0.95, 1.2), 'ink'),
    k.shine(k.circle(16.8, 7.3, 0.38)),
    k.paint(k.ellipse(20.1, 7.6, 0.3, 0.42), 'ink'),
    k.ink('M17.6 10.6 C18.6 11.3 19.8 11.1 20.4 10.2', { w: 0.6 }),
    k.paint(k.ellipse(15.6, 10.1, 0.9, 0.55), 'c4', { op: 0.65 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
