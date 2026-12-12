// forge/hand/anime/hotel.mjs - a hotel building: a sakura multi-storey block with a 3x3 grid of cream windows, a gold
// rooftop sign with an ink H, and a sky striped awning over the entrance door (plate A).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const cols = [6.1, 10.9, 15.7], rows = [7.8, 11.2]
  const win = k.join(...rows.flatMap(y => cols.map(x => k.rr(x, y, x + 2.2, y + 2, 0.5))), k.rr(6.1, 14.6, 8.3, 16.6, 0.5), k.rr(15.7, 14.6, 17.9, 16.6, 0.5))
  const ops = [
    k.surf(k.rr(4, 5, 20, 21.6, [1.2, 1.2, 0.6, 0.6]), 'c2', { shineSize: 0.8 }),
    k.surf(k.rr(7.6, 1.6, 16.4, 6.2, 1.2), 'c3', { shine: 'none', ol: 0.45 }),
    k.ink([[[10.5, 2.8], [10.5, 5]], [[13.5, 2.8], [13.5, 5]], [[10.5, 3.9], [13.5, 3.9]]], { w: 0.75, taper: false, shift: 0 }),
    k.surf(win, 'tint', { shine: 'none', ol: 0.35, shade: 0.6 }),
    k.surf(k.rr(10.4, 16.4, 13.6, 21.6, [0.6, 0.6, 0, 0]), 'ink', { part: 'a', shine: 'none', ol: 0.3, shade: 0 }),
    k.surf(k.rr(9.2, 14, 14.8, 16.4, [0.8, 0.8, 0.4, 0.4]), 'c1', { part: 'a', shine: 'none', ol: 0.4 }),
    k.ink([[[11.1, 14.3], [11.1, 16.1]], [[12.9, 14.3], [12.9, 16.1]]], { w: 0.55, taper: false, shift: 0, role: 'tint', part: 'a' }),
  ]
  return compose(ops, { seed: icon.name })
}
