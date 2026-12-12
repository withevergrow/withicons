// forge/hand/anime/cauldron.mjs - a witch's cauldron: a round iron pot belly under a wide oval rim brimming with green
// brew, two ear handles, three stubby legs, and green bubbles rising above it (the S part).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#6F63AE', c2: '#4C4285', c3: '#7CDA3B', c4: '#C6F25E' }
export default function render(icon) {
  const belly = k.path('M4.6 10.4 C2.6 12.6 2.8 16.8 5.6 18.8 C7.2 19.9 9.4 20.4 12 20.4 C14.6 20.4 16.8 19.9 18.4 18.8 C21.2 16.8 21.4 12.6 19.4 10.4 Z')
  const ops = [
    k.surf(k.join(k.rr(5.6, 18.4, 8, 21.6, [0.6, 0.6, 1, 1]), k.rr(10.8, 19, 13.2, 21.8, [0.6, 0.6, 1, 1]), k.rr(16, 18.4, 18.4, 21.6, [0.6, 0.6, 1, 1])), 'c2', { shine: 'none', shade: 0.5 }),
    k.tube([k.arcPts(3.6, 13.6, 1.6, 100, 260), k.arcPts(20.4, 13.6, 1.6, -80, 80)], 'c2', { w: 1.1, shade: 0 }),
    k.surf(belly, 'c1', { shineSize: 0.9, rim: true }),
    k.surf(k.ellipse(12, 10, 8.6, 2.5), 'c2', { shine: 'none', shade: 0.5 }),
    k.surf(k.ellipse(12, 9.8, 6.9, 1.5), 'c3', { shine: 'none', shade: 0, ol: 0.25, cast: false }),
    k.surf(k.join(k.circle(9.4, 8.2, 1.35), k.circle(14.2, 6, 1.05), k.circle(11.4, 3.6, 0.85), k.circle(16, 2.6, 0.6)), 'c4', { part: 's', shine: 'dot', shineSize: 0.5, shade: 0, ol: 0.35 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
