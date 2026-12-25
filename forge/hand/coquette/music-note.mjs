// forge/hand/coquette/music-note.mjs: an eighth note: satin stem and a sweeping flag, the note head a plump red heart
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.body(k.union(k.seg(13.2, 3.5, 13.2, 17, 2.8), k.grow(k.path('M12.6 2.6 H14.2 C14.8 5 16.4 5.9 18 7.2 C20.6 9.4 20.8 12.6 19 15.8 C18.6 11.6 16.4 9 13.2 8.2 Z'), 0.5))),
    k.heart(8.9, 17.4, 11, 0, { plate: 'K' }),
  ].flat(Infinity).filter(Boolean))
}
