// forge/hand/anime/api.mjs - an API endpoint block: a sky block printed with cream curly braces, wired by short tubes
// to a gold request node on the left and a pink response node on the right (the ports move as the A part).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const ops = [
    k.tube([[[3.6, 12], [8, 12]]], 'c3', { part: 'a', w: 1.5 }),
    k.tube([[[16, 12], [20.4, 12]]], 'c2', { part: 'a', w: 1.5 }),
    k.surf(k.circle(3.3, 12, 2), 'c3', { part: 'a', shine: 'dot', shineSize: 0.6 }),
    k.surf(k.circle(20.7, 12, 2), 'c2', { part: 'a', shine: 'dot', shineSize: 0.6 }),
    k.surf(k.rr(7, 5, 17, 19, 3), 'c1', { shineSize: 0.85 }),
    k.ink('M10.6 8.6 C9.6 8.6 9.5 9.2 9.5 10 V11 C9.5 11.6 9.2 12 8.6 12 C9.2 12 9.5 12.4 9.5 13 V14 C9.5 14.8 9.6 15.4 10.6 15.4', { role: 'tint', w: 1.05, taper: false, shift: 0 }),
    k.ink('M13.4 8.6 C14.4 8.6 14.5 9.2 14.5 10 V11 C14.5 11.6 14.8 12 15.4 12 C14.8 12 14.5 12.4 14.5 13 V14 C14.5 14.8 14.4 15.4 13.4 15.4', { role: 'tint', w: 1.05, taper: false, shift: 0 }),
  ]
  return compose(ops, { seed: icon.name })
}
