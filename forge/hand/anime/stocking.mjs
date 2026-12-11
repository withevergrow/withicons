// forge/hand/anime/stocking.mjs - a red Christmas stocking hanging from a little loop: fluffy white fur cuff, the leg
// curving into a foot that points left, with cream heel and toe patches and a twinkle beside it.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { accent: '#E8364E' }
export default function render(icon) {
  const sock = k.path('M7.8 7.6 H16.4 V15.4 C16.4 19 13.8 21.4 10.2 21.4 H6.2 C4.2 21.4 3 20 3 18.4 C3 16.8 4.2 15.6 6 15.5 L7.8 15.4 Z')
  const toe = k.clip(sock, k.circle(2.6, 18.4, 3.6))
  const heel = k.clip(sock, k.circle(17, 21, 4))
  const cuff = k.unite(k.pill(6.4, 4.4, 17.8, 8.8), k.circle(8, 8.4, 1), k.circle(10.4, 8.7, 1), k.circle(12.8, 8.7, 1), k.circle(15.2, 8.6, 1), k.circle(16.8, 8.2, 0.9))
  const ops = [
    k.surf(k.arc(12.1, 3.6, 1.6, 180, 360, 1.1), 'c3', { shine: 'none', ol: 0.35 }),
    k.surf(sock, 'accent', { shineSize: 0.85 }),
    k.surf(toe, 'tint', { shine: 'none', ol: 0.3, cast: false }),
    k.surf(heel, 'tint', { shine: 'none', ol: 0.3, cast: false }),
    k.surf(cuff, 'tint', { shineSize: 0.7 }),
    k.sparkleAt(20.6, 12.4, 1.7),
  ]
  return compose(ops, { seed: icon.name, hex })
}
