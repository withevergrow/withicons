// forge/hand/anime/bamboo.mjs - two green bamboo stalks (a tall one and a shorter one) built from segments with raised
// node rings at the joints, and three pointed leaves sprouting from the nodes.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const stalk = (x0, x1, ys) => {
  const ops = []
  for (let i = 0; i < ys.length - 1; i++) ops.push(k.surf(k.rr(x0, ys[i], x1, ys[i + 1], i === 0 ? [1, 1, 0.3, 0.3] : 0.3), 'c4', { shine: i === 0 ? 'streak' : 'none', shineSize: 0.6 }))
  for (const y of ys.slice(1, -1)) ops.push(k.surf(k.pill(x0 - 0.5, y - 0.6, x1 + 0.5, y + 0.6), 'c4', { shine: 'none', ol: 0.4, shade: 0 }))
  return ops
}
export default function render(icon) {
  const ops = [
    k.surf(k.lens(8.2, 8, 2.6, 5, 1.5), 'c4', { shine: 'none', ol: 0.4 }),
    k.surf(k.lens(16.8, 12.6, 21.8, 9.2, 1.4), 'c4', { shine: 'none', ol: 0.4 }),
    k.surf(k.lens(8.2, 14.4, 3.2, 16.4, 1.2), 'c4', { shine: 'none', ol: 0.4 }),
    ...stalk(14, 16.8, [7, 12.6, 21.6]),
    ...stalk(8.2, 11.4, [2.4, 8, 14.4, 21.6]),
  ]
  return compose(ops, { seed: icon.name })
}
