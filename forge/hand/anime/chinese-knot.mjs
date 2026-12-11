// forge/hand/anime/chinese-knot.mjs - a bold red diamond knot with a simple 3x3 weave, round side loops and a hanging
// cord, a gold bead and a full red tassel that sways below.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#E8352E', shadow: '#8E1420', c3: '#FFC233', accent: '#D92A2A', tint: '#FFE3D6' }
export default function render(icon) {
  const knot = k.ngon(12, 9.4, 6, 4, -90, 1)
  const loops = k.join(k.circle(5.4, 9.4, 1.9), k.circle(18.6, 9.4, 1.9), k.circle(12, 2.6, 1.5))
  const weave = [[[10, 5.4], [16, 11.4]], [[8, 7.4], [14, 13.4]], [[14, 5.4], [8, 11.4]], [[16, 7.4], [10, 13.4]]]
  const tassel = k.path('M10.4 17.8 H13.6 L15.4 21.6 C13.2 22.2 10.8 22.2 8.6 21.6 Z')
  const ops = [
    k.surf(loops, 'c1', { shine: 'none' }),
    k.surf(knot, 'c1', { shineSize: 0.8 }),
    k.ink(weave, { role: 'tint', w: 0.7, taper: false, shift: 0 }),
    k.surf(tassel, 'accent', { part: 'a', shine: 'none' }),
    k.ink([[[11, 19], [10.4, 21.4]], [[13, 19], [13.6, 21.4]]], { w: 0.55, part: 'a', role: 'shadow' }),
    k.surf(k.rr(10.2, 16.8, 13.8, 18.4, 0.6), 'c3', { part: 'a', shine: 'none' }),
    k.surf(k.circle(12, 15.6, 1.2), 'c3', { part: 'a', shine: 'dot' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
