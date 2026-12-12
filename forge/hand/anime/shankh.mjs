// forge/hand/anime/shankh.mjs - a cream conch shell lying on its side: round body, a pointed ridged spire to the upper
// right, and a flared lip opening on pink nacre below.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { tint: '#FFF3E2', c2: '#FF8DB6', shadow: '#8A5A9E' }
export default function render(icon) {
  const body = k.path('M2.8 14.4 C2.8 9.4 7.4 6.4 12.6 6.6 L21.4 3.4 L18.6 10.6 C18.8 16.4 14.8 20.6 9 20.6 C5.4 20.6 2.8 18.2 2.8 14.4 Z')
  const lip = k.path('M3.6 16.6 C5.4 13.6 10.4 12.4 15.6 14.6 C14.2 18.6 11.4 20.6 8.4 20.6 C6 20.6 4.2 19 3.6 16.6 Z')
  const ops = [
    k.surf(body, 'tint', { shineSize: 0.8 }),
    k.ink(['M13.4 6.6 C15.2 7.6 16.6 9.2 17.4 11', 'M16 5.6 C17.2 6.4 18.1 7.4 18.6 8.6', 'M18.4 4.6 C19.1 5.1 19.6 5.6 19.9 6.2'], { w: 0.75 }),
    k.surf(lip, 'c2', { part: 'a', shine: 'none' }),
    k.ink(['M6 17.4 C8 16 10.8 15.8 13.4 16.4'], { w: 0.6, role: 'tint', part: 'a', shift: 0 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
