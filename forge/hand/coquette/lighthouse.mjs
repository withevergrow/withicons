// forge/hand/coquette/lighthouse.mjs — a tall tapered blush lighthouse with ribbon-red stripes and a cream arched door, a lace-trimmed rose gallery, a cream lantern room under a red cap, two gold beams, on a rose base; replaces a lantern cap on a flared base that read as a pagoda.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const tower = k.poly([[9.2, 20.4], [10.4, 9], [13.6, 9], [14.8, 20.4]], 0.4)
  return paint([[
    k.gold(k.union(k.poly([[14.6, 6.2], [21.6, 4.2], [21.6, 8.8], [14.6, 7.6]], 0.3), k.poly([[9.4, 6.2], [2.4, 4.2], [2.4, 8.8], [9.4, 7.6]], 0.3)), { plate: 'S', ow: 0 }),
    k.body(tower),
    k.fill(k.inter(k.union(k.rect(0, 11.6, 24, 13.4), k.rect(0, 15.4, 24, 17.2)), k.inset(tower, 0.5)), 'c3'),
    k.cream(k.arch(11.1, 18.4, 12.9, 20.6), { plate: 'K', ow: 0.35 }),
    k.cream(k.rr(10.2, 5.2, 13.8, 9, 0.4), { ow: 0.45 }),
    k.ink('M12 5.6 V8.6', 0.5),
    k.lace('M9.6 10 H14.4', 0.5, { eyelets: false }),
    k.rose(k.pill(8.8, 8.4, 15.2, 9.9), { plate: 'K', ow: 0.4 }),
    k.satin(k.poly([[9.6, 5.6], [14.4, 5.6], [12, 2.6]], 0.5), { plate: 'K' }),
    k.fill(k.disc(12, 2.3, 0.6), 'accent'),
    k.rose(k.pill(6.4, 19.8, 17.6, 21.8), { plate: 'K', ow: 0.45 }),
  ]].flat(Infinity).filter(Boolean))
}
