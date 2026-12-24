// forge/hand/coquette/text-search.mjs — rose text lines with a gold-rimmed magnifier; the old lens was a thin empty circle
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { lens } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    k.rose(k.union(k.pill(2.4, 3.6, 21.4, 6.4), k.pill(2.4, 10, 8.4, 12.8), k.pill(2.4, 16.4, 8.4, 19.2)), { plate: 'K' }),
    lens(k, 15.1, 14.2, 3.9).map(p => ({ ...p, plate: 'A' })),
  ].flat(Infinity).filter(Boolean))
}
