// forge/hand/anime/signal-zero.mjs - no signal: the same three rising bars as signal-high, drawn empty (hollow cream frames
// in ink, see-through on any page), with a coral cross in the corner where the dot sits.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const bars = [[3, 15.5], [8, 11.5], [13, 7.5]].map(([x, y]) => k.cut(k.rr(x, y, x + 3, 20.5, 1.2), k.rr(x + 0.95, y + 0.95, x + 2.05, 19.55, 0.5)))
  const x = k.unite(k.seg(17.6, 16.4, 21.4, 20.2, 1.5), k.seg(21.4, 16.4, 17.6, 20.2, 1.5))
  const ops = [
    ...bars.map(b => k.surf(b, 'tint', { shine: 'none', ol: 0.45, shade: 0 })),
    k.surf(x, 'accent', { shine: 'none', ol: 0.4, shade: 0 }),
  ]
  return compose(ops, { seed: icon.name })
}
