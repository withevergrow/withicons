// forge/hand/anime/alpana.mjs - a symmetric eight-petal alpana: cream lens petals around a gold centre with one ink
// dot, and eight larger gold dots between the petal tips (the A part twinkles), clean at 24px.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#FFF5EC', c2: '#FF5D78', c3: '#FFC740' }
export default function render(icon) {
  const petal = k.lens(12, 9.3, 12, 2.3, 1.85)
  const small = k.lens(12, 9.6, 12, 5.4, 0.85)
  const ops = [
    k.surf(k.around(petal, 4, 12, 12, 45), 'c2', { shine: 'none', shade: 0.6 }),
    k.surf(k.around(petal, 4, 12, 12, 0), 'c1', { shine: 'none', shade: 0.6 }),
    k.paint(k.around(small, 4, 12, 12, 0), 'c2', { op: 0.9 }),
    k.surf(k.circle(12, 12, 2.6), 'c3', { shine: 'dot', shineSize: 0.6 }),
    k.paint(k.circle(12, 12, 0.85), 'c2'),
    k.surf(k.around(k.circle(12, 2.9, 0.95), 8, 12, 12, 22.5), 'c3', { part: 'a', shine: 'none', shade: 0, ol: 0.4 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
