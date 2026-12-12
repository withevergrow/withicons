// forge/hand/anime/file-chart.mjs - a cream report page with a folded corner, filled by a big bar chart: sky, sakura
// and gold bars (plate A, they fill in) standing on an ink base line, so it reads as a chart file at 16px.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const p = k.page(3.8, 2.4, 20.2, 21.6, 5, 2)
  const bar = (x0, y0) => k.rr(x0, y0, x0 + 3, 18.6, [0.9, 0.9, 0, 0])
  const ops = [
    k.surf(p.sheet, 'tint', { shine: 'none' }),
    k.surf(p.flap, 'c1', { shine: 'none', ol: 0.4 }),
    k.surf(bar(6.3, 13), 'c1', { part: 'a', shine: 'none', ol: 0.4 }),
    k.surf(bar(10.5, 9.2), 'c2', { part: 'a', shine: 'none', ol: 0.4 }),
    k.surf(bar(14.7, 11.4), 'c3', { part: 'a', shine: 'none', ol: 0.4 }),
    k.ink([[[5.8, 18.9], [18.2, 18.9]]], { w: 0.8, taper: false, part: 'a' }),
  ]
  return compose(ops, { seed: icon.name })
}
