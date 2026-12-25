// forge/hand/coquette/avatar-dog.mjs: a floppy-eared puppy: rose ears and eye patch, cream muzzle, wine nose, tongue out
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a shape and its mirror about x = 12
const both = f => k.union(f, k.mirrorX(f, 12))

const parts = () => {
  const head = k.path('M12 3.4 C17 3.4 19.4 7 19.4 12.4 C19.4 17.6 16.4 21 12 21 C7.6 21 4.6 17.6 4.6 12.4 C4.6 7 7 3.4 12 3.4 Z')
  const ear = k.path('M8.4 4 C5 3 1.8 6 1.6 11 C1.4 15 3 17.4 4.8 17 C6.8 16.4 6.2 12.6 6.8 10 C7.2 8 9.4 6.4 8.4 4 Z')
  return [
    k.body(head), k.fill(k.inter(k.ellipse(15.6, 11.6, 2.9, 3.5, -12), k.inset(head, 0.7)), 'c2'),
    k.satin(k.path('M10.6 17.4 H13.4 V19.4 A1.4 1.4 0 0 1 10.6 19.4 Z'), { plate: 'K', ow: 0.4 }),
    k.cream(k.union(k.ellipse(10.2, 16.4, 2.6, 2.1), k.ellipse(13.8, 16.4, 2.6, 2.1), k.ellipse(12, 15, 2.2, 1.8)), { ow: 0.45 }),
    k.ink(k.union(k.ellipse(12, 14.4, 1.75, 1.25), k.tube('M12 15 V17', 0.7)), 0), k.fill(k.ellipse(11.5, 14, 0.55, 0.3), 'shine', { op: 0.8 }),
    k.ink(both(k.ellipse(8.6, 11.6, 1.05, 1.35)), 0, { plate: 'A' }), k.fill(k.union(k.disc(9, 11.1, 0.42), k.disc(15.8, 11.1, 0.42)), 'shine', { plate: 'A' }),
    k.rose(both(ear), { plate: 'K' }),
    k.bow(12, 4, 0.66),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
