// forge/hand/coquette/brain-circuit.mjs: one whole brain: a folded blush half and a cream half wired with satin traces and pearls
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const lobes = k.union(k.disc(9.4, 5.6, 3.2), k.disc(6, 8.6, 3.1), k.disc(4.9, 12.7, 3), k.disc(6.4, 16.6, 3.1), k.disc(9.6, 18.6, 3), k.rect(6, 6, 12, 19))
  const halfL = k.inter(k.union(lobes, k.rect(9, 3, 13, 21.4)), k.rect(0, 0, 12, 24)), L = k.inter(halfL, k.union(lobes, k.rr(8, 2.7, 13, 21.5, 2.4)))
  return [
    k.cream(k.mirrorX(L, 12)), k.body(L),
    k.ink('M9 6.4 C10.6 6.4 11 8.4 9.4 9.2 M4.6 11 C6.2 10.4 7.6 11.4 7.4 13 M12 12.6 C10.4 12.4 9.6 13.6 10 14.8 M7 18 C7.2 16.6 8.4 16 9.6 16.6', 0.85),
    k.satin(k.union(k.tube('M12.8 7.4 H14.6 L16.2 5.8', 1.2), k.tube('M12.8 12 H18', 1.2), k.tube('M12.8 16.6 H14.6 L16.2 18.2', 1.2)), { plate: 'A', ow: 0.3 }),
    k.pearl(16.7, 5.7, 1.35, { plate: 'A' }), k.pearl(18.6, 12, 1.35, { plate: 'A' }), k.pearl(16.7, 18.3, 1.35, { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
