// forge/hand/coquette/server-crash.mjs — the whole blush server with a big red lightning bolt striking it
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.server(k),
    k.satin(k.poly([[17.4, 5.6], [10.6, 14.8], [14.4, 14.8], [12.4, 22.8], [21.4, 12], [17.2, 12], [19.8, 5.6]], 0.5), { plate: 'S' }),
  ].flat(Infinity).filter(Boolean))
}
