// forge/hand/anime/dhak.mjs - a tall red dhak barrel standing upright with gold bands, a cream top head, a white
// kash-feather plume and two bold crossed wooden sticks.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#E0402E', shadow: '#7E1A22', c3: '#FFC233', tint: '#FFF1D6', c2: '#B9773A', accent: '#C2551E' }
export default function render(icon) {
  const barrel = k.path('M6.2 11 C6.2 9.6 17.8 9.6 17.8 11 C18.8 14.2 18.8 17.6 17.8 20.4 C17.8 22 6.2 22 6.2 20.4 C5.2 17.6 5.2 14.2 6.2 11 Z')
  const bands = k.join(k.clip(k.grow(barrel, 0.2), k.rect(0, 13.4, 24, 14.6)), k.clip(k.grow(barrel, 0.2), k.rect(0, 17.6, 24, 18.8)))
  const ops = [
    k.surf(k.join(k.lens(7.6, 10, 3.4, 2.6, 1.3), k.lens(9, 9.6, 7.6, 1.8, 1.3), k.lens(10.6, 9.6, 11.6, 2, 1.2)), 'tint', { shine: 'none' }),
    k.surf(barrel, 'c1', { shineSize: 0.9 }),
    k.surf(bands, 'c3', { shine: 'none', ol: 0.35 }),
    k.surf(k.ellipse(12, 10.9, 5.8, 1.5), 'tint', { shine: 'none', shade: 0.5 }),
    k.tube([[[13.2, 10], [18.6, 2.4]], [[15.8, 10.2], [21.8, 5.2]]], 'c2', { part: 'a', w: 1.4 }),
    k.surf(k.join(k.circle(18.6, 2.4, 1.25), k.circle(21.8, 5.2, 1.25)), 'c2', { part: 'a', shine: 'dot' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
