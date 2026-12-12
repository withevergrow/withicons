// forge/hand/anime/dholak.mjs - a warm wooden dholak lying sideways: a big cream left head with a dark syahi dot, a
// smaller right head, bold cream zigzag lacing and gold tuning rings.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c2: '#C47A3A', shadow: '#6A3418', tint: '#FFF1D6', c3: '#FFC233', accent: '#C2551E' }
export default function render(icon) {
  const barrel = k.path('M5 5.6 C9 4.4 15.4 5.4 19.4 7.2 L19.4 16.8 C15.4 18.6 9 19.6 5 18.4 Z')
  const lace = 'M6.4 6.2 L8.6 17.6 L10.8 5.8 L13 17.6 L15.2 6.2 L17.4 17.2 L19 7.6'
  const ops = [
    k.surf(barrel, 'c2', { shineSize: 0.9 }),
    k.ink(lace, { role: 'tint', w: 1.1, taper: false, shift: 0 }),
    k.surf(k.join(k.circle(8.6, 17.2, 0.75), k.circle(13, 17.3, 0.75), k.circle(17.4, 16.9, 0.75)), 'c3', { part: 's', shine: 'none', ol: 0.35 }),
    k.surf(k.ellipse(19.4, 12, 1.9, 4.8), 'tint', { part: 'a', shine: 'none' }),
    k.surf(k.ellipse(4.8, 12, 2.6, 6.6), 'tint', { part: 'a', shine: 'none' }),
    k.paint(k.ellipse(4.8, 12, 1.1, 2.6), 'ink', { part: 'a' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
