// forge/hand/coquette/globe.mjs: a satin globe with fine even meridians and a pearl equator
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.disc(12, 12, 10.2), { detail: k.tube('M12 2.2 C6 7.4 6 16.6 12 21.8 M12 2.2 C18 7.4 18 16.6 12 21.8 M4.2 6.6 C8.6 8.8 15.4 8.8 19.8 6.6 M4.2 17.4 C8.6 15.2 15.4 15.2 19.8 17.4', 0.8) }),
    k.pearls('M3.4 12 H20.6', 0.86, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
