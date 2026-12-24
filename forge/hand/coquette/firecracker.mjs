// forge/hand/coquette/firecracker.mjs: a red cracker banded in gold, a heart label, its fuse fizzing with a gold spark
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { twinkle } from '../../styles/_coquette-family.mjs'

const parts = () => {
  const t = k.rr(4.6, 8.8, 14.6, 22, [0.6, 0.6, 2.4, 2.4])
  return [
    k.ink('M9.6 9 C9.4 5 12.6 7.4 14.4 5.6', 1.1, { plate: 'A' }),
    k.satin(t, { plate: 'K' }), k.gold(k.inter(t, k.rect(0, 18.6, 24, 20.4)), { plate: 'K', ow: 0.35 }), k.gold(k.inter(t, k.rect(0, 11, 24, 12.6)), { plate: 'K', ow: 0.35 }),
    k.rose(k.ellipse(9.6, 8.9, 5, 1.7), { plate: 'K' }), k.ink('M9.6 8.9 V8', 1.1, { plate: 'A' }),
    k.fill(k.heartShape(9.6, 15.6, 4.4), 'edge'),
    { ...twinkle(k, 17.4, 5.4, 4.6), plate: 'A' },
    k.satin(k.union(k.seg(20.8, 9.4, 21.6, 10.4, 1.3), k.seg(14, 1.8, 13.3, 1, 1.2), k.seg(16.6, 11.4, 16.6, 12.4, 1.3)), { plate: 'A', ow: 0.35 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
