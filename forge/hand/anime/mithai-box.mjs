// forge/hand/anime/mithai-box.mjs - an open pink sweet box with its lid tipped back, a gold ribbon band and three
// diamond barfi pieces (silver, pistachio, saffron) sitting proudly in it.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c2: '#FF7FAF', c3: '#FFC233', c4: '#8ED07A', tint: '#FFF6EA', shadow: '#8E2A5E' }
export default function render(icon) {
  const lid = k.poly([[4.6, 12], [6.2, 4.4], [17.8, 4.4], [19.4, 12]], 0.8)
  const front = k.rr(2.8, 12.6, 21.2, 21, 1.4)
  const barfi = (x, y, w, h) => k.poly([[x, y - h], [x + w, y], [x, y + h], [x - w, y]], 0.5)
  const ops = [
    k.surf(lid, 'c2', { shine: 'none', shade: 0.6 }),
    k.surf(k.rr(4.2, 10.6, 19.8, 13.4, 0.6), 'shadow', { shine: 'none', ol: 0.3 }),
    k.surf(barfi(7.4, 10.8, 3, 2.6), 'tint', { part: 'a', shine: 'dot' }),
    k.surf(barfi(16.6, 10.8, 3, 2.6), 'c3', { part: 'a', shine: 'dot' }),
    k.surf(barfi(12, 10, 3, 2.8), 'c4', { part: 'a', shine: 'dot' }),
    k.surf(front, 'c2', { shineSize: 0.8 }),
    k.surf(k.rect(10.6, 12.6, 13.4, 21), 'c3', { shine: 'none', ol: 0.3 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
