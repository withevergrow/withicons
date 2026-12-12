// forge/hand/anime/dumpling.mjs - a plump cream half-moon dumpling with a crimped, pleated top ridge and a golden
// pan-fried base, on a soft contact shadow.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { tint: '#FFF4E0', c3: '#F4B24A', accent: '#C9671E', shadow: '#8A5A9E' }
export default function render(icon) {
  const body = k.path('M2.4 16.2 C2.4 11 6.6 7.6 12 7.6 C17.4 7.6 21.6 11 21.6 16.2 C21.6 18.6 17.8 19.8 12 19.8 C6.2 19.8 2.4 18.6 2.4 16.2 Z')
  const crest = k.unite(...[6.2, 8.6, 11, 13.4, 15.8].map((x, i) => k.circle(x + 1, 7.2 - (i === 2 ? 0.8 : i % 4 === 0 ? -0.6 : 0.4), 1.6)))
  const base = k.clip(body, k.rect(0, 16.6, 24, 22))
  const ops = [
    k.ground(12, 20.6, 8.6, 1),
    k.surf(k.unite(body, crest), 'tint', { shineSize: 0.9 }),
    k.paint(base, 'c3', { op: 0.9 }),
    k.ink(['M7.4 9.4 C7.8 11 8.6 12.4 9.6 13.4', 'M12 7.4 V12.8', 'M16.6 9.4 C16.2 11 15.4 12.4 14.4 13.4', 'M4.8 11.6 C5.8 12.6 6.8 13.4 8 14'], { w: 0.75, part: 'a' }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
