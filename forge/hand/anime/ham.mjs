// forge/hand/anime/ham.mjs - a roast ham leg: a glazed caramel teardrop with scored lines, its broad end cut to show a
// cream fat rim around pink meat, and a cream bone with a round knob sticking out top right (plate A, it wiggles).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#F58A98', c2: '#FFF1E4', c3: '#D9774A' }
export default function render(icon) {
  const body = k.path('M4.4 19.6 C2 17.2 2.2 12.4 5.8 8.8 C8.6 6 12.4 5.4 14.6 6.8 L17.2 9.4 C18.6 11.6 17.8 15.4 15.2 18 C11.8 21.4 6.8 22 4.4 19.6 Z')
  const face = k.ellipse(7.4, 16.6, 4.4, 3.1, -45)
  const ops = [
    k.tube([[[14.6, 9.4], [18.2, 5.8]]], 'c2', { part: 'a', w: 2, shade: 0 }),
    k.surf(k.join(k.circle(18, 4.2, 1.45), k.circle(19.8, 6, 1.45)), 'c2', { part: 'a', shine: 'none', ol: 0.4, shade: 0.5 }),
    k.surf(body, 'c3', { shineSize: 0.8 }),
    k.ink(['M8.4 8.6 L14.8 15', 'M11.4 7 L16.4 12', 'M14.2 7.8 L7.2 14.8', 'M16.6 10.6 L11 16.2'], { role: 'shadow', w: 0.55, shift: 0, op: 0.5 }),
    k.surf(face, 'c2', { shine: 'none', ol: 0.4, cast: false }),
    k.surf(k.ellipse(7.2, 16.8, 3.3, 2.1, -45), 'c1', { shine: 'none', ol: 0, cast: false, shade: 0.5 }),
    k.surf(k.circle(7, 17, 0.8), 'c2', { shine: 'none', ol: 0.3, shade: 0 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
