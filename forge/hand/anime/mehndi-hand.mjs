// forge/hand/anime/mehndi-hand.mjs - an open palm in a warm skin tone with four separate fingers and a thumb, painted
// with orange-brown henna: a mandala on the palm, dyed fingertips and dotted vines up the fingers.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#F6C79E', shadow: '#9C4E35', accent: '#C4521C' }
export default function render(icon) {
  const fingers = [[6.4, 6.4], [9.3, 3.6], [12.2, 3.8], [15.1, 6.4]]
  const hand = k.unite(
    k.path('M6.4 11 H17.6 V16.4 C17.6 20 15.4 21.8 12 21.8 C8.6 21.8 6.4 20 6.4 16.4 Z'),
    ...fingers.map(([x, y]) => k.pill(x, y, x + 2.5, 13)),
    k.seg(3.8, 10.4, 7.6, 16.6, 2.6),
  )
  const tips = k.join(...fingers.map(([x, y]) => k.clip(k.pill(x, y, x + 2.5, 13), k.rect(0, y, 24, y + 1.5))), k.clip(k.seg(3.8, 10.4, 7.6, 16.6, 2.6), k.circle(3.8, 10.4, 1.6)))
  const dots = k.join(...fingers.flatMap(([x, y]) => [k.circle(x + 1.25, y + 3, 0.38), k.circle(x + 1.25, y + 4.6, 0.38)]))
  const ops = [
    k.surf(hand, 'c1', { shine: 'none' }),
    k.paint(tips, 'accent', { part: 'a' }),
    k.paint(dots, 'accent', { part: 'a' }),
    k.ink([{ pts: k.circle(12, 15.8, 2.6)[0], closed: true }], { role: 'accent', w: 0.6, part: 'a', shift: 0 }),
    k.paint(k.join(k.circle(12, 15.8, 1.1), ...[0, 60, 120, 180, 240, 300].map(d => k.circle(12 + 3.7 * Math.cos(d * Math.PI / 180), 15.8 + 3.7 * Math.sin(d * Math.PI / 180), 0.4))), 'accent', { part: 'a' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
