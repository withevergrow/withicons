// forge/hand/coquette/laptop.mjs: an open laptop: blush lid, cream screen with a red heart, a rose keyboard deck joined under it with a thumb notch
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.rr(3.6, 3, 20.4, 17.6, 2.2)),
    k.cream(k.rr(5.6, 5, 18.4, 14.8, 1), { ow: 0.5 }),
    k.heart(12, 10.1, 5.4, 0, { plate: 'K' }),
    k.rose(k.rr(0.9, 16.4, 23.1, 20.6, [0.8, 0.8, 2.6, 2.6]), { plate: 'K' }),
    k.cream(k.rr(9.4, 16.4, 14.6, 18.2, [0, 0, 0.9, 0.9]), { ow: 0.45 }),
  ].flat(Infinity).filter(Boolean))
}
