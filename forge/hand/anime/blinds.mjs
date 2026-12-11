// forge/hand/anime/blinds.mjs - window blinds: a sakura header rail across the top, five separate sky slats hanging
// below it (plate A, they rise and fall) and a gold pull cord with a tassel down the right side.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const slats = [6.4, 9.4, 12.4, 15.4, 18.4].map(y => k.rr(3.4, y, 17.6, y + 2, 0.7))
  const ops = [
    k.tube([[[19.8, 5], [19.8, 16.6]]], 'c3', { w: 0.9, shade: 0 }),
    k.surf(k.drop(19.8, 19.6, 1.5, 19.8, 15.6), 'c3', { shine: 'none', ol: 0.4 }),
    ...slats.map((s, i) => k.surf(s, 'c1', { part: 'a', shine: i === 0 ? 'streak' : 'none', shineSize: 0.6, ol: 0.4 })),
    k.surf(k.rr(2.2, 2.6, 21.8, 5.4, 1.2), 'c2', { shineSize: 0.7 }),
  ]
  return compose(ops, { seed: icon.name })
}
