// forge/hand/anime/spray-can.mjs - an aerosol can: a tall sky cylinder with a domed shoulder and a cream label band, a
// sakura valve cup and a small cream nozzle button, and a cone of bold gold spray dots off the nozzle (plate S, they twinkle).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const body = k.path('M3.6 11.6 C3.6 9.4 5.6 8.2 8.4 8.2 C11.2 8.2 13.2 9.4 13.2 11.6 V20 C13.2 20.8 12.6 21.4 11.8 21.4 H5 C4.2 21.4 3.6 20.8 3.6 20 Z')
  const dots = [[14, 4.4, 0.85], [16.8, 3, 1.05], [17, 6.2, 1.2], [20.2, 3.6, 1], [20.4, 7.4, 1.25], [17.6, 9.4, 0.9]]
  const ops = [
    k.surf(k.rr(6.8, 3.6, 10.6, 6.6, [1.2, 1.2, 0.3, 0.3]), 'tint', { shine: 'none', ol: 0.4 }),
    k.surf(k.rr(6, 5.8, 10.8, 8.8, [0.8, 0.8, 0.3, 0.3]), 'c2', { shine: 'none', ol: 0.4 }),
    k.surf(body, 'c1', { shineSize: 0.85 }),
    k.surf(k.clip(body, k.rect(3, 13.6, 14, 17.4)), 'tint', { shine: 'none', ol: 0.35, cast: false }),
    ...dots.map(([x, y, r]) => k.surf(k.circle(x, y, r), 'c3', { part: 's', shine: 'none', ol: 0.35, shade: 0 })),
  ]
  return compose(ops, { seed: icon.name })
}
