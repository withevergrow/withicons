// forge/hand/gothic/hockey.mjs: an ice hockey stick in gilt wood with black iron tape on the grip and the blade,
// a black iron puck sliding beside it (wm-a) and a strip of sapphire ice underneath.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const blade = g.path('M8.7 14.6 L6.8 18.4 C6.3 19.4 7 20.2 8 20.2 H14.2 C14.8 20.2 15.2 19.8 15.2 19.2 V18.6 C15.2 18 14.8 17.6 14.2 17.6 H10.6 L11.3 16 Z')
  const stick = g.union(g.seg(16.4, 2.4, 9.6, 15.6, 2), blade)
  const tape = g.inter(stick, g.union(g.rect(9.6, 17.4, 10.6, 21), g.rect(11.4, 17.4, 12.4, 21), g.rect(13.2, 17.4, 14.2, 21), g.poly([[14.4, 1], [18.4, 3], [17.4, 5], [13.4, 3]])))
  return paint([
    g.glass(g.rr(1.6, 20.8, 22.4, 22.4, 0.8), 'c2', { outline: 0.38, glint: false, glow: 0.35 }),
    g.gilt(stick),
    g.iron(tape, { outline: 0.25 }),
    g.iron(g.rr(16.4, 16.8, 21.8, 20.2, 1.4), { plate: 'A' }),
    g.shine(g.stroke([[17.6, 17.7], [20.6, 17.7]], 0.4), { op: 0.6, plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
