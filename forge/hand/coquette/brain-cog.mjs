// forge/hand/coquette/brain-cog.mjs — the family brain with its folds, and a gold cog lying whole over the lower right lobe
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { cog } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    k.body(k.path('M11 4.6 A3 3 0 0 0 5.5 5 A3.5 3.5 0 0 0 2.4 11 A3.5 3.5 0 0 0 5 17.1 A3.3 3.3 0 0 0 11 18.2 A3.3 3.3 0 0 0 17 17.1 A3.5 3.5 0 0 0 19.6 11 A3.5 3.5 0 0 0 16.5 5 A3 3 0 0 0 11 4.6 Z'), {
      detail: k.tube('M11 5.4 V17.6 M16.2 5.6 C15.4 6.2 15 7 15 8.2', 0.9),
    }),
    k.ink('M5.8 5.6 C6.6 6.2 7 7 7 8.2 M3.6 11.2 C5 11.3 6 12 6.5 13.4', 0.9, { plate: 'A' }),
    cog(k, 17.5, 16.9, 3.5),
  ].flat(Infinity).filter(Boolean))
}
