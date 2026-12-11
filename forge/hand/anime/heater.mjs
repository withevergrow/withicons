// forge/hand/anime/heater.mjs - a cosy radiator: four wide coral fins on a sky pipe, standing on two short feet, with
// three clean gold heat waves rising above it (plate S, they rise).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const wave = x => ({ pts: Array.from({ length: 25 }, (_, i) => [x + 0.85 * Math.sin(i / 24 * Math.PI * 2), 8.2 - i / 24 * 5.6]) })
export default function render(icon) {
  const fins = [3.4, 7.85, 12.3, 16.75].map(x => k.rr(x, 10, x + 3.2, 19.4, 1.5))
  const ops = [
    k.surf(k.rr(4.6, 18.2, 7.4, 21.6, [0, 0, 0.9, 0.9]), 'c1', { shine: 'none', ol: 0.4 }),
    k.surf(k.rr(16.2, 18.2, 19, 21.6, [0, 0, 0.9, 0.9]), 'c1', { shine: 'none', ol: 0.4 }),
    k.surf(k.pill(2.2, 13.4, 21.4, 15.8), 'c1', { shine: 'none', ol: 0.4 }),
    ...fins.map((f, i) => k.surf(f, 'accent', { shine: i === 0 ? 'streak' : 'none', shineSize: 0.7 })),
    k.tube([wave(7.4), wave(11.6), wave(15.8)], 'c3', { part: 's', w: 1.25, ol: 0.4, shade: 0 }),
  ]
  return compose(ops, { seed: icon.name })
}
