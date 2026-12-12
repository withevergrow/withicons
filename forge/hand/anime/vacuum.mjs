// forge/hand/anime/vacuum.mjs - a canister vacuum: a sky body with a dark wheel and a cream bumper, a gold hose looping
// up from it (plate A, it wiggles) to the top of a sakura wand that runs down to a sky floor nozzle.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const ops = [
    k.tube([{ pts: k.curve([[9.8, 13], [10.2, 7.2], [13.6, 4.6], [16.4, 4.6]]) }], 'c3', { part: 'a', w: 1.5, shade: 0 }),
    k.surf(k.seg(16.6, 4.2, 19.4, 18.6, 1.5), 'c2', { shine: 'none', ol: 0.4 }),
    k.surf(k.rr(15.4, 3, 18.4, 5.6, 1), 'c2', { shine: 'none', ol: 0.4 }),
    k.surf(k.rr(15.6, 18.4, 22, 21.4, [1.4, 1.4, 0.6, 0.6]), 'c1', { shine: 'none' }),
    k.surf(k.path('M2.4 18.4 C2.4 14.4 5.2 11.6 8.6 11.6 C11.4 11.6 13.4 13.4 13.4 16 V18.6 C13.4 19.6 12.6 20.2 11.8 20.2 H4 C3.1 20.2 2.4 19.4 2.4 18.4 Z'), 'c1', { shineSize: 0.85 }),
    k.surf(k.pill(6.6, 16.6, 13.4, 18.2), 'tint', { shine: 'none', ol: 0.35, cast: false }),
    k.surf(k.circle(5.2, 19.6, 2), 'ink', { shine: 'none', ol: 0.3, shade: 0 }),
    k.paint(k.circle(5.2, 19.6, 0.75), 'edge'),
  ]
  return compose(ops, { seed: icon.name })
}
