// forge/hand/coquette/iron.mjs — a steam iron facing left: a pointed gold soleplate, a blush body with a rose dial, a raised rose handle loop with a small bow, and rose steam wisps over the nose; replaces a flat blob over three dashes that read as a shoe or a mouse.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.fill(k.tube('M4.6 8.6 C3.6 7.6 5.6 6.4 4.6 5.2 M7.4 8 C6.4 7 8.4 5.8 7.4 4.6', 0.9), 'c2', { plate: 'A' }),
    k.rose(k.tube('M8.8 12 C8.8 7.8 10.6 6.2 13.6 6.2 H18.8 C20 6.2 20.8 7 20.8 8.2 V12', 1.9), { plate: 'K' }),
    k.gold(k.path('M1.8 19.8 C2.2 18.2 3 17.2 4.4 17.2 H21.4 V19.8 Z'), { plate: 'K' }),
    k.body(k.path('M2.4 17.6 C3.6 13 7.4 10.8 12 10.8 H20 C20.9 10.8 21.6 11.5 21.6 12.4 V17.6 Z')),
    k.pearl(15.6, 14.4, 1.35, { plate: 'K' }),
    k.fill(k.disc(19.4, 14.4, 0.55), 'ink'),
    k.bow(19.6, 6.4, 0.42, 10),
  ]].flat(Infinity).filter(Boolean))
}
