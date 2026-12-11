// forge/hand/anime/iron.mjs - a steam iron pointing left: a sky body on a silver soleplate, a closed handle loop on top,
// a gold heat dial on its side and three pale steam puffs drifting up from the tip (plate A, they rise).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c2: '#D3D8E6' }
export default function render(icon) {
  const handle = k.bar([[9.4, 12.4], [10.4, 8.6], [12, 7.4], [18.4, 7.4], [19.8, 8.6], [19.9, 12.4]], 1.8)
  const ops = [
    k.surf(handle, 'c1', { shine: 'none', ol: 0.45 }),
    k.surf(k.path('M2.4 18.6 C2.9 17.6 3.6 16.6 4.4 15.6 L21.6 15.6 V18.6 C21.6 19.6 20.9 20.2 20 20.2 H3.2 C2.5 20.2 2.1 19.4 2.4 18.6 Z'), 'c2', { shine: 'none', ol: 0.45 }),
    k.surf(k.path('M3.6 17.2 C5 13.4 8 11.4 12 11.4 H19.8 C20.8 11.4 21.6 12.2 21.6 13.2 V17.2 Z'), 'c1', { shineSize: 0.85 }),
    k.surf(k.circle(15.6, 14.2, 1.4), 'c3', { shine: 'dot', shineSize: 0.45, ol: 0.35 }),
    ...[[3.6, 11.6, 1], [5.2, 8.8, 1.2], [3.4, 6, 0.9]].map(([x, y, r]) => k.surf(k.circle(x, y, r), 'edge', { part: 'a', shine: 'none', ol: 0.35, shade: 0 })),
  ]
  return compose(ops, { seed: icon.name, hex })
}
