// forge/hand/coquette/dog.mjs — a puppy with floppy rose ears, a cream muzzle and a little red tongue
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const ear = k.path('M8.4 4.2 C4.6 2.8 1.8 5.6 1.8 10.2 C1.8 14 3 16.8 5.2 16.8 C7.4 16.8 7.8 13.6 8.4 10 Z')

export default function render() {
  return paint([
    k.body(k.path('M12 3.2 C16 3.2 18.4 5.4 18.4 9 C18.4 10.8 19 12.2 19 14.8 C19 18.8 16 21.6 12 21.6 C8 21.6 5 18.8 5 14.8 C5 12.2 5.6 10.8 5.6 9 C5.6 5.4 8 3.2 12 3.2 Z')),
    k.rose(ear, { plate: 'K' }), k.rose(k.mirrorX(ear), { plate: 'K' }),
    k.satin(k.rr(10.5, 17, 13.5, 20.6, [0, 0, 1.5, 1.5]), { plate: 'A', ow: 0.4 }),
    k.cream(k.union(k.disc(10.1, 16, 2.5), k.disc(13.9, 16, 2.5), k.ellipse(12, 14.8, 2.6, 2.2))),
    k.ink(k.union(k.disc(9.2, 10.6, 1.15), k.disc(14.8, 10.6, 1.15), k.path('M10.1 13.4 C10.1 12.6 13.9 12.6 13.9 13.4 C13.9 14.6 12.7 15.4 12 15.4 C11.3 15.4 10.1 14.6 10.1 13.4 Z'), k.tube('M12 15.2 V16.8', 0.7)), 0, { plate: 'A' }),
    k.fill(k.union(k.disc(9.5, 10.2, 0.36), k.disc(15.1, 10.2, 0.36)), 'edge', { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
